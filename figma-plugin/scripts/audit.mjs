// Static audit: walks every screen VNode and checks that
//  · every `inst(set, props)` resolves to a registered component set + variant combo
//  · every icon name exists in ICONS
//  · every color token resolves in COLORS
// Run: node scripts/audit.mjs
import esbuild from 'esbuild';
import { pathToFileURL } from 'node:url';

const out = 'dist/audit-bundle.mjs';
await esbuild.build({
  entryPoints: ['scripts/audit-entry.ts'], bundle: true, outfile: out, format: 'esm', platform: 'node', logLevel: 'error',
});
const mod = await import(pathToFileURL(process.cwd() + '/' + out).href);
const { screenRegistry, getRegistry, COLORS, ICONS, variants, variantName } = mod;

const reg = getRegistry();
const defs = reg.defs;
const errors = [];
const seen = { inst: new Set(), icons: new Set(), colors: new Set() };

function checkColor(c, where) {
  if (!c) return;
  if (typeof c === 'object') c = c.token;
  seen.colors.add(c);
  if (!(c in COLORS)) errors.push(`unknown color token "${c}" at ${where}`);
}

function walk(n, where) {
  if (!n || typeof n !== 'object') return;
  const w = `${where} › ${n.name ?? n.kind}`;
  if (n.color) checkColor(n.color, w);
  if (n.bg) checkColor(n.bg, w);
  if (n.border && typeof n.border === 'object') checkColor(n.border.color, w);
  if (n.kind === 'icon') {
    seen.icons.add(n.icon);
    if (!ICONS[n.icon]) errors.push(`unknown icon "${n.icon}" at ${w}`);
  }
  if (n.kind === 'inst') {
    const def = defs.get(n.set);
    seen.inst.add(n.set);
    if (!def) { errors.push(`unknown component set "${n.set}" at ${w}`); return; }
    const axes = def.axes ?? {};
    const props = { ...(def.defaultProps ?? {}), ...(n.props ?? {}) };
    const combo = {};
    for (const k of Object.keys(axes)) combo[k] = props[k] ?? axes[k][0];
    const combos = variants(axes, def.filter);
    if (!combos.some((c) => variantName(c) === variantName(combo))) {
      errors.push(`invalid variant in ${n.set}: ${variantName(combo)} at ${w}`);
    }
    const known = new Set([...Object.keys(axes), ...(def.props ?? []).map((d) => d.name)]);
    for (const k of Object.keys(n.props ?? {})) {
      if (!known.has(k)) errors.push(`unknown prop "${k}" passed to ${n.set} at ${w}`);
    }
  }
  for (const c of n.children ?? []) walk(c, w);
}

for (const s of screenRegistry) {
  let vnode;
  try { vnode = typeof s.build === 'function' ? s.build(reg) : s.build; }
  catch (e) { errors.push(`build failed for ${s.key}: ${e.message}`); continue; }
  walk(vnode, s.key);
}

// axis / property name collisions (Figma forbids a property sharing a variant-axis name)
for (const def of defs.values()) {
  const axesKeys = Object.keys(def.axes ?? {});
  for (const pd of def.props ?? []) {
    if (axesKeys.includes(pd.name)) errors.push(`prop "${pd.name}" in ${def.name} collides with variant axis`);
  }
}

// also walk every component def's default render
for (const def of defs.values()) {
  try {
    const axes = def.axes ?? {};
    const first = {};
    for (const [k, vals] of Object.entries(axes)) first[k] = vals[0];
    const p0 = { ...(def.defaultProps ?? {}), ...first };
    const v = def.renderVariant ? def.renderVariant(first, p0) : def.render?.(p0);
    if (v) walk(v, `def:${def.name}`);
  } catch (e) { errors.push(`render failed for def ${def.name}: ${e.message}`); }
}

console.log(`screens: ${screenRegistry.length} · component sets used: ${seen.inst.size}/${defs.size} · icons used: ${seen.icons.size} · colors used: ${seen.colors.size}`);
const unused = [...defs.keys()].filter((k) => !seen.inst.has(k));
console.log('component sets not used by any screen:', unused.join(', ') || '(none)');
if (errors.length) {
  console.log(`\n${errors.length} PROBLEM(S):`);
  for (const e of [...new Set(errors)].slice(0, 80)) console.log(' - ' + e);
  process.exit(1);
} else console.log('✔ audit passed');
