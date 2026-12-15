// Builds preview/index.html — the clickable gallery of all 60 screens,
// grouped by Figma page. Run: node scripts/build-gallery.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..');
const tsv = fs.readFileSync(path.join(repo, 'preview/html/index.tsv'), 'utf8').trim().split('\n');

const PAGE_NAMES = {
  '00': '00 — Design System',
  '01': '01 — Public Website',
  '02': '02 — Student Application',
  '03': '03 — Scholarship Details',
  '04': '04 — Student Dashboard',
  '05': '05 — Admin Dashboard',
  '06': '06 — Responsive Designs',
  '07': '07 — Interactive Prototype',
};
const PAGE_NOTES = {
  '00': 'الأساسيات · ٣٧ مجموعة مكوّنات · ٢٤٠ أيقونة',
  '01': 'الموقع العام — الصفحة الرئيسية',
  '02': 'المصادقة · الإعداد (١٠ خطوات) · الاستكشاف · التوصيات · المحفوظة · الملف',
  '03': 'تفاصيل المنحة — عامة وللطالب المسجّل',
  '04': 'لوحة تحكم الطالب',
  '05': 'لوحة الإدارة — ٩ شاشات',
  '06': 'تخطيطات ١٢٨٠ / ٧٦٨ / ٣٩٠ وإعادة التصميم',
  '07': 'النماذج التفاعلية المربوطة',
};

const rows = tsv.map((l) => {
  const [key, title, size, page] = l.split('\t');
  const w = Number((size || '1440').split('x')[0]);
  return { key, title, w, page };
});

const groups = new Map();
for (const r of rows) {
  if (!groups.has(r.page)) groups.set(r.page, []);
  groups.get(r.page).push(r);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cards = [...groups.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([page, items]) => `
  <section class="group" id="p${page}">
    <div class="ghead">
      <div>
        <h2>${esc(PAGE_NAMES[page] ?? page)}</h2>
        <p>${esc(PAGE_NOTES[page] ?? '')}</p>
      </div>
      <span class="count">${items.length}</span>
    </div>
    <div class="grid">
      ${items.map((it) => `
      <button class="card" data-key="${esc(it.key)}" data-w="${it.w}" data-title="${esc(it.title)}" type="button">
        <div class="thumb" style="--ar:${it.w}">
          <img loading="lazy" src="/png/${esc(it.key)}.png" alt="${esc(it.title)}" />
        </div>
        <div class="cinfo">
          <span class="key">${esc(it.key)}</span>
          <span class="ttl">${esc(it.title)}</span>
          <span class="meta"><b>${it.w}px</b> · HTML</span>
        </div>
      </button>`).join('')}
    </div>
  </section>`).join('\n');

const navLinks = [...groups.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([page, items]) =>
  `<a href="#p${page}" class="navchip"><b>${page}</b><span>${items.length}</span></a>`).join('');

const html = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MASAR — معاينة الشاشات (60 شاشة)</title>
<style>
  @font-face{font-family:'IBM Plex Sans Arabic';font-weight:400;src:url('/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2') format('woff2');}
  @font-face{font-family:'IBM Plex Sans Arabic';font-weight:500;src:url('/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2') format('woff2');}
  @font-face{font-family:'IBM Plex Sans Arabic';font-weight:600;src:url('/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2') format('woff2');}
  @font-face{font-family:'IBM Plex Sans Arabic';font-weight:700;src:url('/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2') format('woff2');}
  @font-face{font-family:'Inter';font-weight:400;src:url('/fonts/inter-latin-400-normal.woff2') format('woff2');}
  @font-face{font-family:'Inter';font-weight:500;src:url('/fonts/inter-latin-500-normal.woff2') format('woff2');}
  @font-face{font-family:'Inter';font-weight:600;src:url('/fonts/inter-latin-600-normal.woff2') format('woff2');}
  @font-face{font-family:'Inter';font-weight:700;src:url('/fonts/inter-latin-700-normal.woff2') format('woff2');}
  :root { --navy:#142D46; --navy2:#203F5B; --green:#26745E; --mint:#EAF3EF; --bg:#F6F8FA; --surface:#fff; --text:#243648; --text2:#788796; --border:#E4EAF0; --warn:#B9823E; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; scroll-padding-top: 72px; }
  body { font-family: 'IBM Plex Sans Arabic', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
  header.top { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,.94); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border); }
  .topin { max-width: 1280px; margin: 0 auto; padding: 12px 24px; display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
  .logo { display: flex; align-items: center; gap: 12px; }
  .mark { width: 40px; height: 40px; border-radius: 10px; background: var(--navy); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 15px; letter-spacing: -0.02em; }
  .brand { display: flex; flex-direction: column; line-height: 1.15; }
  .brand b { font-size: 17px; color: var(--navy); font-weight: 700; }
  .brand span { font-size: 10px; letter-spacing: .16em; color: var(--text2); font-weight: 600; }
  .nav { display: flex; gap: 6px; flex-wrap: wrap; margin-inline-start: auto; }
  .navchip { display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); text-decoration: none; color: var(--text); font-size: 12px; font-weight: 600; }
  .navchip:hover { border-color: var(--navy); color: var(--navy); }
  .navchip b { color: var(--navy); font-variant-numeric: tabular-nums; }
  .navchip span { color: var(--text2); font-weight: 500; font-size: 11px; }
  .hero { max-width: 1280px; margin: 0 auto; padding: 36px 24px 8px; }
  .hero h1 { font-size: 30px; font-weight: 700; color: var(--navy); line-height: 1.35; }
  .hero p { color: var(--text2); max-width: 720px; margin-top: 6px; font-size: 15px; }
  .stats { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }
  .stat { padding: 8px 14px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); font-size: 13px; color: var(--text2); }
  .stat b { color: var(--navy); font-weight: 700; }
  main { max-width: 1280px; margin: 0 auto; padding: 20px 24px 96px; }
  .group { margin-top: 40px; }
  .ghead { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 16px; }
  .ghead h2 { font-size: 20px; color: var(--navy); font-weight: 700; line-height: 1.4; }
  .ghead p { color: var(--text2); font-size: 13px; margin-top: 2px; }
  .count { min-width: 34px; height: 30px; padding: 0 10px; border-radius: 999px; background: var(--mint); color: var(--green); font-weight: 700; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; }
  .card { text-align: start; font: inherit; color: inherit; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; transition: box-shadow .15s, border-color .15s, transform .15s; padding: 0; }
  .card:hover { border-color: var(--navy2); box-shadow: 0 10px 28px rgba(20,45,70,.12); transform: translateY(-2px); }
  .card:focus-visible { outline: 2px solid var(--green); outline-offset: 2px; }
  .thumb { position: relative; background: #e9eef3; aspect-ratio: 16/10; overflow: hidden; }
  .thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top right; }
  .thumb[data-tall] img { object-position: top right; }
  .thumb::after { content: attr(data-w); position: absolute; inset-inline-start: 8px; bottom: 8px; background: rgba(20,45,70,.82); color: #fff; font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 999px; }
  .cinfo { padding: 10px 14px 12px; display: flex; flex-direction: column; gap: 1px; }
  .key { font-size: 11px; color: var(--text2); letter-spacing: .02em; direction: ltr; text-align: right; font-weight: 600; }
  .ttl { font-size: 13.5px; font-weight: 600; color: var(--navy); line-height: 1.55; }
  .meta { font-size: 11px; color: var(--text2); }
  .meta b { color: var(--green); font-weight: 600; }
  /* viewer */
  #viewer { position: fixed; inset: 0; z-index: 100; display: none; }
  #viewer.open { display: block; }
  .vback { position: absolute; inset: 0; background: rgba(15,28,42,.55); }
  .vpanel { position: absolute; inset: 24px; max-width: 1480px; margin: 0 auto; background: var(--surface); border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 30px 90px rgba(0,0,0,.35); }
  .vbar { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-bottom: 1px solid var(--border); flex-wrap: wrap; }
  .vbar .vt { font-weight: 700; color: var(--navy); font-size: 14px; }
  .vbar .vk { font-size: 11px; color: var(--text2); direction: ltr; }
  .vbar .sp { flex: 1; }
  .vbtn { height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; color: var(--text); display: inline-flex; align-items: center; gap: 6px; text-decoration: none; }
  .vbtn:hover { border-color: var(--navy); color: var(--navy); }
  .vbtn.primary { background: var(--navy); color: #fff; border-color: var(--navy); }
  .vbtn.primary:hover { background: var(--navy2); }
  .vbtn.on { background: var(--mint); border-color: var(--green); color: var(--green); }
  .vbody { flex: 1; background: #e9eef3; overflow: auto; padding: 16px; }
  .vbody iframe { border: 0; background: #fff; border-radius: 8px; box-shadow: 0 6px 24px rgba(20,45,70,.12); display: block; margin: 0 auto; }
  .vhint { font-size: 11px; color: var(--text2); }
  @media (max-width: 720px) { .vpanel { inset: 8px; } .nav { display: none; } }
</style></head>
<body>
  <header class="top">
    <div class="topin">
      <div class="logo"><div class="mark">M</div><div class="brand"><b>مسار · MASAR</b><span>DESIGN PREVIEW</span></div></div>
      <nav class="nav">${navLinks}</nav>
    </div>
  </header>
  <div class="hero">
    <h1>معاينة الشاشات — نظام تصميم وتطبيقات مسار</h1>
    <p>اضغط أي بطاقة لعرض الشاشة بالمقاس الكامل داخل عارض تفاعلي. كل الشاشات هنا مُصيَّرة من نفس تعريفات VNode التي تُبنى منها صفحات Figma الثماني.</p>
    <div class="stats">
      <span class="stat"><b>${rows.length}</b> شاشة</span>
      <span class="stat"><b>8</b> صفحات</span>
      <span class="stat"><b>37</b> مجموعة مكوّنات</span>
      <span class="stat"><b>240</b> أيقونة Lucide</span>
      <span class="stat">RTL · عربي أولًا</span>
    </div>
  </div>
  <main>${cards}</main>

  <div id="viewer" aria-hidden="true">
    <div class="vback" data-close></div>
    <div class="vpanel" role="dialog" aria-modal="true" aria-label="عارض الشاشة">
      <div class="vbar">
        <span class="vt" id="vtitle"></span><span class="vk" id="vkey"></span>
        <span class="sp"></span>
        <button class="vbtn" id="vfit" type="button">ملء العرض</button>
        <button class="vbtn" id="vact" type="button">الحجم الأصلي</button>
        <a class="vbtn primary" id="vraw" target="_blank" rel="noopener">فتح في تبويب جديد ↗</a>
        <button class="vbtn" data-close type="button">إغلاق ✕</button>
      </div>
      <div class="vbody"><iframe id="vframe" title="screen preview"></iframe></div>
    </div>
  </div>

<script>
  const viewer = document.getElementById('viewer');
  const frame = document.getElementById('vframe');
  const vtitle = document.getElementById('vtitle');
  const vkey = document.getElementById('vkey');
  const vraw = document.getElementById('vraw');
  const btnFit = document.getElementById('vfit');
  const btnAct = document.getElementById('vact');
  const vbody = document.querySelector('.vbody');
  let cur = null, fit = true;

  function sizeFrame() {
    if (!cur) return;
    const w = cur.w;
    if (fit) {
      const avail = vbody.clientWidth - 32;
      const s = Math.min(1, avail / w);
      frame.style.width = w + 'px';
      frame.style.height = Math.max(300, Math.round(cur.h * s)) + 'px';
      frame.style.transform = 'scale(' + s + ')';
      frame.style.transformOrigin = 'top right';
    } else {
      frame.style.width = w + 'px';
      frame.style.height = cur.h + 'px';
      frame.style.transform = 'none';
    }
  }

  function openCard(key, title, w) {
    cur = { key, title, w, h: 900 };
    vtitle.textContent = title;
    vkey.textContent = key + ' · ' + w + 'px';
    vraw.href = '/s/' + key;
    frame.src = '/s/' + key;
    frame.style.width = w + 'px';
    frame.onload = () => {
      try {
        const d = frame.contentDocument;
        cur.h = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight);
      } catch (e) {}
      sizeFrame();
    };
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    sizeFrame();
  }
  function closeViewer() {
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    frame.src = 'about:blank';
    cur = null;
  }
  document.querySelectorAll('.card').forEach((c) => c.addEventListener('click', () => openCard(c.dataset.key, c.dataset.title, Number(c.dataset.w))));
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeViewer));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeViewer(); });
  btnFit.addEventListener('click', () => { fit = true; btnFit.classList.add('on'); btnAct.classList.remove('on'); sizeFrame(); });
  btnAct.addEventListener('click', () => { fit = false; btnAct.classList.add('on'); btnFit.classList.remove('on'); sizeFrame(); });
  btnFit.classList.add('on');
  window.addEventListener('resize', sizeFrame);
</script>
</body></html>`;

fs.writeFileSync(path.join(repo, 'preview/index.html'), html);
console.log('[gallery] preview/index.html ·', rows.length, 'screens');
