// ─────────────────────────────────────────────────────────────────────────────
// 01 — Public Website · Homepage (Desktop 1440, RTL)
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, svg, type VNode } from '../core/vdom';
import type { ScreenDef } from './index';
import { W, section, keyValue, meta, card, grid, tag } from './kit';
import { COUNTRIES, FEATURED, HOW_IT_WORKS, FAQS } from '../core/data';

const POPULAR = ['ماجستير في الذكاء الاصطناعي', 'منح تركيا', 'منح ممولة كليًا', 'منح ألمانيا', 'بكالوريوس'];

// ── Hero ─────────────────────────────────────────────────────────────────────

function hero(): VNode {
  return row({ name: 'Hero', w: 'fill', h: 'hug', pt: 56, pb: 64, ps: W.pad, pe: W.pad, bg: 'bg', gap: 56, align: 'center', justify: 'center' }, [
    // Start column (right in RTL) — value proposition + search
    col({ name: 'Hero content', w: 'fill', grow: true, h: 'hug', gap: 24 }, [
      row({ gap: 8, align: 'center', w: 'hug', h: 'hug' }, [
        inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'منصة موثّقة', Dot: 'true' }),
        text('منح دولية مراجَعة يدويًا من مصادرها الرسمية', { role: 'meta', color: 'text-2', size: 13, line: 20 }),
      ]),
      text('فرصتك التعليمية تبدأ من هنا', { name: 'Headline', role: 'display-xl', color: 'navy/900', w: 640 }),
      text('اكتشف المنح الدراسية المناسبة لمؤهلاتك، وتابع فرصك التعليمية من منصة واحدة موثوقة.', { name: 'Supporting text', role: 'body-lg', color: 'text-2', w: 580 }),
      inst('SearchBar', { Size: 'LG', State: 'Default' }, undefined, { name: 'Hero search', w: 640 }),
      row({ gap: 12, align: 'center', w: 'fill', wrap: true }, [
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'استكشف المنح', 'Leading icon': 'true' }, undefined, { name: 'CTA primary' }),
        inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }, undefined, { name: 'CTA secondary' }),
      ]),
      col({ gap: 8, w: 'fill', h: 'hug' }, [
        text('الأكثر بحثًا', { role: 'meta', color: 'text-muted' }),
        row({ gap: 8, align: 'center', wrap: true, w: 'fill' }, POPULAR.map((p) => inst('Chip', { State: 'Default', Label: p, Trailing: 'false' }))),
      ]),
    ]),

    // End column (left in RTL) — institutional "opportunity snapshot" panel
    col({ name: 'Hero panel', w: 440, h: 'hug', radius: 'xl', bg: 'navy/900', p: 24, gap: 16, shadow: 'lg' }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        text('مقتطف من المنصة', { role: 'overline', color: 'text-on-navy-3', size: 11, ls: 0.08 }),
        inst('Badge', { Tone: 'Solid', Size: 'SM', Label: 'مباشر', Dot: 'true' }),
      ]),
      col({ w: 'fill', h: 'hug', p: 16, radius: 'lg', bg: 'surface', gap: 10 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' }),
          text('تركيا', { role: 'meta', color: 'text-muted' }),
        ]),
        text('منحة الحكومة التركية — Türkiye Bursları', { role: 'h4', color: 'navy/900' }),
        text('ماجستير، دكتوراه · ممولة كليًا', { role: 'body-sm', color: 'text-2' }),
        row({ w: 'fill', align: 'center', justify: 'between', pt: 4 }, [
          row({ gap: 6, align: 'center' }, [
            icon('calendar-clock', { size: 15, color: 'warning/600' }),
            text('20 يناير 2027', { role: 'label-sm', color: 'text-2' }),
          ]),
          row({ gap: 4, align: 'center', h: 24, ps: 8, pe: 8, radius: 'full', bg: 'green/50' }, [
            icon('sparkles', { size: 13, color: 'green/700' }),
            text('94% توافق', { role: 'label-sm', color: 'green/700', weight: 600, size: 12 }),
          ]),
        ]),
      ]),
      col({ w: 'fill', gap: 10, h: 'hug' }, [
        row({ w: 'fill', gap: 8, align: 'center' }, [
          icon('shield-check', { size: 16, color: 'text-on-navy-2' }),
          text('آخر ٣ منح جرى التحقق منها هذا الأسبوع', { role: 'meta', color: 'text-on-navy-2', size: 12, line: 18, w: 'fill', grow: true }),
        ]),
        row({ w: 'fill', gap: 8, align: 'center' }, [
          box({ w: 1, h: 1, growRatio: 1, bg: 'surface' }),
        ]),
        ...['DAAD — الذكاء الاصطناعي', 'أورانج نوليدج — هولندا', 'جامعة هلسنكي — فنلندا'].map((t) =>
          row({ w: 'fill', gap: 8, align: 'center' }, [
            icon('circle-check', { size: 14, color: 'green/200' }),
            text(t, { role: 'meta', color: 'text-on-navy-2', size: 12, line: 18, w: 'fill', grow: true, truncate: true }),
            text('موثّقة', { role: 'meta', color: 'text-on-navy-3', size: 11, line: 16 }),
          ]),
        ),
      ]),
    ]),
  ]);
}

// ── Featured scholarships ────────────────────────────────────────────────────

function featured(): VNode {
  const cards = FEATURED.slice(0, 3).map((s) =>
    inst('ScholarshipCard', {
      Layout: 'Default', State: 'Default', Match: 'Without',
      Title: s.title, Provider: s.provider, Country: s.country, University: s.university,
      Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, Status: 'Verified',
    }),
  );
  return section({ name: 'Featured', padY: 64, gap: 32, bg: 'bg' }, [
    inst('SectionHeading', { Align: 'Start', Size: 'LG', Eyebrow: 'المنح المميزة', Title: 'فرص مختارة بعناية', Description: 'منح موثّقة من جهات مانحة دولية معروفة، اجتازت مراجعة المصدر والشروط.', Action: 'عرض جميع المنح' }),
    row({ w: 'fill', gap: 24, align: 'stretch', cols: 3, wrap: true }, cards),
    row({ w: 'fill', gap: 8, align: 'center', justify: 'center' }, [
      icon('shield-check', { size: 15, color: 'green/600' }),
      text('كل منحة تعرض تاريخ آخر تحقق ومصدر الإعلان الرسمي في صفحة تفاصيلها.', { role: 'body-sm', color: 'text-2' }),
    ]),
  ]);
}

// ── How it works ─────────────────────────────────────────────────────────────

function howItWorks(): VNode {
  return section({ name: 'HowItWorks', padY: 64, gap: 32, bg: 'surface', border: { color: 'border', w: 1, side: 'top' } }, [
    inst('SectionHeading', { Align: 'Start', Size: 'LG', Eyebrow: 'كيف تعمل المنصة', Title: 'من الملف الأكاديمي إلى التقديم، في أربع خطوات', Description: '', Action: '' }),
    row({ w: 'fill', gap: 24, align: 'start', cols: 4, wrap: true }, HOW_IT_WORKS.map((st, i) =>
      col({ name: `Step ${st.step}`, w: 303, h: 'hug', gap: 14 }, [
        row({ w: 'fill', align: 'center', gap: 12 }, [
          row({ w: 40, h: 40, radius: 'md', bg: i === 0 ? 'navy/900' : 'navy/50', align: 'center', justify: 'center' }, [
            text(st.step, { role: 'label', color: i === 0 ? 'text-on-navy' : 'navy/800', weight: 700, script: 'en', size: 14, line: 18 }),
          ]),
          box({ w: 1, h: 1, growRatio: 1, bg: 'border' }),
        ]),
        col({ gap: 6, w: 'fill' }, [
          text(st.title, { role: 'h4', color: 'navy/900' }),
          text(st.desc, { role: 'body-sm', color: 'text-2' }),
        ]),
      ]),
    )),
  ]);
}

// ── Platform statistics ──────────────────────────────────────────────────────

function statistics(): VNode {
  const stats = [
    { v: '1,284', l: 'منحة موثّقة', n: 'من 46 دولة' },
    { v: '38', l: 'جهة مانحة', n: 'حكومية وأكاديمية' },
    { v: '12,400', l: 'طالب مسجّل', n: 'من الضفة والقطاع والشتات' },
    { v: '94%', l: 'دقة البيانات', n: 'آخر تدقيق ربع سنوي' },
  ];
  return col({ name: 'PlatformStats', w: 'fill', h: 'hug', bg: 'navy/900', pt: 48, pb: 48, ps: W.pad, pe: W.pad, gap: 28, align: 'center' }, [
    row({ w: 'fill', gap: 24, align: 'center', justify: 'between' }, [
      col({ gap: 6, w: 'hug', h: 'hug' }, [
        text('أرقام المنصة', { role: 'overline', color: 'green/200', size: 12, ls: 0.06 }),
        text('منصة واحدة لكل الفرص الموثّقة', { role: 'h2', color: 'text-on-navy' }),
      ]),
      row({ gap: 8, align: 'center' }, [
        icon('refresh-cw', { size: 14, color: 'text-on-navy-3' }),
        text('تُحدَّث الإحصاءات شهريًا · آخر تحديث ديسمبر 2026', { role: 'meta', color: 'text-on-navy-3', size: 12, line: 18 }),
      ]),
    ]),
    row({ w: 'fill', gap: 16, align: 'stretch', cols: 4, wrap: true }, stats.map((s) =>
      col({ w: 303, h: 'hug', gap: 4, pt: 4, ps: 20, border: { color: { token: 'surface', a: 0.14 }, w: 1, side: 'start' } }, [
        text(s.v, { role: 'kpi', color: 'text-on-navy', script: 'en' }),
        text(s.l, { role: 'label', color: 'text-on-navy', weight: 600, size: 14 }),
        text(s.n, { role: 'meta', color: 'text-on-navy-3', size: 12 }),
      ]),
    )),
  ]);
}

// ── Verification section ─────────────────────────────────────────────────────

function verifiedSection(): VNode {
  const pillars = [
    { ico: 'scan-search', t: 'فحص المصدر الرسمي', d: 'نربط كل منحة بموقع الجهة المانحة الرسمي ونتأكد من نشر الإعلان الأصلي.', tag: 'الخطوة ١' },
    { ico: 'clipboard-check', t: 'مراجعة يدوية للشروط', d: 'يراجع فريق التحقق الشروط والمواعيد والمستندات المطلوبة قبل النشر.', tag: 'الخطوة ٢' },
    { ico: 'history', t: 'إعادة تحقق دورية', d: 'تُراجع المنح المنشورة دوريًا ويُسجَّل أي تغيير في المواعيد أو الشروط.', tag: 'الخطوة ٣' },
  ];
  return section({ name: 'Verified', padY: 64, gap: 32, bg: 'bg' }, [
    inst('SectionHeading', { Align: 'Start', Size: 'LG', Eyebrow: 'التحقق من المنح', Title: 'كيف نضمن أن كل فرصة تستحق وقتك؟', Description: 'لا تُنشر أي منحة قبل المرور بمسار تحقق من ثلاث خطوات، وكل منحة تحمل سجل تحقق ظاهرًا للطالب.', Action: '' }),
    row({ w: 'fill', gap: 24, align: 'start', wrap: true }, [
      col({ w: 820, gap: 16, h: 'hug', grow: true }, pillars.map((p) =>
        card({ name: 'Pillar', pad: 20, gap: 12, grow: true }, [
          row({ w: 'fill', align: 'center', gap: 12 }, [
            row({ w: 44, h: 44, radius: 'md', bg: 'green/50', align: 'center', justify: 'center' }, [icon(p.ico, { size: 22, color: 'green/700' })]),
            col({ gap: 2, w: 'fill', grow: true }, [
              text(p.t, { role: 'h4', color: 'navy/900' }),
              text(p.d, { role: 'body-sm', color: 'text-2' }),
            ]),
            inst('Badge', { Tone: 'Neutral', Size: 'SM', Label: p.tag, Dot: 'false' }),
          ]),
        ]),
      )),
      // Sample verification ledger
      card({ name: 'Verification ledger', w: 436, pad: 20, gap: 14 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          text('سجل التحقق', { role: 'h5', color: 'navy/900', weight: 600 }),
          inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'true' }),
        ]),
        box({ w: 'fill', h: 1, bg: 'border' }),
        keyValue('الجهة المانحة', 'رئاسة الأتراك في الخارج والمجتمعات ذات الصلة'),
        keyValue('المصدر الرسمي', 'turkiyeburslari.gov.tr'),
        row({ w: 'fill', gap: 16 }, [keyValue('تاريخ آخر تحقق', '12 ديسمبر 2026', { grow: true }), keyValue('المسؤول', 'فريق التحقق', { grow: true })]),
        row({ w: 'fill', gap: 16 }, [keyValue('الموعد النهائي', '20 يناير 2027', { grow: true }), keyValue('الحالة', 'مفتوحة للتقديم', { grow: true })]),
        row({ w: 'fill', gap: 8, align: 'center', p: 10, radius: 'md', bg: 'green/50' }, [
          icon('shield-check', { size: 16, color: 'green/700' }),
          text('آخر تغيير: تحديث موعد التقديم (سُجّل في 9 ديسمبر 2026)', { role: 'meta', color: 'green/700', size: 12, line: 18, w: 'fill', grow: true }),
        ]),
        row({ w: 'fill', gap: 8, align: 'center' }, [
          icon('external-link', { size: 14, color: 'text-2' }),
          text('زيارة الإعلان الرسمي', { role: 'label-sm', color: 'navy/800', weight: 600 }),
        ]),
      ]),
    ]),
  ]);
}

// ── Student stories / impact ─────────────────────────────────────────────────

function stories(): VNode {
  const quotes = [
    { q: 'أول مرة أعرف أن معدلي يؤهلني لمنحة في ألمانيا. المقارنة مع الشروط وضّحت لي بالضبط ما ينقصني قبل التقديم.', n: 'محمد أمين دراغمة', u: 'ماجستير هندسة البرمجيات · جامعة برلين التقنية', i: 'مأ' },
    { q: 'تابعت ثلاث منح في صفحة واحدة، ولم أفوّت موعدًا نهائيًا بفضل التنبيهات.', n: 'هبة الله زياد شقور', u: 'ماجستير الصحة العامة · جامعة هلسنكي', i: 'هز' },
    { q: 'سجل التحقق أعطاني ثقة أن الشروط صحيحة، فلم أضيّع وقتًا على إعلانات قديمة.', n: 'لينا ناصر قاسم', u: 'بكالوريوس الطب · جامعة إسطنبول', i: 'لن' },
  ];
  return section({ name: 'Stories', padY: 64, gap: 32, bg: 'surface', border: { color: 'border', w: 1, side: 'top' } }, [
    inst('SectionHeading', { Align: 'Start', Size: 'LG', Eyebrow: 'أثر المنصة', Title: 'قصص طلاب وصلوا إلى مقاعدهم الدراسية', Description: '', Action: 'اقرأ المزيد من القصص' }),
    row({ w: 'fill', gap: 24, align: 'stretch', wrap: true, cols: 3 }, quotes.map((s) =>
      card({ name: 'Story', w: 400, pad: 24, gap: 16 }, [
        row({ gap: 4, align: 'center' }, [
          icon('quote', { size: 18, color: 'green/600' }),
          text('قصة نجاح', { role: 'overline', color: 'green/700', size: 11 }),
        ]),
        text(s.q, { role: 'body', color: 'text', w: 'fill' }),
        spacer(true),
        row({ w: 'fill', gap: 12, align: 'center', pt: 8, border: { color: 'border', w: 1, side: 'top' } }, [
          inst('Avatar', { Size: 'LG', Tone: 'Navy', Initials: s.i }),
          col({ gap: 1, w: 'fill', grow: true }, [
            text(s.n, { role: 'label', color: 'navy/900', weight: 600, size: 14 }),
            text(s.u, { role: 'meta', color: 'text-muted', size: 12, line: 18 }),
          ]),
        ]),
      ]),
    )),
    row({ w: 'fill', gap: 24, align: 'center', justify: 'start', p: 20, radius: 'lg', bg: 'bg' }, [
      icon('info', { size: 16, color: 'text-muted' }),
      text('القصص منشورة بموافقة أصحابها. تُعرض نتائج التقديم للتوضيح ولا تُعدّ وعدًا بالقبول.', { role: 'meta', color: 'text-muted', size: 12, line: 18 }),
    ]),
  ]);
}

// ── FAQ ──────────────────────────────────────────────────────────────────────

function faq(): VNode {
  const item = (f: { q: string; a: string }, open: boolean) =>
    col({ name: 'FAQ Item', w: 'fill', h: 'hug', radius: 'lg', bg: 'surface', border: { color: open ? 'border-navy' : 'border', w: 1 }, p: 20, gap: open ? 10 : 0 }, [
      row({ w: 'fill', align: 'center', gap: 12 }, [
        text(f.q, { role: 'h5', color: 'navy/900', weight: 600, size: 15, line: 24, w: 'fill', grow: true }),
        icon(open ? 'minus' : 'plus', { size: 18, color: 'navy/900' }),
      ]),
      open ? text(f.a, { role: 'body', color: 'text-2', w: 'fill' }) : frame({ hidden: true }),
    ]);
  return section({ name: 'FAQ', padY: 64, gap: 32, bg: 'bg' }, [
    row({ w: 'fill', gap: 48, align: 'start' }, [
      col({ w: 400, gap: 12, h: 'hug' }, [
        text('الأسئلة الشائعة', { role: 'overline', color: 'green/700', size: 12 }),
        text('أسئلة يسألها الطلاب قبل أن يبدأوا', { role: 'h2', color: 'navy/900' }),
        text('لم تجد إجابتك؟ تواصل مع فريق مسار وسنعود إليك خلال يوم عمل.', { role: 'body', color: 'text-2' }),
        inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'تواصل معنا', 'Trailing icon': 'false' }),
      ]),
      col({ w: 'fill', gap: 10, grow: true }, FAQS.map((f, i) => item(f, i === 0))),
    ]),
  ]);
}

// ── Closing CTA band ─────────────────────────────────────────────────────────

function closingBand(): VNode {
  return col({ name: 'Closing CTA', w: 'fill', h: 'hug', bg: 'green/50', border: { color: 'green/200', w: 1, side: 'top' }, pt: 40, pb: 40, ps: W.pad, pe: W.pad }, [
    row({ w: 'fill', align: 'center', justify: 'between', gap: 24 }, [
      col({ gap: 6, w: 'hug', h: 'hug' }, [
        text('جاهز للبدء؟', { role: 'overline', color: 'green/700', size: 12 }),
        text('أنشئ ملفك الأكاديمي في خمس دقائق واحصل على توصياتك الأولى', { role: 'h2', color: 'navy/900', w: 820 }),
      ]),
      row({ gap: 12, align: 'center' }, [
        inst('Button', { Variant: 'Accent', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'true' }),
        inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'استكشف المنح أولًا', 'Trailing icon': 'false' }),
      ]),
    ]),
  ]);
}

export function publicHome(): ScreenDef[] {
  return [
    {
      key: 'pub-home',
      page: '01',
      title: 'الصفحة الرئيسية — Homepage (1440)',
      width: W.desktop,
      build: () => col({ name: 'Public / Home — 1440', w: W.desktop, h: 'hug', bg: 'bg' }, [
        inst('PublicHeader', { State: 'Default', Auth: 'Guest' }, undefined, { name: 'Header' }),
        hero(),
        featured(),
        howItWorks(),
        statistics(),
        verifiedSection(),
        stories(),
        faq(),
        closingBand(),
        inst('PublicFooter', {}, undefined, { name: 'Footer' }),
      ]),
    },
  ];
}
