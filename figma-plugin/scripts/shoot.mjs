// Playwright screenshotter (uses @sparticuz/chromium installed in /home/user/tools)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repo = path.resolve(root, '..');

export async function screenshotAll(items, opts = {}) {
  const require = createRequire('/home/user/tools/');
  const chromium = require('@sparticuz/chromium');
  const { chromium: pw } = require('playwright-core');
  const exe = await chromium.executablePath();
  const browser = await pw.launch({
    executablePath: exe,
    args: [...chromium.args, '--allow-file-access-from-files', '--font-render-hinting=none'],
    headless: true,
  });
  const outDir = path.join(repo, 'preview/png');
  fs.mkdirSync(outDir, { recursive: true });
  const fullPage = !opts.clip;
  for (const it of items) {
    const ctx = await browser.newContext({ viewport: { width: it.width, height: Math.min(it.height || 900, 1400) }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(it.htmlPath).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    const height = await page.evaluate(() => document.body.scrollHeight);
    if (fullPage) await page.setViewportSize({ width: it.width, height: Math.max(400, Math.min(height, 16000)) });
    await page.waitForTimeout(60);
    const out = path.join(outDir, `${it.key}.png`);
    await page.screenshot({ path: out, fullPage: opts.fullPage ?? false, clip: opts.clip });
    console.log(`  shot ${it.key} ${it.width}x${height}`);
    await ctx.close();
  }
  await browser.close();
}
