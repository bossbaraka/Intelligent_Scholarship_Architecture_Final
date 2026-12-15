// ─────────────────────────────────────────────────────────────────────────────
// 04 — Student Dashboard + 02 — Student Application (Explorer, Recommendations,
// Saved, Profile). Shell: Sidebar (Student) + Topbar + content column.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, ring, type VNode, type Overrides } from '../core/vdom';
import type { ScreenDef } from './index';
import { W, card, meta, keyValue } from './kit';
import { SCHOLARSHIPS, VERIFIED, RECOMMEND, NOTIFICATIONS, S, COUNTRIES, STUDY_FIELDS, LANGUAGES, SKILLS, DEGREE_LEVELS } from '../core/data';

// ── Shell helpers ────────────────────────────────────────────────────────────

export function studentSidebar(active: string): VNode {
  const items: { icon: string; label: string; badge?: string }[] = [
    { icon: 'layout-dashboard', label: 'لوحة التحكم' },
    { icon: 'search', label: 'استكشاف المنح' },
    { icon: 'sparkles', label: 'التوصيات المخصصة', badge: '4' },
    { icon: 'bookmark', label: 'المنح المحفوظة', badge: '6' },
    { icon: 'bell', label: 'الإشعارات', badge: '2' },
    { icon: 'user-round', label: 'ملفي الأكاديمي' },
  ];
  return col({ name: 'Sidebar', w: 256, h: 'fill', bg: 'surface', border: { color: 'border', w: 1, side: 'end' }, gap: 0 }, [
    row({ w: 'fill', h: 72, ps: 20, pe: 20, align: 'center', border: { color: 'border', w: 1, side: 'bottom' } }, [inst('LogoBlock')]),
    col({ w: 'fill', gap: 4, pt: 16, pb: 16, ps: 12, pe: 12, h: 'hug' }, [
      text('القائمة الرئيسية', { role: 'overline', color: 'text-muted', upper: false, size: 11, line: 16, weight: 600 }),
      ...items.map((it) => navItem(it, it.label === active)),
    ]),
    col({ w: 'fill', p: 12, h: 'hug' }, [
      col({ w: 'fill', gap: 8, p: 14, radius: 'lg', bg: 'green/50', border: { color: 'green/200', w: 1 }, h: 'hug' }, [
        row({ gap: 8, align: 'center' }, [icon('sparkles', { size: 16, color: 'green/700' }), text('اكتمال ملفك 85%', { role: 'label', color: 'green/800', weight: 600 })]),
        text('أضف خطاب التوصية الثاني لرفع دقة التوصيات.', { role: 'meta', color: 'text-2', size: 12, line: 18 }),
        inst('Button', { Variant: 'Soft-green', Size: 'SM', State: 'Default', Label: 'أكمل الملف', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
      ]),
    ]),
    spacer(true),
    row({ w: 'fill', gap: 10, p: 16, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
      inst('Avatar', { Size: 'MD', Tone: 'Navy', Initials: 'سا' }),
      col({ gap: 1, w: 'fill', grow: true }, [
        text('سارة إبراهيم', { role: 'label', color: 'text', weight: 600, truncate: true }),
        text('طالبة · ماجستير', { role: 'meta', color: 'text-muted', truncate: true }),
      ]),
      icon('log-out', { size: 18, color: 'text-muted' }),
    ]),
  ]);
}

function navItem(it: { icon: string; label: string; badge?: string }, active: boolean): VNode {
  return row({ name: 'Nav/' + it.label, w: 'fill', h: 40, gap: 10, ps: 12, pe: 12, radius: 'md', bg: active ? 'navy/900' : undefined, align: 'center' }, [
    icon(it.icon, { size: 18, color: active ? 'text-on-navy' : 'text-2' }),
    text(it.label, { role: 'label', color: active ? 'text-on-navy' : 'text-2', weight: active ? 600 : 500, w: 'fill', grow: true, truncate: true }),
    it.badge ? row({ w: 22, h: 20, radius: 'full', bg: active ? { token: 'surface', a: 0.16 } : 'bg-subtle', align: 'center', justify: 'center' }, [
      text(it.badge, { role: 'meta', color: active ? 'text-on-navy' : 'text-2', weight: 600, size: 11, line: 14, script: 'en' }),
    ]) : frame({ hidden: true, w: 0, h: 0 }),
  ]);
}

export function studentTopbar(title: string, subtitle: string, opts: { search?: boolean; action?: string; bell?: boolean } = {}): VNode {
  return row({ name: 'Topbar', w: 'fill', h: 72, bg: 'surface', ps: 28, pe: 28, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
    col({ gap: 0, w: 'hug', h: 'hug' }, [
      text(title, { role: 'h5', color: 'navy/900', weight: 600, size: 17, line: 24 }),
      text(subtitle, { role: 'meta', color: 'text-muted' }),
    ]),
    row({ gap: 10, align: 'center' }, [
      opts.action ? inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: opts.action, 'Leading icon': 'false', 'Trailing icon': 'false' }) : frame({ hidden: true }),
      opts.search ? row({ dir: 'row', gap: 8, w: 300, h: 38, ps: 12, pe: 12, radius: 'md', bg: 'bg', align: 'center' }, [
        icon('search', { size: 16, color: 'text-muted' }),
        text('ابحث في المنح…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 }),
      ]) : frame({ hidden: true }),
      row({ w: 38, h: 38, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('bell', { size: 18, color: 'text-2' })]),
      inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }),
    ]),
  ]);
}

export function shell(active: string, title: string, subtitle: string, main: VNode[], opts: { search?: boolean; action?: string; mainPad?: number; gap?: number; topless?: boolean; topAction?: string } = {}): VNode {
  return row({ name: `Student / ${title}`, w: W.desktop, h: 'hug', bg: 'bg', align: 'stretch' }, [
    studentSidebar(active),
    col({ name: 'Main', w: 'fill', grow: true, h: 'hug', gap: 0 }, [
      studentTopbar(title, subtitle, { search: opts.search, action: opts.topAction }),
      col({ name: 'Content', w: 'fill', h: 'hug', p: opts.mainPad ?? 28, gap: opts.gap ?? 20 }, main),
    ]),
  ]);
}

// ── Reusable content blocks ──────────────────────────────────────────────────

/** Welcome banner (dashboard). */
function welcomeBanner(): VNode {
  return row({ w: 'fill', h: 'hug', p: 24, radius: 'lg', bg: 'navy/900', gap: 24, align: 'center', justify: 'between' }, [
    col({ gap: 8, w: 'fill', grow: true, h: 'hug' }, [
      row({ gap: 8, align: 'center' }, [
        box({ w: 6, h: 6, circle: true, bg: 'green/200' }),
        text('ثلاثاء، 15 ديسمبر 2026', { role: 'meta', color: 'text-on-navy-3', size: 12, line: 18, script: 'ar' }),
      ]),
      text('مرحبًا بعودتك، سارة', { role: 'h1', color: 'text-on-navy' }),
      text('لديك 4 توصيات جديدة هذا الأسبوع، ومنحتان تقترب مواعيدهما النهائية خلال 30 يومًا.', { role: 'body', color: 'text-on-navy-2', w: 'fill' }),
    ]),
    row({ gap: 10, align: 'center' }, [
      inst('Button', { Variant: 'On-navy', Size: 'MD', State: 'Default', Label: 'عرض التوصيات', 'Leading icon': 'false' }, undefined, { name: 'View recs' }),
      inst('Button', { Variant: 'Outline-on-navy', Size: 'MD', State: 'Default', Label: 'استكشاف المنح', 'Trailing icon': 'false' }),
    ]),
  ]);
}

/** Profile completion card with ring. */
export function completionCard(opts: { value: number; compact?: boolean } = { value: 85 }): VNode {
  const pct = opts.value;
  return card({ name: 'Profile completion', pad: 20, gap: 14 }, [
    row({ w: 'fill', align: 'center', justify: 'between' }, [
      text('اكتمال ملفك الأكاديمي', { role: 'h5', color: 'navy/900', weight: 600, size: 14 }),
      inst('Badge', { Tone: pct >= 80 ? 'Verified' : 'Pending', Size: 'SM', Label: pct >= 80 ? 'جيد جدًا' : 'يحتاج إكمال', Dot: 'false' }),
    ]),
    row({ w: 'fill', gap: 16, align: 'center' }, [
      ring(72, pct / 100, { color: 'green/600', thickness: 7, children: [text(`${pct}%`, { role: 'label', color: 'navy/900', weight: 700, size: 15, line: 20, script: 'en' })] }),
      col({ gap: 6, w: 'fill', grow: true }, [
        row({ gap: 8, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/600' }), text('البيانات الشخصية', { role: 'meta', color: 'text-2', size: 12 })]),
        row({ gap: 8, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/600' }), text('المؤهل العلمي والمعدل', { role: 'meta', color: 'text-2', size: 12 })]),
        row({ gap: 8, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/600' }), text('اللغات والدول المفضلة', { role: 'meta', color: 'text-2', size: 12 })]),
        row({ gap: 8, align: 'center' }, [icon('circle', { size: 12, color: 'text-disabled' }), text('خطاب توصية ثانٍ', { role: 'meta', color: 'text-muted', size: 12 })]),
      ]),
    ]),
    inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'إكمال الملف', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
  ]);
}

/** Deadline item (upcoming deadlines list). */
function deadlineRow(title: string, date: string, days: number, tone: 'danger' | 'warn' | 'ok' = 'warn'): VNode {
  const c = tone === 'danger' ? 'error/700' : tone === 'warn' ? 'warning/700' : 'green/700';
  const bg = tone === 'danger' ? 'error/50' : tone === 'warn' ? 'warning/50' : 'green/50';
  return row({ w: 'fill', gap: 12, align: 'center', p: 12, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 } }, [
    col({ w: 44, h: 44, radius: 'md', bg, align: 'center', justify: 'center', gap: 0 }, [
      text(String(days), { role: 'label', color: c, weight: 700, size: 14, line: 18, script: 'en' }),
      text('يوم', { role: 'meta', color: c, size: 10, line: 12 }),
    ]),
    col({ gap: 2, w: 'fill', grow: true }, [
      text(title, { role: 'label', color: 'navy/900', weight: 600, size: 13, line: 18, truncate: true }),
      text(date, { role: 'meta', color: 'text-muted', size: 12, line: 16 }),
    ]),
    icon('chevron-left', { size: 16, color: 'text-muted' }),
  ]);
}

export function studentDashboard(): VNode {
  const recs = VERIFIED.slice(0, 3);
  return shell('لوحة التحكم', 'لوحة التحكم', 'نظرة عامة على ملفك وفرصك', [
    welcomeBanner(),
    // KPI strip
    row({ w: 'fill', gap: 16, align: 'stretch' }, [
      inst('KpiCard', { Tone: 'Navy', Label: 'توصيات مطابقة', Value: '12', Delta: '‎+4', Note: 'هذا الأسبوع' }),
      inst('KpiCard', { Tone: 'Green', Label: 'منح محفوظة', Value: '6', Delta: '‎+2', Note: 'هذا الشهر' }),
      inst('KpiCard', { Tone: 'Warning', Label: 'مواعيد قريبة', Value: '2', Delta: '30 يومًا', Note: 'أقربها هلسنكي' }),
      inst('KpiCard', { Tone: 'Neutral', Label: 'طلبات قيد التحضير', Value: '1', Delta: 'DAAD', Note: 'قيد التحضير الآن' }),
    ]),
    // Two-column body
    row({ w: 'fill', gap: 20, align: 'start' }, [
      // main column
      col({ w: 'fill', grow: true, h: 'hug', gap: 20 }, [
        // Recommended
        col({ w: 'fill', gap: 12, h: 'hug' }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [
            row({ gap: 8, align: 'center' }, [icon('sparkles', { size: 18, color: 'green/600' }), text('مطابقة مع ملفك', { role: 'h4', color: 'navy/900' })]),
            row({ gap: 6, align: 'center' }, [text('عرض الكل', { role: 'label-sm', color: 'navy/800', weight: 600 }), icon('arrow-left', { size: 14, color: 'navy/800' })]),
          ]),
          ...recs.map((s, i) => inst('ScholarshipCard', { Layout: 'Compact', State: 'Default', Match: 'With', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, MatchScore: String(RECOMMEND[i]?.match ?? s.match ?? 80) })),
        ]),
        // Recently published
        col({ w: 'fill', gap: 12, h: 'hug' }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [
            row({ gap: 8, align: 'center' }, [icon('calendar-clock', { size: 18, color: 'navy/800' }), text('أُضيفت حديثًا', { role: 'h4', color: 'navy/900' })]),
            row({ gap: 6, align: 'center' }, [text('عرض الكل', { role: 'label-sm', color: 'navy/800', weight: 600 }), icon('arrow-left', { size: 14, color: 'navy/800' })]),
          ]),
          row({ w: 'fill', gap: 16, align: 'stretch' }, [4, 5, 6].map((i) => {
            const s = SCHOLARSHIPS[i];
            return inst('ScholarshipCard', { Layout: 'Default', State: 'Default', Match: 'With', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, MatchScore: String(s.match ?? 78) }, undefined, { w: 'fill', grow: true });
          })),
        ]),
      ]),
      // side column
      col({ w: 320, h: 'hug', gap: 16 }, [
        completionCard({ value: 85 }),
        // up coming deadlines
        card({ name: 'Upcoming deadlines', pad: 16, gap: 10 }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [
            text('مواعيد نهائية قريبة', { role: 'h5', color: 'navy/900', weight: 600, size: 14 }),
            inst('Badge', { Tone: 'Pending', Size: 'SM', Label: '2 خلال 30 يوم', Dot: 'false' }),
          ]),
          deadlineRow('جامعة هلسنكي — منحة الطلاب الدوليين', '4 يناير 2027', 20, 'warn'),
          deadlineRow('Government Hungary — Stipendium', '15 يناير 2027', 31, 'warn'),
          deadlineRow('Türkiye Bursları — ماجستير', '20 يناير 2027', 36, 'ok'),
        ]),
        // Application tracker
        card({ name: 'Application tracker', pad: 16, gap: 10 }, [
          text('متابعة التقديم', { role: 'h5', color: 'navy/900', weight: 600, size: 14 }),
          ...([
            { t: 'DAAD — الذكاء الاصطناعي', s: 'قيد التحضير', tone: 'Pending', d: '6 من 8 مستندات' },
            { t: 'Türkiye Bursları', s: 'لم يبدأ', tone: 'Neutral', d: '3 مستندات ناقصة' },
            { t: 'جامعة هلسنكي', s: 'مُرسل', tone: 'Verified', d: '14 ديسمبر 2026' },
          ] as const).map((a) => row({ w: 'fill', gap: 10, align: 'center' }, [
            icon('file-text', { size: 16, color: 'text-muted' }),
            col({ gap: 0, w: 'fill', grow: true }, [text(a.t, { role: 'label', color: 'navy/900', weight: 500, size: 12, line: 18, truncate: true }), text(a.d, { role: 'meta', color: 'text-muted', size: 11, line: 16 })]),
            inst('Badge', { Tone: a.tone, Size: 'SM', Label: a.s, Dot: 'false' }),
          ])),
        ]),
        // Notifications preview
        card({ name: 'Notifications', pad: 16, gap: 10 }, [
          row({ w: 'fill', align: 'center', justify: 'between' }, [
            text('آخر الإشعارات', { role: 'h5', color: 'navy/900', weight: 600, size: 14 }),
            text('الكل', { role: 'meta', color: 'navy/800', weight: 600 }),
          ]),
          ...NOTIFICATIONS.slice(0, 3).map((n) => row({ w: 'fill', gap: 10, align: 'start' }, [
            box({ w: 6, h: 6, circle: true, bg: n.unread ? 'green/600' : 'border', abs: false }),
            col({ gap: 2, w: 'fill', grow: true }, [
              text(n.title, { role: 'body-sm', color: n.unread ? 'text' : 'text-2', weight: n.unread ? 500 : 400, size: 12, line: 18 }),
              text(n.time, { role: 'meta', color: 'text-muted', size: 11, line: 14 }),
            ]),
          ])),
        ]),
      ]),
    ]),
  ], { mainPad: 28 });
}

// ── Scholarship Explorer ─────────────────────────────────────────────────────

function explorerFilterRail(): VNode {
  const fg = (title: string, items: [string, boolean][], extra?: VNode) =>
    col({ w: 'fill', gap: 8, h: 'hug', pt: 16, pb: 16, border: { color: 'border', w: 1, side: 'bottom' } }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [text(title, { role: 'label', color: 'navy/900', weight: 600, size: 14 }), text('مسح', { role: 'meta', color: 'text-muted' })]),
      ...items.map(([l, on]) => inst('Checkbox', { State: on ? 'On' : 'Off', Label: l })),
      extra ?? frame({ hidden: true }),
    ]);
  return col({ name: 'Filters', w: 268, h: 'hug', radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, p: 16, gap: 0 }, [
    row({ w: 'fill', align: 'center', justify: 'between', pb: 12 }, [
      row({ gap: 8, align: 'center' }, [icon('sliders-horizontal', { size: 18, color: 'navy/900' }), text('الفلاتر', { role: 'h4', color: 'navy/900' })]),
      inst('Badge', { Tone: 'Navy', Size: 'SM', Label: '3 مفعّلة', Dot: 'false' }),
    ]),
    fg('الدولة', [['تركيا (24)', true], ['ألمانيا (18)', true], ['هولندا (11)', false], ['فنلندا (9)', false], ['المملكة المتحدة (7)', false]], text('عرض الكل (12)', { role: 'label-sm', color: 'navy/800', weight: 600 })),
    fg('المستوى الدراسي', [['ماجستير (82)', true], ['دكتوراه (34)', false], ['بكالوريوس (41)', false], ['دبلوم (12)', false]]),
    fg('نوع التمويل', [['ممولة كليًا (96)', true], ['جزئية (38)', false], ['الرسوم فقط (19)', false]]),
    fg('المجال الأكاديمي', [['علم الحاسوب (22)', false], ['الذكاء الاصطناعي (16)', false], ['الهندسة (28)', false], ['إدارة الأعمال (14)', false]], text('عرض الكل (15)', { role: 'label-sm', color: 'navy/800', weight: 600 })),
    fg('الموعد النهائي', [['خلال 30 يومًا (12)', false], ['خلال 90 يومًا (46)', false], ['أي موعد (153)', true]]),
    fg('متطلبات اللغة', [['الإنجليزية فقط (88)', false], ['لا يشترط اختبار (31)', false], ['اللغة العربية (9)', false]]),
    row({ w: 'fill', gap: 8, pt: 14 }, [
      inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: 'تطبيق الفلاتر', 'Trailing icon': 'false' }, undefined, { w: 'fill' }),
      inst('Button', { Variant: 'Ghost', Size: 'SM', State: 'Default', Label: 'إعادة تعيين', 'Trailing icon': 'false' }),
    ]),
  ]);
}

function explorerResult(s: typeof SCHOLARSHIPS[number], layout = 'Horizontal'): VNode {
  return inst('ScholarshipCard', {
    Layout: layout, State: 'Default', Match: 'With',
    Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '),
    Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, Status: s.status === 'verified' ? 'Verified' : s.status === 'pending' ? 'Pending' : 'Expired', MatchScore: String(s.match ?? 70),
  });
}

export function studentExplorer(): VNode {
  const list = [SCHOLARSHIPS[0], SCHOLARSHIPS[1], SCHOLARSHIPS[2], SCHOLARSHIPS[3], SCHOLARSHIPS[4]];
  return shell('استكشاف المنح', 'استكشاف المنح', '1,284 منحة موثّقة · 12 دولة', [
    // search row
    row({ w: 'fill', gap: 12, align: 'center' }, [
      inst('SearchBar', { Size: 'MD', State: 'Default' }, undefined, { w: 'fill', grow: true }),
    ]),
    // quick chips
    row({ w: 'fill', gap: 8, align: 'center', wrap: true }, [
      inst('Chip', { State: 'Selected', Label: 'تركيا', Trailing: 'true' }),
      inst('Chip', { State: 'Selected', Label: 'ألمانيا', Trailing: 'true' }),
      inst('Chip', { State: 'Selected', Label: 'ماجستير', Trailing: 'true' }),
      inst('Chip', { State: 'Default', Label: 'ممولة كليًا', Trailing: 'false' }),
      inst('Chip', { State: 'Default', Label: 'خلال 30 يومًا', Trailing: 'false' }),
      inst('Chip', { State: 'Default', Label: 'لا يشترط IELTS', Trailing: 'false' }),
    ]),
    // main: rail + results
    row({ w: 'fill', gap: 20, align: 'start' }, [
      explorerFilterRail(),
      col({ w: 'fill', grow: true, h: 'hug', gap: 12 }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          col({ gap: 2, h: 'hug' }, [
            text('66 منحة مطابقة', { role: 'h4', color: 'navy/900' }),
            text('مفلترة حسب: تركيا، ألمانيا، ماجستير', { role: 'meta', color: 'text-muted' }),
          ]),
          row({ gap: 10, align: 'center' }, [
            row({ gap: 4, align: 'center', h: 36, ps: 8, pe: 8, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 } }, [icon('layout-grid', { size: 16, color: 'text-2' })]),
            row({ gap: 4, align: 'center', h: 36, ps: 8, pe: 8, radius: 'md', bg: 'navy/50', border: { color: 'navy/200', w: 1 } }, [icon('list', { size: 16, color: 'navy/900' })]),
            inst('Dropdown', { State: 'Closed', Value: 'الأكثر توافقًا', Label: 'ترتيب حسب' }),
          ]),
        ]),
        ...list.map((s) => explorerResult(s)),
        row({ w: 'fill', gap: 12, align: 'center', justify: 'center', pt: 8 }, [
          icon('loader-circle', { size: 16, color: 'text-muted' }),
          text('عرض 5 من 66 منحة', { role: 'meta', color: 'text-muted' }),
        ]),
      ]),
    ]),
  ], { mainPad: 28, gap: 16 });
}

// ── Recommendations ──────────────────────────────────────────────────────────

export function recommendationCard(rec: typeof RECOMMEND[number], idx: number): VNode {
  const s = SCHOLARSHIPS.find((x) => x.id === rec.id) ?? SCHOLARSHIPS[0];
  return col({ name: `Recommendation / ${s.title}`, w: 'fill', h: 'hug', p: 24, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, gap: 20 }, [
    // header row: ring + title + badges
    row({ w: 'fill', gap: 20, align: 'start' }, [
      ring(88, rec.match / 100, { color: 'green/600', thickness: 8, children: [
        col({ gap: 0, align: 'center' }, [
          text(`${rec.match}%`, { role: 'kpi-sm', color: 'navy/900', size: 20, line: 24, script: 'en' }),
          text('توافق', { role: 'meta', color: 'text-muted', size: 10, line: 12 }),
        ]),
      ] }),
      col({ gap: 8, w: 'fill', grow: true }, [
        row({ w: 'fill', gap: 8, align: 'center', wrap: true }, [
          inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة', Dot: 'false' }),
          inst('Badge', { Tone: 'Navy', Size: 'SM', Label: s.country, Dot: 'false' }),
          inst('Badge', { Tone: 'Featured', Size: 'SM', Label: s.funding, Dot: 'false' }),
          row({ gap: 4, align: 'center' }, [icon('calendar-clock', { size: 14, color: 'warning/600' }), text(`باقي ${s.daysLeft} يومًا`, { role: 'label-sm', color: 'warning/700', size: 12 })]),
        ]),
        text(s.title, { role: 'h3', color: 'navy/900', w: 'fill' }),
        text(`${s.provider} · ${s.university}`, { role: 'body-sm', color: 'text-2', w: 'fill' }),
        row({ gap: 8, align: 'center', w: 'fill', wrap: true }, [
          row({ gap: 4, align: 'center' }, [icon('graduation-cap', { size: 14, color: 'text-muted' }), text(s.levels.join('، '), { role: 'meta', color: 'text-2', size: 12 })]),
          text('·', { role: 'meta', color: 'text-disabled' }),
          row({ gap: 4, align: 'center' }, [icon('languages', { size: 14, color: 'text-muted' }), text(s.language, { role: 'meta', color: 'text-2', size: 12 })]),
        ]),
      ]),
    ]),
    // breakdown + reasons
    row({ w: 'fill', gap: 24, align: 'start' }, [
      col({ w: 'fill', grow: true, gap: 14, h: 'hug' }, [
        text('تفصيل التوافق', { role: 'overline', color: 'text-muted', size: 11 }),
        ...rec.breakdown.map((b) => inst('MatchBreakdown', { Score: b.value >= 85 ? 'High' : b.value >= 65 ? 'Medium' : 'Low', Label: b.label, Value: String(b.value), Note: b.note })),
      ]),
      col({ w: 'fill', grow: true, gap: 10, h: 'hug' }, [
        text('أسباب الترشيح', { role: 'overline', color: 'green/700', size: 11 }),
        ...rec.reasons.map((r) => row({ w: 'fill', gap: 8, align: 'start' }, [icon('check', { size: 15, color: 'green/600', stroke: 2.2 }), text(r, { role: 'body-sm', color: 'text', w: 'fill', grow: true, size: 13, line: 20 })])),
        rec.missing.length > 0 ? col({ w: 'fill', gap: 8, p: 12, radius: 'md', bg: 'warning/50', border: { color: 'warning/border', w: 1 }, h: 'hug' }, [
          row({ gap: 6, align: 'center' }, [icon('alert-triangle', { size: 15, color: 'warning/700' }), text('متطلبات ناقصة', { role: 'label', color: 'warning/700', weight: 600, size: 12 })]),
          ...rec.missing.map((m) => row({ gap: 6, align: 'center' }, [box({ w: 4, h: 4, circle: true, bg: 'warning/600' }), text(m, { role: 'meta', color: 'warning/700', size: 12, line: 18 })])),
        ]) : row({ w: 'fill', gap: 8, align: 'center', p: 12, radius: 'md', bg: 'green/50' }, [icon('circle-check', { size: 15, color: 'green/700' }), text('لا توجد متطلبات ناقصة — ملفك يستوفي الشروط المعلنة.', { role: 'meta', color: 'green/700', size: 12, line: 18, weight: 500 })]),
      ]),
    ]),
    // actions
    row({ w: 'fill', gap: 10, align: 'center', justify: 'between', pt: 16, border: { color: 'border', w: 1, side: 'top' } }, [
      row({ gap: 6, align: 'center' }, [icon('bookmark', { size: 16, color: 'text-2' }), text('حفظ', { role: 'label', color: 'text-2', weight: 500 })]),
      row({ gap: 10, align: 'center' }, [
        inst('Button', { Variant: 'Ghost', Size: 'MD', State: 'Default', Label: 'غير مهتم', 'Trailing icon': 'false' }),
        inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'عرض التفاصيل', 'Trailing icon': 'false' }),
        inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'مهتم بهذه المنحة', 'Leading icon': 'true' }),
      ]),
    ]),
  ]);
}

export function studentRecommendations(): VNode {
  const recs = RECOMMEND.slice(0, 2);
  return shell('التوصيات المخصصة', 'التوصيات المخصصة', 'مبنية على ملفك الأكاديمي وتفضيلاتك', [
    // explainer strip
    row({ w: 'fill', gap: 12, align: 'center', p: 16, radius: 'lg', bg: 'navy/50', border: { color: 'navy/100', w: 1 } }, [
      icon('sparkles', { size: 20, color: 'navy/800' }),
      col({ gap: 2, w: 'fill', grow: true }, [
        text('كيف نحسب التوافق؟', { role: 'label', color: 'navy/900', weight: 600 }),
        text('نقارن تخصصك ومعدلك وساعاتك ولغتك وتفضيلاتك بدولة ومستوى وتمويل كل منحة. النسبة مؤشر إرشادي وليست ضمانًا للقبول — القرار النهائي للجهة المانحة.', { role: 'meta', color: 'text-2', size: 12, line: 18 }),
      ]),
      inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'حدّث ملفي', 'Trailing icon': 'false' }),
    ]),
    // tabs
    inst('Tabs', { Variant: 'Underline', 'Tab 1': 'الأعلى توافقًا (12)', 'Tab 2': 'جديدة (4)', 'Tab 3': 'توصيات محفوظة', 'Tab 4': 'تم تجاهلها' }),
    ...recs.map((r, i) => recommendationCard(r, i)),
  ], { mainPad: 28, gap: 16 });
}

// ── Saved ────────────────────────────────────────────────────────────────────

export function studentSaved(): VNode {
  const saved = [SCHOLARSHIPS[0], SCHOLARSHIPS[3], SCHOLARSHIPS[5], SCHOLARSHIPS[7]];
  return shell('المنح المحفوظة', 'المنح المحفوظة', '6 منح محفوظة · 2 مواعيدها خلال 30 يومًا', [
    row({ w: 'fill', gap: 12, align: 'center', justify: 'between' }, [
      row({ gap: 8, align: 'center' }, [
        inst('Chip', { State: 'Selected', Label: 'الكل (6)', Trailing: 'false' }),
        inst('Chip', { State: 'Default', Label: 'مواعيد قريبة (2)', Trailing: 'false' }),
        inst('Chip', { State: 'Default', Label: 'مفتوحة (5)', Trailing: 'false' }),
        inst('Chip', { State: 'Default', Label: 'منتهية (1)', Trailing: 'false' }),
      ]),
      inst('Dropdown', { State: 'Closed', Value: 'الموعد النهائي (الأقرب)', Label: 'ترتيب حسب' }),
    ]),
    ...saved.map((s) => inst('ScholarshipCard', { Layout: 'Horizontal', State: 'Saved', Match: 'With', Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join('، '), Funding: s.funding, Deadline: `${s.deadline} · باقي ${s.daysLeft} يومًا`, Status: s.status === 'verified' ? 'Verified' : s.status === 'pending' ? 'Pending' : 'Expired', MatchScore: String(s.match ?? 70) })),
  ], { mainPad: 28, gap: 14 });
}

// ── Profile ──────────────────────────────────────────────────────────────────

function profileSection(title: string, desc: string, iconName: string, children: VNode[], complete = true): VNode {
  return card({ name: 'Profile section', pad: 20, gap: 16 }, [
    row({ w: 'fill', align: 'center', justify: 'between' }, [
      row({ gap: 12, align: 'center', w: 'fill', grow: true }, [
        row({ w: 40, h: 40, radius: 'md', bg: 'navy/50', align: 'center', justify: 'center' }, [icon(iconName, { size: 20, color: 'navy/800' })]),
        col({ gap: 1, w: 'fill', grow: true }, [text(title, { role: 'h4', color: 'navy/900' }), text(desc, { role: 'meta', color: 'text-muted', size: 12, line: 18 })]),
      ]),
      row({ gap: 8, align: 'center' }, [
        inst('Badge', { Tone: complete ? 'Verified' : 'Pending', Size: 'SM', Label: complete ? 'مكتمل' : 'ناقص', Dot: 'false' }),
        inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'تعديل', 'Trailing icon': 'false' }),
      ]),
    ]),
    box({ w: 'fill', h: 1, bg: 'border' }),
    ...children,
  ]);
}

export function studentProfile(): VNode {
  const kv = (l: string, v: string) => keyValue(l, v, { grow: true });
  return shell('ملفي الأكاديمي', 'ملفي الأكاديمي', 'بياناتك وتفضيلاتك التي تُبنى عليها التوصيات', [
    // header card
    row({ w: 'fill', gap: 20, align: 'center', p: 24, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 } }, [
      inst('Avatar', { Size: 'XL', Tone: 'Navy', Initials: 'سا' }),
      col({ gap: 4, w: 'fill', grow: true }, [
        row({ gap: 8, align: 'center' }, [text(S.student.name, { role: 'h2', color: 'navy/900' }), inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'حساب موثّق', Dot: 'false' })]),
        text(`${S.student.email} · ${S.student.city}`, { role: 'body-sm', color: 'text-2', script: 'auto' }),
        row({ gap: 16, align: 'center', pt: 4 }, [
          meta('school', S.student.university),
          meta('graduation-cap', S.student.degree),
          meta('calendar-days', `متوقع التخرج ${S.student.gradYear}`),
        ]),
      ]),
      col({ gap: 8, w: 240, h: 'hug' }, [
        row({ w: 'fill', justify: 'between', align: 'center' }, [text('اكتمال الملف', { role: 'label-sm', color: 'text-2' }), text('85%', { role: 'label', color: 'navy/900', weight: 700, script: 'en' })]),
        row({ w: 'fill', h: 8, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [box({ w: 1, h: 8, radius: 'full', bg: 'green/600', growRatio: 85 }), box({ w: 1, h: 8, bg: 'navy/100', growRatio: 15 })]),
        text('خطوة واحدة متبقية: خطاب توصية ثانٍ', { role: 'meta', color: 'text-muted', size: 12, line: 18 }),
      ]),
    ]),
    row({ w: 'fill', gap: 20, align: 'start' }, [
      // main column
      col({ w: 'fill', grow: true, gap: 16, h: 'hug' }, [
        profileSection('المعلومات الشخصية', 'الاسم وبيانات التواصل', 'user-round', [
          row({ w: 'fill', gap: 16 }, [kv('الاسم الكامل', S.student.name), kv('البريد الإلكتروني', S.student.email)]),
          row({ w: 'fill', gap: 16 }, [kv('رقم الهاتف', '+970 59 000 0000'), kv('المدينة', 'نابلس، فلسطين')]),
        ]),
        profileSection('الخلفية الأكاديمية', 'الجامعة والتخصص والمعدل والساعات', 'graduation-cap', [
          row({ w: 'fill', gap: 16 }, [kv('الجامعة', S.student.university), kv('الدرجة الحالية', S.student.degree)]),
          row({ w: 'fill', gap: 16 }, [kv('المعدل التراكمي', `${S.student.gpa} / ${S.student.gpaScale}`), kv('الساعات المعتمدة', `${S.student.hours} / 132`)]),
          row({ w: 'fill', gap: 16 }, [kv('سنة التخرج المتوقعة', S.student.gradYear), kv('الكلية', 'كلية الهندسة وتكنولوجيا المعلومات')]),
        ]),
        profileSection('اللغات', 'اللغات التي تتقنها ونتائج الاختبارات', 'languages', [
          row({ w: 'fill', gap: 12, align: 'center' }, [
            row({ w: 40, h: 40, radius: 'md', bg: 'green/50', align: 'center', justify: 'center' }, [text('EN', { role: 'meta', color: 'green/700', weight: 700, size: 11, line: 14, script: 'en' })]),
            col({ gap: 1, w: 'fill', grow: true }, [text('الإنجليزية', { role: 'label', color: 'navy/900', weight: 600 }), text('IELTS 7.0 · سبتمبر 2026', { role: 'meta', color: 'text-muted' })]),
            inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'C1', Dot: 'false' }),
          ]),
          row({ w: 'fill', gap: 12, align: 'center' }, [
            row({ w: 40, h: 40, radius: 'md', bg: 'bg-subtle', align: 'center', justify: 'center' }, [text('AR', { role: 'meta', color: 'text-2', weight: 700, size: 11, line: 14, script: 'en' })]),
            col({ gap: 1, w: 'fill', grow: true }, [text('العربية', { role: 'label', color: 'navy/900', weight: 600 }), text('اللغة الأم', { role: 'meta', color: 'text-muted' })]),
            inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'C2', Dot: 'false' }),
          ]),
        ]),
        profileSection('المهارات والكفاءات', 'ما تتقنه من مهارات تقنية وبحثية', 'sparkles', [
          row({ w: 'fill', gap: 8, wrap: true }, ['Python', 'تحليل البيانات', 'تعلّم الآلة', 'SQL', 'الكتابة التقنية'].map((s) => inst('Chip', { State: 'Selected', Label: s, Trailing: 'true' }))),
        ]),
      ]),
      // side column
      col({ w: 320, gap: 16, h: 'hug' }, [
        profileSection('تفضيلات الدراسة', 'الدول والمستويات والتمويل', 'compass', [
          col({ gap: 10, w: 'fill' }, [
            text('الدول المفضلة', { role: 'meta', color: 'text-muted', size: 11 }),
            row({ gap: 6, wrap: true }, ['تركيا', 'ألمانيا', 'هولندا', 'فنلندا', 'المملكة المتحدة'].map((c) => inst('Chip', { State: 'Selected', Label: c, Trailing: 'false' }))),
          ]),
          col({ gap: 10, w: 'fill' }, [
            text('المستويات المفضلة', { role: 'meta', color: 'text-muted', size: 11 }),
            row({ gap: 6, wrap: true }, ['ماجستير', 'دكتوراه'].map((c) => inst('Chip', { State: 'Selected', Label: c, Trailing: 'false' }))),
          ]),
          col({ gap: 10, w: 'fill' }, [
            text('تفضيلات التمويل', { role: 'meta', color: 'text-muted', size: 11 }),
            row({ gap: 6, wrap: true }, ['ممولة كليًا'].map((c) => inst('Chip', { State: 'Selected', Label: c, Trailing: 'false' }))),
          ]),
        ], true),
        profileSection('الاهتمامات الأكاديمية', 'المجالات التي تتابعها', 'book-open', [
          row({ gap: 6, wrap: true }, ['علم الحاسوب', 'الذكاء الاصطناعي', 'علم البيانات'].map((c) => inst('Chip', { State: 'Selected', Label: c, Trailing: 'false' }))),
        ], true),
        card({ name: 'Privacy note', pad: 16, gap: 10 }, [
          row({ gap: 8, align: 'center' }, [icon('shield-check', { size: 18, color: 'green/700' }), text('خصوصية بياناتك', { role: 'h4', color: 'navy/900' })]),
          text('ملفك الأكاديمي متاح لك فقط ولإدارة المنصة لأغراض الدعم. لا يُشارك مع أي جهة مانحة. يمكنك تنزيل بياناتك أو حذف حسابك في أي وقت.', { role: 'body-sm', color: 'text-2', size: 12, line: 20 }),
        ]),
      ]),
    ]),
  ], { mainPad: 28, gap: 20 });
}

export function studentScreens(): ScreenDef[] {
  return [
    { key: 'stu-dashboard', page: '04', title: 'لوحة الطالب — Student Dashboard', width: W.desktop, build: studentDashboard },
    { key: 'stu-explorer', page: '02', title: 'استكشاف المنح — Scholarship Explorer', width: W.desktop, build: studentExplorer },
    { key: 'stu-recommendations', page: '02', title: 'التوصيات المخصصة — AI Recommendations', width: W.desktop, build: studentRecommendations },
    { key: 'stu-saved', page: '02', title: 'المنح المحفوظة — Saved Scholarships', width: W.desktop, build: studentSaved },
    { key: 'stu-profile', page: '02', title: 'الملف الأكاديمي — Student Profile', width: W.desktop, build: studentProfile },
  ];
}
