// ─────────────────────────────────────────────────────────────────────────────
// 07 — Interactive Prototype
// Figma prototype connections work only within a single page, so the main
// journeys are re-hosted here as linked frames: public home → search → details,
// auth → onboarding → dashboard → recommendations → details, admin table →
// verify, and the mobile flow.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, type VNode } from '../core/vdom';
import type { ScreenDef } from './index';
import { W, keyValue } from './kit';
import { SCHOLARSHIPS, RECOMMEND } from '../core/data';

// Re-used visual shells (lighter than the full pages — prototype frames are viewport-sized)
function pHeader(active = 0): VNode {
  return col({ w: 'fill', h: 'hug', bg: 'surface', border: { color: 'border', w: 1, side: 'bottom' } }, [
    row({ w: 'fill', h: 32, bg: 'navy/900', ps: 64, pe: 64, align: 'center', justify: 'between' }, [
      row({ gap: 8, align: 'center' }, [icon('shield-check', { size: 13, color: 'text-on-navy-2' }), text('منصة فلسطينية مستقلة لاكتشاف المنح الدولية الموثّقة', { role: 'meta', color: 'text-on-navy-2', size: 11, line: 14 })]),
      text('العربية', { role: 'meta', color: 'text-on-navy', weight: 600, size: 11, line: 14 }),
    ]),
    row({ w: 'fill', h: 68, bg: 'surface', ps: 64, pe: 64, align: 'center', justify: 'between' }, [
      inst('LogoBlock'),
      row({ gap: 28, align: 'center' }, ['المنح', 'كيف تعمل المنصة', 'الجهات المانحة', 'الأسئلة الشائعة'].map((l, i) => col({ gap: 0, align: 'center' }, [text(l, { role: 'label', color: i === active ? 'navy/900' : 'text-2', weight: i === active ? 600 : 500, size: 14, line: 20 }), i === active ? box({ w: 'fill', h: 2, bg: 'green/600' }) : frame({ hidden: true })])).map((c) => c)),
      row({ gap: 8, align: 'center' }, [
        inst('Button', { Variant: 'Ghost', Size: 'MD', State: 'Default', Label: 'تسجيل الدخول', 'Trailing icon': 'false' }, undefined, { name: '→ login', on: { click: { to: 'P-login' } } }),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }, undefined, { name: '→ register', on: { click: { to: 'P-register' } } }),
      ]),
    ]),
  ]);
}

function pFooter(): VNode {
  return row({ w: 'fill', h: 72, bg: 'navy/900', ps: 64, pe: 64, align: 'center', justify: 'between' }, [
    inst('LogoBlock'),
    text('© 2026 مسار — منصة معلوماتية مستقلة. جميع المنح تُقدَّم عبر مصادرها الرسمية.', { role: 'meta', color: 'text-on-navy-3', size: 11, line: 16 }),
    row({ gap: 14, align: 'center' }, [text('سياسة الخصوصية', { role: 'meta', color: 'text-on-navy-2', size: 11 }), text('شروط الاستخدام', { role: 'meta', color: 'text-on-navy-2', size: 11 })]),
  ]);
}

interface ProtoOpts {
  key: string;
  name: string;
  width?: number;
  height?: number;
  bg?: string;
  children: VNode[];
}

function protoFrame(o: ProtoOpts): VNode {
  return col({ name: `P / ${o.name}`, w: o.width ?? 1440, h: o.height ?? 900, bg: o.bg ?? 'bg', clip: true, gap: 0, scroll: true }, o.children);
}

// ── P1 · Public homepage (entry point) ──────────────────────────────────────

export function pPublicHome(): VNode {
  return protoFrame({
    key: 'P-home', name: 'Homepage', height: 900,
    children: [
      pHeader(0),
      row({ w: 'fill', h: 'hug', pt: 44, pb: 44, ps: 64, pe: 64, gap: 48, align: 'center' }, [
        col({ w: 'fill', grow: true, gap: 20, h: 'hug' }, [
          row({ gap: 8, align: 'center' }, [inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'منصة موثّقة', Dot: 'true' })]),
          text('فرصتك التعليمية تبدأ من هنا', { role: 'display-xl', color: 'navy/900', size: 44, line: 66 }),
          text('اكتشف المنح الدراسية المناسبة لمؤهلاتك، وتابع فرصك التعليمية من منصة واحدة موثوقة.', { role: 'body-lg', color: 'text-2', w: 540 }),
          // search bar is clickable → explorer
          inst('SearchBar', { Size: 'LG', State: 'Default' }, undefined, { w: 600, name: '→ explorer', on: { click: { to: 'P-explorer' } } }),
          row({ gap: 10, align: 'center' }, [
            inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'استكشف المنح', 'Leading icon': 'true' }, undefined, { name: '→ explorer', on: { click: { to: 'P-explorer' } } }),
            inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }, undefined, { name: '→ register', on: { click: { to: 'P-register' } } }),
          ]),
        ]),
        col({ w: 420, h: 'hug', radius: 'xl', bg: 'navy/900', p: 22, gap: 14, shadow: 'lg' }, [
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
          row({ w: 'fill', gap: 8, align: 'center', pt: 4 }, [icon('arrow-down', { size: 14, color: 'text-on-navy-3' }), text('اضغط على «استكشف المنح» أو شريط البحث لتجربة الانتقال', { role: 'meta', color: 'text-on-navy-3', size: 11, line: 16, w: 'fill', grow: true })]),
        ]),
      ]),
      col({ w: 'fill', h: 'hug', ps: 64, pe: 64, pb: 36, gap: 16 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          col({ gap: 4 }, [text('المنح المميزة', { role: 'overline', color: 'green/700', size: 11, weight: 600 }), text('فرص مختارة بعناية', { role: 'h2', color: 'navy/900', size: 24, line: 34 })]),
          text('عرض جميع المنح', { role: 'label-sm', color: 'navy/800', weight: 600 }),
        ]),
        row({ w: 'fill', gap: 20, cols: 3, wrap: true, align: 'stretch' }, SCHOLARSHIPS.slice(0, 3).map((s) =>
          inst('ScholarshipCard', { Layout: 'Default', State: 'Default', Match: 'Without', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, Status: 'Verified' }, undefined, { name: '→ details', on: { click: { to: 'P-details' } } }),
        )),
      ]),
      pFooter(),
    ],
  });
}

// ── P2 · Explorer (search results) ──────────────────────────────────────────

export function pExplorer(): VNode {
  const card = (s: typeof SCHOLARSHIPS[number], i: number) =>
    inst('ScholarshipCard', { Layout: 'Horizontal', State: i === 0 ? 'Saved' : 'Default', Match: 'With', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, Status: 'Verified', MatchScore: String(s.match) }, undefined, { name: '→ details', on: { click: { to: 'P-details' } } });
  return protoFrame({
    key: 'P-explorer', name: 'Explorer', height: 900,
    children: [
      pHeader(0),
      row({ w: 'fill', h: 'hug', ps: 64, pe: 64, pt: 28, pb: 36, gap: 28, align: 'start' }, [
        col({ w: 280, h: 'hug', p: 18, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 14 }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [row({ gap: 8, align: 'center' }, [icon('sliders-horizontal', { size: 17, color: 'navy/800' }), text('الفلاتر', { role: 'label', color: 'navy/900', weight: 600 })]), inst('Badge', { Tone: 'Navy', Size: 'SM', Label: '3 مفعّلة', Dot: 'false' })]),
          inst('Checkbox', { State: 'On', Label: 'تركيا (24)' }), inst('Checkbox', { State: 'On', Label: 'ألمانيا (18)' }), inst('Checkbox', { State: 'Off', Label: 'هولندا (11)' }), inst('Checkbox', { State: 'Off', Label: 'فنلندا (9)' }),
          box({ w: 'fill', h: 1, bg: 'border' }),
          inst('Checkbox', { State: 'On', Label: 'ماجستير (82)' }), inst('Checkbox', { State: 'Off', Label: 'دكتوراه (34)' }), inst('Checkbox', { State: 'Off', Label: 'بكالوريوس (41)' }),
          box({ w: 'fill', h: 1, bg: 'border' }),
          inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: 'تطبيق الفلاتر', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
        ]),
        col({ w: 'fill', grow: true, gap: 12, h: 'hug' }, [
          row({ w: 'fill', gap: 12, align: 'center' }, [
            row({ w: 'fill', grow: true, h: 44, ps: 14, pe: 14, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', gap: 8 }, [icon('search', { size: 17, color: 'text-muted' }), text('ابحث باسم المنحة، الجامعة، أو الدولة', { role: 'body-sm', color: 'text-muted', size: 14 })]),
            inst('Dropdown', { State: 'Closed', Value: 'الأكثر توافقًا', Label: 'الترتيب' }, undefined, { w: 200 }),
          ]),
          row({ w: 'fill', gap: 8, align: 'center', wrap: true }, [
            inst('Chip', { State: 'Selected', Label: 'تركيا', Trailing: 'true' }), inst('Chip', { State: 'Selected', Label: 'ألمانيا', Trailing: 'true' }), inst('Chip', { State: 'Selected', Label: 'ممولة كليًا', Trailing: 'true' }), inst('Chip', { State: 'Default', Label: 'خلال 90 يومًا', Trailing: 'false' }), inst('Chip', { State: 'Default', Label: 'لا يشترط IELTS', Trailing: 'false' }),
          ]),
          row({ w: 'fill', align: 'center', justify: 'between', pt: 4 }, [
            text('66 منحة مطابقة', { role: 'h5', color: 'navy/900', weight: 600 }),
            text('اضغط على أي بطاقة لعرض التفاصيل', { role: 'meta', color: 'text-muted', size: 12 }),
          ]),
          col({ w: 'fill', gap: 12, h: 'hug' }, SCHOLARSHIPS.slice(0, 4).map(card)),
        ]),
      ]),
      pFooter(),
    ],
  });
}

// ── P3 · Scholarship details ────────────────────────────────────────────────

export function pDetails(): VNode {
  return protoFrame({
    key: 'P-details', name: 'Details', height: 900,
    children: [
      pHeader(0),
      col({ w: 'fill', h: 'hug', ps: 64, pe: 64, pt: 24, pb: 28, gap: 16, bg: 'surface', border: { color: 'border', w: 1, side: 'bottom' } }, [
        row({ w: 'fill', gap: 8, align: 'center' }, [icon('chevron-right', { size: 14, color: 'text-muted' }), text('الرئيسية', { role: 'meta', color: 'text-muted', size: 12 }), icon('chevron-left', { size: 14, color: 'text-muted' }), text('المنح', { role: 'meta', color: 'text-muted', size: 12 }), icon('chevron-left', { size: 14, color: 'text-muted' }), text('منحة الحكومة التركية', { role: 'meta', color: 'text-2', size: 12 })]),
        row({ w: 'fill', gap: 24, align: 'start' }, [
          col({ gap: 10, w: 'fill', grow: true }, [
            row({ gap: 8 }, [inst('Badge', { Tone: 'Verified', Size: 'MD', Label: 'موثّقة', Dot: 'true' }), inst('Badge', { Tone: 'Navy', Size: 'MD', Label: 'ممولة كليًا', Dot: 'false' }), inst('Badge', { Tone: 'Neutral', Size: 'MD', Label: 'مفتوحة للتقديم', Dot: 'false' })]),
            text('منحة الحكومة التركية — Türkiye Bursları', { role: 'h1', color: 'navy/900' }),
            text('رئاسة الأتراك في الخارج والمجتمعات ذات الصلة · تركيا · جامعة إسطنبول', { role: 'body-lg', color: 'text-2' }),
          ]),
          col({ w: 280, h: 'hug', p: 14, radius: 'lg', bg: 'bg', border: { color: 'border', w: 1 }, gap: 10 }, [
            row({ w: 'fill', justify: 'between', align: 'center' }, [col({ gap: 1 }, [text('الموعد النهائي', { role: 'meta', color: 'text-muted', size: 11 }), text('20 يناير 2027', { role: 'h5', color: 'navy/900', weight: 600 })]), row({ h: 28, ps: 10, pe: 10, radius: 'full', bg: 'warning/50', align: 'center' }, [text('باقي 36 يومًا', { role: 'label-sm', color: 'warning/700', weight: 600, size: 12 })])]),
            inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'التقديم عبر المصدر الرسمي', 'Trailing icon': 'false' }, undefined, { w: 'fill', name: '→ official url', on: { click: { url: 'https://www.turkiyeburslari.gov.tr' } } }),
          ]),
        ]),
      ]),
      row({ w: 'fill', h: 'hug', ps: 64, pe: 64, pt: 28, pb: 36, gap: 28, align: 'start' }, [
        col({ w: 'fill', grow: true, gap: 24, h: 'hug' }, [
          col({ gap: 8 }, [
            text('نظرة عامة', { role: 'h2', color: 'navy/900' }),
            text('برنامج تمويل حكومي شامل للطلاب الدوليين يغطي الرسوم الدراسية وبدل المعيشة والتأمين الصحي ودورة اللغة التركية. تُقدَّم المنحة للدراسة في الجامعات التركية الحكومية وفق قائمة تخصصات سنوية معلنة على البوابة الرسمية.', { role: 'body', color: 'text' }),
          ]),
          col({ gap: 10 }, [
            text('التمويل والتغطية', { role: 'h3', color: 'navy/900' }),
            row({ w: 'fill', gap: 10, wrap: true }, ['الرسوم الدراسية كاملة', 'بدل شهري', 'التأمين الصحي', 'تذاكر السفر', 'دورة اللغة التركية'].map((c) => row({ h: 32, ps: 10, pe: 10, radius: 'full', bg: 'green/50', gap: 6, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/700' }), text(c, { role: 'label-sm', color: 'green/700', weight: 500, size: 12 })]) )),
          ]),
          col({ gap: 10 }, [
            text('الأهلية والشروط', { role: 'h3', color: 'navy/900' }),
            ...['الحد الأدنى للمعدل 3.00 من 4.00 — معدلك 3.62', 'التخصص ضمن المجالات المقبولة — علم الحاسوب', 'إتقان اللغة الإنجليزية أو التركية'].map((t) => row({ w: 'fill', gap: 8, align: 'center' }, [icon('circle-check', { size: 16, color: 'green/600' }), text(t, { role: 'body-sm', color: 'text', size: 13, line: 22 })])),
          ]),
        ]),
        col({ w: 300, gap: 14, h: 'hug' }, [
          col({ w: 'fill', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10, h: 'hug' }, [
            row({ gap: 8, align: 'center' }, [icon('shield-check', { size: 16, color: 'green/700' }), text('المصدر والتحقق', { role: 'label', color: 'navy/900', weight: 600 })]),
            row({ w: 'fill', justify: 'between' }, [text('آخر تحقق', { role: 'meta', color: 'text-muted', size: 12 }), text('12 ديسمبر 2026', { role: 'meta', color: 'text-2', size: 12 })]),
            row({ w: 'fill', justify: 'between' }, [text('المصدر', { role: 'meta', color: 'text-muted', size: 12 }), text('turkiyeburslari.gov.tr', { role: 'meta', color: 'text-2', size: 12, script: 'en' })]),
            inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'العودة إلى النتائج', 'Trailing icon': 'false' }, undefined, { w: 'fill', name: '← back', on: { click: { back: true } } }),
          ]),
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'تسجيل الدخول وحفظ المنحة', 'Trailing icon': 'false' }, undefined, { w: 'fill', name: '→ login', on: { click: { to: 'P-login' } } }),
        ]),
      ]),
      pFooter(),
    ],
  });
}

// ── P4 · Auth: login ────────────────────────────────────────────────────────

function pAuthFrame(name: string, children: VNode[]): VNode {
  return protoFrame({ key: name, name, height: 900, children });
}

export function pLogin(): VNode {
  return pAuthFrame('Login', [
    row({ w: 'fill', h: 'fill', gap: 0, align: 'stretch' }, [
      col({ w: 'fill', grow: true, h: 'fill', bg: 'surface', ps: 120, pe: 120, pt: 64, pb: 64, gap: 22, justify: 'center' }, [
        inst('LogoBlock'),
        col({ gap: 4 }, [text('مرحبًا بعودتك', { role: 'h1', color: 'navy/900' }), text('سجّل الدخول لمتابعة ملفك الأكاديمي وتوصياتك المحفوظة.', { role: 'body', color: 'text-2' })]),
        inst('Input', { State: 'Filled', Size: 'MD', Label: 'البريد الإلكتروني', Placeholder: 'sara.ibrahim@example.ps', 'Leading icon': 'true', 'Trailing icon': 'false', Icon: 'mail' }, undefined, { w: 'fill' }),
        inst('Input', { State: 'Filled', Size: 'MD', Label: 'كلمة المرور', Placeholder: '••••••••••', 'Leading icon': 'true', 'Trailing icon': 'true', Icon: 'lock' }, undefined, { w: 'fill' }),
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          inst('Checkbox', { State: 'On', Label: 'تذكّرني' }),
          text('نسيت كلمة المرور؟', { role: 'label-sm', color: 'navy/800', weight: 600 }),
        ]),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'تسجيل الدخول', 'Trailing icon': 'false' }, undefined, { w: 'fill', h: 48, name: '→ dashboard', on: { click: { to: 'P-dashboard' } } }),
        row({ w: 'fill', gap: 6, justify: 'center' }, [text('ليس لديك حساب؟', { role: 'body-sm', color: 'text-2', size: 13 }), text('أنشئ ملفك الأكاديمي', { role: 'label-sm', color: 'navy/800', weight: 600, size: 13 })]),
        inst('Button', { Variant: 'Ghost', Size: 'SM', State: 'Default', Label: 'العودة إلى الصفحة الرئيسية', 'Trailing icon': 'false' }, undefined, { on: { click: { to: 'P-home' } } }),
      ]),
      col({ w: 520, h: 'fill', bg: 'navy/900', p: 48, gap: 18, justify: 'center' }, [
        inst('Badge', { Tone: 'Solid', Size: 'SM', Label: 'منصة موثّقة', Dot: 'true' }),
        text('ملفك الأكاديمي في مكان واحد', { role: 'h2', color: 'text-on-navy' }),
        text('تابع المنح المناسبة لمؤهلاتك، واحفظ الفرص، ولا تفوّت أي موعد تقديم.', { role: 'body', color: 'text-on-navy-2' }),
        ...['توصيات مبنية على تخصصك ومعدلك ولغتك', 'تذكيرات بمواعيد التقديم القريبة', 'مراجعة يدوية لشروط كل منحة'].map((t) => row({ gap: 10, align: 'center' }, [icon('circle-check', { size: 16, color: 'green/200' }), text(t, { role: 'body-sm', color: 'text-on-navy-2', size: 13, line: 20 })])),
      ]),
    ]),
  ]);
}

// ── P5 · Auth: register ─────────────────────────────────────────────────────

export function pRegister(): VNode {
  return pAuthFrame('Register', [
    row({ w: 'fill', h: 'fill', gap: 0, align: 'stretch' }, [
      col({ w: 'fill', grow: true, h: 'fill', bg: 'surface', ps: 120, pe: 120, pt: 56, pb: 56, gap: 18, justify: 'center' }, [
        inst('LogoBlock'),
        col({ gap: 4 }, [text('أنشئ ملفك الأكاديمي', { role: 'h1', color: 'navy/900' }), text('خطوات قصيرة تفصّل مؤهلاتك لنقترح عليك المنح الأنسب.', { role: 'body', color: 'text-2' })]),
        row({ w: 'fill', gap: 14 }, [
          inst('Input', { State: 'Filled', Size: 'MD', Label: 'الاسم الأول', Placeholder: 'سارة', 'Leading icon': 'false', 'Trailing icon': 'false' }, undefined, { w: 'fill', grow: true }),
          inst('Input', { State: 'Filled', Size: 'MD', Label: 'اسم العائلة', Placeholder: 'إبراهيم', 'Leading icon': 'false', 'Trailing icon': 'false' }, undefined, { w: 'fill', grow: true }),
        ]),
        inst('Input', { State: 'Filled', Size: 'MD', Label: 'البريد الإلكتروني', Placeholder: 'sara.ibrahim@example.ps', 'Leading icon': 'true', Icon: 'mail', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
        inst('Input', { State: 'Filled', Size: 'MD', Label: 'كلمة المرور', Placeholder: '8 أحرف على الأقل', 'Leading icon': 'true', Icon: 'lock', 'Trailing icon': 'false', Helper: '8 أحرف على الأقل مع رقم ورمز' }, undefined, { w: 'fill' }),
        inst('Checkbox', { State: 'On', Label: 'أوافق على سياسة الخصوصية وشروط الاستخدام' }),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'إنشاء الحساب والمتابعة', 'Trailing icon': 'false' }, undefined, { w: 'fill', h: 48, name: '→ onboarding', on: { click: { to: 'P-onboarding' } } }),
        row({ w: 'fill', gap: 6, justify: 'center' }, [text('لديك حساب بالفعل؟', { role: 'body-sm', color: 'text-2', size: 13 }), text('تسجيل الدخول', { role: 'label-sm', color: 'navy/800', weight: 600, size: 13 })]),
      ]),
      col({ w: 520, h: 'fill', bg: 'navy/900', p: 48, gap: 18, justify: 'center' }, [
        text('10 خطوات فقط', { role: 'overline', color: 'text-on-navy-3', size: 11, ls: 0.08 }),
        text('من ملفك إلى أول توصية', { role: 'h2', color: 'text-on-navy' }),
        ...['المعلومات الشخصية', 'الخلفية الأكاديمية', 'الجامعة والتخصص', 'المعدل والساعات المعتمدة', 'اللغات والمهارات', 'الدول والمستويات المفضلة'].map((t, i) => row({ gap: 10, align: 'center' }, [
          row({ w: 22, h: 22, radius: 'full', bg: { token: 'surface', a: 0.14 }, align: 'center', justify: 'center' }, [text(String(i + 1), { role: 'meta', color: 'text-on-navy', size: 10, line: 12, weight: 700, script: 'en' })]),
          text(t, { role: 'body-sm', color: 'text-on-navy-2', size: 13, line: 20 }),
        ])),
        text('يمكنك العودة وتعديل أي خطوة لاحقًا من ملفك.', { role: 'meta', color: 'text-on-navy-3', size: 11, line: 18 }),
      ]),
    ]),
  ]);
}

// ── P6 · Onboarding step ────────────────────────────────────────────────────

export function pOnboarding(): VNode {
  return protoFrame({
    key: 'P-onboarding', name: 'Onboarding', height: 900,
    children: [
      row({ w: 'fill', h: 72, bg: 'surface', ps: 56, pe: 56, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
        inst('LogoBlock'),
        row({ gap: 14, align: 'center' }, [text('الخطوة 4 من 10', { role: 'meta', color: 'text-2', size: 13 }), row({ w: 28, h: 28, radius: 'md', align: 'center', justify: 'center' }, [icon('x', { size: 18, color: 'text-2' })])]),
      ]),
      col({ w: 'fill', h: 'hug', gap: 0 }, [
        row({ w: 'fill', h: 4, bg: 'navy/100', gap: 0 }, [box({ w: 1, h: 4, bg: 'navy/900', growRatio: 40 }), box({ w: 1, h: 4, bg: 'navy/100', growRatio: 60 })]),
      ]),
      row({ w: 'fill', h: 'hug', ps: 56, pe: 56, pt: 32, pb: 32, gap: 32, align: 'start' }, [
        col({ w: 280, h: 'hug', gap: 4 }, [
          ...[1, 2, 3, 4, 5, 6].map((n) => row({ w: 'fill', h: 44, gap: 10, ps: 10, pe: 10, radius: 'md', bg: n === 4 ? 'navy/50' : undefined, align: 'center' }, [
            row({ w: 26, h: 26, radius: 'full', bg: n <= 4 ? 'navy/900' : 'navy/100', align: 'center', justify: 'center' }, n < 4 ? [icon('check', { size: 12, color: 'text-on-navy', stroke: 2.5 })] : [text(String(n), { role: 'meta', color: n === 4 ? 'text-on-navy' : 'text-2', size: 11, line: 12, weight: 600, script: 'en' })]),
            text(['المعلومات الشخصية', 'الخلفية الأكاديمية', 'الجامعة والتخصص', 'المعدل والساعات المعتمدة', 'اللغات', 'المهارات'][n - 1], { role: 'label', color: n <= 4 ? 'navy/900' : 'text-2', weight: n === 4 ? 600 : 500, size: 13 }),
          ])),
        ]),
        col({ w: 'fill', grow: true, p: 28, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 16, h: 'hug' }, [
          col({ gap: 4 }, [text('المعدل والساعات المعتمدة', { role: 'h2', color: 'navy/900' }), text('أدخل معدلك التراكمي وعدد الساعات المعتمدة حتى الآن، وسنطابقها مع الحد الأدنى المطلوب في كل منحة.', { role: 'body', color: 'text-2' })]),
          row({ w: 'fill', gap: 16 }, [
            inst('Input', { State: 'Filled', Size: 'MD', Label: 'المعدل التراكمي', Placeholder: '3.62', Helper: 'من 4.00', 'Leading icon': 'false', 'Trailing icon': 'false' }, undefined, { w: 'fill', grow: true }),
            inst('Input', { State: 'Filled', Size: 'MD', Label: 'الساعات المعتمدة', Placeholder: '132', Helper: 'ساعة معتمدة', 'Leading icon': 'false', 'Trailing icon': 'false' }, undefined, { w: 'fill', grow: true }),
          ]),
          inst('Input', { State: 'Default', Size: 'MD', Label: 'السنة المتوقعة للتخرج', Placeholder: '2026', 'Leading icon': 'false', 'Trailing icon': 'true' }, undefined, { w: 'fill' }),
          inst('Tip', { Title: 'لماذا نحتاج معدلك؟', Body: 'يُستخدم للمقارنة مع الحد الأدنى المطلوب في كل منحة، ولا يُشارك مع أي جهة خارجية.' }),
          row({ w: 'fill', gap: 10, justify: 'between', pt: 8 }, [
            inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'السابق', 'Trailing icon': 'false' }, undefined, { name: '← back', on: { click: { back: true } } }),
            inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'التالي', 'Trailing icon': 'false' }, undefined, { name: '→ dashboard', on: { click: { to: 'P-dashboard' } } }),
          ]),
        ]),
        col({ w: 260, h: 'hug', p: 20, radius: 'lg', bg: 'navy/50', gap: 10 }, [
          icon('lightbulb', { size: 20, color: 'navy/800' }),
          text('نصيحة', { role: 'h5', color: 'navy/900', weight: 600 }),
          text('أدخل معدلك كما يظهر في كشف العلامات الرسمي. يمكنك استخدام مقياس من 4.00 أو من 100 وسنحوّله تلقائيًا.', { role: 'body-sm', color: 'text-2', size: 13, line: 22 }),
        ]),
      ]),
    ],
  });
}

// ── P7 · Student dashboard ──────────────────────────────────────────────────

function pStudentShell(active: string, title: string, subtitle: string, main: VNode[]): VNode {
  const items: { icon: string; label: string; to?: string }[] = [
    { icon: 'layout-dashboard', label: 'لوحة التحكم' },
    { icon: 'search', label: 'استكشاف المنح', to: 'P-explorer' },
    { icon: 'sparkles', label: 'التوصيات المخصصة', to: 'P-recommendations' },
    { icon: 'bookmark', label: 'المنح المحفوظة' },
    { icon: 'bell', label: 'الإشعارات' },
    { icon: 'user-round', label: 'ملفي الأكاديمي' },
  ];
  return row({ w: 'fill', h: 'fill', bg: 'bg', align: 'stretch' }, [
    col({ w: 248, h: 'fill', bg: 'surface', border: { color: 'border', w: 1, side: 'end' }, gap: 0 }, [
      row({ w: 'fill', h: 64, ps: 18, pe: 18, align: 'center', border: { color: 'border', w: 1, side: 'bottom' } }, [inst('LogoBlock')]),
      col({ w: 'fill', gap: 2, p: 12, h: 'hug' }, items.map((it) => {
        const on = it.label === active;
        return row({ w: 'fill', h: 40, gap: 10, ps: 12, pe: 12, radius: 'md', bg: on ? 'navy/900' : undefined, align: 'center', on: it.to && !on ? { click: { to: it.to } } : undefined }, [
          icon(it.icon, { size: 17, color: on ? 'text-on-navy' : 'text-2' }),
          text(it.label, { role: 'label', color: on ? 'text-on-navy' : 'text-2', weight: on ? 600 : 500, size: 13, w: 'fill', grow: true }),
        ]);
      })),
      spacer(true),
      row({ w: 'fill', gap: 10, p: 14, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
        inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }),
        col({ gap: 0, w: 'fill', grow: true }, [text('سارة إبراهيم', { role: 'label', color: 'text', weight: 600, size: 12, line: 18 }), text('طالبة · ماجستير', { role: 'meta', color: 'text-muted', size: 11, line: 14 })]),
        icon('log-out', { size: 16, color: 'text-muted' }),
      ]),
    ]),
    col({ w: 'fill', grow: true, h: 'fill', gap: 0 }, [
      row({ w: 'fill', h: 64, bg: 'surface', ps: 28, pe: 28, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
        col({ gap: 0 }, [text(title, { role: 'h5', color: 'navy/900', weight: 600, size: 16, line: 22 }), text(subtitle, { role: 'meta', color: 'text-muted', size: 12, line: 16 })]),
        row({ gap: 10, align: 'center' }, [
          row({ w: 260, h: 36, ps: 12, pe: 12, radius: 'md', bg: 'bg', align: 'center', gap: 8 }, [icon('search', { size: 15, color: 'text-muted' }), text('ابحث عن منحة…', { role: 'meta', color: 'text-muted', size: 12 })]),
          row({ w: 36, h: 36, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('bell', { size: 17, color: 'text-2' })]),
          inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }),
        ]),
      ]),
      col({ w: 'fill', h: 'hug', p: 28, gap: 18 }, main),
    ]),
  ]);
}

export function pDashboard(): VNode {
  return protoFrame({
    key: 'P-dashboard', name: 'Dashboard', height: 900,
    children: [pStudentShell('لوحة التحكم', 'لوحة التحكم', 'نظرة عامة على ملفك وفرصك', [
      row({ w: 'fill', p: 22, radius: 'lg', bg: 'navy/900', align: 'center', justify: 'between' }, [
        col({ gap: 6 }, [text('مرحبًا بعودتك، سارة', { role: 'h1', color: 'text-on-navy', size: 26, line: 38 }), text('لديك 4 توصيات جديدة هذا الأسبوع، ومنحتان تقترب مواعيدهما النهائية خلال 30 يومًا.', { role: 'body-sm', color: 'text-on-navy-2', size: 13, line: 20 })]),
        row({ gap: 10 }, [
          inst('Button', { Variant: 'On-navy', Size: 'MD', State: 'Default', Label: 'عرض التوصيات', 'Trailing icon': 'false' }, undefined, { name: '→ recommendations', on: { click: { to: 'P-recommendations' } } }),
          inst('Button', { Variant: 'Outline-on-navy', Size: 'MD', State: 'Default', Label: 'استكشاف المنح', 'Trailing icon': 'false' }, undefined, { name: '→ explorer', on: { click: { to: 'P-explorer' } } }),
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
            return row({ w: 'fill', p: 14, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 12, align: 'center', name: '→ details', on: { click: { to: 'P-details' } } }, [
              col({ w: 44, h: 44, radius: 'md', bg: 'green/50', align: 'center', justify: 'center', gap: 0 }, [text(String(r.match), { role: 'kpi-sm', color: 'green/700', size: 16, line: 20, script: 'en' }), text('%', { role: 'meta', color: 'green/700', size: 9, line: 10, script: 'en' })]),
              col({ gap: 1, w: 'fill', grow: true }, [text(s.title, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 22 }), text(`${s.country} · ${s.university} · ${s.funding}`, { role: 'meta', color: 'text-muted', size: 12, line: 18, truncate: true })]),
              col({ gap: 4, align: 'end' }, [text(`باقي ${s.daysLeft} يومًا`, { role: 'meta', color: 'warning/700', size: 12 }), inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' })]),
            ]);
          }),
        ]),
        col({ w: 280, gap: 14, h: 'hug' }, [
          row({ w: 'fill', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 12, align: 'center' }, [
            col({ w: 52, h: 52, radius: 'full', bg: 'green/50', align: 'center', justify: 'center' }, [text('85%', { role: 'label', color: 'green/700', weight: 700, size: 13, line: 16, script: 'en' })]),
            col({ gap: 2 }, [text('اكتمال ملفك', { role: 'label', color: 'navy/900', weight: 600, size: 13 }), text('بقي خطاب التوصية الثاني', { role: 'meta', color: 'text-muted', size: 11, line: 16 })]),
          ]),
          col({ w: 'fill', p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10, h: 'hug' }, [
            row({ w: 'fill', align: 'center', justify: 'between' }, [text('مواعيد نهائية قريبة', { role: 'label', color: 'navy/900', weight: 600, size: 13 }), icon('chevron-left', { size: 15, color: 'text-muted' })]),
            ...[{ d: '20', t: 'منحة جامعة هلسنكي', u: '28 نوفمبر 2026' }, { d: '31', t: 'Stipendium Hungaricum', u: '15 يناير 2027' }].map((it) =>
              row({ w: 'fill', gap: 10, align: 'center' }, [
                col({ w: 40, h: 'hug', p: 4, radius: 'sm', bg: 'warning/50', align: 'center', gap: 0 }, [text(it.d, { role: 'label', color: 'warning/700', weight: 700, size: 13, line: 16, script: 'en' }), text('يوم', { role: 'meta', color: 'warning/700', size: 9, line: 12 })]),
                col({ gap: 0, w: 'fill', grow: true }, [text(it.t, { role: 'label', color: 'navy/900', weight: 500, size: 12, line: 18, truncate: true }), text(it.u, { role: 'meta', color: 'text-muted', size: 11 })]),
              ]),
            ),
          ]),
        ]),
      ]),
    ])],
  });
}

// ── P8 · Recommendations ────────────────────────────────────────────────────

export function pRecommendations(): VNode {
  return protoFrame({
    key: 'P-recommendations', name: 'Recommendations', height: 900,
    children: [pStudentShell('التوصيات المخصصة', 'التوصيات المخصصة', 'مطابقة ملفك مع شروط المنح الموثّقة', [
      inst('Alert', { Tone: 'Info', Title: 'نسبة التوافق مؤشر إرشادي', Message: 'تُحسب النسبة من تخصصك ومعدلك ولغتك وتفضيلاتك، ولا تعني قبولًا مضمونًا — القرار النهائي للجهة المانحة.' }),
      ...RECOMMEND.slice(0, 3).map((r) => {
        const s = SCHOLARSHIPS.find((x) => x.id === r.id)!;
        return col({ w: 'fill', p: 18, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 14, h: 'hug' }, [
          row({ w: 'fill', gap: 14, align: 'center' }, [
            col({ w: 56, h: 56, radius: 'md', bg: 'green/50', align: 'center', justify: 'center', gap: 0 }, [text(String(r.match), { role: 'kpi-sm', color: 'green/700', size: 20, line: 24, script: 'en' }), text('%', { role: 'meta', color: 'green/700', size: 9, line: 10, script: 'en' })]),
            col({ gap: 2, w: 'fill', grow: true }, [
              row({ gap: 8, align: 'center' }, [inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' }), text(`باقي ${s.daysLeft} يومًا`, { role: 'meta', color: 'warning/700', size: 12 })]),
              text(s.title, { role: 'h4', color: 'navy/900' }),
              text(`${s.provider} · ${s.country} · ${s.university}`, { role: 'body-sm', color: 'text-2', size: 12 }),
            ]),
            row({ gap: 8 }, [
              inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: 'مهتم بهذه المنحة', 'Trailing icon': 'false' }),
              inst('Button', { Variant: 'Ghost', Size: 'SM', State: 'Default', Label: 'غير مهتم', 'Trailing icon': 'false' }),
              inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'عرض التفاصيل', 'Trailing icon': 'false' }, undefined, { name: '→ details', on: { click: { to: 'P-details' } } }),
            ]),
          ]),
          row({ w: 'fill', gap: 12, align: 'start' }, [
            ...r.breakdown.slice(0, 4).map((b) => col({ w: 'fill', grow: true, h: 'hug', p: 12, radius: 'md', bg: 'bg', gap: 6 }, [
              row({ w: 'fill', align: 'center', justify: 'between' }, [text(b.label, { role: 'meta', color: 'text-muted', size: 11, line: 16 }), text(`${b.value}%`, { role: 'label', color: b.value >= 85 ? 'green/700' : 'navy/900', weight: 700, size: 12, line: 16, script: 'en' })]),
              row({ w: 'fill', h: 6, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: 'full', bg: b.value >= 85 ? 'green/600' : 'navy/900', growRatio: b.value }), box({ w: 1, h: 6, bg: 'navy/100', growRatio: 100 - b.value })]),
            ])),
          ]),
        ]);
      }),
    ])],
  });
}

// ── P9 · Admin verify ───────────────────────────────────────────────────────

export function pAdmin(): VNode {
  return row({ w: 'fill', h: 'fill', bg: 'bg', align: 'stretch' }, [
    col({ w: 240, h: 'fill', bg: 'surface', border: { color: 'border', w: 1, side: 'end' }, gap: 0 }, [
      row({ w: 'fill', h: 64, ps: 18, pe: 18, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [inst('LogoBlock'), inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'الإدارة', Dot: 'false' })]),
      col({ w: 'fill', gap: 2, p: 12, h: 'hug' }, [{ icon: 'layout-dashboard', label: 'نظرة عامة' }, { icon: 'graduation-cap', label: 'إدارة المنح' }, { icon: 'clipboard-check', label: 'قائمة التحقق' }, { icon: 'link', label: 'إدارة المصادر' }, { icon: 'users', label: 'إدارة الطلاب' }, { icon: 'sparkles', label: 'مراقبة التوصيات' }, { icon: 'bell', label: 'إدارة الإشعارات' }, { icon: 'history', label: 'سجل النشاط' }].map((it) => {
        const on = it.label === 'قائمة التحقق';
        return row({ w: 'fill', h: 38, gap: 10, ps: 12, pe: 12, radius: 'md', bg: on ? 'navy/900' : undefined, align: 'center' }, [
          icon(it.icon, { size: 17, color: on ? 'text-on-navy' : 'text-2' }),
          text(it.label, { role: 'label', color: on ? 'text-on-navy' : 'text-2', weight: on ? 600 : 500, size: 13, w: 'fill', grow: true }),
        ]);
      })),
      spacer(true),
      row({ w: 'fill', gap: 10, p: 14, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
        inst('Avatar', { Size: 'SM', Tone: 'Green', Initials: 'لح' }),
        col({ gap: 0, w: 'fill', grow: true }, [text('ليلى حمدان', { role: 'label', color: 'text', weight: 600, size: 12, line: 18 }), text('مشرفة منح', { role: 'meta', color: 'text-muted', size: 11, line: 14 })]),
        icon('log-out', { size: 16, color: 'text-muted' }),
      ]),
    ]),
    col({ w: 'fill', grow: true, h: 'fill', gap: 0 }, [
      row({ w: 'fill', h: 64, bg: 'surface', ps: 28, pe: 28, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
        col({ gap: 0 }, [text('التحقق من المنحة', { role: 'h5', color: 'navy/900', weight: 600, size: 16, line: 22 }), text('MAS-1040 · برنامج خادم الحرمين الشريفين للابتعاث الخارجي', { role: 'meta', color: 'text-muted', size: 12, line: 16 })]),
        row({ gap: 10, align: 'center' }, [inst('Badge', { Tone: 'Pending', Size: 'SM', Label: 'قيد التحقق', Dot: 'true' }), inst('Avatar', { Size: 'SM', Tone: 'Green', Initials: 'لح' })]),
      ]),
      row({ w: 'fill', h: 'hug', p: 28, gap: 20, align: 'start' }, [
        col({ w: 'fill', grow: true, gap: 16, h: 'hug' }, [
          col({ w: 'fill', p: 20, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 12, h: 'hug' }, [
            text('برنامج خادم الحرمين الشريفين للابتعاث الخارجي', { role: 'h3', color: 'navy/900' }),
            text('وزارة التعليم السعودية · السعودية · بكالوريوس، ماجستير · ممولة كليًا', { role: 'body-sm', color: 'text-2', size: 13 }),
            box({ w: 'fill', h: 1, bg: 'border' }),
            row({ w: 'fill', gap: 12, wrap: true }, ['المصدر الرسمي موثّق', 'صحة الجهة المانحة', 'مطابقة الشروط', 'الموعد النهائي متوافق'].map((t) => row({ h: 30, ps: 10, pe: 10, radius: 'full', bg: 'green/50', gap: 6, align: 'center' }, [icon('check', { size: 13, color: 'green/700', stroke: 2.5 }), text(t, { role: 'label-sm', color: 'green/700', weight: 500, size: 12 })]) )),
            row({ w: 'fill', gap: 8, align: 'center', p: 10, radius: 'md', bg: 'warning/50' }, [icon('alert-triangle', { size: 15, color: 'warning/700' }), text('بند ناقص: قائمة المستندات المطلوبة تحتاج إضافة.', { role: 'meta', color: 'warning/700', size: 12 })]),
          ]),
        ]),
        col({ w: 300, gap: 12, h: 'hug' }, [
          col({ w: 'fill', p: 18, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10, h: 'hug' }, [
            text('القرار', { role: 'h5', color: 'navy/900', weight: 600, size: 15 }),
            inst('Button', { Variant: 'Accent', Size: 'MD', State: 'Default', Label: 'موافقة ونشر', 'Leading icon': 'true' }, undefined, { w: 'fill' }),
            inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'إعادة إلى المحرر', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
            inst('Button', { Variant: 'Danger-soft', Size: 'MD', State: 'Default', Label: 'رفض المنحة', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
          ]),
          inst('Button', { Variant: 'Ghost', Size: 'SM', State: 'Default', Label: 'عرض الجدول الكامل في صفحة الإدارة', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
        ]),
      ]),
    ]),
  ]);
}

// ── P10 · Mobile flow (390 wide frames) ─────────────────────────────────────

export function pMobileHome(): VNode {
  return protoFrame({
    key: 'P-m-home', name: 'Mobile Home', width: 390, height: 844,
    children: [
      row({ w: 'fill', h: 54, bg: 'surface', ps: 16, pe: 16, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [icon('menu', { size: 20, color: 'navy/900' }), inst('LogoBlock'), row({ w: 32, h: 32, align: 'center', justify: 'center' }, [icon('bell', { size: 19, color: 'text-2' })])]),
      col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 20, pb: 12, gap: 14 }, [
        inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'منصة موثّقة', Dot: 'true' }),
        text('فرصتك التعليمية تبدأ من هنا', { role: 'display-xl', color: 'navy/900', size: 30, line: 44 }),
        text('اكتشف المنح الدراسية المناسبة لمؤهلاتك، وتابع فرصك التعليمية من منصة واحدة موثوقة.', { role: 'body-sm', color: 'text-2', size: 14, line: 24 }),
      ]),
      col({ w: 'fill', h: 'hug', ps: 16, pe: 16, gap: 10 }, [
        inst('SearchBar', { Size: 'MD', State: 'Default' }, undefined, { w: 'fill', name: '→ explorer', on: { click: { to: 'P-m-explorer' } } }),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'استكشف المنح', 'Leading icon': 'true', 'Trailing icon': 'false' }, undefined, { w: 'fill', h: 46, name: '→ explorer', on: { click: { to: 'P-m-explorer' } } }),
        inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }, undefined, { w: 'fill', h: 46 }),
      ]),
      col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 18, gap: 10 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [text('فرص مختارة بعناية', { role: 'h5', color: 'navy/900', weight: 600, size: 15 }), text('عرض الكل', { role: 'label-sm', color: 'navy/800', weight: 600, size: 12 })]),
        inst('ScholarshipCard', { Layout: 'Compact', State: 'Default', Match: 'With', Title: SCHOLARSHIPS[0].title, Country: SCHOLARSHIPS[0].country, University: SCHOLARSHIPS[0].university, Funding: SCHOLARSHIPS[0].funding, Deadline: `باقي ${SCHOLARSHIPS[0].daysLeft} يومًا`, Status: 'Verified', MatchScore: '94' }, undefined, { w: 'fill', name: '→ details', on: { click: { to: 'P-m-details' } } }),
        inst('ScholarshipCard', { Layout: 'Compact', State: 'Default', Match: 'With', Title: SCHOLARSHIPS[1].title, Country: SCHOLARSHIPS[1].country, University: SCHOLARSHIPS[1].university, Funding: SCHOLARSHIPS[1].funding, Deadline: `باقي ${SCHOLARSHIPS[1].daysLeft} يومًا`, Status: 'Verified', MatchScore: '89' }, undefined, { w: 'fill', name: '→ details', on: { click: { to: 'P-m-details' } } }),
      ]),
      spacer(true),
      row({ w: 'fill', h: 66, bg: 'surface', border: { color: 'border', w: 1, side: 'top' }, align: 'center', justify: 'between', ps: 8, pe: 8, pt: 6, pb: 10 }, [{ ico: 'house', l: 'الرئيسية' }, { ico: 'compass', l: 'استكشف' }, { ico: 'bookmark', l: 'المحفوظة' }, { ico: 'user-round', l: 'ملفي' }].map((t) => col({ w: 1, growRatio: 1, h: 'hug', align: 'center', gap: 3 }, [icon(t.ico, { size: 20, color: t.l === 'الرئيسية' ? 'navy/900' : 'text-muted' }), text(t.l, { role: 'meta', color: t.l === 'الرئيسية' ? 'navy/900' : 'text-muted', weight: t.l === 'الرئيسية' ? 600 : 400, size: 11, line: 14 })]))),
    ],
  });
}

export function pMobileExplorer(): VNode {
  const card = (s: typeof SCHOLARSHIPS[number], i: number) =>
    inst('ScholarshipCard', { Layout: 'Compact', State: i === 0 ? 'Saved' : 'Default', Match: 'With', Title: s.title, Country: s.country, University: s.university, Funding: s.funding, Deadline: `باقي ${s.daysLeft} يومًا`, Status: 'Verified', MatchScore: String(s.match) }, undefined, { w: 'fill', name: '→ details', on: { click: { to: 'P-m-details' } } });
  return protoFrame({
    key: 'P-m-explorer', name: 'Mobile Explorer', width: 390, height: 844,
    children: [
      row({ w: 'fill', h: 54, bg: 'surface', ps: 12, pe: 16, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
        row({ gap: 8, align: 'center' }, [row({ w: 36, h: 36, radius: 'md', align: 'center', justify: 'center', on: { click: { back: true } } }, [icon('chevron-right', { size: 20, color: 'navy/900' })]), text('استكشاف المنح', { role: 'h5', color: 'navy/900', weight: 600, size: 16 })]),
        icon('sliders-horizontal', { size: 19, color: 'navy/800' }),
      ]),
      col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 12, pb: 8, gap: 10 }, [
        row({ w: 'fill', h: 42, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', gap: 8 }, [icon('search', { size: 16, color: 'text-muted' }), text('ابحث بالاسم أو الدولة أو التخصص…', { role: 'body-sm', color: 'text-muted', size: 13 })]),
        row({ w: 'fill', gap: 8, align: 'center' }, [
          row({ w: 'fill', grow: true, h: 36, ps: 10, pe: 10, radius: 'md', bg: 'navy/900', align: 'center', justify: 'center', gap: 6 }, [icon('sliders-horizontal', { size: 14, color: 'text-on-navy' }), text('الفلاتر (3)', { role: 'label-sm', color: 'text-on-navy', weight: 600, size: 12 })]),
          row({ w: 'fill', grow: true, h: 36, ps: 10, pe: 10, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'between' }, [text('الأكثر توافقًا', { role: 'label-sm', color: 'text', size: 12 }), icon('chevron-down', { size: 14, color: 'text-muted' })]),
        ]),
      ]),
      row({ w: 'fill', ps: 16, pe: 16, pt: 6, pb: 6, align: 'center', justify: 'between' }, [text('66 منحة مطابقة', { role: 'label', color: 'navy/900', weight: 600, size: 13 }), text('الأعلى توافقًا', { role: 'meta', color: 'text-muted', size: 11 })]),
      col({ w: 'fill', gap: 10, ps: 16, pe: 16, h: 'hug' }, [SCHOLARSHIPS[0], SCHOLARSHIPS[1], SCHOLARSHIPS[3]].map(card)),
      spacer(true),
      row({ w: 'fill', h: 66, bg: 'surface', border: { color: 'border', w: 1, side: 'top' }, align: 'center', justify: 'between', ps: 8, pe: 8, pt: 6, pb: 10 }, [{ ico: 'house', l: 'الرئيسية', to: 'P-m-home' }, { ico: 'compass', l: 'استكشف' }, { ico: 'bookmark', l: 'المحفوظة' }, { ico: 'user-round', l: 'ملفي' }].map((t) => col({ w: 1, growRatio: 1, h: 'hug', align: 'center', gap: 3, on: t.to ? { click: { to: t.to } } : undefined }, [icon(t.ico, { size: 20, color: t.l === 'استكشف' ? 'navy/900' : 'text-muted' }), text(t.l, { role: 'meta', color: t.l === 'استكشف' ? 'navy/900' : 'text-muted', weight: t.l === 'استكشف' ? 600 : 400, size: 11, line: 14 })]))),
    ],
  });
}

export function pMobileDetails(): VNode {
  return protoFrame({
    key: 'P-m-details', name: 'Mobile Details', width: 390, height: 844,
    children: [
      row({ w: 'fill', h: 54, bg: 'surface', ps: 12, pe: 16, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
        row({ w: 36, h: 36, radius: 'md', align: 'center', justify: 'center', on: { click: { back: true } } }, [icon('chevron-right', { size: 20, color: 'navy/900' })]),
        text('تفاصيل المنحة', { role: 'label', color: 'navy/900', weight: 600, size: 14 }),
        row({ w: 36, h: 36, radius: 'md', align: 'center', justify: 'center' }, [icon('bookmark', { size: 19, color: 'navy/800' })]),
      ]),
      col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 16, gap: 10 }, [
        row({ gap: 6, wrap: true }, [inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'true' }), inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'ممولة كليًا', Dot: 'false' })]),
        text(SCHOLARSHIPS[0].title, { role: 'h2', color: 'navy/900', size: 22, line: 34 }),
        text(SCHOLARSHIPS[0].provider, { role: 'body-sm', color: 'text-2', size: 12, line: 20 }),
        row({ gap: 12, wrap: true }, [row({ gap: 5, align: 'center' }, [icon('map-pin', { size: 13, color: 'text-muted' }), text('تركيا', { role: 'meta', color: 'text', size: 12 })]), row({ gap: 5, align: 'center' }, [icon('graduation-cap', { size: 13, color: 'text-muted' }), text('ماجستير، دكتوراه', { role: 'meta', color: 'text', size: 12 })]), row({ gap: 5, align: 'center' }, [icon('languages', { size: 13, color: 'text-muted' }), text('TR / EN', { role: 'meta', color: 'text', size: 12, script: 'en' })])]),
      ]),
      col({ w: 'fill', h: 'hug', ps: 16, pe: 16, pt: 4, gap: 12 }, [
        row({ w: 'fill', p: 12, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'between' }, [
          col({ gap: 1 }, [text('الموعد النهائي', { role: 'meta', color: 'text-muted', size: 11 }), text('20 يناير 2027', { role: 'h5', color: 'navy/900', weight: 600 })]),
          row({ h: 26, ps: 10, pe: 10, radius: 'full', bg: 'warning/50', align: 'center' }, [text('باقي 36 يومًا', { role: 'label-sm', color: 'warning/700', weight: 600, size: 11 })]),
        ]),
        text('نظرة عامة', { role: 'h5', color: 'navy/900', weight: 600, size: 15 }),
        text('برنامج تمويل حكومي شامل يغطي الرسوم الدراسية وبدل المعيشة والتأمين الصحي ودورة اللغة التركية.', { role: 'body-sm', color: 'text', size: 13, line: 24 }),
        text('التغطية المالية', { role: 'h5', color: 'navy/900', weight: 600, size: 15 }),
        ...['الرسوم الدراسية كاملة', 'بدل شهري', 'تأمين صحي شامل', 'تذاكر السفر', 'دورة اللغة التركية'].map((c) => row({ w: 'fill', gap: 8, align: 'center' }, [icon('circle-check', { size: 15, color: 'green/600' }), text(c, { role: 'body-sm', color: 'text', size: 13, line: 22, w: 'fill', grow: true })])),
      ]),
      spacer(true),
      row({ w: 'fill', h: 70, bg: 'surface', ps: 16, pe: 16, gap: 10, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
        row({ w: 46, h: 46, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('bookmark', { size: 19, color: 'navy/800' })]),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'التقديم عبر المصدر الرسمي', 'Trailing icon': 'false' }, undefined, { w: 'fill', grow: true, h: 46, name: '→ official url', on: { click: { url: 'https://www.turkiyeburslari.gov.tr' } } }),
      ]),
    ],
  });
}

// ── Prototype map board ─────────────────────────────────────────────────────

export function protoMap(): VNode {
  const node = (t: string, s: string, tone: string, onClickTo?: string): VNode =>
    col({ w: 200, h: 'hug', p: 14, radius: 'lg', bg: 'surface', border: { color: tone === 'navy' ? 'navy/900' : 'border', w: tone === 'navy' ? 1.5 : 1 }, gap: 4, on: onClickTo ? { click: { to: onClickTo } } : undefined }, [
      row({ gap: 6, align: 'center' }, [box({ w: 8, h: 8, circle: true, bg: tone === 'navy' ? 'navy/900' : tone === 'green' ? 'green/600' : 'warning/600' }), text(t, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 20 })]),
      text(s, { role: 'meta', color: 'text-muted', size: 11, line: 16 }),
    ]);
  return col({ name: '07 — Prototype · connection map', w: 1440, h: 'hug', bg: 'bg', p: 64, gap: 24 }, [
    col({ gap: 6 }, [
      text('خريطة النماذج التفاعلية — Interactive Prototype Map', { role: 'h1', color: 'navy/900' }),
      text('اضغط على أي شاشة أدناه للانتقال إليها داخل النموذج. كل الشاشات مرتبطة بروابط تفاعلية حقيقية في Figma (Smart Animate).', { role: 'body', color: 'text-2', w: 880 }),
    ]),
    row({ w: 'fill', gap: 16, align: 'start', wrap: true }, [
      node('الصفحة الرئيسية', 'نقطة البداية — البحث والأزرار', 'navy', 'P-home'),
      node('استكشاف المنح', 'نتائج وفلاتر وترتيب', 'green', 'P-explorer'),
      node('تفاصيل المنحة', 'نظرة عامة · تمويل · أهلية', 'green', 'P-details'),
      node('تسجيل الدخول', 'الدخول إلى بوابة الطالب', 'green', 'P-login'),
      node('إنشاء حساب', 'البدء بإنشاء الملف', 'green', 'P-register'),
      node('إعداد الملف', 'خطوة 4 من 10', 'green', 'P-onboarding'),
      node('لوحة التحكم', 'نظرة عامة للطالب', 'green', 'P-dashboard'),
      node('التوصيات المخصصة', 'نسبة التوافق والتفصيل', 'green', 'P-recommendations'),
      node('مراجعة المنح', 'بوابة الإدارة — التحقق', 'warning', 'P-admin'),
      node('جوال — الرئيسية', '390px', 'green', 'P-m-home'),
      node('جوال — الاستكشاف', '390px', 'green', 'P-m-explorer'),
      node('جوال — التفاصيل', '390px', 'green', 'P-m-details'),
    ]),
    col({ w: 'fill', h: 'hug', p: 20, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 10 }, [
      row({ gap: 8, align: 'center' }, [icon('workflow', { size: 18, color: 'navy/800' }), text('المسارات الرئيسية', { role: 'h4', color: 'navy/900' })]),
      ...['المسار 1 — الزائر: الرئيسية → استكشاف المنح → تفاصيل المنحة → الرابط الرسمي', 'المسار 2 — الطالب الجديد: إنشاء حساب → إعداد الملف (10 خطوات) → لوحة التحكم', 'المسار 3 — الطالب العائد: تسجيل الدخول → لوحة التحكم → التوصيات → تفاصيل المنحة', 'المسار 4 — الإدارة: نظرة عامة → قائمة التحقق → الموافقة والنشر', 'المسار 5 — الجوال: الرئيسية → الاستكشاف → التفاصيل → زر التقديم'].map((t) => row({ gap: 8, align: 'center' }, [icon('corner-down-left', { size: 14, color: 'green/600' }), text(t, { role: 'body-sm', color: 'text-2', size: 13, line: 20 })])),
    ]),
  ]);
}

export function prototypeScreens(): ScreenDef[] {
  return [
    { key: 'p-map', page: '07', title: 'خريطة النماذج التفاعلية — Prototype Map', width: 1440, build: protoMap },
    { key: 'p-home', page: '07', title: 'P / Homepage', width: 1440, build: pPublicHome },
    { key: 'p-explorer', page: '07', title: 'P / Explorer', width: 1440, build: pExplorer },
    { key: 'p-details', page: '07', title: 'P / Details', width: 1440, build: pDetails },
    { key: 'p-login', page: '07', title: 'P / Login', width: 1440, build: pLogin },
    { key: 'p-register', page: '07', title: 'P / Register', width: 1440, build: pRegister },
    { key: 'p-onboarding', page: '07', title: 'P / Onboarding', width: 1440, build: pOnboarding },
    { key: 'p-dashboard', page: '07', title: 'P / Dashboard', width: 1440, build: pDashboard },
    { key: 'p-recommendations', page: '07', title: 'P / Recommendations', width: 1440, build: pRecommendations },
    { key: 'p-admin', page: '07', title: 'P / Admin Verify', width: 1440, build: pAdmin },
    { key: 'p-m-home', page: '07', title: 'P / Mobile Home (390)', width: 390, build: pMobileHome },
    { key: 'p-m-explorer', page: '07', title: 'P / Mobile Explorer (390)', width: 390, build: pMobileExplorer },
    { key: 'p-m-details', page: '07', title: 'P / Mobile Details (390)', width: 390, build: pMobileDetails },
  ];
}
