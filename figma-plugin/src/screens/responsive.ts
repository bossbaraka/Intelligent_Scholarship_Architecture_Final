// ─────────────────────────────────────────────────────────────────────────────
// 06 — Responsive Designs
// 1440 · 1280 · 768 · 390 — redesigned layouts (not shrunk). RTL consistent.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, ring, type VNode } from '../core/vdom';
import type { ScreenDef } from './index';
import { W, keyValue } from './kit';
import { SCHOLARSHIPS, FEATURED, HOW_IT_WORKS, RECOMMEND } from '../core/data';

// ── breakpoint board ─────────────────────────────────────────────────────────

function bpCard(name: string, w: number, cols: number, gutter: number, margin: number, note: string, roles: string[]): VNode {
  const inner = w - margin * 2;
  return col({ w: 'fill', h: 'hug', p: 20, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 12 }, [
    row({ w: 'fill', align: 'center', justify: 'between' }, [
      text(name, { role: 'h3', color: 'navy/900' }),
      inst('Badge', { Tone: 'Navy', Size: 'SM', Label: `${w}px`, Dot: 'false' }),
    ]),
    // schematic
    row({ w: 'fill', h: 64, radius: 'sm', bg: 'bg', border: { color: 'border', w: 1 }, ps: margin, pe: margin, pt: 10, pb: 10, gap: gutter, align: 'stretch' }, Array.from({ length: cols }, () => box({ w: 1, growRatio: 1, h: 'fill', radius: 'xs', bg: 'navy/100' }))),
    row({ w: 'fill', gap: 16, wrap: true }, [
      keyValue('الحاوية', `${inner}px`, { grow: true }),
      keyValue('الأعمدة', String(cols), { grow: true }),
      keyValue('الفجوة', `${gutter}px`, { grow: true }),
      keyValue('الهوامش', `${margin}px`, { grow: true }),
    ]),
    text(note, { role: 'body-sm', color: 'text-2', size: 13, line: 20 }),
    row({ gap: 6, wrap: true }, roles.map((r) => inst('Badge', { Tone: 'Neutral', Size: 'SM', Label: r, Dot: 'false' }))),
  ]);
}

export function responsiveBoard(): VNode {
  return col({ name: '06 — Responsive · Breakpoints & rules', w: W.desktop, h: 'hug', bg: 'bg', p: 80, gap: 32 }, [
    col({ gap: 8 }, [
      text('التصميم المتجاوب — نقاط التوقف والقواعد', { role: 'h1', color: 'navy/900' }),
      text('أربعة تخطيطات مُعاد تصميمها لكل مقاس: 1440 سطح المكتب، 1280 اللابتوب، 768 الجهاز اللوحي، 390 الجوال. لا نكتفي بتصغير التخطيط — نغيّر البنية والتنقل والأولوية لكل سياق.', { role: 'body-lg', color: 'text-2', w: 900 }),
    ]),
    row({ w: 'fill', gap: 16, align: 'stretch', cols: 4 }, [
      bpCard('Desktop', 1440, 12, 24, 80, 'التخطيط المرجعي: شريط جانبي ثابت 264px للطالب، أعمدة محتوى 12، جدول إداري كامل.', ['شريط جانبي دائم', 'بطاقات 3 أعمدة', 'جدول كامل']),
      bpCard('Laptop', 1280, 12, 20, 56, 'هوامش أقل وشريط جانبي 232px، شبكة منح عمودان + لوحة فلاتر مضغوطة.', ['شريط جانبي 232px', 'بطاقات عمودان', 'فلاتر جانبية']),
      bpCard('Tablet', 768, 8, 16, 32, 'الشريط الجانبي يتحول إلى شريط علوي + درج، البطاقات عمودان، الجداول تتحول إلى بطاقات صفية.', ['شريط جانبي → درج', 'بطاقات عمودان', 'جدول → بطاقات']),
      bpCard('Mobile', 390, 4, 12, 16, 'تنقل سفلي بأربعة تبويبات، فلاتر في لوحة سفلية، خطوات النماذج عمودية، بطاقات بملء العرض.', ['تنقل سفلي', 'لوحة فلاتر سفلية', 'خطوة واحدة لكل شاشة']),
    ]),
    row({ w: 'fill', gap: 16, align: 'start' }, [
      col({ w: 'fill', grow: true, p: 20, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10 }, [
        row({ gap: 8, align: 'center' }, [icon('book-open', { size: 18, color: 'navy/800' }), text('قواعد الطباعة المتجاوبة', { role: 'h4', color: 'navy/900' })]),
        ...['1440: Display 48 · H1 28 · Body 16', '1280: Display 40 · H1 26 · Body 15', '768: Display 32 · H1 24 · Body 15', '390: Display 26 · H1 22 · Body 15', 'لا يقل حجم نص المتن عن 15px على الجوال'].map((t) => row({ gap: 8 }, [icon('check', { size: 14, color: 'green/600' }), text(t, { role: 'body-sm', color: 'text-2', size: 13, line: 20, script: 'en', align: 'start' })])),
      ]),
      col({ w: 'fill', grow: true, p: 20, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10 }, [
        row({ gap: 8, align: 'center' }, [icon('mouse-pointer-click', { size: 18, color: 'navy/800' }), text('قواعد اللمس والوصول', { role: 'h4', color: 'navy/900' })]),
        ...['أهداف اللمس لا تقل عن 44×44px على الجوال', 'تباعد 8px بين العناصر القابلة للنقر', 'تركيز لوحة مفاتيح مرئي على كل مقاس', 'اتجاه RTL ثابت في كل التخطيطات — لا انعكاس يدوي'].map((t) => row({ gap: 8 }, [icon('check', { size: 14, color: 'green/600' }), text(t, { role: 'body-sm', color: 'text-2', size: 13, line: 20 })])),
      ]),
    ]),
  ]);
}

// ── shared mobile pieces ─────────────────────────────────────────────────────

function tabBar(active: string): VNode {
  const tabs = [
    { ico: 'house', l: 'الرئيسية' },
    { ico: 'compass', l: 'استكشف' },
    { ico: 'bookmark', l: 'المحفوظة' },
    { ico: 'user-round', l: 'ملفي' },
  ];
  return row({ w: 'fill', h: 68, bg: 'surface', border: { color: 'border', w: 1, side: 'top' }, align: 'center', justify: 'between', ps: 8, pe: 8, pt: 6, pb: 10 }, tabs.map((t) => {
    const on = t.l === active;
    return col({ w: 1, growRatio: 1, h: 'hug', align: 'center', gap: 3 }, [
      row({ w: 52, h: 30, radius: 'full', bg: on ? 'navy/50' : undefined, align: 'center', justify: 'center' }, [icon(t.ico, { size: 20, color: on ? 'navy/900' : 'text-muted' })]),
      text(t.l, { role: 'meta', color: on ? 'navy/900' : 'text-muted', weight: on ? 600 : 400, size: 11, line: 14 }),
    ]);
  }));
}

function mobileTopBar(title: string, opts: { back?: boolean; action?: string; logo?: boolean } = {}): VNode {
  return row({ w: 'fill', h: 56, bg: 'surface', ps: 16, pe: 16, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
    row({ gap: 10, align: 'center' }, [
      opts.back ? row({ w: 36, h: 36, radius: 'md', align: 'center', justify: 'center' }, [icon('chevron-right', { size: 20, color: 'navy/900' })]) : frame({ hidden: true }),
      opts.logo ? inst('LogoBlock') : text(title, { role: 'h5', color: 'navy/900', weight: 600, size: 17, line: 24 }),
    ]),
    row({ gap: 4, align: 'center' }, [
      opts.action ? text(opts.action, { role: 'label', color: 'navy/800', weight: 600, size: 13 }) : frame({ hidden: true }),
      row({ w: 36, h: 36, radius: 'md', align: 'center', justify: 'center' }, [icon(opts.logo ? 'menu' : 'bell', { size: 20, color: 'navy/900' })]),
    ]),
  ]);
}

function mobileChipRow(items: string[], selected = 0): VNode {
  return row({ w: 'fill', h: 'hug', gap: 8, align: 'center', ps: 16, pe: 16, pt: 8, pb: 8 }, items.map((it, i) =>
    row({ w: 'hug', h: 34, ps: 12, pe: 12, radius: 'full', bg: i === selected ? 'navy/900' : 'surface', border: i === selected ? undefined : { color: 'border', w: 1 }, align: 'center' }, [
      text(it, { role: 'label-sm', color: i === selected ? 'text-on-navy' : 'text-2', weight: 500, size: 13 }),
    ]),
  ));
}

function phoneFrame(name: string, children: VNode[]): VNode {
  return col({ name, w: 390, h: 'hug', bg: 'bg', gap: 0 }, children);
}

// ── 390 · Public home (mobile) ───────────────────────────────────────────────

export function mobileHome(): VNode {
  const card = (s: typeof SCHOLARSHIPS[number]) =>
    col({ w: 'fill', h: 'hug', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' }),
        row({ gap: 4, align: 'center' }, [icon('map-pin', { size: 13, color: 'text-muted' }), text(s.country, { role: 'meta', color: 'text-muted', size: 12 })]),
      ]),
      text(s.title, { role: 'h5', color: 'navy/900', weight: 600, size: 15, line: 24 }),
      text(s.provider, { role: 'body-sm', color: 'text-2', size: 12, line: 18, truncate: true }),
      row({ w: 'fill', align: 'center', justify: 'between', pt: 2 }, [
        row({ gap: 5, align: 'center' }, [icon('calendar-clock', { size: 14, color: 'warning/600' }), text(`${s.deadline} · ${s.daysLeft} يومًا`, { role: 'meta', color: 'text-2', size: 12 })]),
        row({ gap: 4, align: 'center', h: 24, ps: 8, pe: 8, radius: 'full', bg: 'green/50' }, [text(`${s.match}%`, { role: 'label-sm', color: 'green/700', weight: 700, size: 12, script: 'en' })]),
      ]),
    ]);
  return phoneFrame('Mobile 390 · Homepage', [
    row({ w: 'fill', h: 30, bg: 'navy/900', ps: 16, pe: 16, align: 'center', justify: 'between' }, [
      text('منصة فلسطينية مستقلة', { role: 'meta', color: 'text-on-navy-2', size: 11, line: 14 }),
      text('العربية', { role: 'meta', color: 'text-on-navy', weight: 600, size: 11, line: 14 }),
    ]),
    mobileTopBar('', { logo: true }),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 20, pb: 8, gap: 14 }, [
      row({ gap: 6, align: 'center' }, [inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'منصة موثّقة', Dot: 'true' })]),
      text('فرصتك التعليمية تبدأ من هنا', { role: 'display-xl', color: 'navy/900', size: 30, line: 44 }),
      text('اكتشف المنح الدراسية المناسبة لمؤهلاتك، وتابع فرصك التعليمية من منصة واحدة موثوقة.', { role: 'body', color: 'text-2', size: 14, line: 24 }),
    ]),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, gap: 10, pt: 4 }, [
      row({ w: 'fill', h: 48, ps: 14, pe: 14, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', gap: 8 }, [
        icon('search', { size: 18, color: 'text-muted' }),
        text('ابحث عن منحة أو تخصص أو دولة…', { role: 'body-sm', color: 'text-muted', size: 14, line: 20 }),
      ]),
      inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'استكشف المنح', 'Leading icon': 'true', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
      inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
    ]),
    // stats strip (2×2)
    row({ w: 'fill', gap: 10, ps: 16, pe: 16, pt: 20, pb: 4, wrap: true }, [
      ...([{ v: '1,284', l: 'منحة موثّقة', i: 'badge-check' }, { v: '18', l: 'دولة', i: 'globe' }, { v: '4', l: 'مستويات', i: 'graduation-cap' }, { v: '100%', l: 'مراجعة يدوية', i: 'shield-check' }]).map((st) =>
        col({ w: 1, h: 'hug', growRatio: 1, p: 12, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 2 }, [
          icon(st.i, { size: 16, color: 'green/700' }),
          text(st.v, { role: 'label', color: 'navy/900', weight: 700, size: 18, line: 24, script: 'en' }),
          text(st.l, { role: 'meta', color: 'text-muted', size: 11, line: 15 }),
        ]),
      ),
    ]),
    col({ w: 'fill', h: 'hug', pt: 20, pb: 8, gap: 12 }, [
      row({ w: 'fill', ps: 16, pe: 16, align: 'center', justify: 'between' }, [
        text('فرص مختارة بعناية', { role: 'h4', color: 'navy/900' }),
        text('عرض الكل', { role: 'label-sm', color: 'navy/800', weight: 600 }),
      ]),
      col({ w: 'fill', gap: 12, ps: 16, pe: 16, h: 'hug' }, FEATURED.slice(0, 2).map(card)),
    ]),
    col({ w: 'fill', h: 'hug', pt: 16, pb: 20, ps: 16, pe: 16, gap: 12 }, [
      text('كيف تعمل المنصة', { role: 'h4', color: 'navy/900' }),
      ...HOW_IT_WORKS.slice(0, 3).map((s, i) => row({ w: 'fill', gap: 12, align: 'start' }, [
        row({ w: 32, h: 32, radius: 'full', bg: i === 0 ? 'navy/900' : 'navy/50', align: 'center', justify: 'center' }, [text(String(i + 1), { role: 'label', color: i === 0 ? 'text-on-navy' : 'navy/800', weight: 700, script: 'en' })]),
        col({ gap: 2, w: 'fill', grow: true }, [text(s.title, { role: 'label', color: 'navy/900', weight: 600, size: 14, line: 22 }), text(s.desc, { role: 'body-sm', color: 'text-2', size: 12, line: 20 })]),
      ])),
    ]),
    col({ w: 'fill', h: 'hug', bg: 'navy/900', p: 20, gap: 12, align: 'center' }, [
      text('ابدأ بخطوة واحدة', { role: 'h3', color: 'text-on-navy', align: 'center' }),
      text('أنشئ ملفك الأكاديمي المجاني واحصل على توصيات مخصصة.', { role: 'body-sm', color: 'text-on-navy-2', size: 13, line: 20, align: 'center' }),
      inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
    ]),
    col({ w: 'fill', h: 'hug', p: 16, gap: 6, bg: 'surface', border: { color: 'border', w: 1, side: 'top' } }, [
      row({ gap: 8, align: 'center' }, [inst('LogoBlock')]),
      text('© 2026 مسار — منصة معلوماتية مستقلة. جميع المنح تُقدَّم عبر مصادرها الرسمية.', { role: 'meta', color: 'text-muted', size: 11, line: 18 }),
    ]),
  ]);
}

// ── 390 · Scholarship explorer (mobile) ─────────────────────────────────────

export function mobileExplorer(): VNode {
  const card = (s: typeof SCHOLARSHIPS[number], i: number) =>
    col({ w: 'fill', h: 'hug', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10 }, [
      row({ w: 'fill', gap: 10, align: 'start', justify: 'between' }, [
        row({ w: 48, h: 48, radius: 'md', bg: 'green/50', align: 'center', justify: 'center', gap: 0 }, [
          text(String(s.match ?? 90), { role: 'kpi-sm', color: 'green/700', size: 17, line: 20, script: 'en' }),
          text('%', { role: 'meta', color: 'green/700', size: 9, line: 10, script: 'en' }),
        ]),
        col({ gap: 4, w: 'fill', grow: true }, [
          text(s.title, { role: 'h5', color: 'navy/900', weight: 600, size: 14, line: 22 }),
          text(`${s.country} · ${s.university}`, { role: 'meta', color: 'text-muted', size: 12, line: 18, truncate: true }),
        ]),
        row({ w: 32, h: 32, radius: 'full', bg: 'bg', align: 'center', justify: 'center' }, [icon(i === 0 ? 'bookmark-check' : 'bookmark', { size: 16, color: i === 0 ? 'green/700' : 'text-2' })]),
      ]),
      row({ w: 'fill', gap: 6, wrap: true }, [
        inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' }),
        inst('Badge', { Tone: 'Navy', Size: 'SM', Label: s.levels[0], Dot: 'false' }),
        inst('Badge', { Tone: 'Neutral', Size: 'SM', Label: s.funding, Dot: 'false' }),
      ]),
      row({ w: 'fill', align: 'center', justify: 'between', pt: 4, border: { color: 'border', w: 1, side: 'top' } }, [
        row({ gap: 5, align: 'center', pt: 8 }, [icon('calendar-clock', { size: 14, color: 'warning/600' }), text(`${s.deadline} · ${s.daysLeft} يومًا`, { role: 'label-sm', color: 'text-2', size: 12 })]),
        row({ pt: 8 }, [text('التفاصيل', { role: 'label-sm', color: 'navy/800', weight: 600 })]),
      ]),
    ]);
  return phoneFrame('Mobile 390 · Scholarship Explorer', [
    mobileTopBar('استكشاف المنح'),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 12, pb: 8, gap: 10 }, [
      row({ w: 'fill', h: 44, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', gap: 8 }, [
        icon('search', { size: 17, color: 'text-muted' }),
        text('ابحث بالاسم أو الدولة أو التخصص…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 }),
      ]),
      row({ w: 'fill', gap: 8, align: 'center' }, [
        row({ w: 'fill', grow: true, h: 38, ps: 10, pe: 10, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'between' }, [row({ gap: 6, align: 'center' }, [icon('sliders-horizontal', { size: 15, color: 'navy/800' }), text('الفلاتر', { role: 'label-sm', color: 'navy/900', weight: 600, size: 13 })]), row({ w: 18, h: 18, radius: 'full', bg: 'navy/900', align: 'center', justify: 'center' }, [text('3', { role: 'meta', color: 'text-on-navy', size: 10, line: 12, weight: 700, script: 'en' })])]),
        row({ w: 'fill', grow: true, h: 38, ps: 10, pe: 10, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'between' }, [text('الأكثر توافقًا', { role: 'label-sm', color: 'text', size: 13 }), icon('chevron-down', { size: 15, color: 'text-muted' })]),
      ]),
    ]),
    mobileChipRow(['الكل', 'تركيا', 'ممولة كليًا', 'ماجستير'], 1),
    row({ w: 'fill', ps: 16, pe: 16, pt: 8, pb: 8, align: 'center', justify: 'between' }, [
      text('66 منحة مطابقة', { role: 'label', color: 'navy/900', weight: 600, size: 14 }),
      row({ gap: 4, align: 'center' }, [icon('arrow-down-wide-narrow', { size: 14, color: 'text-muted' }), text('الأعلى توافقًا', { role: 'meta', color: 'text-muted', size: 12 })]),
    ]),
    col({ w: 'fill', gap: 12, ps: 16, pe: 16, pb: 16, h: 'hug' }, [SCHOLARSHIPS[0], SCHOLARSHIPS[1], SCHOLARSHIPS[3]].map(card)),
    tabBar('استكشف'),
  ]);
}

// ── 390 · Scholarship details (mobile) ──────────────────────────────────────

export function mobileDetails(): VNode {
  return phoneFrame('Mobile 390 · Scholarship Details', [
    mobileTopBar('', { back: true }),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 14, pb: 16, gap: 10 }, [
      row({ gap: 6, wrap: true }, [
        inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'true' }),
        inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'ممولة كليًا', Dot: 'false' }),
      ]),
      text(SCHOLARSHIPS[0].title, { role: 'h2', color: 'navy/900' }),
      text(SCHOLARSHIPS[0].provider, { role: 'body-sm', color: 'text-2', size: 13, line: 22 }),
      row({ gap: 12, wrap: true, pt: 2 }, [
        row({ gap: 5, align: 'center' }, [icon('map-pin', { size: 14, color: 'text-muted' }), text('تركيا', { role: 'meta', color: 'text', size: 12, weight: 500 })]),
        row({ gap: 5, align: 'center' }, [icon('graduation-cap', { size: 14, color: 'text-muted' }), text('ماجستير، دكتوراه', { role: 'meta', color: 'text', size: 12, weight: 500 })]),
        row({ gap: 5, align: 'center' }, [icon('languages', { size: 14, color: 'text-muted' }), text('TR / EN', { role: 'meta', color: 'text', size: 12, weight: 500, script: 'en' })]),
      ]),
    ]),
    // deadline block
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, gap: 10 }, [
      row({ w: 'fill', p: 14, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'between' }, [
        col({ gap: 1 }, [text('الموعد النهائي', { role: 'meta', color: 'text-muted', size: 11 }), text('20 يناير 2027', { role: 'h5', color: 'navy/900', weight: 600, size: 15 })]),
        row({ h: 28, ps: 10, pe: 10, radius: 'full', bg: 'warning/50', align: 'center', justify: 'center' }, [text('باقي 36 يومًا', { role: 'label-sm', color: 'warning/700', weight: 600, size: 12 })]),
      ]),
    ]),
    // segmented tabs
    row({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 10, pb: 10, gap: 8, align: 'center', border: { color: 'border', w: 1, side: 'bottom' } }, [
      ...['نظرة عامة', 'التمويل', 'الأهلية', 'المستندات'].map((t, i) => row({ w: 'hug', h: 32, ps: 12, pe: 12, radius: 'full', bg: i === 0 ? 'navy/900' : 'surface', border: i === 0 ? undefined : { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [text(t, { role: 'label-sm', color: i === 0 ? 'text-on-navy' : 'text-2', weight: 600, size: 12 })])),
    ]),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 14, gap: 12 }, [
      text('نظرة عامة', { role: 'h5', color: 'navy/900', weight: 600, size: 16, line: 24 }),
      text('برنامج تمويل حكومي شامل للطلاب الدوليين يغطي الرسوم الدراسية وبدل المعيشة والتأمين الصحي ودورة اللغة التركية.', { role: 'body-sm', color: 'text', size: 13, line: 24 }),
      row({ w: 'fill', gap: 10 }, [
        col({ w: 'fill', grow: true, p: 12, radius: 'md', bg: 'bg', gap: 2 }, [text('مدة التمويل', { role: 'meta', color: 'text-muted', size: 11 }), text('حتى 4 سنوات', { role: 'label', color: 'navy/900', weight: 600, size: 13 })]),
        col({ w: 'fill', grow: true, p: 12, radius: 'md', bg: 'bg', gap: 2 }, [text('اللغة', { role: 'meta', color: 'text-muted', size: 11 }), text('التركية أو الإنجليزية', { role: 'label', color: 'navy/900', weight: 600, size: 13 })]),
      ]),
      text('التمويل والتغطية المالية', { role: 'h5', color: 'navy/900', weight: 600, size: 16, line: 24 }),
      ...['الرسوم الدراسية كاملة', 'بدل شهري', 'تأمين صحي شامل', 'تذاكر السفر', 'دورة اللغة التركية'].map((c) => row({ w: 'fill', gap: 8, align: 'center' }, [
        icon('circle-check', { size: 16, color: 'green/600' }),
        text(c, { role: 'body-sm', color: 'text', size: 13, line: 22, w: 'fill', grow: true }),
      ])),
    ]),
    spacer(true),
    // sticky bottom action bar
    row({ w: 'fill', h: 72, bg: 'surface', ps: 16, pe: 16, gap: 10, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
      row({ w: 48, h: 48, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('bookmark', { size: 20, color: 'navy/800' })]),
      inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'التقديم عبر المصدر الرسمي', 'Trailing icon': 'false' }, undefined, { w: 'fill', grow: true, h: 48 }),
    ]),
  ]);
}

// ── 390 · Student dashboard (mobile) ────────────────────────────────────────

export function mobileDashboard(): VNode {
  return phoneFrame('Mobile 390 · Student Dashboard', [
    mobileTopBar('', { logo: true }),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 16, pb: 12, gap: 4 }, [
      text('مرحبًا سارة', { role: 'h2', color: 'navy/900' }),
      text('لديك 4 توصيات جديدة وموعدان قريبان', { role: 'meta', color: 'text-2', size: 13, line: 20 }),
    ]),
    // completion card
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pb: 12 }, [
      row({ w: 'fill', p: 14, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 12, align: 'center' }, [
        ring(56, 85, { color: 'green/600', track: 'green/100', thickness: 5 }),
        col({ gap: 4, w: 'fill', grow: true }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [text('اكتمال ملفك الأكاديمي', { role: 'label', color: 'navy/900', weight: 600, size: 14 }), text('85%', { role: 'label', color: 'green/700', weight: 700, size: 13, script: 'en' })]),
          row({ w: 'fill', h: 6, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: 'full', bg: 'green/600', growRatio: 85 }), box({ w: 1, h: 6, bg: 'navy/100', growRatio: 15 })]),
          row({ w: 'fill', pt: 4, align: 'center', justify: 'between' }, [text('أضف خطاب التوصية الثاني', { role: 'meta', color: 'text-2', size: 11 }), text('إكمال الملف', { role: 'label-sm', color: 'navy/800', weight: 600, size: 12 })]),
        ]),
      ]),
    ]),
    // 2×2 KPIs — compact
    row({ w: 'fill', gap: 10, ps: 16, pe: 16, pb: 12, wrap: true }, [
      ...[{ v: '12', l: 'توصيات مطابقة', i: 'sparkles' }, { v: '6', l: 'منح محفوظة', i: 'bookmark' }, { v: '2', l: 'مواعيد قريبة', i: 'calendar-clock' }, { v: '1', l: 'طلب قيد التحضير', i: 'file-text' }].map((k) =>
        col({ w: 1, h: 'hug', growRatio: 1, p: 12, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 6 }, [
          icon(k.i, { size: 18, color: 'navy/800' }),
          text(k.v, { role: 'kpi-sm', color: 'navy/900', size: 22, line: 26, script: 'en' }),
          text(k.l, { role: 'meta', color: 'text-muted', size: 11, line: 16 }),
        ]),
      ),
    ]),
    // recommendations horizontal scroll hint
    col({ w: 'fill', h: 'hug', pb: 12, gap: 10 }, [
      row({ w: 'fill', ps: 16, pe: 16, align: 'center', justify: 'between' }, [
        text('مطابقة مع ملفك', { role: 'h5', color: 'navy/900', weight: 600, size: 15, line: 22 }),
        text('عرض الكل', { role: 'label-sm', color: 'navy/800', weight: 600, size: 12 }),
      ]),
      row({ w: 'fill', ps: 16, pe: 16, gap: 12, align: 'stretch' }, RECOMMEND.slice(0, 2).map((r) => {
        const s = SCHOLARSHIPS.find((x) => x.id === r.id)!;
        return col({ w: 1, h: 'hug', growRatio: 1, p: 14, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 8 }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [
            row({ w: 38, h: 38, radius: 'md', bg: 'green/50', align: 'center', justify: 'center' }, [text(String(r.match), { role: 'kpi-sm', color: 'green/700', size: 15, line: 18, script: 'en' })]),
            inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' }),
          ]),
          text(s.title, { role: 'label', color: 'navy/900', weight: 600, size: 12, line: 20 }),
          text(s.provider, { role: 'meta', color: 'text-muted', size: 10, line: 15, truncate: true }),
          row({ gap: 4, align: 'center' }, [icon('calendar-clock', { size: 12, color: 'warning/600' }), text(s.deadline, { role: 'meta', color: 'text-2', size: 11 })]),
        ]);
      })),
    ]),
    // deadline list
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pb: 12, gap: 8 }, [
      text('مواعيد نهائية قريبة', { role: 'h5', color: 'navy/900', weight: 600, size: 15, line: 22 }),
      ...[{ d: '20', m: 'يوم', t: 'منحة جامعة هلسنكي', u: '28 نوفمبر 2026' }, { d: '31', m: 'يوم', t: 'Stipendium Hungaricum', u: '15 يناير 2027' }].map((it) =>
        row({ w: 'fill', p: 12, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10, align: 'center' }, [
          col({ w: 44, h: 44, radius: 'md', bg: 'warning/50', align: 'center', justify: 'center', gap: 0 }, [text(it.d, { role: 'label', color: 'warning/700', weight: 700, size: 15, line: 18, script: 'en' }), text(it.m, { role: 'meta', color: 'warning/700', size: 10, line: 12 })]),
          col({ gap: 1, w: 'fill', grow: true }, [text(it.t, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 20, truncate: true }), text(`الموعد: ${it.u}`, { role: 'meta', color: 'text-muted', size: 11, line: 16 })]),
          icon('chevron-left', { size: 16, color: 'text-muted' }),
        ]),
      ),
    ]),
    spacer(true),
    tabBar('الرئيسية'),
  ]);
}

// ── 390 · Onboarding step (mobile) ──────────────────────────────────────────

export function mobileOnboarding(): VNode {
  return phoneFrame('Mobile 390 · Onboarding step', [
    row({ w: 'fill', h: 56, bg: 'surface', ps: 16, pe: 16, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      inst('LogoBlock'),
      row({ gap: 8, align: 'center' }, [text('4 من 10', { role: 'meta', color: 'text-2', size: 12, script: 'ar' }), row({ w: 28, h: 28, radius: 'md', align: 'center', justify: 'center' }, [icon('x', { size: 18, color: 'text-2' })])]),
    ]),
    row({ w: 'fill', h: 4, bg: 'navy/100', gap: 0 }, [box({ w: 1, h: 4, bg: 'navy/900', growRatio: 40 }), box({ w: 1, h: 4, bg: 'navy/100', growRatio: 60 })]),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 20, gap: 6 }, [
      text('المعدل والساعات المعتمدة', { role: 'h2', color: 'navy/900' }),
      text('أدخل معدلك التراكمي وعدد الساعات المعتمدة حتى الآن.', { role: 'body-sm', color: 'text-2', size: 13, line: 22 }),
    ]),
    col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 16, gap: 14 }, [
      inst('Input', { State: 'Filled', Size: 'MD', Label: 'المعدل التراكمي', Placeholder: '3.62', Helper: 'من 4.00', 'Leading icon': 'false', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
      inst('Input', { State: 'Filled', Size: 'MD', Label: 'الساعات المعتمدة', Placeholder: '132', Helper: 'ساعة', 'Leading icon': 'false', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
      inst('Input', { State: 'Default', Size: 'MD', Label: 'السنة المتوقعة للتخرج', Placeholder: '2026', Helper: '', 'Leading icon': 'false', 'Trailing icon': 'true' }, undefined, { w: 'fill' }),
      inst('Tip', { Title: 'لماذا نحتاج معدلك؟', Body: 'تُستخدم للمقارنة مع الحد الأدنى المطلوب في كل منحة، ولا تُشارك مع أي جهة.' }, undefined, { w: 'fill' }),
    ]),
    spacer(true),
    row({ w: 'fill', h: 76, bg: 'surface', ps: 16, pe: 16, gap: 10, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
      inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'السابق', 'Trailing icon': 'false' }, undefined, { w: 110 }),
      inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'التالي', 'Trailing icon': 'false' }, undefined, { w: 'fill', grow: true, h: 48 }),
    ]),
  ]);
}

// ── 768 · Tablet layouts ────────────────────────────────────────────────────

function tabletHeader(): VNode {
  return col({ w: 768, h: 'hug', bg: 'surface', border: { color: 'border', w: 1, side: 'bottom' } }, [
    row({ w: 'fill', h: 32, bg: 'navy/900', ps: 32, pe: 32, align: 'center', justify: 'between' }, [
      text('منصة فلسطينية مستقلة لاكتشاف المنح الدولية الموثّقة', { role: 'meta', color: 'text-on-navy-2', size: 11, line: 14 }),
      text('العربية', { role: 'meta', color: 'text-on-navy', weight: 600, size: 11, line: 14 }),
    ]),
    row({ w: 'fill', h: 68, bg: 'surface', ps: 32, pe: 32, align: 'center', justify: 'between' }, [
      inst('LogoBlock'),
      row({ gap: 16, align: 'center' }, [
        icon('search', { size: 20, color: 'text-2' }),
        row({ w: 40, h: 40, radius: 'md', align: 'center', justify: 'center', bg: 'bg' }, [icon('menu', { size: 20, color: 'navy/900' })]),
      ]),
    ]),
  ]);
}

export function tabletHome(): VNode {
  return col({ name: 'Tablet 768 · Homepage', w: 768, h: 'hug', bg: 'bg' }, [
    tabletHeader(),
    row({ w: 'fill', h: 'hug', pt: 40, pb: 40, ps: 32, pe: 32, gap: 32, align: 'center' }, [
      col({ w: 'fill', grow: true, gap: 18, h: 'hug' }, [
        row({ gap: 6, align: 'center' }, [inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'منصة موثّقة', Dot: 'true' })]),
        text('فرصتك التعليمية تبدأ من هنا', { role: 'display-xl', color: 'navy/900', size: 36, line: 52 }),
        text('اكتشف المنح الدراسية المناسبة لمؤهلاتك، وتابع فرصك التعليمية من منصة واحدة موثوقة.', { role: 'body', color: 'text-2', size: 15, line: 26 }),
        inst('SearchBar', { Size: 'LG', State: 'Default' }),
        row({ gap: 10, align: 'center', wrap: true }, [
          inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'استكشف المنح', 'Leading icon': 'true' }),
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }),
        ]),
      ]),
    ]),
    // featured 2-col
    col({ w: 'fill', h: 'hug', ps: 32, pe: 32, pb: 32, gap: 16 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        col({ gap: 2 }, [text('فرص مختارة بعناية', { role: 'h3', color: 'navy/900' }), text('منح موثّقة من جهات مانعة دولية', { role: 'meta', color: 'text-muted', size: 12 })]),
        text('عرض جميع المنح', { role: 'label-sm', color: 'navy/800', weight: 600 }),
      ]),
      row({ w: 'fill', gap: 16, align: 'stretch', cols: 2, wrap: true }, FEATURED.slice(0, 2).map((s) =>
        inst('ScholarshipCard', { Layout: 'Default', State: 'Default', Match: 'Without', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, Status: 'Verified' }),
      )),
    ]),
    // how it works 2×2
    col({ w: 'fill', h: 'hug', ps: 32, pe: 32, pb: 32, pt: 28, gap: 16, bg: 'surface', border: { color: 'border', w: 1, side: 'top' } }, [
      text('كيف تعمل المنصة', { role: 'h3', color: 'navy/900' }),
      row({ w: 'fill', gap: 16, cols: 2, wrap: true, align: 'start' }, HOW_IT_WORKS.map((s, i) =>
        col({ w: 'fill', h: 'hug', gap: 8 }, [
          row({ w: 36, h: 36, radius: 'md', bg: i === 0 ? 'navy/900' : 'navy/50', align: 'center', justify: 'center' }, [text(s.step, { role: 'label', color: i === 0 ? 'text-on-navy' : 'navy/800', weight: 700, script: 'en', size: 13 })]),
          text(s.title, { role: 'h5', color: 'navy/900', weight: 600, size: 15 }),
          text(s.desc, { role: 'body-sm', color: 'text-2', size: 13, line: 22 }),
        ]),
      )),
    ]),
    inst('PublicFooter'),
  ]);
}

export function tabletExplorer(): VNode {
  const card = (s: typeof SCHOLARSHIPS[number], i: number) =>
    inst('ScholarshipCard', { Layout: 'Default', State: i === 0 ? 'Saved' : 'Default', Match: 'With', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · ${s.daysLeft} يومًا`, Status: 'Verified', MatchScore: String(s.match) });
  return col({ name: 'Tablet 768 · Scholarship Explorer', w: 768, h: 'hug', bg: 'bg' }, [
    // app top bar
    row({ w: 'fill', h: 64, bg: 'surface', ps: 32, pe: 32, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      row({ gap: 14, align: 'center' }, [
        row({ w: 40, h: 40, radius: 'md', bg: 'bg', align: 'center', justify: 'center' }, [icon('menu', { size: 20, color: 'navy/900' })]),
        inst('LogoBlock'),
      ]),
      row({ gap: 14, align: 'center' }, [
        inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'بوابة الطالب', Dot: 'false' }),
        inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }),
      ]),
    ]),
    col({ w: 'fill', h: 'hug', ps: 32, pe: 32, pt: 20, gap: 14 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        col({ gap: 2 }, [text('استكشاف المنح', { role: 'h2', color: 'navy/900' }), text('1,284 منحة موثّقة · 12 دولة · 4 مستويات', { role: 'meta', color: 'text-muted', size: 12 })]),
        inst('Avatar', { Size: 'MD', Tone: 'Navy', Initials: 'سا' }),
      ]),
      // filter bar — horizontal row of dropdowns (instead of rail)
      row({ w: 'fill', gap: 10, align: 'center' }, [
        row({ w: 'fill', grow: true, h: 42, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', gap: 8 }, [icon('search', { size: 16, color: 'text-muted' }), text('ابحث بالاسم، الجامعة، أو الدولة', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 })]),
        inst('Dropdown', { State: 'Closed', Value: 'تركيا', Label: 'الدولة' }, undefined, { w: 150 }),
        inst('Dropdown', { State: 'Closed', Value: 'ماجستير', Label: 'المستوى' }, undefined, { w: 150 }),
        inst('Dropdown', { State: 'Closed', Value: 'الأكثر توافقًا', Label: 'الترتيب' }, undefined, { w: 150 }),
      ]),
      row({ w: 'fill', gap: 8, align: 'center' }, [
        inst('Chip', { State: 'Selected', Label: 'ممولة كليًا', Trailing: 'true' }),
        inst('Chip', { State: 'Selected', Label: 'خلال 90 يومًا', Trailing: 'true' }),
        inst('Chip', { State: 'Default', Label: 'لا يشترط IELTS', Trailing: 'false' }),
        text('مسح الكل', { role: 'label-sm', color: 'navy/800', weight: 600 }),
      ]),
      // 2-col results
      row({ w: 'fill', gap: 16, cols: 2, wrap: true, align: 'stretch' }, SCHOLARSHIPS.slice(0, 4).map(card)),
      row({ w: 'fill', align: 'center', justify: 'between', pt: 6 }, [
        text('عرض 1–4 من 66 منحة', { role: 'meta', color: 'text-2', size: 12 }),
        row({ gap: 6 }, [inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'تحميل المزيد', 'Trailing icon': 'false' })]),
      ]),
    ]),
    row({ w: 'fill', h: 32 }, []),
  ]);
}

export function tabletAdmin(): VNode {
  // Table rows become stacked cards at 768
  const cardRow = (r: { id: string; title: string; country: string; level: string; deadline: string; status: string; updated: string }) => col({ w: 'fill', h: 'hug', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10 }, [
    row({ w: 'fill', gap: 10, align: 'center' }, [
      inst('Badge', { Tone: r.status === 'verified' ? 'Verified' : r.status === 'pending' ? 'Pending' : 'Expired', Size: 'SM', Label: r.status === 'verified' ? 'موثّقة' : r.status === 'pending' ? 'قيد التحقق' : 'منتهية', Dot: 'false' }),
      text(r.id, { role: 'meta', color: 'text-muted', size: 11, line: 16, script: 'en' }),
      spacer(true),
      icon('ellipsis-vertical', { size: 18, color: 'text-2' }),
    ]),
    text(r.title, { role: 'h5', color: 'navy/900', weight: 600, size: 14, line: 22 }),
    row({ w: 'fill', gap: 14, wrap: true }, [
      keyValue('الدولة', r.country), keyValue('المستوى', r.level), keyValue('الموعد', r.deadline), keyValue('آخر تحديث', r.updated),
    ]),
  ]);
  const rows = [
    { id: 'MAS-1042', title: 'منحة الحكومة التركية — Türkiye Bursları', country: 'تركيا', level: 'ماجستير، دكتوراه', deadline: '20 يناير 2027', status: 'verified', updated: 'اليوم، 10:24' },
    { id: 'MAS-1041', title: 'منحة DAAD للدراسات العليا في الذكاء الاصطناعي', country: 'ألمانيا', level: 'ماجستير', deadline: '15 فبراير 2027', status: 'verified', updated: 'أمس، 16:02' },
    { id: 'MAS-1040', title: 'برنامج خادم الحرمين الشريفين للابتعاث الخارجي', country: 'السعودية', level: 'بكالوريوس، ماجستير', deadline: '10 أبريل 2027', status: 'pending', updated: 'أمس، 09:41' },
  ];
  return col({ name: 'Tablet 768 · Admin — Scholarship management', w: 768, h: 'hug', bg: 'bg' }, [
    row({ w: 'fill', h: 64, bg: 'surface', ps: 32, pe: 32, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      row({ gap: 14, align: 'center' }, [
        row({ w: 40, h: 40, radius: 'md', bg: 'bg', align: 'center', justify: 'center' }, [icon('menu', { size: 20, color: 'navy/900' })]),
        inst('LogoBlock'),
        inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'الإدارة', Dot: 'false' }),
      ]),
      row({ gap: 12, align: 'center' }, [icon('bell', { size: 18, color: 'text-2' }), inst('Avatar', { Size: 'SM', Tone: 'Green', Initials: 'لح' })]),
    ]),
    col({ w: 'fill', h: 'hug', ps: 32, pe: 32, pt: 20, pb: 24, gap: 14 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        col({ gap: 2 }, [text('إدارة المنح', { role: 'h2', color: 'navy/900' }), text('1,284 منحة · 38 قيد التحقق', { role: 'meta', color: 'text-muted', size: 12 })]),
        inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: 'إضافة منحة', 'Leading icon': 'true', 'Trailing icon': 'false' }),
      ]),
      row({ w: 'fill', gap: 10, align: 'center' }, [
        row({ w: 'fill', grow: true, h: 42, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', gap: 8 }, [icon('search', { size: 16, color: 'text-muted' }), text('ابحث بالعنوان أو الجهة…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 })]),
        row({ w: 42, h: 42, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('sliders-horizontal', { size: 18, color: 'navy/800' })]),
      ]),
      row({ w: 'fill', gap: 8, align: 'center' }, [
        inst('Chip', { State: 'Selected', Label: 'قيد التحقق (38)', Trailing: 'false' }),
        inst('Chip', { State: 'Default', Label: 'موثّقة', Trailing: 'false' }),
        inst('Chip', { State: 'Default', Label: 'منتهية', Trailing: 'false' }),
      ]),
      col({ w: 'fill', h: 'hug', gap: 12 }, rows.map((r) => cardRow(r))),
    ]),
  ]);
}

// ── 1280 · Laptop layouts ───────────────────────────────────────────────────

export function laptopHome(): VNode {
  return col({ name: 'Laptop 1280 · Homepage', w: 1280, h: 'hug', bg: 'bg' }, [
    row({ w: 'fill', h: 34, bg: 'navy/900', ps: 56, pe: 56, align: 'center', justify: 'between' }, [
      row({ gap: 8, align: 'center' }, [icon('shield-check', { size: 14, color: 'text-on-navy-2' }), text('منصة فلسطينية مستقلة لاكتشاف المنح الدولية الموثّقة', { role: 'meta', color: 'text-on-navy-2', size: 12, line: 16 })]),
      row({ gap: 14, align: 'center' }, [text('العربية', { role: 'meta', color: 'text-on-navy', weight: 600, size: 12, line: 16 }), text('EN', { role: 'meta', color: 'text-on-navy-3', weight: 500, size: 12, line: 16, script: 'en' })]),
    ]),
    row({ w: 'fill', h: 68, bg: 'surface', ps: 56, pe: 56, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      inst('LogoBlock'),
      row({ gap: 26, align: 'center' }, ['المنح', 'كيف تعمل المنصة', 'الجهات المانحة', 'الأسئلة الشائعة'].map((l, i) => col({ gap: 0, align: 'center' }, [text(l, { role: 'label', color: i === 0 ? 'navy/900' : 'text-2', weight: i === 0 ? 600 : 500, size: 14, line: 20 }), i === 0 ? box({ w: 'fill', h: 2, bg: 'green/600' }) : frame({ hidden: true })])).map((c) => c)),
      row({ gap: 10, align: 'center' }, [
        inst('Button', { Variant: 'Ghost', Size: 'MD', State: 'Default', Label: 'تسجيل الدخول', 'Trailing icon': 'false' }),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }),
      ]),
    ]),
    row({ w: 'fill', h: 'hug', pt: 44, pb: 48, ps: 56, pe: 56, gap: 40, align: 'center' }, [
      col({ w: 'fill', grow: true, gap: 20, h: 'hug' }, [
        row({ gap: 8, align: 'center' }, [inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'منصة موثّقة', Dot: 'true' }), text('منح دولية مراجَعة يدويًا من مصادرها الرسمية', { role: 'meta', color: 'text-2', size: 12, line: 20 })]),
        text('فرصتك التعليمية تبدأ من هنا', { role: 'display-xl', color: 'navy/900', size: 42, line: 64 }),
        text('اكتشف المنح الدراسية المناسبة لمؤهلاتك، وتابع فرصك التعليمية من منصة واحدة موثوقة.', { role: 'body-lg', color: 'text-2', size: 16, line: 28, w: 520 }),
        inst('SearchBar', { Size: 'LG', State: 'Default' }, undefined, { w: 560 }),
        row({ gap: 10, align: 'center' }, [
          inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'استكشف المنح', 'Leading icon': 'true' }),
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }),
        ]),
      ]),
      col({ w: 380, h: 'hug', radius: 'xl', bg: 'navy/900', p: 20, gap: 14, shadow: 'lg' }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          text('مقتطف من المنصة', { role: 'overline', color: 'text-on-navy-3', size: 11, ls: 0.08 }),
          inst('Badge', { Tone: 'Solid', Size: 'SM', Label: 'مباشر', Dot: 'true' }),
        ]),
        col({ w: 'fill', h: 'hug', p: 14, radius: 'lg', bg: 'surface', gap: 8 }, [
          row({ w: 'fill', justify: 'between', align: 'center' }, [inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' }), text('تركيا', { role: 'meta', color: 'text-muted' })]),
          text('منحة الحكومة التركية — Türkiye Bursları', { role: 'h5', color: 'navy/900', weight: 600 }),
          text('ماجستير، دكتوراه · ممولة كليًا', { role: 'body-sm', color: 'text-2', size: 12 }),
          row({ w: 'fill', justify: 'between', align: 'center', pt: 2 }, [
            row({ gap: 5, align: 'center' }, [icon('calendar-clock', { size: 14, color: 'warning/600' }), text('20 يناير 2027', { role: 'label-sm', color: 'text-2', size: 12 })]),
            row({ gap: 4, align: 'center', h: 22, ps: 8, pe: 8, radius: 'full', bg: 'green/50' }, [text('94% توافق', { role: 'label-sm', color: 'green/700', weight: 600, size: 11 })]),
          ]),
        ]),
        ...['DAAD — الذكاء الاصطناعي', 'أورانج نوليدج — هولندا', 'جامعة هلسنكي — فنلندا'].map((t) => row({ w: 'fill', gap: 8, align: 'center' }, [
          icon('circle-check', { size: 14, color: 'green/200' }),
          text(t, { role: 'meta', color: 'text-on-navy-2', size: 12, line: 18, w: 'fill', grow: true, truncate: true }),
          text('موثّقة', { role: 'meta', color: 'text-on-navy-3', size: 11, line: 16 }),
        ])),
      ]),
    ]),
    // featured: 3 cards, tighter
    col({ w: 'fill', h: 'hug', ps: 56, pe: 56, pb: 40, gap: 20 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        col({ gap: 4 }, [text('المنح المميزة', { role: 'overline', color: 'green/700', size: 11, weight: 600 }), text('فرص مختارة بعناية', { role: 'h2', color: 'navy/900', size: 24, line: 34 })]),
        text('عرض جميع المنح', { role: 'label-sm', color: 'navy/800', weight: 600 }),
      ]),
      row({ w: 'fill', gap: 20, cols: 3, wrap: true, align: 'stretch' }, FEATURED.slice(0, 3).map((s) =>
        inst('ScholarshipCard', { Layout: 'Default', State: 'Default', Match: 'Without', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, Status: 'Verified' }),
      )),
    ]),
    inst('PublicFooter'),
  ]);
}

export function laptopDashboard(): VNode {
  // 1280: narrower sidebar (232), tighter content padding (24), 4-col KPI
  const side = col({ w: 232, h: 'fill', bg: 'surface', border: { color: 'border', w: 1, side: 'end' }, gap: 0 }, [
    row({ w: 'fill', h: 64, ps: 16, pe: 16, align: 'center', border: { color: 'border', w: 1, side: 'bottom' } }, [inst('LogoBlock')]),
    col({ w: 'fill', gap: 2, p: 12, h: 'hug' }, [
      ...['لوحة التحكم', 'استكشاف المنح', 'التوصيات المخصصة', 'المنح المحفوظة', 'الإشعارات', 'ملفي الأكاديمي'].map((l, i) => {
        const icons = ['layout-dashboard', 'search', 'sparkles', 'bookmark', 'bell', 'user-round'];
        const on = i === 0;
        return row({ w: 'fill', h: 38, gap: 10, ps: 10, pe: 10, radius: 'md', bg: on ? 'navy/900' : undefined, align: 'center' }, [
          icon(icons[i], { size: 17, color: on ? 'text-on-navy' : 'text-2' }),
          text(l, { role: 'label', color: on ? 'text-on-navy' : 'text-2', weight: on ? 600 : 500, size: 13, w: 'fill', grow: true }),
        ]);
      }),
    ]),
    spacer(true),
    row({ w: 'fill', gap: 10, p: 12, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
      inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }),
      col({ gap: 0, w: 'fill', grow: true }, [text('سارة إبراهيم', { role: 'label', color: 'text', weight: 600, size: 12, line: 18 }), text('طالبة · ماجستير', { role: 'meta', color: 'text-muted', size: 11, line: 14 })]),
      icon('log-out', { size: 16, color: 'text-muted' }),
    ]),
  ]);
  return row({ name: 'Laptop 1280 · Student Dashboard', w: 1280, h: 'hug', bg: 'bg', align: 'stretch' }, [
    side,
    col({ w: 'fill', grow: true, h: 'hug', gap: 0 }, [
      row({ w: 'fill', h: 64, bg: 'surface', ps: 24, pe: 24, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
        col({ gap: 0 }, [text('لوحة التحكم', { role: 'h5', color: 'navy/900', weight: 600, size: 16, line: 22 }), text('نظرة عامة على ملفك وفرصك', { role: 'meta', color: 'text-muted', size: 11, line: 16 })]),
        row({ gap: 10, align: 'center' }, [
          row({ w: 220, h: 36, ps: 10, pe: 10, radius: 'md', bg: 'bg', align: 'center', gap: 8 }, [icon('search', { size: 15, color: 'text-muted' }), text('ابحث عن منحة…', { role: 'meta', color: 'text-muted', size: 12 })]),
          row({ w: 36, h: 36, radius: 'md', bg: 'bg', align: 'center', justify: 'center' }, [icon('bell', { size: 17, color: 'text-2' })]),
        ]),
      ]),
      col({ w: 'fill', h: 'hug', p: 24, gap: 18 }, [
        row({ w: 'fill', p: 20, radius: 'lg', bg: 'navy/900', align: 'center', justify: 'between' }, [
          col({ gap: 4 }, [text('مرحبًا بعودتك، سارة', { role: 'h3', color: 'text-on-navy', size: 22, line: 32 }), text('لديك 4 توصيات جديدة هذا الأسبوع، وموعدان نهائيان تقرب خلال 30 يومًا.', { role: 'body-sm', color: 'text-on-navy-2', size: 13, line: 20 })]),
          row({ gap: 8 }, [
            inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'استكشاف المنح', 'Trailing icon': 'false' }),
            inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: 'عرض التوصيات', 'Trailing icon': 'false' }),
          ]),
        ]),
        row({ w: 'fill', gap: 14, cols: 4, wrap: true }, [
          inst('KpiCard', { Tone: 'Navy', Label: 'توصيات مطابقة', Value: '12', Delta: '‎+4', Note: 'هذا الأسبوع' }),
          inst('KpiCard', { Tone: 'Green', Label: 'منح محفوظة', Value: '6', Delta: '‎+2', Note: 'هذا الشهر' }),
          inst('KpiCard', { Tone: 'Warning', Label: 'مواعيد قريبة', Value: '2', Delta: '30 يومًا', Note: 'أقربها هلسنكي' }),
          inst('KpiCard', { Tone: 'Neutral', Label: 'طلبات قيد التحضير', Value: '1', Delta: 'DAAD', Note: 'قيد التحضير' }),
        ]),
        row({ w: 'fill', gap: 18, align: 'start' }, [
          col({ w: 'fill', grow: true, gap: 12, h: 'hug' }, [
            row({ w: 'fill', align: 'center', justify: 'between' }, [text('مطابقة مع ملفك', { role: 'h5', color: 'navy/900', weight: 600 }), text('عرض الكل', { role: 'label-sm', color: 'navy/800', weight: 600, size: 12 })]),
            ...RECOMMEND.slice(0, 3).map((r) => {
              const s = SCHOLARSHIPS.find((x) => x.id === r.id)!;
              return row({ w: 'fill', p: 14, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 12, align: 'center' }, [
                col({ w: 44, h: 44, radius: 'md', bg: 'green/50', align: 'center', justify: 'center', gap: 0 }, [text(String(r.match), { role: 'kpi-sm', color: 'green/700', size: 16, line: 20, script: 'en' }), text('%', { role: 'meta', color: 'green/700', size: 9, line: 10, script: 'en' })]),
                col({ gap: 1, w: 'fill', grow: true }, [text(s.title, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 22 }), text(`${s.country} · ${s.university} · ${s.funding}`, { role: 'meta', color: 'text-muted', size: 12, line: 18, truncate: true })]),
                col({ gap: 4, align: 'end' }, [text(`باقي ${s.daysLeft} يومًا`, { role: 'meta', color: 'warning/700', size: 12 }), inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' })]),
              ]);
            }),
          ]),
          col({ w: 300, gap: 14, h: 'hug' }, [
            row({ w: 'fill', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 12, align: 'center' }, [
              ring(64, 85, { color: 'green/600', track: 'green/100', thickness: 5 }),
              col({ gap: 2 }, [text('اكتمال ملفك', { role: 'label', color: 'navy/900', weight: 600, size: 14 }), text('85% — بقي خطاب التوصية الثاني', { role: 'meta', color: 'text-2', size: 11, line: 16 })]),
            ]),
            col({ w: 'fill', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10, h: 'hug' }, [
              row({ w: 'fill', align: 'center', justify: 'between' }, [text('مواعيد نهائية قريبة', { role: 'label', color: 'navy/900', weight: 600, size: 14 }), icon('chevron-left', { size: 15, color: 'text-muted' })]),
              ...[{ d: '20', t: 'منحة جامعة هلسنكي', u: '28 نوفمبر 2026' }, { d: '31', t: 'Stipendium Hungaricum', u: '15 يناير 2027' }].map((it) =>
                row({ w: 'fill', gap: 10, align: 'center' }, [
                  col({ w: 40, h: 'hug', p: 4, radius: 'sm', bg: 'warning/50', align: 'center', gap: 0 }, [text(it.d, { role: 'label', color: 'warning/700', weight: 700, size: 13, line: 16, script: 'en' }), text('يوم', { role: 'meta', color: 'warning/700', size: 9, line: 12 })]),
                  col({ gap: 0, w: 'fill', grow: true }, [text(it.t, { role: 'label', color: 'navy/900', weight: 500, size: 12, line: 18, truncate: true }), text(it.u, { role: 'meta', color: 'text-muted', size: 11 })]),
                ]),
              ),
            ]),
          ]),
        ]),
      ]),
    ]),
  ]);
}

export function responsiveScreens(): ScreenDef[] {
  return [
    { key: 'rsp-board', page: '06', title: 'نقاط التوقف وقواعد التصميم المتجاوب — Breakpoints & rules', width: W.desktop, build: responsiveBoard },
    { key: 'rsp-1280-home', page: '06', title: '1280 — Laptop · Public Homepage', width: 1280, build: laptopHome },
    { key: 'rsp-1280-dashboard', page: '06', title: '1280 — Laptop · Student Dashboard', width: 1280, build: laptopDashboard },
    { key: 'rsp-768-home', page: '06', title: '768 — Tablet · Public Homepage', width: 768, build: tabletHome },
    { key: 'rsp-768-explorer', page: '06', title: '768 — Tablet · Scholarship Explorer', width: 768, build: tabletExplorer },
    { key: 'rsp-768-admin', page: '06', title: '768 — Tablet · Admin Scholarship Management (cards)', width: 768, build: tabletAdmin },
    { key: 'rsp-390-home', page: '06', title: '390 — Mobile · Public Homepage', width: 390, build: mobileHome },
    { key: 'rsp-390-explorer', page: '06', title: '390 — Mobile · Scholarship Explorer', width: 390, build: mobileExplorer },
    { key: 'rsp-390-details', page: '06', title: '390 — Mobile · Scholarship Details', width: 390, build: mobileDetails },
    { key: 'rsp-390-dashboard', page: '06', title: '390 — Mobile · Student Dashboard', width: 390, build: mobileDashboard },
    { key: 'rsp-390-onboarding', page: '06', title: '390 — Mobile · Onboarding Step', width: 390, build: mobileOnboarding },
  ];
}
