// ─────────────────────────────────────────────────────────────────────────────
// 05 — Admin Dashboard (Enterprise back-office)
// Overview · Scholarship management (table, filters, pagination) · Add / Edit /
// Verify scholarship · Source management · Student management · Recommendation
// monitoring · Notifications · Activity log.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, ring, type VNode } from '../core/vdom';
import type { ScreenDef } from './index';
import { W, card, meta, keyValue } from './kit';
import { ADMIN_ROWS, SOURCES, ACTIVITY, STUDENTS_ADMIN, SCHOLARSHIPS } from '../core/data';

const ADMIN_NAV: { icon: string; label: string; badge?: string }[] = [
  { icon: 'layout-dashboard', label: 'نظرة عامة' },
  { icon: 'graduation-cap', label: 'إدارة المنح', badge: '12' },
  { icon: 'clipboard-check', label: 'قائمة التحقق', badge: '3' },
  { icon: 'link', label: 'إدارة المصادر' },
  { icon: 'users', label: 'إدارة الطلاب' },
  { icon: 'sparkles', label: 'مراقبة التوصيات' },
  { icon: 'bell', label: 'إدارة الإشعارات' },
  { icon: 'history', label: 'سجل النشاط' },
];

function adminSidebar(active: string): VNode {
  return col({ name: 'Admin sidebar', w: 248, h: 'fill', bg: 'surface', border: { color: 'border', w: 1, side: 'end' }, gap: 0 }, [
    row({ w: 'fill', h: 72, ps: 20, pe: 20, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      inst('LogoBlock'),
      inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'الإدارة', Dot: 'false' }),
    ]),
    col({ w: 'fill', gap: 4, pt: 16, pb: 16, ps: 12, pe: 12, h: 'hug' }, [
      text('مساحة العمل', { role: 'overline', color: 'text-muted', upper: false, size: 11, line: 16, weight: 600 }),
      ...ADMIN_NAV.map((it) => {
        const on = it.label === active;
        return row({ w: 'fill', h: 40, gap: 10, ps: 12, pe: 12, radius: 'md', bg: on ? 'navy/900' : undefined, align: 'center' }, [
          icon(it.icon, { size: 18, color: on ? 'text-on-navy' : 'text-2' }),
          text(it.label, { role: 'label', color: on ? 'text-on-navy' : 'text-2', weight: on ? 600 : 500, w: 'fill', grow: true, truncate: true }),
          it.badge ? row({ w: 22, h: 20, radius: 'full', bg: on ? { token: 'surface', a: 0.16 } : 'bg-subtle', align: 'center', justify: 'center' }, [
            text(it.badge, { role: 'meta', color: on ? 'text-on-navy' : 'text-2', weight: 600, size: 11, line: 14, script: 'en' }),
          ]) : frame({ hidden: true, w: 0, h: 0 }),
        ]);
      }),
    ]),
    col({ w: 'fill', p: 12, h: 'hug' }, [
      col({ w: 'fill', gap: 8, p: 14, radius: 'lg', bg: 'navy/50', h: 'hug' }, [
        row({ gap: 8, align: 'center' }, [icon('clipboard-check', { size: 16, color: 'navy/800' }), text('بانتظار المراجعة', { role: 'label', color: 'navy/900', weight: 600 })]),
        text('3 منح جديدة تحتاج تحققًا قبل النشر.', { role: 'meta', color: 'text-2', size: 12, line: 18 }),
        inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'فتح قائمة التحقق', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
      ]),
    ]),
    spacer(true),
    row({ w: 'fill', gap: 10, p: 16, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
      inst('Avatar', { Size: 'MD', Tone: 'Green', Initials: 'لح' }),
      col({ gap: 1, w: 'fill', grow: true }, [text('ليلى حمدان', { role: 'label', color: 'text', weight: 600, truncate: true }), text('مشرفة منح', { role: 'meta', color: 'text-muted', truncate: true })]),
      icon('log-out', { size: 18, color: 'text-muted' }),
    ]),
  ]);
}

function adminTopbar(title: string, subtitle: string, action?: string): VNode {
  return row({ name: 'Admin topbar', w: 'fill', h: 72, bg: 'surface', ps: 32, pe: 32, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
    col({ gap: 0, w: 'hug', h: 'hug' }, [text(title, { role: 'h5', color: 'navy/900', weight: 600, size: 17, line: 24 }), text(subtitle, { role: 'meta', color: 'text-muted' })]),
    row({ gap: 10, align: 'center' }, [
      row({ dir: 'row', gap: 8, w: 280, h: 38, ps: 12, pe: 12, radius: 'md', bg: 'bg', align: 'center' }, [icon('search', { size: 16, color: 'text-muted' }), text('ابحث في المنح والطلاب…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 })]),
      row({ w: 38, h: 38, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('bell', { size: 18, color: 'text-2' })]),
      action ? inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: action, 'Leading icon': 'true', 'Trailing icon': 'false' }) : frame({ hidden: true }),
    ]),
  ]);
}

function adminShell(active: string, title: string, subtitle: string, main: VNode[], action?: string, gap = 20, pad = 28): VNode {
  return row({ name: `Admin / ${title}`, w: W.desktop, h: 'hug', bg: 'bg', align: 'stretch' }, [
    adminSidebar(active),
    col({ name: 'Main', w: 'fill', grow: true, h: 'hug', gap: 0 }, [
      adminTopbar(title, subtitle, action),
      col({ name: 'Content', w: 'fill', h: 'hug', p: pad, gap }, main),
    ]),
  ]);
}

// ── 05.1 Platform overview ───────────────────────────────────────────────────

export function adminOverview(): VNode {
  return adminShell('نظرة عامة', 'نظرة عامة', 'ملخص حالة المنصة والبيانات', [
    // KPI row 1
    row({ w: 'fill', gap: 16, align: 'stretch' }, [
      inst('KpiCard', { Tone: 'Navy', Label: 'إجمالي المنح', Value: '1,284', Delta: '+4.2%', Note: 'مقارنة بالشهر الماضي' }),
      inst('KpiCard', { Tone: 'Green', Label: 'منح موثّقة', Value: '1,102', Delta: '+2.8%', Note: 'مقارنة بالشهر الماضي' }),
      inst('KpiCard', { Tone: 'Warning', Label: 'بانتظار التحقق', Value: '38', Delta: '‎-6', Note: 'منذ بداية الأسبوع' }),
      inst('KpiCard', { Tone: 'Neutral', Label: 'منح منتهية', Value: '144', Delta: '+12', Note: 'آخر 30 يومًا' }),
      inst('KpiCard', { Tone: 'Green', Label: 'طلاب مسجّلون', Value: '12,400', Delta: '+3.1%', Note: 'مقارنة بالشهر الماضي' }),
    ]),
    // chart + queue row
    row({ w: 'fill', gap: 20, align: 'start' }, [
      card({ name: 'Growth chart', w: 'fill', grow: true, pad: 20, gap: 16 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          col({ gap: 2 }, [text('نمو المنح الموثّقة', { role: 'h4', color: 'navy/900' }), text('عدد المنح المنشورة شهريًا خلال 12 شهرًا', { role: 'meta', color: 'text-muted', size: 12 })]),
          row({ gap: 8, align: 'center' }, [
            inst('Badge', { Tone: 'Navy', Size: 'SM', Label: '12 شهرًا', Dot: 'false' }),
            icon('chevron-down', { size: 16, color: 'text-muted' }),
          ]),
        ]),
        // simple bar chart (12 bars) — pure shapes
        row({ w: 'fill', h: 200, gap: 10, align: 'end', justify: 'between', pt: 8 }, [42, 55, 48, 62, 58, 70, 66, 78, 72, 86, 80, 94].map((v, i) =>
          col({ w: 'fill', grow: true, h: 'hug', align: 'center', gap: 6 }, [
            row({ w: 'fill', h: Math.round(v * 1.6), radius: 'xs', bg: i === 11 ? 'green/600' : 'navy/200' }, []),
            text(['ينا', 'فبر', 'مار', 'أبر', 'ماي', 'يون', 'يول', 'أغس', 'سبت', 'أكت', 'نوف', 'ديس'][i], { role: 'meta', color: 'text-muted', size: 10, line: 14, align: 'center' }),
          ]),
        )),
      ]),
      // verification queue
      card({ name: 'Verification queue', w: 400, pad: 20, gap: 12 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          row({ gap: 8, align: 'center' }, [icon('clipboard-check', { size: 18, color: 'navy/900' }), text('قائمة التحقق', { role: 'h4', color: 'navy/900' })]),
          inst('Badge', { Tone: 'Pending', Size: 'SM', Label: '3 بانتظار المراجعة', Dot: 'false' }),
        ]),
        ...['برنامج خادم الحرمين الشريفين للابتعاث الخارجي', 'منحة الحكومة النرويجية للطلاب الدوليين', 'منحة جامعة الملك فهد للهندسة'].map((t, i) =>
          row({ w: 'fill', gap: 10, p: 12, radius: 'md', bg: 'bg', align: 'center' }, [
            col({ w: 32, h: 32, radius: 'sm', bg: 'warning/50', align: 'center', justify: 'center' }, [icon('hourglass', { size: 16, color: 'warning/700' })]),
            col({ gap: 1, w: 'fill', grow: true }, [text(t, { role: 'label', color: 'navy/900', weight: 600, size: 12, line: 18, truncate: true }), text(['أُرسلت أمس · وزارة التعليم السعودية', 'أُرسلت قبل يومين · SIU', 'أُرسلت قبل 3 أيام · جامعة الملك فهد'][i], { role: 'meta', color: 'text-muted', size: 11, line: 16, truncate: true })]),
            icon('chevron-left', { size: 16, color: 'text-muted' }),
          ]),
        ),
        inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'فتح قائمة التحقق', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
      ]),
    ]),
    // bottom: recent activity + sources health
    row({ w: 'fill', gap: 20, align: 'start' }, [
      card({ name: 'Activity', w: 'fill', grow: true, pad: 20, gap: 12 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          text('آخر النشاطات', { role: 'h4', color: 'navy/900' }),
          text('عرض السجل الكامل', { role: 'label-sm', color: 'navy/800', weight: 600 }),
        ]),
        ...ACTIVITY.slice(0, 4).map((a) => row({ w: 'fill', gap: 12, align: 'center', pt: 8, pb: 8, border: { color: 'border', w: 1, side: 'bottom' } }, [
          inst('Avatar', { Size: 'SM', Tone: a.actor === 'النظام' ? 'Neutral' : 'Navy', Initials: a.actor === 'النظام' ? 'نظ' : a.actor.slice(0, 2) }),
          col({ gap: 1, w: 'fill', grow: true }, [text(`${a.actor} ${a.action}`, { role: 'body-sm', color: 'text', size: 13, line: 20, weight: 500 }), text(a.time, { role: 'meta', color: 'text-muted', size: 11, line: 16 })]),
          inst('Badge', { Tone: 'Neutral', Size: 'SM', Label: a.target, Dot: 'false' }),
        ])),
      ]),
      card({ name: 'Source health', w: 420, pad: 20, gap: 12 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          row({ gap: 8, align: 'center' }, [icon('link', { size: 18, color: 'navy/900' }), text('صحة المصادر', { role: 'h4', color: 'navy/900' })]),
          inst('Badge', { Tone: 'Verified', Size: 'SM', Label: '4 من 6 تعمل', Dot: 'false' }),
        ]),
        ...SOURCES.slice(0, 4).map((s) => row({ w: 'fill', gap: 10, align: 'center' }, [
          icon(s.status === 'verified' ? 'circle-check' : 'circle-alert', { size: 16, color: s.status === 'verified' ? 'green/600' : 'warning/600' }),
          col({ gap: 0, w: 'fill', grow: true }, [text(s.name, { role: 'label', color: 'navy/900', weight: 500, size: 13, line: 18, truncate: true }), text(`${s.type} · ${s.scholarships} منحة`, { role: 'meta', color: 'text-muted', size: 11, line: 16 })]),
          text(s.lastCheck, { role: 'meta', color: 'text-muted', size: 12 }),
        ])),
      ]),
    ]),
  ]);
}

// ── 05.2 Scholarship management (table) ─────────────────────────────────────

function tableHeader(): VNode {
  return row({ w: 'fill', h: 44, ps: 16, pe: 16, gap: 12, bg: 'bg-subtle', align: 'center' }, [
    box({ w: 18, h: 18, radius: 'xs', bg: 'surface', border: { color: 'border-navy', w: 1.5 } }),
    row({ gap: 4, align: 'center', w: 'fill', grow: true }, [text('المنحة', { role: 'meta', color: 'text-2', weight: 600, size: 12 }), icon('arrow-down-wide-narrow', { size: 13, color: 'text-muted' })]),
    text('الدولة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 88 }),
    text('المستوى', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 110 }),
    text('التمويل', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 80 }),
    text('الموعد النهائي', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 96 }),
    text('الحالة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 86 }),
    text('آخر تحديث', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 88 }),
    text('إجراءات', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 64, align: 'end' }),
  ]);
}

export function adminScholarships(): VNode {
  return adminShell('إدارة المنح', 'إدارة المنح', '1,284 منحة · 38 قيد التحقق', [
    // toolbar
    row({ w: 'fill', gap: 12, align: 'center' }, [
      row({ dir: 'row', gap: 8, w: 'fill', grow: true, h: 42, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center' }, [
        icon('search', { size: 16, color: 'text-muted' }),
        text('ابحث بالعنوان أو الجهة المانحة أو رقم المنحة…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 }),
      ]),
      inst('Dropdown', { State: 'Closed', Value: 'الحالة: الكل', Label: 'الحالة' }, undefined, { w: 180 }),
      inst('Dropdown', { State: 'Closed', Value: 'الدولة: الكل', Label: 'الدولة' }, undefined, { w: 180 }),
      inst('Dropdown', { State: 'Closed', Value: 'المستوى: الكل', Label: 'المستوى' }, undefined, { w: 180 }),
      inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'فلاتر متقدمة', 'Leading icon': 'true' }, undefined, {}),
    ]),
    // active filter chips
    row({ w: 'fill', gap: 8, align: 'center' }, [
      text('مفعّل:', { role: 'meta', color: 'text-muted' }),
      inst('Chip', { State: 'Selected', Label: 'الحالة: قيد التحقق', Trailing: 'true' }),
      inst('Chip', { State: 'Selected', Label: 'آخر 30 يومًا', Trailing: 'true' }),
      text('مسح الكل', { role: 'label-sm', color: 'navy/800', weight: 600 }),
    ]),
    // table
    col({ w: 'fill', h: 'hug', radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, clip: true, gap: 0 }, [
      tableHeader(),
      ...ADMIN_ROWS.map((r, i) =>
        inst('TableRow', {
          State: i === 2 ? 'Selected' : 'Default',
          Status: r.status === 'verified' ? 'Verified' : r.status === 'pending' ? 'Pending' : 'Expired',
          ID: r.id, Title: r.title, Provider: r.provider, Country: r.country, Level: r.level, Funding: r.funding, Deadline: r.deadline, Updated: r.updated,
        }),
      ),
      inst('Pagination', { Size: 'MD', Range: 'عرض 1–10 من 1,284 منحة' }, undefined, { name: 'Pagination' }),
    ]),
  ], 'إضافة منحة جديدة', 16);
}

// ── 05.3 Add new scholarship ─────────────────────────────────────────────────

function formField(label: string, value: string, opts: { state?: string; helper?: string; trailing?: string; placeholder?: boolean } = {}): VNode {
  return inst('Input', { State: opts.state ?? 'Filled', Size: 'MD', Label: label, Placeholder: value, Helper: opts.helper ?? '', 'Leading icon': 'false', 'Trailing icon': opts.trailing ? 'true' : 'false', Icon: 'search' }, undefined, { w: 'fill' });
}

export function adminAddScholarship(): VNode {
  return adminShell('إدارة المنح', 'إضافة منحة جديدة', 'املأ البيانات الأساسية ثم احفظها كمسودة أو أرسلها للتحقق', [
    row({ w: 'fill', gap: 20, align: 'start' }, [
      // form
      col({ w: 'fill', grow: true, gap: 20, h: 'hug' }, [
        card({ name: 'Basic info', pad: 24, gap: 16 }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [
            row({ gap: 10, align: 'center' }, [row({ w: 32, h: 32, radius: 'sm', bg: 'navy/50', align: 'center', justify: 'center' }, [text('1', { role: 'label', color: 'navy/800', weight: 700, script: 'en' })]), text('المعلومات الأساسية', { role: 'h4', color: 'navy/900' })]),
            inst('Badge', { Tone: 'Neutral', Size: 'SM', Label: 'مسودة محفوظة تلقائيًا', Dot: 'false' }),
          ]),
          formField('عنوان المنحة *', 'منحة الحكومة التركية — Türkiye Bursları'),
          row({ w: 'fill', gap: 16 }, [formField('الجهة المانحة *', 'رئاسة الأتراك في الخارج والمجتمعات ذات الصلة'), inst('SelectField', { State: 'Default', Label: 'الدولة *', Value: 'تركيا' })]),
          row({ w: 'fill', gap: 16 }, [inst('SelectField', { State: 'Default', Label: 'المستوى الدراسي *', Value: 'ماجستير، دكتوراه' }), inst('SelectField', { State: 'Default', Label: 'نوع التمويل *', Value: 'ممولة كليًا' })]),
          row({ w: 'fill', gap: 16 }, [formField('الجامعة (اختياري)', 'جامعة إسطنبول'), formField('الموعد النهائي *', '2027-01-20', { trailing: 'chevron-down' })]),
          formField('الرابط الرسمي للتقديم *', 'https://www.turkiyeburslari.gov.tr', { helper: 'سيُستخدم للتحقق من المصدر ولإرسال الطالب إلى الجهة المانحة.' }),
        ]),
        card({ name: 'Requirements', pad: 24, gap: 16 }, [
          row({ gap: 10, align: 'center' }, [row({ w: 32, h: 32, radius: 'sm', bg: 'navy/50', align: 'center', justify: 'center' }, [text('2', { role: 'label', color: 'navy/800', weight: 700, script: 'en' })]), text('الشروط والمتطلبات', { role: 'h4', color: 'navy/900' })]),
          row({ w: 'fill', gap: 16 }, [formField('الحد الأدنى للمعدل', '3.00 / 4.00'), inst('SelectField', { State: 'Default', Label: 'الحد الأدنى للغة', Value: 'IELTS 6.5' })]),
          inst('Textarea', { State: 'Filled', Label: 'شروط الأهلية', Placeholder: 'أدخل شروط الأهلية كما وردت في الإعلان الرسمي…', Counter: '212 / 500' }, undefined, { w: 'fill' }),
          inst('Textarea', { State: 'Filled', Label: 'التغطية المالية', Placeholder: 'الرسوم الدراسية، بدل شهري، تأمين صحي، تذاكر سفر، دورة لغة تركية…', Counter: '148 / 500' }, undefined, { w: 'fill' }),
        ]),
        inst('Alert', { Tone: 'Error', Title: 'تحقق من الحقول المطلوبة', Message: 'لم يتم إدخال تاريخ آخر تحديث للمصدر. أضف تاريخ التحقق قبل الإرسال للمراجعة.' }),
      ]),
      // side: save panel
      col({ w: 320, gap: 16, h: 'hug' }, [
        card({ name: 'Publish panel', pad: 20, gap: 14 }, [
          text('حفظ ونشر', { role: 'h4', color: 'navy/900' }),
          box({ w: 'fill', h: 1, bg: 'border' }),
          row({ w: 'fill', justify: 'between' }, [text('اكتمال البيانات', { role: 'meta', color: 'text-muted' }), text('80%', { role: 'label', color: 'navy/900', weight: 700, script: 'en' })]),
          row({ w: 'fill', h: 8, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [box({ w: 1, h: 8, radius: 'full', bg: 'navy/900', growRatio: 80 }), box({ w: 1, h: 8, bg: 'navy/100', growRatio: 20 })]),
          inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'إرسال للتحقق', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'حفظ كمسودة', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Ghost', Size: 'MD', State: 'Default', Label: 'إلغاء', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
        ]),
        card({ name: 'Guidelines', pad: 20, gap: 10 }, [
          row({ gap: 8, align: 'center' }, [icon('shield-check', { size: 18, color: 'green/700' }), text('قواعد النشر', { role: 'h4', color: 'navy/900' })]),
          ...['أضف رابط المصدر الرسمي دائمًا', 'لا تنشر منحة بدون تاريخ آخر تحقق', 'اكتب الشروط كما وردت حرفيًا', 'أرفق قائمة المستندات المطلوبة'].map((t) => row({ gap: 8, align: 'start' }, [icon('check', { size: 14, color: 'green/600' }), text(t, { role: 'body-sm', color: 'text-2', size: 12, line: 20, w: 'fill', grow: true })])),
        ]),
      ]),
    ]),
  ]);
}

// ── 05.4 Verify scholarship ─────────────────────────────────────────────────

export function adminVerifyScholarship(): VNode {
  const check = (t: string, d: string, ok: boolean) =>
    row({ w: 'fill', gap: 12, p: 14, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center' }, [
      row({ w: 24, h: 24, radius: 'full', bg: ok ? 'green/600' : 'surface', border: ok ? undefined : { color: 'border-navy', w: 2 }, align: 'center', justify: 'center' }, ok ? [icon('check', { size: 13, color: 'text-on-navy', stroke: 2.5 })] : []),
      col({ gap: 1, w: 'fill', grow: true }, [text(t, { role: 'label', color: 'navy/900', weight: 600, size: 14, line: 22 }), text(d, { role: 'meta', color: 'text-muted', size: 12, line: 18 })]),
      ok ? inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'تم', Dot: 'false' }) : frame({ hidden: true }),
    ]);
  return adminShell('قائمة التحقق', 'التحقق من المنحة', 'MAS-1040 · برنامج خادم الحرمين الشريفين للابتعاث الخارجي', [
    row({ w: 'fill', gap: 20, align: 'start' }, [
      col({ w: 'fill', grow: true, gap: 20, h: 'hug' }, [
        card({ name: 'Submission summary', pad: 24, gap: 16 }, [
          row({ w: 'fill', gap: 16, align: 'start' }, [
            col({ gap: 6, w: 'fill', grow: true }, [
              row({ gap: 8, align: 'center' }, [inst('Badge', { Tone: 'Pending', Size: 'SM', Label: 'قيد التحقق', Dot: 'true' }), text('أُرسلت أمس، 09:41 بواسطة أحمد السالمي', { role: 'meta', color: 'text-muted', size: 12 })]),
              text('برنامج خادم الحرمين الشريفين للابتعاث الخارجي', { role: 'h2', color: 'navy/900' }),
              text('وزارة التعليم السعودية · السعودية', { role: 'body', color: 'text-2' }),
            ]),
          ]),
          box({ w: 'fill', h: 1, bg: 'border' }),
          row({ w: 'fill', gap: 16 }, [keyValue('المستوى', 'بكالوريوس، ماجستير', { grow: true }), keyValue('التمويل', 'ممولة كليًا', { grow: true }), keyValue('الموعد النهائي', '10 أبريل 2027', { grow: true }), keyValue('الرابط الرسمي', 'moe.gov.sa', { grow: true })]),
        ]),
        card({ name: 'Verification checklist', pad: 24, gap: 12 }, [
          row({ gap: 10, align: 'center' }, [icon('clipboard-check', { size: 20, color: 'navy/800' }), text('قائمة التحقق', { role: 'h4', color: 'navy/900' })]),
          text('أكمل كل بند قبل الموافقة على نشر المنحة.', { role: 'meta', color: 'text-muted' }),
          check('المصدر الرسمي', 'تم فتح الرابط الرسمي والتأكد من وجود الإعلان', true),
          check('صحة الجهة المانحة', 'الجهة حكومية معروفة — وزارة التعليم السعودية', true),
          check('الشروط والمتطلبات', 'تمت مطابقة الشروط مع الإعلان الرسمي', true),
          check('الموعد النهائي', '10 أبريل 2027 — متوافق مع الإعلان الرسمي', true),
          check('اكتمال المستندات المطلوبة', 'قائمة المستندات غير مكتملة — تحتاج إضافة', false),
        ]),
        col({ w: 'fill', gap: 10, p: 16, radius: 'lg', bg: 'bg', h: 'hug' }, [
          text('ملاحظات المراجع', { role: 'label', color: 'navy/900', weight: 600 }),
          inst('Textarea', { State: 'Default', Label: '', Placeholder: 'أضف ملاحظاتك للفريق أو لمحرر المنحة…', Counter: '0 / 300' }, undefined, { w: 'fill' }),
        ]),
      ]),
      // decision panel
      col({ w: 340, gap: 16, h: 'hug' }, [
        card({ name: 'Decision', pad: 20, gap: 12 }, [
          text('القرار', { role: 'h4', color: 'navy/900' }),
          box({ w: 'fill', h: 1, bg: 'border' }),
          row({ w: 'fill', justify: 'between' }, [text('بنود القائمة المكتملة', { role: 'meta', color: 'text-muted' }), text('4 / 5', { role: 'label', color: 'navy/900', weight: 700, script: 'en' })]),
          row({ w: 'fill', gap: 8, align: 'center', p: 10, radius: 'md', bg: 'warning/50' }, [icon('alert-triangle', { size: 15, color: 'warning/700' }), text('أكمل البند الناقص لتتمكن من الموافقة', { role: 'meta', color: 'warning/700', size: 12, line: 18 })]),
          inst('Button', { Variant: 'Accent', Size: 'MD', State: 'Default', Label: 'موافقة ونشر', 'Leading icon': 'true' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'إعادة إلى المحرر', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Danger-soft', Size: 'MD', State: 'Default', Label: 'رفض المنحة', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
        ]),
        card({ name: 'History', pad: 20, gap: 6 }, [
          row({ gap: 8, align: 'center', pb: 6 }, [icon('history', { size: 18, color: 'navy/800' }), text('سجل المنحة', { role: 'h4', color: 'navy/900' })]),
          inst('TimelineItem', { State: 'Done', Title: 'أرسلت للتحقق', Date: 'أمس، 09:41 · أحمد السالمي', Note: '' }),
          inst('TimelineItem', { State: 'Current', Title: 'قيد المراجعة الآن', Date: 'اليوم، 10:02 · ليلى حمدان', Note: '' }),
          inst('TimelineItem', { State: 'Upcoming', Title: 'النشر للطلاب', Date: 'عند اكتمال التحقق', Note: '' }),
        ]),
      ]),
    ]),
  ]);
}

// ── 05.5 Sources management ─────────────────────────────────────────────────

export function adminSources(): VNode {
  return adminShell('إدارة المصادر', 'إدارة المصادر', '6 مصادر مرتبطة بـ 10 منح · 2 تحتاج مراجعة', [
    row({ w: 'fill', gap: 12, align: 'center', justify: 'between' }, [
      row({ gap: 8, align: 'center' }, [inst('Chip', { State: 'Selected', Label: 'الكل (6)', Trailing: 'false' }), inst('Chip', { State: 'Default', Label: 'جهات مانحة (3)', Trailing: 'false' }), inst('Chip', { State: 'Default', Label: 'بوابات تعليمية (2)', Trailing: 'false' }), inst('Chip', { State: 'Default', Label: 'جهات حكومية (1)', Trailing: 'false' })]),
      inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: 'إضافة مصدر', 'Leading icon': 'true', 'Trailing icon': 'false' }),
    ]),
    row({ w: 'fill', gap: 16, wrap: true, cols: 3 }, SOURCES.map((s) =>
      card({ name: 'Source card', pad: 20, gap: 12 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          row({ w: 40, h: 40, radius: 'md', bg: s.status === 'verified' ? 'green/50' : 'warning/50', align: 'center', justify: 'center' }, [icon('link', { size: 20, color: s.status === 'verified' ? 'green/700' : 'warning/700' })]),
          inst('Badge', { Tone: s.status === 'verified' ? 'Verified' : s.status === 'pending' ? 'Pending' : 'Info', Size: 'SM', Label: s.status === 'verified' ? 'موثّق' : s.status === 'pending' ? 'قيد المراجعة' : 'يحتاج تحديث', Dot: 'false' }),
        ]),
        col({ gap: 2, w: 'fill' }, [text(s.name, { role: 'h5', color: 'navy/900', weight: 600, size: 14, line: 22, w: 'fill' }), text(s.url, { role: 'meta', color: 'text-muted', script: 'en', size: 12, line: 18 })]),
        box({ w: 'fill', h: 1, bg: 'border' }),
        row({ w: 'fill', justify: 'between', align: 'center' }, [
          col({ gap: 0 }, [text('النوع', { role: 'meta', color: 'text-muted', size: 11 }), text(s.type, { role: 'label', color: 'navy/900', weight: 500, size: 12 })]),
          col({ gap: 0 }, [text('منح مرتبطة', { role: 'meta', color: 'text-muted', size: 11 }), text(String(s.scholarships), { role: 'label', color: 'navy/900', weight: 500, size: 12, script: 'en' })]),
          col({ gap: 0 }, [text('آخر فحص', { role: 'meta', color: 'text-muted', size: 11 }), text(s.lastCheck, { role: 'label', color: 'navy/900', weight: 500, size: 12 })]),
        ]),
        row({ w: 'fill', gap: 8 }, [
          inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'فتح المصدر', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Ghost', Size: 'SM', State: 'Default', Label: 'إعادة الفحص', 'Trailing icon': 'false' }),
        ]),
      ]),
    )),
  ], undefined, 16);
}

// ── 05.6 Students management ────────────────────────────────────────────────

export function adminStudents(): VNode {
  const rowS = (st: typeof STUDENTS_ADMIN[number], i: number) =>
    row({ w: 'fill', h: 64, ps: 16, pe: 16, gap: 12, align: 'center', bg: 'surface', border: { color: 'border', w: 1, side: 'bottom' } }, [
      inst('Avatar', { Size: 'MD', Tone: i % 3 === 0 ? 'Navy' : i % 3 === 1 ? 'Green' : 'Neutral', Initials: st.name.slice(0, 2) }),
      col({ gap: 1, w: 'fill', grow: true }, [text(st.name, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 18 }), text(st.email, { role: 'meta', color: 'text-muted', script: 'en', size: 11, line: 16 })]),
      col({ gap: 1, w: 180 }, [text(st.university, { role: 'body-sm', color: 'text', size: 12, line: 18, truncate: true }), text(`انضم ${st.joined}`, { role: 'meta', color: 'text-muted', size: 11, line: 16 })]),
      row({ w: 120, gap: 6, align: 'center' }, [
        row({ w: 48, h: 6, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: 'full', bg: st.completeness >= 80 ? 'green/600' : st.completeness >= 60 ? 'warning/600' : 'error/600', growRatio: st.completeness }), box({ w: 1, h: 6, bg: 'navy/100', growRatio: 100 - st.completeness })]),
        text(`${st.completeness}%`, { role: 'num', color: 'text-2', size: 12, line: 18, script: 'en' }),
      ]),
      col({ gap: 1, w: 70, align: 'center' }, [text(String(st.saved), { role: 'label', color: 'navy/900', weight: 600, script: 'en' }), text('محفوظة', { role: 'meta', color: 'text-muted', size: 11 })]),
      inst('Badge', { Tone: st.status === 'نشط' ? 'Verified' : 'Neutral', Size: 'SM', Label: st.status, Dot: 'false' }),
      row({ w: 60, gap: 2, align: 'center', justify: 'end' }, [row({ w: 28, h: 28, radius: 'sm', align: 'center', justify: 'center' }, [icon('eye', { size: 15, color: 'text-2' })]), row({ w: 28, h: 28, radius: 'sm', align: 'center', justify: 'center' }, [icon('ellipsis-vertical', { size: 15, color: 'text-2' })])]),
    ]);
  return adminShell('إدارة الطلاب', 'إدارة الطلاب', '12,400 طالب مسجّل · 8,912 ملف مكتمل', [
    row({ w: 'fill', gap: 12, align: 'center' }, [
      row({ dir: 'row', gap: 8, w: 'fill', grow: true, h: 42, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center' }, [icon('search', { size: 16, color: 'text-muted' }), text('ابحث بالاسم أو البريد الإلكتروني أو الجامعة…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 })]),
      inst('Dropdown', { State: 'Closed', Value: 'الحالة: الكل', Label: 'الحالة' }, undefined, { w: 180 }),
      inst('Dropdown', { State: 'Closed', Value: 'الأحدث انضمامًا', Label: 'الترتيب' }, undefined, { w: 200 }),
      inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'تصدير CSV', 'Leading icon': 'true' }),
    ]),
    col({ w: 'fill', h: 'hug', radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, clip: true, gap: 0 }, [
      row({ w: 'fill', h: 44, ps: 16, pe: 16, gap: 12, bg: 'bg-subtle', align: 'center' }, [
        inst('Checkbox', { State: 'Off', Label: '' }),
        text('الطالب', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 'fill', grow: true }),
        text('الجامعة وتاريخ الانضمام', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 180 }),
        text('اكتمال الملف', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 120 }),
        text('المحفوظة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 70, align: 'center' }),
        text('الحالة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 90 }),
        text('إجراءات', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 60, align: 'end' }),
      ]),
      ...STUDENTS_ADMIN.map(rowS),
      inst('Pagination', { Size: 'MD', Range: 'عرض 1–6 من 12,400 طالب' }),
    ]),
  ], undefined, 16);
}

// ── 05.7 Recommendation monitoring ─────────────────────────────────────────

export function adminRecommendations(): VNode {
  const stat = (label: string, value: string, iconName: string, tone: string) =>
    row({ w: 'fill', gap: 12, p: 16, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center' }, [
      row({ w: 40, h: 40, radius: 'md', bg: tone === 'green' ? 'green/50' : tone === 'warn' ? 'warning/50' : 'navy/50', align: 'center', justify: 'center' }, [icon(iconName, { size: 20, color: tone === 'green' ? 'green/700' : tone === 'warn' ? 'warning/700' : 'navy/800' })]),
      col({ gap: 0, w: 'fill', grow: true }, [text(value, { role: 'kpi-sm', color: 'navy/900', size: 22, line: 28, script: 'en' }), text(label, { role: 'meta', color: 'text-muted', size: 12, line: 18 })]),
    ]);
  const sample = [
    { s: 'منحة الحكومة التركية — Türkiye Bursları', n: 842, avg: 91, ok: 96, flag: null },
    { s: 'منحة DAAD للدراسات العليا في الذكاء الاصطناعي', n: 610, avg: 86, ok: 92, flag: null },
    { s: 'منحة أورانج نوليدج — Orange Knowledge', n: 388, avg: 81, ok: 88, flag: null },
    { s: 'منحة جامعة هلسنكي للطلاب الدوليين', n: 274, avg: 79, ok: 90, flag: null },
    { s: 'منحة الحكومة النرويجية للطلاب الدوليين', n: 96, avg: 58, ok: 41, flag: 'شروط غير مكتملة' },
  ];
  return adminShell('مراقبة التوصيات', 'مراقبة التوصيات', 'جودة المطابقة بين ملفات الطلاب وشروط المنح', [
    row({ w: 'fill', gap: 16 }, [
      stat('توصية أُرسلت هذا الأسبوع', '2,140', 'sparkles', 'navy'),
      stat('متوسط نسبة التوافق', '84%', 'target', 'green'),
      stat('نسبة الاهتمام (مهتم)', '31%', 'thumbs-up', 'green'),
      stat('توصيات بجودة منخفضة', '96', 'alert-triangle', 'warn'),
    ]),
    row({ w: 'fill', gap: 20, align: 'start' }, [
      card({ name: 'Match quality table', w: 'fill', grow: true, pad: 0, gap: 0 }, [
        row({ w: 'fill', p: 20, align: 'center', justify: 'between' }, [
          col({ gap: 2 }, [text('جودة المطابقة لكل منحة', { role: 'h4', color: 'navy/900' }), text('متوسط التوافق ومعدل الاهتمام لكل منحة خلال 30 يومًا', { role: 'meta', color: 'text-muted', size: 12 })]),
          inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'آخر 30 يومًا', Dot: 'false' }),
        ]),
        row({ w: 'fill', h: 40, ps: 20, pe: 20, gap: 12, bg: 'bg-subtle', align: 'center' }, [
          text('المنحة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 'fill', grow: true }),
          text('توصيات', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 70 }),
          text('متوسط التوافق', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 100 }),
          text('اهتمام', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 90 }),
          text('ملاحظة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 110 }),
        ]),
        ...sample.map((r) =>
          row({ w: 'fill', h: 56, ps: 20, pe: 20, gap: 12, align: 'center', border: { color: 'border', w: 1, side: 'bottom' } }, [
            text(r.s, { role: 'label', color: 'navy/900', weight: 500, size: 13, line: 18, w: 'fill', grow: true, truncate: true }),
            text(String(r.n), { role: 'num', color: 'text', size: 13, line: 18, w: 70, script: 'en' }),
            row({ w: 100, gap: 6, align: 'center' }, [
              row({ w: 44, h: 6, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: 'full', bg: r.avg >= 80 ? 'green/600' : r.avg >= 65 ? 'navy/900' : 'warning/600', growRatio: r.avg }), box({ w: 1, h: 6, bg: 'navy/100', growRatio: 100 - r.avg })]),
              text(`${r.avg}%`, { role: 'num', color: 'text-2', size: 12, line: 18, script: 'en' }),
            ]),
            text(`${r.ok}%`, { role: 'num', color: r.ok >= 80 ? 'green/700' : 'warning/700', size: 13, line: 18, w: 90, weight: 600, script: 'en' }),
            r.flag ? inst('Badge', { Tone: 'Pending', Size: 'SM', Label: r.flag, Dot: 'false' }) : inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'طبيعي', Dot: 'false' }),
          ]),
        ),
      ]),
      col({ w: 320, gap: 16, h: 'hug' }, [
        card({ name: 'Quality signals', pad: 20, gap: 14 }, [
          text('مؤشرات الجودة', { role: 'h4', color: 'navy/900' }),
          inst('MatchBreakdown', { Score: 'High', Label: 'دقة الأهلية', Value: '94', Note: 'مطابقة الشروط مع الإعلان الرسمي' }),
          inst('MatchBreakdown', { Score: 'High', Label: 'حداثة البيانات', Value: '88', Note: 'متوسط 6 أيام منذ آخر تحقق' }),
          inst('MatchBreakdown', { Score: 'Medium', Label: 'اكتمال ملفات الطلاب', Value: '71', Note: '8,912 من 12,400 ملف مكتمل' }),
          inst('MatchBreakdown', { Score: 'Medium', Label: 'تغطية التفضيلات', Value: '76', Note: 'الدول والمستويات المفضلة' }),
        ]),
        inst('Alert', { Tone: 'Warning', Title: 'منحة تحتاج مراجعة', Message: 'منحة الحكومة النرويجية تعطي معدل اهتمام 41% — راجع شروطها ومصدرها.' }),
      ]),
    ]),
  ], undefined, 20);
}

// ── 05.8 Notifications management ───────────────────────────────────────────

export function adminNotifications(): VNode {
  const nRow = (title: string, target: string, when: string, status: string, tone: string) =>
    row({ w: 'fill', h: 60, ps: 16, pe: 16, gap: 12, align: 'center', bg: 'surface', border: { color: 'border', w: 1, side: 'bottom' } }, [
      row({ w: 32, h: 32, radius: 'md', bg: tone === 'green' ? 'green/50' : 'navy/50', align: 'center', justify: 'center' }, [icon('bell', { size: 16, color: tone === 'green' ? 'green/700' : 'navy/800' })]),
      col({ gap: 1, w: 'fill', grow: true }, [text(title, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 18 }), text(target, { role: 'meta', color: 'text-muted', size: 12, line: 18 })]),
      text(when, { role: 'meta', color: 'text-muted', size: 12 }),
      inst('Badge', { Tone: status === 'مُرسل' ? 'Verified' : status === 'مجدول' ? 'Pending' : 'Neutral', Size: 'SM', Label: status, Dot: 'false' }),
      icon('ellipsis-vertical', { size: 16, color: 'text-muted' }),
    ]);
  return adminShell('إدارة الإشعارات', 'إدارة الإشعارات', 'إشعارات النظام والإشعارات التلقائية للطلاب', [
    row({ w: 'fill', gap: 20, align: 'start' }, [
      col({ w: 'fill', grow: true, gap: 16, h: 'hug' }, [
        col({ w: 'fill', h: 'hug', radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, clip: true, gap: 0 }, [
          row({ w: 'fill', p: 20, align: 'center', justify: 'between' }, [
            col({ gap: 2 }, [text('الإشعارات الأخيرة', { role: 'h4', color: 'navy/900' }), text('آخر 30 يومًا · 12 حملة إشعارات', { role: 'meta', color: 'text-muted', size: 12 })]),
            inst('Badge', { Tone: 'Navy', Size: 'SM', Label: '12 حملة', Dot: 'false' }),
          ]),
          nRow('منح جديدة مطابقة لملفك', 'أُرسل إلى 8,420 طالبًا · مطابقة مخصصة', 'اليوم، 09:00', 'مُرسل', 'green'),
          nRow('بقي 20 يومًا على موعد منحة هلسنكي', 'أُرسل إلى 214 طالبًا حفظوا المنحة', 'أمس، 08:00', 'مُرسل', 'navy'),
          nRow('تحديث شروط منحة الحكومة التركية', 'أُرسل إلى 1,502 طالبًا مطابقين', 'قبل يومين، 12:30', 'مُرسل', 'navy'),
          nRow('تذكير بإكمال الملف الأكاديمي', 'مجدول إلى 3,488 طالبًا', 'غدًا، 10:00', 'مجدول', 'navy'),
          nRow('منحة DAAD — تذكير الموعد النهائي', 'مجدول إلى 96 طالبًا', 'قبل 7 أيام من الموعد', 'مجدول', 'navy'),
          nRow('إشعار صيانة مجدولة للنظام', 'أُرسل إلى جميع المستخدمين', 'قبل 5 أيام', 'مُرسل', 'navy'),
        ]),
      ]),
      col({ w: 360, gap: 16, h: 'hug' }, [
        card({ name: 'Compose', pad: 20, gap: 12 }, [
          row({ gap: 8, align: 'center' }, [icon('send', { size: 18, color: 'navy/800' }), text('إنشاء إشعار', { role: 'h4', color: 'navy/900' })]),
          inst('SelectField', { State: 'Default', Label: 'الجمهور المستهدف', Value: 'طلاب حفظوا منحة' }),
          inst('Input', { State: 'Default', Size: 'MD', Label: 'العنوان', Placeholder: 'اكتب عنوان الإشعار…' }, undefined, { w: 'fill' }),
          inst('Textarea', { State: 'Default', Label: 'نص الإشعار', Placeholder: 'اكتب نص الإشعار…', Counter: '0 / 240' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'جدولة الإشعار', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'إرسال تجريبي لنفسي', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
        ]),
        card({ name: 'Rules', pad: 20, gap: 10 }, [
          row({ gap: 8, align: 'center' }, [icon('shield-check', { size: 18, color: 'green/700' }), text('قواعد الإشعارات', { role: 'h4', color: 'navy/900' })]),
          ...['حد أقصى إشعاران أسبوعيًا لكل طالب', 'لا تُرسل إشعارات بعد 10 مساءً', 'أضف سبب الإشعار في أول سطر', 'تُسجَّل كل حملة في سجل النشاط'].map((t) => row({ gap: 8, align: 'start' }, [icon('check', { size: 14, color: 'green/600' }), text(t, { role: 'body-sm', color: 'text-2', size: 12, line: 20, w: 'fill', grow: true })])),
        ]),
      ]),
    ]),
  ], undefined, 20);
}

// ── 05.9 Activity log ───────────────────────────────────────────────────────

export function adminActivity(): VNode {
  const tone = (type: string) => (type === 'verify' ? 'green' : type === 'expire' ? 'error' : type === 'submit' ? 'warning' : 'navy');
  return adminShell('سجل النشاط', 'سجل النشاط', 'كل إجراء على المنصة مصحوب بسجل قابل للتدقيق', [
    row({ w: 'fill', gap: 12, align: 'center' }, [
      row({ dir: 'row', gap: 8, w: 'fill', grow: true, h: 42, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center' }, [icon('search', { size: 16, color: 'text-muted' }), text('ابحث بالفاعل أو رقم المنحة أو الإجراء…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 })]),
      inst('Chip', { State: 'Selected', Label: 'الكل', Trailing: 'false' }), inst('Chip', { State: 'Default', Label: 'تحقق', Trailing: 'false' }), inst('Chip', { State: 'Default', Label: 'إرسال', Trailing: 'false' }), inst('Chip', { State: 'Default', Label: 'تعديل', Trailing: 'false' }),
      inst('Dropdown', { State: 'Closed', Value: 'آخر 7 أيام', Label: 'الفترة' }, undefined, { w: 160 }),
    ]),
    col({ w: 'fill', h: 'hug', radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, clip: true, gap: 0 }, [
      row({ w: 'fill', h: 44, ps: 16, pe: 16, gap: 12, bg: 'bg-subtle', align: 'center' }, [
        text('الفاعل والنوع', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 160 }),
        text('الإجراء', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 'fill', grow: true }),
        text('المرجع', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 100 }),
        text('الوقت', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 140 }),
        text('التفاصيل', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 60, align: 'end' }),
      ]),
      ...ACTIVITY.map((a) =>
        row({ w: 'fill', h: 56, ps: 16, pe: 16, gap: 12, align: 'center', border: { color: 'border', w: 1, side: 'bottom' } }, [
          row({ w: 160, gap: 8, align: 'center' }, [
            icon(a.type === 'verify' ? 'shield-check' : a.type === 'expire' ? 'hourglass' : a.type === 'submit' ? 'send' : a.type === 'notify' ? 'bell' : a.type === 'source' ? 'link' : 'pencil', { size: 16, color: `${tone(a.type)}/700` }),
            text(a.actor, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 18, truncate: true, w: 'fill', grow: true }),
          ]),
          text(a.action, { role: 'body-sm', color: 'text', size: 13, line: 20, w: 'fill', grow: true, truncate: true }),
          inst('Badge', { Tone: 'Neutral', Size: 'SM', Label: a.target, Dot: 'false' }),
          text(a.time, { role: 'meta', color: 'text-muted', size: 12 }),
          row({ w: 60, justify: 'end' }, [icon('eye', { size: 16, color: 'text-muted' })]),
        ]),
      ),
      inst('Pagination', { Size: 'MD', Range: 'عرض 1–6 من 2,841 سجل' }),
    ]),
  ], undefined, 16);
}

export function adminScreens(): ScreenDef[] {
  return [
    { key: 'adm-overview', page: '05', title: 'نظرة عامة — Platform Overview', width: W.desktop, build: adminOverview },
    { key: 'adm-scholarships', page: '05', title: 'إدارة المنح — Scholarship Management (table)', width: W.desktop, build: adminScholarships },
    { key: 'adm-add-scholarship', page: '05', title: 'إضافة منحة جديدة — Add New Scholarship', width: W.desktop, build: adminAddScholarship },
    { key: 'adm-verify', page: '05', title: 'التحقق من منحة — Verify Scholarship', width: W.desktop, build: adminVerifyScholarship },
    { key: 'adm-sources', page: '05', title: 'إدارة المصادر — Source Management', width: W.desktop, build: adminSources },
    { key: 'adm-students', page: '05', title: 'إدارة الطلاب — Student Management', width: W.desktop, build: adminStudents },
    { key: 'adm-recommendations', page: '05', title: 'مراقبة التوصيات — Recommendation Monitoring', width: W.desktop, build: adminRecommendations },
    { key: 'adm-notifications', page: '05', title: 'إدارة الإشعارات — Notifications Management', width: W.desktop, build: adminNotifications },
    { key: 'adm-activity', page: '05', title: 'سجل النشاط — Activity Log', width: W.desktop, build: adminActivity },
  ];
}
