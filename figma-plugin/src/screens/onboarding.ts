// ─────────────────────────────────────────────────────────────────────────────
// 02 — Student Application · B. Onboarding (10 steps)
// Structured multi-step profile builder with progress rail, validation states
// and a live "why we ask" guidance panel.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, type VNode, type Overrides } from '../core/vdom';
import type { ScreenDef } from './index';
import { W, meta } from './kit';
import { field, fieldError, orDivider } from './app-kit';
import { COUNTRIES, DEGREE_LEVELS, STUDY_FIELDS, LANGUAGES, SKILLS } from '../core/data';

const STEPS = [
  { n: '01', t: 'المعلومات الشخصية', d: 'الاسم والتواصل' },
  { n: '02', t: 'الخلفية الأكاديمية', d: 'المرحلة الحالية' },
  { n: '03', t: 'الجامعة والتخصص', d: 'مؤسستك الدراسية' },
  { n: '04', t: 'المعدل والساعات', d: 'الأداء الأكاديمي' },
  { n: '05', t: 'إتقان اللغات', d: 'الاختبارات والمستويات' },
  { n: '06', t: 'المهارات والكفاءات', d: 'ما تتقنه' },
  { n: '07', t: 'الدول المفضلة', d: 'أين تريد الدراسة' },
  { n: '08', t: 'المستويات المفضلة', d: 'ماجستير، دكتوراه…' },
  { n: '09', t: 'تفضيلات التمويل', d: 'كلي، جزئي…' },
  { n: '10', t: 'الاهتمامات الأكاديمية', d: 'مجالاتك' },
];

const TOTAL = STEPS.length;

function onboardingShell(stepIndex: number, opts: { title: string; subtitle: string; body: VNode[]; side: VNode[]; primary: string; secondary?: string; hint?: string; error?: boolean }): VNode {
  const step = STEPS[stepIndex];
  const pct = Math.round(((stepIndex + 1) / TOTAL) * 100);
  return col({ name: `Onboarding / ${step.n} ${step.t}`, w: W.desktop, h: 'hug', bg: 'bg' }, [
    // top bar
    row({ w: 'fill', h: 72, bg: 'surface', ps: 48, pe: 48, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      inst('LogoBlock'),
      row({ gap: 20, align: 'center' }, [
        row({ gap: 8, align: 'center', w: 280 }, [
          text(`الخطوة ${step.n} من ${TOTAL}`, { role: 'label', color: 'text-2', weight: 500, script: 'ar' }),
          box({ w: 1, h: 1, growRatio: 1, bg: 'border' }),
          box({ w: 1, h: 1, growRatio: pct, bg: 'green/600' }),
        ]),
        text(`${pct}%`, { role: 'label', color: 'navy/900', weight: 600, script: 'en' }),
      ]),
      row({ gap: 8, align: 'center' }, [
        icon('circle-help', { size: 18, color: 'text-muted' }),
        text('تحتاج مساعدة؟', { role: 'label', color: 'text-2', weight: 500 }),
      ]),
    ]),

    // main content
    row({ w: 'fill', h: 'hug', ps: 48, pe: 48, pt: 32, pb: 48, gap: 32, align: 'start' }, [
      // step rail (start)
      col({ name: 'Step rail', w: 280, h: 'hug', p: 20, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 2 }, [
        text('ملفك الأكاديمي', { role: 'overline', color: 'text-muted', size: 11 }),
        ...STEPS.map((s, i) => railRow(s, i, stepIndex)),
      ]),

      // form card
      col({ name: 'Form card', w: 'fill', grow: true, h: 'hug', p: 32, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 24 }, [
        col({ gap: 6, w: 'fill' }, [
          row({ gap: 8, align: 'center' }, [
            inst('Badge', { Tone: opts.error ? 'Rejected' : 'Navy', Size: 'SM', Label: `الخطوة ${step.n}`, Dot: 'false' }),
            text(step.d, { role: 'meta', color: 'text-muted' }),
          ]),
          text(opts.title, { role: 'h2', color: 'navy/900', w: 'fill' }),
          text(opts.subtitle, { role: 'body', color: 'text-2', w: 'fill' }),
        ]),
        ...opts.body,
        // footer nav
        row({ w: 'fill', gap: 12, align: 'center', justify: 'between', pt: 8, border: { color: 'border', w: 1, side: 'top' } }, [
          opts.secondary ? inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: opts.secondary, 'Trailing icon': 'false' }) : inst('Button', { Variant: 'Ghost', Size: 'MD', State: 'Default', Label: 'حفظ والمتابعة لاحقًا', 'Trailing icon': 'false' }),
          row({ gap: 10, align: 'center' }, [
            opts.hint ? text(opts.hint, { role: 'meta', color: 'text-muted' }) : frame({ hidden: true }),
            inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: opts.primary, 'Trailing icon': 'true' }),
          ]),
        ]),
      ]),

      // guidance panel (end)
      col({ name: 'Guidance', w: 260, h: 'hug', gap: 16 }, [
        ...opts.side,
        inst('Tip', { Title: 'لماذا نسأل؟', Body: 'تُستخدم هذه المعلومات فقط لمطابقة ملفك مع شروط المنح، ويمكنك تعديلها في أي وقت من صفحة ملفك.' }),
      ]),
    ]),
  ]);
}

function railRow(s: { n: string; t: string; d: string }, i: number, current: number): VNode {
  const done = i < current, cur = i === current;
  return row({ w: 'fill', h: 44, ps: 10, pe: 10, radius: 'md', bg: cur ? 'navy/50' : undefined, gap: 10, align: 'center' }, [
    row({ w: 24, h: 24, radius: 'full', bg: done ? 'green/600' : cur ? 'navy/900' : 'bg-subtle', align: 'center', justify: 'center' }, [
      done ? icon('check', { size: 12, color: 'text-on-navy', stroke: 2.5 }) : text(s.n, { role: 'meta', color: cur ? 'text-on-navy' : 'text-muted', weight: 600, size: 11, line: 14, script: 'en' }),
    ]),
    col({ gap: 0, w: 'fill', grow: true }, [
      text(s.t, { role: 'label', color: cur ? 'navy/900' : done ? 'text-2' : 'text-muted', weight: cur ? 600 : 500, size: 13, line: 18, truncate: true }),
    ]),
  ]);
}

// ── Shared bodies ────────────────────────────────────────────────────────────

const twoCol = (a: VNode, b: VNode) => row({ w: 'fill', gap: 16, align: 'start' }, [col({ w: 'fill', grow: true, gap: 16 }, [a]), col({ w: 'fill', grow: true, gap: 16 }, [b])]);

function step1(): VNode {
  return onboardingShell(0, {
    title: 'أخبرنا من أنت', subtitle: 'هذه المعلومات الأساسية تُستخدم في ملفك الأكاديمي ولا تظهر لأي جهة مانحة.',
    body: [
      twoCol(field('الاسم الأول', 'سارة'), field('اسم العائلة', 'إبراهيم')),
      twoCol(field('البريد الإلكتروني', 'sara.ibrahim@example.ps', { leading: true, icon: 'mail' }), field('رقم الهاتف (اختياري)', '+970 5X XXX XXXX', { leading: true, icon: 'phone' })),
      twoCol(
        inst('SelectField', { State: 'Default', Label: 'المدينة', Value: 'نابلس' }),
        inst('SelectField', { State: 'Default', Label: 'الدولة', Helper: '', Value: 'فلسطين' }),
      ),
      inst('Checkbox', { State: 'On', Label: 'أرغب في تلقي إشعارات المنح المطابقة لملفي عبر البريد الإلكتروني' }),
    ],
    side: [
      col({ w: 'fill', gap: 10, p: 16, radius: 'lg', bg: 'navy/50', h: 'hug' }, [
        row({ gap: 8, align: 'center' }, [icon('lock', { size: 16, color: 'navy/800' }), text('بياناتك محمية', { role: 'label', color: 'navy/900', weight: 600 })]),
        text('لا نشارك بياناتك مع أي جهة مانحة. تُستخدم المطابقة داخليًا فقط.', { role: 'body-sm', color: 'text-2' }),
      ]),
      col({ w: 'fill', gap: 10, p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, h: 'hug' }, [
        text('يستغرق إكمال الملف', { role: 'meta', color: 'text-muted' }),
        text('5 دقائق تقريبًا', { role: 'h3', color: 'navy/900' }),
        text('يمكنك الحفظ والمتابعة في أي وقت.', { role: 'body-sm', color: 'text-2' }),
      ]),
    ],
    primary: 'التالي: الخلفية الأكاديمية',
  });
}

function step2(): VNode {
  const opt = (label: string, on: boolean) =>
    row({ w: 'fill', h: 64, ps: 16, pe: 16, radius: 'md', bg: on ? 'navy/50' : 'surface', border: { color: on ? 'navy/900' : 'border-strong', w: on ? 2 : 1 }, gap: 12, align: 'center' }, [
      row({ w: 20, h: 20, radius: 'full', bg: 'surface', border: { color: on ? 'navy/900' : 'border-navy', w: on ? 6 : 1.5 }, align: 'center', justify: 'center' }, []),
      col({ gap: 1, w: 'fill', grow: true }, [
        text(label, { role: 'label', color: 'navy/900', weight: 600 }),
        text('أكملت أو على وشك إكمال هذه المرحلة', { role: 'meta', color: 'text-muted', size: 12 }),
      ]),
    ]);
  return onboardingShell(1, {
    title: 'أين أنت في مسيرتك الأكاديمية؟', subtitle: 'حدّد المرحلة الحالية ونتيجة التخرج المتوقعة.',
    body: [
      col({ gap: 8, w: 'fill' }, [
        text('المرحلة الحالية', { role: 'label', color: 'text', weight: 500 }),
        row({ w: 'fill', gap: 12 }, [opt('طالب/ة بكالوريوس', true), opt('متخرج/ة حديثًا', false), opt('طالب/ة ماجستير', false)]),
      ]),
      twoCol(
        field('سنة التخرج المتوقعة', '2026'),
        inst('SelectField', { State: 'Default', Label: 'نوع المؤسسة', Value: 'جامعة حكومية' }),
      ),
      inst('Alert', { Tone: 'Info', Title: 'لماذا نسأل عن المرحلة؟', Message: 'بعض المنح متاحة فقط لخريجي البكالوريوس الجدد، وأخرى تتطلب سنوات خبرة. المرحلة تساعدنا في ترشيح الفرص المناسبة.' }),
    ],
    side: [
      col({ w: 'fill', gap: 8, p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, h: 'hug' }, [
        text('الخطوات التالية', { role: 'label', color: 'navy/900', weight: 600 }),
        ...['الجامعة والتخصص', 'المعدل والساعات المعتمدة', 'اللغات والمهارات'].map((t) => row({ gap: 8, align: 'center' }, [icon('chevron-left', { size: 14, color: 'text-muted' }), text(t, { role: 'body-sm', color: 'text-2' })])),
      ]),
    ],
    primary: 'التالي: الجامعة والتخصص', secondary: 'السابق',
  });
}

function step3(): VNode {
  return onboardingShell(2, {
    title: 'الجامعة والتخصص', subtitle: 'أضف المؤسسة التي تدرس أو تخرجت منها وتخصصك الرئيسي.',
    body: [
      col({ gap: 10, w: 'fill' }, [
        field('اسم الجامعة', 'جامعة النجاح الوطنية', { leading: true, icon: 'building', state: 'Filled' }),
        row({ gap: 6, align: 'center', w: 'fill' }, [icon('info', { size: 14, color: 'text-muted' }), text('اكتب اسم الجامعة كما هو في الشهادة الرسمية.', { role: 'meta', color: 'text-muted' })]),
      ]),
      twoCol(
        inst('SelectField', { State: 'Default', Label: 'التخصص الرئيسي', Value: 'بكالوريوس علم الحاسوب' }),
        inst('SelectField', { State: 'Default', Label: 'التخصص الفرعي (اختياري)', Value: 'اختر تخصصًا فرعيًا' }),
      ),
      inst('SelectField', { State: 'Default', Label: 'الكلية', Value: 'كلية الهندسة وتكنولوجيا المعلومات' }),
      inst('Alert', { Tone: 'Warning', Title: 'تخصصك غير مدرج؟', Message: 'اختر التخصص الأقرب، ثم أضف التخصص الدقيق في خطوة الاهتمامات الأكاديمية.' }),
    ],
    side: [
      inst('Tip', { Title: 'لماذا التخصص مهم؟', Body: 'أغلب المنح تحدد تخصصات مقبولة. نطابق اسم تخصصك مع قوائم الجهات المانحة بما في ذلك التسميات الإنجليزية.' }),
    ],
    primary: 'التالي: المعدل والساعات', secondary: 'السابق',
  });
}

function step4(): VNode {
  return onboardingShell(3, {
    title: 'معدلك وساعاتك المعتمدة', subtitle: 'أدخل المعدل التراكمي وعدد الساعات المعتمدة التي أنجزتها.',
    body: [
      row({ w: 'fill', gap: 16, align: 'start' }, [
        col({ w: 'fill', grow: true, gap: 16 }, [
          field('المعدل التراكمي (GPA)', '3.62', { state: 'Success', trailing: 'chevron-down' }),
          row({ w: 'fill', gap: 8, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/600' }), text('معدلك أعلى من الحد الأدنى لـ 84% من المنح المتاحة.', { role: 'meta', color: 'green/700' })]),
        ]),
        col({ w: 160, gap: 16, h: 'hug' }, [
          inst('SelectField', { State: 'Default', Label: 'السلم', Value: '4.00' }),
        ]),
      ]),
      row({ w: 'fill', gap: 16, align: 'start' }, [
        col({ w: 'fill', grow: true, gap: 16 }, [
          field('الساعات المعتمدة المنجزة', '132', { }),
          row({ w: 'fill', gap: 8, align: 'center' }, [icon('info', { size: 14, color: 'text-muted' }), text('من أصل 132 ساعة لبرنامج البكالوريوس.', { role: 'meta', color: 'text-muted' })]),
        ]),
        col({ w: 160, gap: 16, h: 'hug' }, [
          inst('SelectField', { State: 'Default', Label: 'الساعات المطلوبة', Value: '132' }),
        ]),
      ]),
      // error example block
      col({ gap: 10, w: 'fill', p: 16, radius: 'md', bg: 'error/50', border: { color: 'error/border', w: 1 } }, [
        row({ gap: 8, align: 'center' }, [icon('circle-alert', { size: 16, color: 'error/700' }), text('مثال على حالة خطأ — المعدل أكبر من السلم', { role: 'label', color: 'error/700', weight: 600 })]),
        row({ w: 280 }, [field('المعدل التراكمي (GPA)', '4.50', { state: 'Error', helper: 'يجب أن يكون المعدل بين 0 و 4.00' })]),
      ]),
    ],
    side: [
      col({ w: 'fill', gap: 8, p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, h: 'hug' }, [
        text('أثر معدلك على التوافق', { role: 'label', color: 'navy/900', weight: 600 }),
        inst('MatchBreakdown', { Score: 'High', Label: 'معدل 3.62 / 4.00', Value: '90', Note: 'أعلى من متوسط المتقدمين' }),
      ]),
    ],
    primary: 'التالي: إتقان اللغات', secondary: 'السابق',
  });
}

function step5(): VNode {
  return onboardingShell(4, {
    title: 'إتقان اللغات', subtitle: 'أضف اللغات التي تتقنها ومستواك في كل منها، ونتائج الاختبارات إن وجدت.',
    body: [
      col({ w: 'fill', gap: 12, p: 16, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 } }, [
        row({ w: 'fill', gap: 12, align: 'center' }, [
          row({ w: 40, h: 40, radius: 'md', bg: 'navy/50', align: 'center', justify: 'center' }, [icon('languages', { size: 20, color: 'navy/800' })]),
          col({ gap: 0, w: 'fill', grow: true }, [text('الإنجليزية', { role: 'label', color: 'navy/900', weight: 600 }), text('اختبار IELTS · 7.0', { role: 'meta', color: 'text-muted' })]),
          row({ w: 'hug', h: 32, ps: 10, pe: 10, radius: 'sm', bg: 'green/50', gap: 4, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/700' }), text('C1', { role: 'label-sm', color: 'green/700', weight: 600, script: 'en' })]),
          icon('trash-2', { size: 16, color: 'text-muted' }),
        ]),
        box({ w: 'fill', h: 1, bg: 'border' }),
        row({ w: 'fill', gap: 12, align: 'center' }, [
          row({ w: 40, h: 40, radius: 'md', bg: 'bg', align: 'center', justify: 'center' }, [icon('globe', { size: 20, color: 'text-2' })]),
          col({ gap: 0, w: 'fill', grow: true }, [text('العربية', { role: 'label', color: 'navy/900', weight: 600 }), text('اللغة الأم', { role: 'meta', color: 'text-muted' })]),
          row({ w: 'hug', h: 32, ps: 10, pe: 10, radius: 'sm', bg: 'bg-subtle', gap: 4, align: 'center' }, [text('C2', { role: 'label-sm', color: 'text-2', weight: 600, script: 'en' })]),
          icon('trash-2', { size: 16, color: 'text-muted' }),
        ]),
      ]),
      row({ gap: 8, align: 'center' }, [icon('plus', { size: 16, color: 'navy/800' }), text('إضافة لغة أخرى', { role: 'label', color: 'navy/800', weight: 600 })]),
      twoCol(
        inst('SelectField', { State: 'Default', Label: 'أضف لغة', Value: 'التركية' }),
        inst('SelectField', { State: 'Default', Label: 'المستوى', Value: 'B1 · متوسط' }),
      ),
      twoCol(field('نتيجة الاختبار (اختياري)', 'IELTS 7.0'), field('تاريخ الاختبار (اختياري)', 'سبتمبر 2026')),
    ],
    side: [
      inst('Tip', { Title: 'أي اختبار أقبل؟', Body: 'تختلف الشروط: بعض المنح تقبل IELTS، وأخرى TOEFL أو Duolingo. سنوضح المتطلبات الناقصة لكل منحة.' }),
    ],
    primary: 'التالي: المهارات والكفاءات', secondary: 'السابق',
  });
}

function step6(): VNode {
  const chip = (label: string, on = false) => inst('Chip', { State: on ? 'Selected' : 'Default', Label: label, Trailing: on ? 'true' : 'false' });
  return onboardingShell(5, {
    title: 'المهارات والكفاءات', subtitle: 'اختر المهارات التي تمتلكها — تساعدنا في إبراز توافقك مع المنح البحثية والمهنية.',
    body: [
      col({ gap: 10, w: 'fill' }, [
        text('المهارات التقنية', { role: 'label', color: 'text', weight: 500 }),
        row({ gap: 8, wrap: true, w: 'fill' }, [chip('Python', true), chip('تحليل البيانات', true), chip('SQL'), chip('تعلّم الآلة', true), chip('Figma'), chip('إدارة المشاريع'), chip('الكتابة التقنية'), chip('التواصل الأكاديمي')]),
      ]),
      col({ gap: 10, w: 'fill' }, [
        text('أضف مهارة أخرى', { role: 'label', color: 'text', weight: 500 }),
        row({ w: 'fill', gap: 10, align: 'center' }, [inst('Input', { State: 'Default', Size: 'MD', Label: '', Placeholder: 'مثال: تحليل بيانات باستخدام R' }, undefined, { w: 'fill', grow: true }), inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'إضافة', 'Leading icon': 'true' })]),
      ]),
      inst('Alert', { Tone: 'Success', Title: 'مهاراتك المختارة (3)', Message: 'Python · تحليل البيانات · تعلّم الآلة — ستظهر في قسم المهارات بملفك.' }),
    ],
    side: [
      col({ w: 'fill', gap: 8, p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, h: 'hug' }, [
        text('المهارات الأكثر طلبًا', { role: 'label', color: 'navy/900', weight: 600 }),
        ...['Python', 'تحليل البيانات', 'الكتابة الأكاديمية'].map((s) => row({ w: 'fill', gap: 8, align: 'center' }, [icon('trending-up', { size: 14, color: 'green/600' }), text(s, { role: 'body-sm', color: 'text-2' })])),
      ]),
    ],
    primary: 'التالي: الدول المفضلة', secondary: 'السابق',
  });
}

function step7(): VNode {
  const country = (c: { name: string; code: string }, on = false) =>
    row({ w: 200, h: 48, ps: 12, pe: 12, radius: 'md', bg: on ? 'navy/50' : 'surface', border: { color: on ? 'navy/900' : 'border-strong', w: on ? 2 : 1 }, gap: 10, align: 'center' }, [
      row({ w: 28, h: 20, radius: 'xs', bg: 'bg-subtle', align: 'center', justify: 'center' }, [text(c.code, { role: 'meta', color: 'text-2', weight: 600, size: 10, line: 12, script: 'en' })]),
      text(c.name, { role: 'label', color: 'navy/900', weight: on ? 600 : 500, w: 'fill', grow: true }),
      on ? icon('check', { size: 16, color: 'navy/900', stroke: 2.5 }) : frame({ hidden: true, w: 0, h: 0 }),
    ]);
  const picked = ['TR', 'DE', 'NL', 'FI', 'GB'];
  return onboardingShell(6, {
    title: 'أين تريد أن تدرس؟', subtitle: 'اختر الدول التي تهمك — يمكنك اختيار أكثر من دولة وسنُظهر ترتيبها حسب التوافق.',
    body: [
      row({ w: 'fill', gap: 10, align: 'center' }, [
        inst('Input', { State: 'Default', Size: 'MD', Label: '', Placeholder: 'ابحث عن دولة…', 'Leading icon': 'true', Icon: 'search' }, undefined, { w: 'fill', grow: true }),
        inst('Badge', { Tone: 'Navy', Size: 'MD', Label: '5 مختارة', Dot: 'false' }),
      ]),
      row({ w: 'fill', gap: 10, wrap: true }, COUNTRIES.slice(0, 12).map((c) => country(c, picked.includes(c.code)))),
      row({ w: 'fill', gap: 10, align: 'center', justify: 'between', pt: 4 }, [
        text('عرض جميع الدول (18)', { role: 'label', color: 'navy/800', weight: 600 }),
        text('تركيا · ألمانيا · هولندا · فنلندا · المملكة المتحدة', { role: 'meta', color: 'text-muted' }),
      ]),
    ],
    side: [
      inst('Tip', { Title: 'لا تقلق من الاختيار', Body: 'الدول المفضلة ترفع نسبة التوافق ولا تستبعد فرصًا أخرى. ما زلت ترى كل المنح في المستكشف.' }),
    ],
    primary: 'التالي: المستويات المفضلة', secondary: 'السابق',
  });
}

function step8(): VNode {
  const level = (name: string, desc: string, on = false) =>
    col({ w: 'fill', gap: 8, p: 16, radius: 'md', bg: on ? 'navy/50' : 'surface', border: { color: on ? 'navy/900' : 'border-strong', w: on ? 2 : 1 }, h: 'hug' }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        row({ w: 40, h: 40, radius: 'md', bg: on ? 'navy/900' : 'bg-subtle', align: 'center', justify: 'center' }, [icon('graduation-cap', { size: 20, color: on ? 'text-on-navy' : 'text-2' })]),
        row({ w: 20, h: 20, radius: 'full', bg: 'surface', border: { color: on ? 'navy/900' : 'border-navy', w: on ? 6 : 1.5 }, align: 'center', justify: 'center' }, []),
      ]),
      text(name, { role: 'h4', color: 'navy/900' }),
      text(desc, { role: 'body-sm', color: 'text-2' }),
    ]);
  return onboardingShell(7, {
    title: 'ما المستوى الدراسي الذي تستهدفه؟', subtitle: 'اختر مستوى واحدًا أو أكثر.',
    body: [
      row({ w: 'fill', gap: 12, wrap: true }, [
        level('ماجستير', 'برامج مدتها سنة إلى سنتين', true),
        level('دكتوراه', 'برامج بحثية متقدمة', true),
        level('بكالوريوس', 'للطلاب الجدد أو خريجي الثانوية', false),
        level('دبلوم / زمالة', 'برامج قصيرة ومتخصصة', false),
      ]),
      inst('Alert', { Tone: 'Info', Title: 'أغلب المنح المتاحة لملفك', Message: '68% من المنح المناسبة لمعدلك وتخصصك هي منح ماجستير مموّلة كليًا.' }),
    ],
    side: [],
    primary: 'التالي: تفضيلات التمويل', secondary: 'السابق',
  });
}

function step9(): VNode {
  const opt = (title: string, desc: string, on = false) =>
    row({ w: 'fill', gap: 12, p: 16, radius: 'md', bg: on ? 'navy/50' : 'surface', border: { color: on ? 'navy/900' : 'border-strong', w: on ? 2 : 1 }, align: 'center' }, [
      row({ w: 20, h: 20, radius: 'full', bg: 'surface', border: { color: on ? 'navy/900' : 'border-navy', w: on ? 6 : 1.5 }, align: 'center', justify: 'center' }, []),
      col({ gap: 1, w: 'fill', grow: true }, [text(title, { role: 'label', color: 'navy/900', weight: 600 }), text(desc, { role: 'meta', color: 'text-muted', size: 12, line: 18 })]),
    ]);
  return onboardingShell(8, {
    title: 'ما نوع التمويل الذي تبحث عنه؟', subtitle: 'حدّد ما يناسب وضعك المالي وحاجتك إلى التغطية.',
    body: [
      col({ gap: 10, w: 'fill' }, [
        opt('ممولة كليًا', 'الرسوم الدراسية + بدل معيشة + تأمين', true),
        opt('تمويل جزئي', 'جزء من الرسوم الدراسية أو بدل محدود', false),
        opt('الرسوم الدراسية فقط', 'إعفاء من الرسوم دون بدل معيشة', false),
        opt('لا يهم — اعرض الكل', 'اعرض جميع خيارات التمويل', false),
      ]),
      col({ gap: 10, w: 'fill' }, [
        text('هل تحتاج إلى سكن؟', { role: 'label', color: 'text', weight: 500 }),
        row({ gap: 24, align: 'center' }, [inst('Radio', { State: 'On', Label: 'نعم، سكن طلابي' }), inst('Radio', { State: 'Off', Label: 'لا يهم' })]),
      ]),
    ],
    side: [
      inst('Tip', { Title: 'التمويل الكلي', Body: 'يغطي الرسوم وبدل المعيشة والتأمين وربما السفر. المنح الجزئية تختلف كثيرًا — اقرأ قسم التغطية في كل صفحة منحة.' }),
    ],
    primary: 'التالي: الاهتمامات الأكاديمية', secondary: 'السابق',
  });
}

function step10(): VNode {
  const fieldChip = (label: string, on = false) => inst('Chip', { State: on ? 'Selected' : 'Default', Label: label, Trailing: on ? 'true' : 'false' });
  return onboardingShell(9, {
    title: 'ما مجالاتك الأكاديمية؟', subtitle: 'اختر 3–5 مجالات تريد متابعتها. هذه آخر خطوة قبل أن نبدأ بترشيح المنح لك.',
    body: [
      row({ w: 'fill', gap: 8, wrap: true }, ['علم الحاسوب', 'الذكاء الاصطناعي', 'علم البيانات', 'الهندسة الكهربائية', 'إدارة الأعمال', 'الاقتصاد', 'العلوم البيئية', 'العلاقات الدولية', 'الصحة العامة', 'التصميم', 'القانون', 'الصحافة والإعلام'].map((f, i) => fieldChip(f, ['علم الحاسوب', 'الذكاء الاصطناعي', 'علم البيانات'].includes(f)))),
      row({ w: 'fill', gap: 12, align: 'center' }, [
        icon('sparkles', { size: 18, color: 'green/600' }),
        text('اخترت 3 مجالات · يمكنك تعديلها لاحقًا في أي وقت', { role: 'body-sm', color: 'text-2' }),
      ]),
      col({ w: 'fill', gap: 8, p: 16, radius: 'md', bg: 'green/50', border: { color: 'green/200', w: 1 } }, [
        row({ gap: 8, align: 'center' }, [icon('circle-check', { size: 18, color: 'green/700' }), text('ملفك الأكاديمي جاهز', { role: 'h4', color: 'green/800' })]),
        text('بعد الحفظ سنحسب توافقك مع 1,284 منحة موثّقة ونعرض لك الأقرب لملفك أولًا.', { role: 'body-sm', color: 'text-2' }),
      ]),
    ],
    side: [],
    primary: 'احفظ الملف واعرض توصياتي',
  });
}

export function onboardingScreens(): ScreenDef[] {
  const steps: [string, string, () => VNode][] = [
    ['onb-01', 'التسجيل أونلاين — الخطوة 1: المعلومات الشخصية', step1],
    ['onb-02', 'الخطوة 2: الخلفية الأكاديمية', step2],
    ['onb-03', 'الخطوة 3: الجامعة والتخصص', step3],
    ['onb-04', 'الخطوة 4: المعدل والساعات المعتمدة', step4],
    ['onb-05', 'الخطوة 5: إتقان اللغات', step5],
    ['onb-06', 'الخطوة 6: المهارات والكفاءات', step6],
    ['onb-07', 'الخطوة 7: الدول المفضلة', step7],
    ['onb-08', 'الخطوة 8: المستويات الدراسية', step8],
    ['onb-09', 'الخطوة 9: تفضيلات التمويل', step9],
    ['onb-10', 'الخطوة 10: الاهتمامات الأكاديمية', step10],
  ];
  return steps.map(([key, title, fn]) => ({ key, page: '02', title: `Onboarding — ${title}`, width: W.desktop, build: fn }));
}
