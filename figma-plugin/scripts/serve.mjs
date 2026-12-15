// Static preview server (binds 0.0.0.0 so it works behind the sandbox preview proxy).
//   /                → preview/index.html      (gallery of all screens)
//   /s/<key>         → preview/html/<key>.html (a single screen, full size)
//   /png/<key>.png   → preview/png/<key>.png   (thumbnail for the gallery)
//   /fonts/*.woff2   → preview/html/fonts/*.woff2
// Run: node scripts/serve.mjs [port]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..');
const PREVIEW = path.join(repo, 'preview');
const PORT = Number(process.argv[2] || process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2',
  '.tsv': 'text/plain; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
};

function send(res, code, file) {
  const ext = path.extname(file).toLowerCase();
  res.writeHead(code, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let p = decodeURIComponent(url.pathname);
  const safe = (base, rel) => {
    const f = path.resolve(base, '.' + rel);
    return f.startsWith(base) ? f : null;
  };

  try {
    if (p === '/' || p === '/index.html') return send(res, 200, path.join(PREVIEW, 'index.html'));
    if (p.startsWith('/s/')) {
      const key = p.slice(3).replace(/[^a-z0-9-_]/gi, '');
      const f = path.join(PREVIEW, 'html', key + '.html');
      if (fs.existsSync(f)) return send(res, 200, f);
      res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('screen not found: ' + key);
    }
    if (p.startsWith('/png/')) {
      const f = safe(path.join(PREVIEW, 'png'), p.slice(4));
      if (f && fs.existsSync(f)) return send(res, 200, f);
    }
    if (p.startsWith('/fonts/')) {
      const f = safe(path.join(PREVIEW, 'html', 'fonts'), p.slice(6));
      if (f && fs.existsSync(f)) return send(res, 200, f);
    }
    if (p === '/index.tsv') return send(res, 200, path.join(PREVIEW, 'html', 'index.tsv'));
    if (p === '/health') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }

    // any other preview/html file (e.g. /html/foo.html)
    const alt = safe(PREVIEW, p);
    if (alt && fs.existsSync(alt) && fs.statSync(alt).isFile()) return send(res, 200, alt);

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found: ' + p);
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Error: ' + String(e));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[preview] MASAR gallery → http://0.0.0.0:${PORT}/  (preview dir: ${PREVIEW})`);
});
