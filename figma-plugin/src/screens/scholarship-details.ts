// ─────────────────────────────────────────────────────────────────────────────
// 03 — Scholarship Details (Public + signed-in entry point)
// Overview · Funding · Eligibility · Academic & language requirements ·
// Required documents · Application procedure · Important dates · Official
// link · Source & verification ledger.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, ring, type VNode } from '../core/vdom';
import type { ScreenDef } from './index';
import { W, card, meta, keyValue, section } from './kit';
import { SCHOLARSHIPS, DOCUMENTS } from '../core/data';

const S0 = SCHOLARSHIPS[0];

function heroHeader(): VNode {
  return col({ name: 'Detail header', w: 'fill', h: 'hug', bg: 'surface', border: { color: 'border', w: 1, side: 'bottom' }, pt: 20, pb: 28, ps: W.pad, pe: W.pad, gap: 16 }, [
    inst('Breadcrumb', { 'Item 1': 'الرئيسية', 'Item 2': 'المنح', Current: 'منحة الحكومة التركية — Türkiye Bursları' }),
    row({ w: 'fill', gap: 24, align: 'start', justify: 'between' }, [
      col({ gap: 12, w: 'fill', grow: true, h: 'hug' }, [
        row({ gap: 8, align: 'center', wrap: true }, [
          inst('Badge', { Tone: 'Verified', Size: 'MD', Label: 'موثّقة', Dot: 'true' }),
          inst('Badge', { Tone: 'Featured', Size: 'MD', Label: 'مميزة', Dot: 'false' }),
          inst('Badge', { Tone: 'Navy', Size: 'MD', Label: 'ممولة كليًا', Dot: 'false' }),
          inst('Badge', { Tone: 'Neutral', Size: 'MD', Label: 'مفتوحة للتقديم', Dot: 'false' }),
        ]),
        text(S0.title, { role: 'h1', color: 'navy/900', w: 'fill' }),
        text(S0.provider, { role: 'body-lg', color: 'text-2', w: 'fill' }),
        row({ gap: 20, align: 'center', wrap: true, pt: 4 }, [
          row({ gap: 6, align: 'center' }, [icon('map-pin', { size: 16, color: 'text-muted' }), text('تركيا', { role: 'label', color: 'text', weight: 500 })]),
          row({ gap: 6, align: 'center' }, [icon('building', { size: 16, color: 'text-muted' }), text('جامعة إسطنبول', { role: 'label', color: 'text', weight: 500 })]),
          row({ gap: 6, align: 'center' }, [icon('graduation-cap', { size: 16, color: 'text-muted' }), text('ماجستير، دكتوراه', { role: 'label', color: 'text', weight: 500 })]),
          row({ gap: 6, align: 'center' }, [icon('languages', { size: 16, color: 'text-muted' }), text('التركية أو الإنجليزية', { role: 'label', color: 'text', weight: 500 })]),
        ]),
      ]),
      // action panel
      col({ w: 300, h: 'hug', p: 16, radius: 'lg', bg: 'bg', border: { color: 'border', w: 1 }, gap: 10 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          col({ gap: 1 }, [text('الموعد النهائي', { role: 'meta', color: 'text-muted' }), text('20 يناير 2027', { role: 'h4', color: 'navy/900' })]),
          row({ w: 'hug', h: 32, ps: 10, pe: 10, radius: 'md', bg: 'warning/50', align: 'center', justify: 'center' }, [text('باقي 36 يومًا', { role: 'label-sm', color: 'warning/700', weight: 600 })]),
        ]),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'التقديم عبر المصدر الرسمي', 'Trailing icon': 'false', 'Leading icon': 'true' }, { '#Label': { text: 'التقديم عبر المصدر الرسمي' } }, { w: 'fill' }),
        row({ w: 'fill', gap: 8 }, [
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'حفظ', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'مشاركة', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
        ]),
        text('ينقلك الزر إلى موقع الجهة المانحة الرسمي في نافذة جديدة.', { role: 'meta', color: 'text-muted', size: 11, line: 16 }),
      ]),
    ]),
  ]);
}

function stickySubnav(): VNode {
  return row({ name: 'Section nav', w: 'fill', h: 52, bg: 'surface', ps: W.pad, pe: W.pad, border: { color: 'border', w: 1, side: 'bottom' }, align: 'center', justify: 'between' }, [
    row({ gap: 28, align: 'center' }, [
      col({ gap: 0 }, [text('نظرة عامة', { role: 'label', color: 'navy/900', weight: 600 }), box({ w: 'fill', h: 2, bg: 'navy/900' })]),
      text('التمويل', { role: 'label', color: 'text-2', weight: 500 }),
      text('الأهلية والشروط', { role: 'label', color: 'text-2', weight: 500 }),
      text('المستندات', { role: 'label', color: 'text-2', weight: 500 }),
      text('إجراءات التقديم', { role: 'label', color: 'text-2', weight: 500 }),
      text('المواعيد', { role: 'label', color: 'text-2', weight: 500 }),
      text('المصدر والتحقق', { role: 'label', color: 'text-2', weight: 500 }),
    ]),
    row({ gap: 8, align: 'center' }, [
      icon('shield-check', { size: 16, color: 'green/700' }),
      text('آخر تحقق: 12 ديسمبر 2026', { role: 'meta', color: 'text-2', size: 12 }),
    ]),
  ]);
}

/** Compact in-page nav for the signed-in student context */
function inPageNav(active: string, items: string[]): VNode {
  return col({ name: 'In-page nav', w: 240, h: 'hug', gap: 2, p: 12, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 } }, [
    text('في هذه الصفحة', { role: 'overline', color: 'text-muted', size: 11, upper: false }),
    ...items.map((it) => row({ w: 'fill', h: 36, ps: 10, pe: 10, radius: 'sm', bg: it === active ? 'navy/50' : undefined, align: 'center', gap: 8 }, [
      box({ w: 3, h: 16, radius: 'full', bg: it === active ? 'navy/900' : { token: 'surface', a: 0 } }),
      text(it, { role: 'label', color: it === active ? 'navy/900' : 'text-2', weight: it === active ? 600 : 500, size: 13 }),
    ])),
  ]);
}

function overviewSection(): VNode {
  return col({ name: 'Overview', w: 'fill', h: 'hug', gap: 16 }, [
    text('نظرة عامة', { role: 'h2', color: 'navy/900' }),
    text('منحة الحكومة التركية (Türkiye Bursları) برنامج تمويل حكومي شامل للطلاب الدوليين يغطي الرسوم الدراسية وبدل المعيشة والتأمين الصحي ودورة اللغة التركية. تُقدَّم المنحة للدراسة في الجامعات التركية الحكومية وفق قائمة تخصصات سنوية معلنة على البوابة الرسمية.', { role: 'body-lg', color: 'text', w: 'fill' }),
    row({ w: 'fill', gap: 16, wrap: true }, [
      keyValue('نوع المنحة', 'حكومية · ممولة كليًا', { w: 220 }),
      keyValue('المستويات المتاحة', 'ماجستير · دكتوراه', { w: 220 }),
      keyValue('لغة الدراسة', 'التركية أو الإنجليزية', { w: 220 }),
      keyValue('مدة التمويل', 'حتى 4 سنوات', { w: 220 }),
      keyValue('الدولة', 'تركيا', { w: 220 }),
    ]),
  ]);
}

function fundingSection(): VNode {
  const items = [
    { ico: 'wallet', t: 'الرسوم الدراسية', d: 'تغطية كاملة لرسوم التسجيل في الجامعة والتخصص المقبول.' },
    { ico: 'hand-coins', t: 'بدل شهري', d: 'بدل معيشة يُصرف شهريًا حسب المستوى الدراسي وطبيعة البرنامج.' },
    { ico: 'heart-pulse', t: 'التأمين الصحي', d: 'تأمين صحي شامل خلال فترة الدراسة في تركيا.' },
    { ico: 'plane', t: 'تذاكر السفر', d: 'تذكرة ذهاب وعودة في بداية ونهاية فترة المنحة.' },
    { ico: 'languages', t: 'دورة اللغة التركية', d: 'سنة تحضيرية للغة التركية للطلاب المقبولين في البرامج التركية.' },
    { ico: 'house', t: 'السكن الجامعي', d: 'أولوية في الإقامة بالسكن الطلابي التابع للجامعة.' },
  ];
  return col({ name: 'Funding', w: 'fill', h: 'hug', gap: 16 }, [
    row({ w: 'fill', align: 'center', justify: 'between' }, [
      col({ gap: 4 }, [text('التمويل والتغطية المالية', { role: 'h2', color: 'navy/900' }), text('ما تشمله المنحة كليًا وما يبقى على الطالب.', { role: 'body', color: 'text-2' })]),
      inst('Badge', { Tone: 'Featured', Size: 'MD', Label: 'ممولة كليًا', Dot: 'false' }),
    ]),
    row({ w: 'fill', gap: 16, wrap: true, cols: 3 }, items.map((it) =>
      card({ name: 'Funding item', pad: 16, gap: 10 }, [
        row({ w: 'fill', gap: 10, align: 'center' }, [
          row({ w: 36, h: 36, radius: 'md', bg: 'green/50', align: 'center', justify: 'center' }, [icon(it.ico, { size: 18, color: 'green/700' })]),
          text(it.t, { role: 'h5', color: 'navy/900', weight: 600, size: 14, line: 22 }),
        ]),
        text(it.d, { role: 'body-sm', color: 'text-2', size: 13, line: 21 }),
      ]),
    )),
    inst('Alert', { Tone: 'Info', Title: 'ملاحظة عن التغطية', Message: 'لا تتضمن المنحة بعض النفقات الشخصية مثل السكن الخاص خارج الحرم. راجع الدليل الرسمي للطالب للتفاصيل الكاملة.' }),
  ]);
}

function eligibilityRow(label: string, value: string, state: 'met' | 'near' | 'missing' | 'info'): VNode {
  const t = {
    met: { ico: 'circle-check', c: 'green/700', bg: 'green/50', b: 'green/200', tag: 'مستوفى', tc: 'Verified' },
    near: { ico: 'circle-alert', c: 'warning/700', bg: 'warning/50', b: 'warning/border', tag: 'قريب', tc: 'Pending' },
    missing: { ico: 'circle-x', c: 'error/700', bg: 'error/50', b: 'error/border', tag: 'غير مستوفى', tc: 'Rejected' },
    info: { ico: 'info', c: 'info/700', bg: 'info/50', b: 'info/border', tag: 'معلومة', tc: 'Info' },
  }[state];
  return row({ w: 'fill', gap: 12, p: 14, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center' }, [
    row({ w: 32, h: 32, radius: 'sm', bg: t.bg, align: 'center', justify: 'center' }, [icon(t.ico, { size: 18, color: t.c })]),
    col({ gap: 1, w: 'fill', grow: true }, [text(label, { role: 'label', color: 'navy/900', weight: 600, size: 14, line: 22 }), text(value, { role: 'body-sm', color: 'text-2', size: 13, line: 20 })]),
    inst('Badge', { Tone: t.tc, Size: 'SM', Label: t.tag, Dot: 'false' }),
  ]);
}

function eligibilitySection(): VNode {
  return col({ name: 'Eligibility', w: 'fill', h: 'hug', gap: 16 }, [
    row({ w: 'fill', align: 'center', justify: 'between' }, [
      col({ gap: 4 }, [text('الأهلية والشروط الأكاديمية', { role: 'h2', color: 'navy/900' }), text('مقارنة تلقائية لملفك مع الشروط المعلنة — الحالة للمعاينة الإرشادية فقط.', { role: 'body', color: 'text-2' })]),
      inst('Badge', { Tone: 'Verified', Size: 'MD', Label: '3 من 6 مستوفاة', Dot: 'false' }),
    ]),
    card({ name: 'Eligibility card', pad: 16, gap: 10 }, [
      eligibilityRow('الحد الأدنى للمعدل', '3.00 من 4.00 — معدلك 3.62', 'met'),
      eligibilityRow('التخصص المقبول', 'علم الحاسوب والهندسة وتقنية المعلومات — تخصصك: علم الحاسوب', 'met'),
      eligibilityRow('المرحلة الدراسية', 'البكالوريوس (سنة أخيرة) أو خريج — أنت في السنة الأخيرة', 'met'),
      eligibilityRow('شرط العمر', 'ألا يزيد العمر على 30 سنة للماجستير — تنطبق عليك', 'near'),
      eligibilityRow('إتقان اللغة', 'IELTS 6.5 أو TOEFL 79 أو شهادة اللغة التركية — لديك IELTS 7.0', 'met'),
      eligibilityRow('خطاب التوصية', 'خطابا توصية أكاديمية — لديك خطاب واحد جاهز', 'missing'),
    ]),
    row({ w: 'fill', gap: 8, align: 'center' }, [
      icon('info', { size: 14, color: 'text-muted' }),
      text('تُحدّث هذه المقارنة تلقائيًا عند تعديل ملفك الأكاديمي. القرار النهائي للأهلية يعود للجهة المانحة.', { role: 'meta', color: 'text-muted', size: 12, line: 18 }),
    ]),
  ]);
}

function languageSection(): VNode {
  const req = (lang: string, min: string, prov: string, ok: boolean) =>
    row({ w: 'fill', gap: 12, p: 14, radius: 'md', bg: 'bg', align: 'center' }, [
      row({ w: 36, h: 36, radius: 'sm', bg: ok ? 'green/50' : 'warning/50', align: 'center', justify: 'center' }, [text(lang, { role: 'meta', color: ok ? 'green/700' : 'warning/700', weight: 700, size: 11, line: 14, script: 'en' })]),
      col({ gap: 1, w: 'fill', grow: true }, [text(`${lang === 'EN' ? 'الإنجليزية' : 'التركية'} — الحد الأدنى`, { role: 'label', color: 'navy/900', weight: 600, size: 14 }), text(min, { role: 'body-sm', color: 'text-2' })]),
      col({ gap: 1, align: 'end', w: 'hug' }, [text('إثباتك', { role: 'meta', color: 'text-muted', size: 11 }), text(prov, { role: 'label', color: ok ? 'green/700' : 'warning/700', weight: 600, script: 'en' })]),
      icon(ok ? 'circle-check' : 'circle-alert', { size: 18, color: ok ? 'green/600' : 'warning/600' }),
    ]);
  return card({ name: 'Language requirements', pad: 20, gap: 12 }, [
    row({ gap: 10, align: 'center' }, [icon('languages', { size: 20, color: 'navy/800' }), text('متطلبات اللغة', { role: 'h4', color: 'navy/900' })]),
    req('EN', 'IELTS 6.5 · TOEFL iBT 79', 'IELTS 7.0 ✓', true),
    req('TR', 'TÖMER C1 أو سنة تحضيرية', 'غير متوفر', false),
    text('يكفي إثبات إحدى اللغتين، بحسب اللغة التي تُدرَّس بها في الجامعة والتخصص.', { role: 'meta', color: 'text-muted', size: 12, line: 18 }),
  ]);
}

function documentsSection(): VNode {
  return col({ name: 'Documents', w: 'fill', h: 'hug', gap: 16 }, [
    text('المستندات المطلوبة', { role: 'h2', color: 'navy/900' }),
    text('جهّز مستنداتك قبل بدء الطلب. تُرفع نسخ إلكترونية واضحة عبر البوابة الرسمية، وقد يُطلب أصلها لاحقًا.', { role: 'body', color: 'text-2' }),
    col({ w: 'fill', gap: 8, h: 'hug' }, DOCUMENTS.map((d, i) =>
      inst('DocRow', { State: i === 0 || i === 1 || i === 2 ? 'Uploaded' : i === 4 ? 'Missing' : d.required ? 'Required' : 'Optional', Name: d.name }),
    )),
  ]);
}

function procedureSection(): VNode {
  const st = [
    { n: '1', t: 'إنشاء الحساب على البوابة الرسمية', d: 'سجّل بياناتك وأضف بريدك الإلكتروني وتطابق مع الطلب.' },
    { n: '2', t: 'تعبئة الطلب واختيار التخصصات', d: 'اختر حتى 12 تخصصًا بالترتيب حسب الأفضلية.' },
    { n: '3', t: 'رفع المستندات', d: 'ارفع الشهادات وخطابات التوصية وخطاب الدافع والجواز.' },
    { n: '4', t: 'التقديم قبل الموعد النهائي', d: 'احرص على الإرسال قبل 20 يناير 2027.' },
    { n: '5', t: 'المقابلة والنتيجة', d: 'تتواصل اللجنة مع المرشحين ثم تُعلن النتائج على الحساب.' },
  ];
  return col({ name: 'Procedure', w: 'fill', h: 'hug', gap: 16 }, [
    text('إجراءات التقديم', { role: 'h2', color: 'navy/900' }),
    col({ w: 'fill', gap: 4, h: 'hug' }, st.map((s, i) =>
      row({ w: 'fill', gap: 14, align: 'start' }, [
        col({ w: 32, h: 'hug', align: 'center', gap: 0 }, [
          row({ w: 32, h: 32, radius: 'full', bg: i === 0 ? 'navy/900' : 'navy/50', align: 'center', justify: 'center' }, [text(s.n, { role: 'label', color: i === 0 ? 'text-on-navy' : 'navy/800', weight: 700, script: 'en' })]),
          i < st.length - 1 ? box({ w: 2, h: 44, bg: 'border' }) : frame({ hidden: true }),
        ]),
        col({ gap: 2, w: 'fill', grow: true, pb: 12 }, [text(s.t, { role: 'h5', color: 'navy/900', weight: 600 }), text(s.d, { role: 'body-sm', color: 'text-2' })]),
      ]),
    )),
  ]);
}

function datesSection(): VNode {
  const items = [
    { state: 'Done', t: 'فتح باب التقديم', d: '1 يناير 2027' },
    { state: 'Current', t: 'الموعد النهائي للتقديم', d: '20 يناير 2027 · باقي 36 يومًا' },
    { state: 'Upcoming', t: 'إعلان المرشحين للمقابلة', d: 'مارس 2027' },
    { state: 'Upcoming', t: 'إعلان النتائج النهائية', d: 'أبريل 2027' },
  ];
  return card({ name: 'Important dates', pad: 20, gap: 6 }, [
    row({ gap: 10, align: 'center', pb: 8 }, [icon('calendar-days', { size: 20, color: 'navy/800' }), text('المواعيد المهمة', { role: 'h4', color: 'navy/900' })]),
    ...items.map((i) => inst('TimelineItem', { State: i.state, Title: i.t, Date: i.d, Note: '' })),
  ]);
}

function sourceSection(): VNode {
  return card({ name: 'Source & verification', pad: 20, gap: 14 }, [
    row({ w: 'fill', align: 'center', justify: 'between' }, [
      row({ gap: 10, align: 'center' }, [icon('shield-check', { size: 20, color: 'green/700' }), text('المصدر والتحقق', { role: 'h4', color: 'navy/900' })]),
      inst('Badge', { Tone: 'Verified', Size: 'MD', Label: 'موثّقة', Dot: 'true' }),
    ]),
    box({ w: 'fill', h: 1, bg: 'border' }),
    row({ w: 'fill', gap: 16 }, [keyValue('الجهة المانحة', 'رئاسة الأتراك في الخارج والمجتمعات ذات الصلة', { grow: true }), keyValue('تاريخ آخر تحقق', '12 ديسمبر 2026', { grow: true })]),
    row({ w: 'fill', gap: 16 }, [keyValue('المصدر الرسمي', 'turkiyeburslari.gov.tr', { grow: true }), keyValue('المسؤول عن التحقق', 'فريق تحقق مسار', { grow: true })]),
    row({ w: 'fill', gap: 10, align: 'center', p: 10, radius: 'md', bg: 'green/50' }, [
      icon('history', { size: 16, color: 'green/700' }),
      text('سجل التغييرات: تحديث الموعد النهائي (9 ديسمبر 2026) · إضافة دورة اللغة التركية إلى التغطية (28 نوفمبر 2026).', { role: 'meta', color: 'green/700', size: 12, line: 18, w: 'fill', grow: true }),
    ]),
    row({ w: 'fill', gap: 8, align: 'center' }, [icon('external-link', { size: 14, color: 'navy/800' }), text('زيارة الإعلان الرسمي — turkiyeburslari.gov.tr', { role: 'label', color: 'navy/800', weight: 600 })]),
  ]);
}

function disclaimerBar(): VNode {
  return row({ w: 'fill', gap: 10, align: 'center', p: 14, radius: 'md', bg: 'bg', border: { color: 'border', w: 1 } }, [
    icon('info', { size: 16, color: 'text-muted' }),
    text('مسار منصة معلوماتية مستقلة ولا يقدّم الطلبات نيابة عنك. تُقدَّم جميع الطلبات عبر القنوات الرسمية للجهة المانحة.', { role: 'meta', color: 'text-2', size: 12, line: 18, w: 'fill', grow: true }),
  ]);
}

export function detailsScreens(): ScreenDef[] {
  const page = (opts: { signedIn?: boolean } = {}): VNode => col({ name: opts.signedIn ? 'Scholarship details / signed-in' : 'Scholarship details / public', w: W.desktop, h: 'hug', bg: 'bg' }, [
    opts.signedIn ? frame({ hidden: true }) : inst('PublicHeader', { State: 'Default', Auth: 'Guest' }, undefined, { name: 'Header' }),
    opts.signedIn ? row({ w: 'fill', h: 64, bg: 'surface', ps: 48, pe: 48, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      row({ gap: 16, align: 'center' }, [inst('LogoBlock'), inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'بوابة الطالب', Dot: 'false' })]),
      row({ gap: 12, align: 'center' }, [icon('bell', { size: 18, color: 'text-2' }), inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }), text('سارة إبراهيم', { role: 'label', color: 'text', weight: 500 })]),
    ]) : frame({ hidden: true }),
    heroHeader(),
    stickySubnav(),
    // body grid
    row({ w: 'fill', h: 'hug', ps: W.pad, pe: W.pad, pt: 32, pb: 48, gap: 32, align: 'start' }, [
      // main col
      col({ w: 'fill', grow: true, h: 'hug', gap: 40 }, [
        overviewSection(),
        fundingSection(),
        eligibilitySection(),
        row({ w: 'fill', gap: 24, align: 'start' }, [col({ w: 'fill', grow: true, gap: 0 }, [languageSection()]), col({ w: 'fill', grow: true, gap: 0 }, [sourceSection()])]),
        documentsSection(),
        procedureSection(),
      ]),
      // aside
      col({ w: 300, h: 'hug', gap: 16 }, [
        inPageNav('نظرة عامة', ['نظرة عامة', 'التمويل', 'الأهلية والشروط', 'المتطلبات اللغوية', 'المستندات', 'إجراءات التقديم', 'المواعيد المهمة', 'المصدر والتحقق']),
        card({ name: 'Key facts', pad: 16, gap: 12 }, [
          text('حقائق سريعة', { role: 'h5', color: 'navy/900', weight: 600, size: 14 }),
          row({ w: 'fill', justify: 'between' }, [text('الموعد النهائي', { role: 'meta', color: 'text-muted' }), text('20 يناير 2027', { role: 'label', color: 'navy/900', weight: 600, script: 'ar' })]),
          row({ w: 'fill', justify: 'between' }, [text('المستويات', { role: 'meta', color: 'text-muted' }), text('ماجستير، دكتوراه', { role: 'label', color: 'navy/900', weight: 600 })]),
          row({ w: 'fill', justify: 'between' }, [text('اللغة', { role: 'meta', color: 'text-muted' }), text('TR / EN', { role: 'label', color: 'navy/900', weight: 600, script: 'en' })]),
          row({ w: 'fill', justify: 'between' }, [text('التغطية', { role: 'meta', color: 'text-muted' }), text('كاملة', { role: 'label', color: 'navy/900', weight: 600 })]),
          row({ w: 'fill', justify: 'between' }, [text('عدد المقاعد', { role: 'meta', color: 'text-muted' }), text('سنوي · مفتوح', { role: 'label', color: 'navy/900', weight: 600 })]),
        ]),
        datesSection(),
        inst('Tip', { Title: 'هل تريد حفظ المنحة؟', Body: 'احفظها لتتابع أي تغيير في المواعيد أو الشروط وتظهر ضمن قائمة المحفوظات.' }),
      ]),
    ]),
    col({ w: 'fill', h: 'hug', ps: W.pad, pe: W.pad, pb: 32 }, [disclaimerBar()]),
    opts.signedIn ? frame({ hidden: true }) : inst('PublicFooter', {}, undefined, { name: 'Footer' }),
  ]);

  return [
    { key: 'det-public', page: '03', title: 'تفاصيل المنحة — Scholarship Details (Public, 1440)', width: W.desktop, build: () => page({ signedIn: false }) },
    { key: 'det-student', page: '03', title: 'تفاصيل المنحة — Scholarship Details (Signed-in student)', width: W.desktop, build: () => page({ signedIn: true }) },
  ];
}
