// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Figma plugin entry point
//
//   resolveFonts()        → available IBM Plex Sans Arabic / Inter faces
//   buildTokens(fonts)    → variables, text styles, paint & effect & grid styles
//   registerAllComponents → component definitions (shared with HTML preview)
//   buildComponentSet     → one ComponentSet per definition on page 00
//   screenRegistry        → every screen, grouped onto its page 00–07
//   wirePrototype         → click reactions collected on page 07
//   figma.closePlugin()
// ─────────────────────────────────────────────────────────────────────────────
import { resolveFonts } from './figma/fonts';
import { buildTokens } from './figma/variables';
import { FigmaRenderer, wirePrototype, type RenderContext, type LinkRecord } from './figma/render';
import { buildComponentSet, makeRegistry } from './figma/components';
import { registerAllComponents } from './components';
import { screenRegistry } from './screens';

const PAGES: { id: string; name: string }[] = [
  { id: '00', name: '00 — Design System' },
  { id: '01', name: '01 — Public Website' },
  { id: '02', name: '02 — Student Application' },
  { id: '03', name: '03 — Scholarship Details' },
  { id: '04', name: '04 — Student Dashboard' },
  { id: '05', name: '05 — Admin Dashboard' },
  { id: '06', name: '06 — Responsive Designs' },
  { id: '07', name: '07 — Interactive Prototype' },
];

const GAP = 120;

async function main() {
  // dynamic-page access: load all pages once before touching figma.root
  await figma.loadAllPagesAsync();
  const fonts = await resolveFonts();
  const tokens = await buildTokens(fonts);

  // Pages — reuse by name (idempotent), create when missing.
  const existing = new Map<string, PageNode>();
  for (const p of figma.root.children) existing.set(p.name, p);

  const pages = new Map<string, PageNode>();
  for (const p of PAGES) {
    let page = existing.get(p.name);
    if (!page) {
      page = figma.createPage();
      page.name = p.name;
      try { page.backgrounds = [{ type: 'SOLID', color: { r: 0.94, g: 0.95, b: 0.96 } }]; } catch (e) { /* noop */ }
    }
    pages.set(p.id, page);
  }

  // Remove the untouched default page of a fresh file (keeps the file tidy)
  for (const pg of [...figma.root.children]) {
    if (pg.type !== 'PAGE') continue;
    if ([...pages.values()].some((x) => x.id === pg.id)) continue;
    if (pg.name !== 'Page 1') continue;
    try {
      await figma.setCurrentPageAsync(pg as PageNode);
      if ((pg as PageNode).children.length === 0) pg.remove();
    } catch (e) { /* noop */ }
  }

  // ── Page 00 · components & icon library ──────────────────────────────────
  const p00 = pages.get('00')!;
  await figma.setCurrentPageAsync(p00);

  // Icon library frame (icons are created lazily by the renderer inside it)
  let iconLib = p00.findOne((n) => n.name === 'Icon library') as FrameNode | null;
  if (!iconLib) {
    iconLib = figma.createFrame();
    iconLib.name = 'Icon library';
    iconLib.fills = [];
    iconLib.clipsContent = false;
    iconLib.x = 0; iconLib.y = -4000;
    iconLib.resize(1600, 600);
    p00.appendChild(iconLib);
  }

  const registry = makeRegistry();
  registerAllComponents(registry);

  const ctx: RenderContext = {
    page: p00, fonts, tokens, components: registry, iconLibrary: iconLib,
    rtl: true, prototype: false, links: [], pending: [], warnings: [],
  };
  const renderer = new FigmaRenderer(ctx);

  // Rebuild component sets from scratch (previous runs are replaced)
  for (const n of [...p00.children]) {
    if (n.type === 'COMPONENT_SET') {
      try { n.remove(); } catch (e) { /* noop */ }
    }
  }
  for (const def of registry.defs.values()) {
    try {
      buildComponentSet(renderer, def);
    } catch (e) {
      ctx.warnings.push(`component ${def.name}: ${String(e)}`);
    }
  }
  // Lay the component sets out in a grid below the design-system boards
  {
    const sets = p00.children.filter((n) => n.type === 'COMPONENT_SET') as ComponentSetNode[];
    let cx = 0, cy = 0, rowH = 0;
    const MAXW = 5200;
    for (const cs of sets) {
      if (cx > 0 && cx + cs.width > MAXW) { cx = 0; cy += rowH + 160; rowH = 0; }
      cs.x = cx; cs.y = cy;
      cx += cs.width + 160;
      rowH = Math.max(rowH, cs.height);
    }
    // shift the grid so it starts below the boards (which begin at y = 0)
    const boards = p00.children.filter((n) => n.type === 'FRAME' && n.name.startsWith('ds-')) as FrameNode[];
    const boardBottom = boards.reduce((m, b) => Math.max(m, b.y + b.height), 0);
    for (const cs of sets) cs.y += boardBottom + 600;
  }
  await renderer.flush();

  // ── Screens, grouped by page ─────────────────────────────────────────────
  const byPage = new Map<string, typeof screenRegistry>();
  for (const s of screenRegistry) {
    if (!byPage.has(s.page)) byPage.set(s.page, []);
    byPage.get(s.page)!.push(s);
  }

  const prototypeTargets = new Map<string, FrameNode>();
  const prototypeLinks: LinkRecord[] = [];
  let placed = 0;

  for (const p of PAGES) {
    const page = pages.get(p.id)!;
    await figma.setCurrentPageAsync(page);
    const screens = byPage.get(p.id) ?? [];
    // Layout screens in rows of up to 3 (2 for wide boards), starting below any existing content.
    let x = 0, y = 0, rowH = 0, count = 0;
    const perRow = p.id === '00' ? 1 : 2;
    const isProto = p.id === '07';

    for (const s of screens) {
      const nodeName = `${s.key} · ${s.title}`;
      const stale = page.children.filter((n) => n.type === 'FRAME' && n.name === nodeName) as FrameNode[];
      for (const n of stale) { try { n.remove(); } catch (e) { /* noop */ } }
      const pctx: RenderContext = {
        page, fonts, tokens, components: registry, iconLibrary: iconLib,
        rtl: (s.dir ?? 'rtl') === 'rtl', prototype: isProto,
        links: isProto ? prototypeLinks : [], pending: [], warnings: ctx.warnings,
      };
      const r = new FigmaRenderer(pctx);
      let node: FrameNode;
      try {
        node = r.renderScreen(s.build(registry));
      } catch (e) {
        ctx.warnings.push(`screen ${s.key}: ${String(e)}`);
        continue;
      }
      node.name = nodeName;
      node.x = x; node.y = y;
      if (isProto) {
        prototypeTargets.set(pKeyFromScreen(s.title, s.key), node);
      }
      rowH = Math.max(rowH, node.height);
      count++;
      if (count % perRow === 0) { x = 0; y += rowH + GAP; rowH = 0; } else { x += node.width + GAP; }
      placed++;
    }

    if (isProto) {
      // Wire prototype links now that all targets on page 07 are placed.
      await wirePrototype(prototypeLinks, prototypeTargets);
      // Flow starting points
      const starts: { nodeId: string; name: string }[] = [];
      const home = prototypeTargets.get('P-home');
      if (home) starts.push({ nodeId: home.id, name: '01 · Public journey' });
      const login = prototypeTargets.get('P-login');
      if (login) starts.push({ nodeId: login.id, name: '02 · Student journey' });
      const admin = prototypeTargets.get('P-admin');
      if (admin) starts.push({ nodeId: admin.id, name: '03 · Admin review' });
      const mhome = prototypeTargets.get('P-m-home');
      if (mhome) starts.push({ nodeId: mhome.id, name: '04 · Mobile journey (390)' });
      if (starts.length) {
        try {
          const anyPage = page as any;
          if (typeof anyPage.setFlowStartingPointsAsync === 'function') {
            await anyPage.setFlowStartingPointsAsync(starts);
          } else {
            anyPage.flowStartingPoints = starts;
          }
        } catch (e) { ctx.warnings.push('flowStartingPoints: ' + String(e)); }
      }
    }
  }

  await figma.setCurrentPageAsync(pages.get('00')!);

  const summary = `MASAR built · ${registry.defs.size} component sets · ${placed} screens` +
    (ctx.warnings.length ? ` · ${ctx.warnings.length} warnings` : '');
  // eslint-disable-next-line no-console
  console.log(summary, ctx.warnings.slice(0, 20));
  figma.notify(summary);
  figma.closePlugin();
}

/** Map a prototype screen's title ("P / Homepage", "P / Mobile Home (390)") to its link key. */
function pKeyFromScreen(title: string, key: string): string {
  const map: Record<string, string> = {
    'p-home': 'P-home', 'p-explorer': 'P-explorer', 'p-details': 'P-details', 'p-login': 'P-login',
    'p-register': 'P-register', 'p-onboarding': 'P-onboarding', 'p-dashboard': 'P-dashboard',
    'p-recommendations': 'P-recommendations', 'p-admin': 'P-admin',
    'p-m-home': 'P-m-home', 'p-m-explorer': 'P-m-explorer', 'p-m-details': 'P-m-details',
  };
  return map[key] ?? title;
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  figma.notify('MASAR build failed: ' + String(e), { error: true, timeout: 10000 });
  figma.closePlugin();
});
