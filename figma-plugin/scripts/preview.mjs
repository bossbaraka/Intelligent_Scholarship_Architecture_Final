// HTML preview generator — bundles the screens into static HTML files and
// optional PNG screenshots under /preview. Used for visual QA of the exact
// same VNode trees that are written into Figma.
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repo = path.resolve(root, '..');

const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith('--only='))?.split('=')[1];
const shot = args.includes('--shot');
const list = args.includes('--list');

// 1) bundle the preview entry (TS → ESM, runs in node to emit HTML)
const outfile = path.join(root, 'dist/preview-bundle.mjs');
await esbuild.build({
  entryPoints: [path.join(root, 'src/preview.ts')],
  bundle: true, outfile, format: 'esm', platform: 'node', target: 'node18',
  logLevel: 'error', loader: { '.svg': 'text' },
});

const mod = await import(outfile + '?t=' + Date.now());
const screens = mod.getAllPreviews(); // [{key, title, page, vnode, width, height, bg, dir}]

if (list) {
  for (const s of screens) console.log(`${s.page} | ${s.key} | ${s.title} | ${s.width}x${s.height}`);
  process.exit(0);
}

const outDir = path.join(repo, 'preview/html');
fs.mkdirSync(outDir, { recursive: true });
// fonts for the browser preview
const fontDir = path.join(repo, 'preview/html/fonts');
fs.mkdirSync(fontDir, { recursive: true });
const arFonts = path.join(root, 'node_modules/@fontsource/ibm-plex-sans-arabic/files');
const enFonts = path.join(root, 'node_modules/@fontsource/inter/files');
for (const w of [400, 500, 600, 700]) {
  for (const sub of ['arabic', 'latin']) {
    const f = `ibm-plex-sans-arabic-${sub}-${w}-normal.woff2`;
    fs.copyFileSync(path.join(arFonts, f), path.join(fontDir, f));
  }
  const f = `inter-latin-${w}-normal.woff2`;
  fs.copyFileSync(path.join(enFonts, f), path.join(fontDir, f));
}

const selected = only ? screens.filter((s) => s.key === only || s.key.startsWith(only)) : screens;
const index = [];
for (const s of selected) {
  const html = mod.renderPreviewHtml(s);
  const file = path.join(outDir, `${s.key}.html`);
  fs.writeFileSync(file, html);
  index.push(`${s.key}\t${s.title}\t${s.width}x${s.height}\t${s.page}`);
}
fs.writeFileSync(path.join(outDir, 'index.tsv'), index.join('\n'));
console.log(`[preview] ${selected.length} HTML files → preview/html/`);

if (shot) {
  const { screenshotAll } = await import('./shoot.mjs');
  await screenshotAll(selected.map((s) => ({ key: s.key, htmlPath: path.join(outDir, `${s.key}.html`), width: s.width, height: s.height })));
}
