// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Navigation: public header/footer, student app shell (sidebar, topbar,
// mobile tab bar, bottom nav) and admin shell (dense sidebar, topbar).
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, type VNode, type Overrides } from '../core/vdom';
import type { ComponentDef } from '../core/components';
import { logo } from './base';

// ── Public header ─────────────────────────────────────────────────────────────

export function publicHeaderDef(): ComponentDef {
  return {
    name: 'PublicHeader',
    description: 'Institutional site header. Variants: State (Default, Scrolled, Active), Lang (AR, EN).',
    axes: { State: ['Default', 'Scrolled'], Auth: ['Guest', 'Signed-in'] },
    props: [],
    defaultProps: { State: 'Default', Auth: 'Guest' },
    renderVariant: (v) => {
      const scrolled = v.State === 'Scrolled';
      const signed = v.Auth === 'Signed-in';
      const links = ['المنح', 'كيف تعمل المنصة', 'الجهات المانحة', 'الأسئلة الشائعة'];
      return col({ name: 'PublicHeader', w: 'fill', h: 'hug', bg: 'surface', border: { color: 'border', w: 1, side: 'bottom' }, shadow: scrolled ? 'xs' : undefined }, [
        row({ name: 'Top strip', w: 'fill', h: 34, bg: 'navy/900', ps: 80, pe: 80, align: 'center', justify: 'between' }, [
          row({ gap: 8, align: 'center' }, [
            icon('shield-check', { size: 14, color: 'text-on-navy-2' }),
            text('منصة فلسطينية مستقلة لاكتشاف المنح الدولية الموثّقة', { role: 'meta', color: 'text-on-navy-2', size: 12, line: 16 }),
          ]),
          row({ gap: 16, align: 'center' }, [
            text('العربية', { role: 'meta', color: 'text-on-navy', weight: 600, size: 12, line: 16 }),
            text('EN', { role: 'meta', color: 'text-on-navy-3', weight: 500, size: 12, line: 16, script: 'en' }),
          ]),
        ]),
        row({ name: 'Main bar', w: 'fill', h: 72, bg: 'surface', ps: 80, pe: 80, align: 'center', justify: 'between' }, [
          logo({ size: 36 }),
          row({ gap: 32, align: 'center' }, links.map((l, i) => col({ gap: 0, w: 'hug', h: 'hug' }, [
            text(l, { role: 'label', color: i === 0 ? 'navy/900' : 'text-2', weight: i === 0 ? 600 : 500, size: 14, line: 20 }),
            i === 0 ? box({ w: 'fill', h: 2, bg: 'green/600' }) : undefined,
          ].filter(Boolean) as VNode[]))),
          signed
            ? row({ gap: 12, align: 'center' }, [
                icon('bell', { size: 20, color: 'text-2' }),
                row({ gap: 8, align: 'center' }, [
                  inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }),
                  text('سارة', { role: 'label', color: 'text', weight: 500 }),
                ]),
              ])
            : row({ gap: 10, align: 'center' }, [
                inst('Button', { Variant: 'Ghost', Size: 'MD', State: 'Default', Label: 'تسجيل الدخول', 'Trailing icon': 'false' }),
                inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'أنشئ ملفك الأكاديمي', 'Trailing icon': 'false' }),
              ]),
        ]),
      ]);
    },
  };
}

// ── Public footer ─────────────────────────────────────────────────────────────

export function publicFooterDef(): ComponentDef {
  return {
    name: 'PublicFooter',
    description: 'Institutional footer with link columns, legal strip and language switch.',
    props: [],
    defaultProps: {},
    render: () => {
      const linkCol = (title: string, items: string[]) =>
        col({ gap: 12, w: 'fill', h: 'hug' }, [
          text(title, { role: 'label', color: 'text-on-navy', weight: 600, size: 13 }),
          ...items.map((i) => text(i, { role: 'body-sm', color: 'text-on-navy-2' })),
        ]);
      return col({ name: 'PublicFooter', w: 'fill', h: 'hug', bg: 'navy/900', pt: 56, pb: 32, ps: 80, pe: 80, gap: 40 }, [
        row({ w: 'fill', gap: 48, align: 'start' }, [
          col({ gap: 16, w: 320, h: 'hug' }, [
            logo({ size: 36, onDark: true }),
            text('منصة فلسطينية لاكتشاف المنح الدراسية الدولية الموثّقة، تجمع الفرص والشروط والمواعيد في مكان واحد.', { role: 'body-sm', color: 'text-on-navy-2', w: 300 }),
            row({ gap: 8, align: 'center' }, [
              icon('mail', { size: 16, color: 'text-on-navy-3' }),
              text('hello@masar.ps', { role: 'body-sm', color: 'text-on-navy-2', script: 'en' }),
            ]),
          ]),
          linkCol('المنصة', ['استكشف المنح', 'كيف تعمل المنصة', 'أنشئ ملفك الأكاديمي', 'الأسئلة الشائعة']),
          linkCol('للجهات', ['أضف منحة', 'الجهات المانحة', 'سياسة التحقق', 'تواصل معنا']),
          linkCol('المصادر', ['دليل التقديم', 'المواعيد النهائية', 'المستندات المطلوبة', 'المدونة الأكاديمية']),
        ]),
        box({ w: 'fill', h: 1, bg: { token: 'surface', a: 0.12 } }),
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          text('© 2026 منصة مسار. جميع الحقوق محفوظة.', { role: 'meta', color: 'text-on-navy-3' }),
          row({ gap: 20, align: 'center' }, [
            text('سياسة الخصوصية', { role: 'meta', color: 'text-on-navy-2' }),
            text('شروط الاستخدام', { role: 'meta', color: 'text-on-navy-2' }),
            text('إمكانية الوصول', { role: 'meta', color: 'text-on-navy-2' }),
          ]),
        ]),
      ]);
    },
  };
}

// ── Student / Admin sidebar ──────────────────────────────────────────────────

export interface NavItem { icon: string; label: string; active?: boolean; badge?: string }

const STUDENT_NAV: NavItem[] = [
  { icon: 'layout-dashboard', label: 'لوحة التحكم', active: true },
  { icon: 'search', label: 'استكشاف المنح' },
  { icon: 'sparkles', label: 'التوصيات المخصصة', badge: '4' },
  { icon: 'bookmark', label: 'المنح المحفوظة', badge: '6' },
  { icon: 'bell', label: 'الإشعارات', badge: '2' },
  { icon: 'user-round', label: 'ملفي الأكاديمي' },
];

const ADMIN_NAV: NavItem[] = [
  { icon: 'layout-dashboard', label: 'نظرة عامة', active: true },
  { icon: 'graduation-cap', label: 'إدارة المنح', badge: '12' },
  { icon: 'clipboard-check', label: 'قائمة التحقق', badge: '3' },
  { icon: 'link', label: 'إدارة المصادر' },
  { icon: 'users', label: 'إدارة الطلاب' },
  { icon: 'sparkles', label: 'مراقبة التوصيات' },
  { icon: 'bell', label: 'إدارة الإشعارات' },
  { icon: 'history', label: 'سجل النشاط' },
];

export function sidebarDef(): ComponentDef {
  return {
    name: 'Sidebar',
    description: 'App shell sidebar. Variants: Role (Student, Admin). Active/items change per screen via overrides.',
    axes: { Role: ['Student', 'Admin'] },
    props: [],
    defaultProps: { Role: 'Student' },
    renderVariant: (v) => {
      const admin = v.Role === 'Admin';
      const items = admin ? ADMIN_NAV : STUDENT_NAV;
      const w = admin ? 248 : 256;
      return col({ name: 'Sidebar', w, h: 'fill', bg: 'surface', border: { color: 'border', w: 1, side: 'end' }, gap: 0, clip: true }, [
        row({ w: 'fill', h: 72, ps: 20, pe: 20, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
          logo({ size: 32 }),
          admin ? inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'الإدارة', Dot: 'false' }) : frame({ hidden: true, w: 0, h: 0 }),
        ]),
        col({ w: 'fill', gap: 4, pt: 16, pb: 16, ps: 12, pe: 12, h: 'hug' }, [
          text(admin ? 'مساحة العمل' : 'القائمة الرئيسية', { role: 'overline', color: 'text-muted', upper: false, size: 11, line: 16, weight: 600 }),
          ...items.map((it) => navRow(it, admin)),
        ]),
        spacer(true),
        admin
          ? col({ w: 'fill', gap: 8, p: 12, h: 'hug' }, [
              col({ name: 'Queue card', w: 'fill', gap: 6, p: 14, radius: 'lg', bg: 'navy/50', h: 'hug' }, [
                row({ gap: 8, align: 'center' }, [
                  icon('clipboard-check', { size: 16, color: 'navy/800' }),
                  text('بانتظار المراجعة', { role: 'label', color: 'navy/900', weight: 600 }),
                ]),
                text('٣ منح جديدة تحتاج تحققًا قبل النشر.', { role: 'meta', color: 'text-2' }),
                inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'فتح قائمة التحقق', 'Trailing icon': 'false' }, undefined, { name: 'Queue CTA' }),
              ]),
            ])
          : frame({ hidden: true, w: 0, h: 0 }),
        row({ w: 'fill', gap: 10, p: 16, align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
          inst('Avatar', { Size: 'MD', Tone: admin ? 'Green' : 'Navy', Initials: admin ? 'لح' : 'سا' }),
          col({ gap: 1, w: 'fill', grow: true }, [
            text(admin ? 'ليلى حمدان' : 'سارة إبراهيم', { role: 'label', color: 'text', weight: 600, truncate: true }),
            text(admin ? 'مشرفة منح' : 'طالبة · ماجستير', { role: 'meta', color: 'text-muted', truncate: true }),
          ]),
          icon('log-out', { size: 18, color: 'text-muted' }),
        ]),
      ]);
    },
  };
}

function navRow(it: NavItem, admin: boolean): VNode {
  const active = !!it.active;
  return row({
    name: 'Nav/' + it.label, w: 'fill', h: 40, gap: 10, ps: 12, pe: 12, radius: 'md',
    bg: active ? (admin ? 'navy/900' : 'navy/50') : undefined, align: 'center',
  }, [
    icon(it.icon, { size: 18, color: active ? (admin ? 'text-on-navy' : 'navy/900') : 'text-2' }),
    text(it.label, { role: 'label', color: active ? (admin ? 'text-on-navy' : 'navy/900') : 'text-2', weight: active ? 600 : 500, w: 'fill', grow: true, truncate: true }),
    it.badge ? row({ w: 22, h: 20, radius: 'full', bg: active ? (admin ? { token: 'surface', a: 0.16 } : 'surface') : 'bg-subtle', align: 'center', justify: 'center' }, [
      text(it.badge, { role: 'meta', color: active ? (admin ? 'text-on-navy' : 'navy/900') : 'text-2', weight: 600, size: 11, line: 14, script: 'en' }),
    ]) : frame({ hidden: true, w: 0, h: 0 }),
  ]);
}

// ── Topbar (app shell) ───────────────────────────────────────────────────────

export function topbarDef(): ComponentDef {
  return {
    name: 'Topbar',
    description: 'Page header inside the app shell: title + description + actions. Variants: Role (Student, Admin).',
    axes: { Role: ['Student', 'Admin'] },
    props: [
      { name: 'Title', type: 'TEXT', default: 'لوحة التحكم' },
      { name: 'Subtitle', type: 'TEXT', default: 'مرحبًا بعودتك، سارة' },
      { name: 'Action', type: 'TEXT', default: 'إضافة منحة جديدة' },
    ],
    defaultProps: { Role: 'Student', Title: 'لوحة التحكم', Subtitle: 'مرحبًا بعودتك، سارة', Action: '' },
    renderVariant: (v, p) => {
      const admin = v.Role === 'Admin';
      return row({ name: 'Topbar', w: 'fill', h: 72, bg: 'surface', ps: admin ? 32 : 32, pe: admin ? 32 : 32, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
        row({ gap: 12, align: 'center', w: 'fill', grow: true }, [
          admin ? frame({ hidden: true }) : frame({ hidden: true }),
          col({ gap: 0, w: 'hug', h: 'hug' }, [
            text(p.Title, { name: '#Title', role: 'h5', color: 'navy/900', weight: 600, size: 17, line: 24 }),
            p.Subtitle ? text(p.Subtitle, { name: '#Subtitle', role: 'meta', color: 'text-muted' }) : frame({ hidden: true, w: 0, h: 0 }),
          ]),
        ]),
        row({ gap: 10, align: 'center' }, [
          admin
            ? frame({ dir: 'row', gap: 8, w: 280, h: 38, ps: 12, pe: 12, radius: 'md', bg: 'bg', align: 'center' }, [
                icon('search', { size: 16, color: 'text-muted' }),
                text('ابحث في المنح والطلاب…', { role: 'body-sm', color: 'text-muted', size: 13, line: 18 }),
              ])
            : frame({ hidden: true, w: 0, h: 0 }),
          row({ w: 38, h: 38, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [
            icon('bell', { size: 18, color: 'text-2' }),
          ]),
          p.Action
            ? inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: p.Action, 'Leading icon': 'true' }, undefined, { name: '#Action' })
            : frame({ name: '#Action', hidden: true, w: 0, h: 0 }),
        ]),
      ]);
    },
  };
}

// ── Mobile tab bar ────────────────────────────────────────────────────────────

export function mobileTabBarDef(): ComponentDef {
  return {
    name: 'MobileTabBar',
    description: 'Bottom navigation for the student app (mobile 390). 5 destinations.',
    props: [],
    defaultProps: {},
    render: () => {
      const items = [
        { ico: 'layout-dashboard', label: 'الرئيسية', active: true },
        { ico: 'search', label: 'المنح' },
        { ico: 'sparkles', label: 'التوصيات' },
        { ico: 'bookmark', label: 'المحفوظة' },
        { ico: 'user-round', label: 'ملفي' },
      ];
      return row({ name: 'MobileTabBar', w: 'fill', h: 64, bg: 'surface', ps: 8, pe: 8, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'top' } },
        items.map((it) => col({ gap: 2, w: 'fill', h: 'hug', align: 'center', justify: 'center' }, [
          icon(it.ico, { size: 20, color: it.active ? 'navy/900' : 'text-muted' }),
          text(it.label, { role: 'meta', color: it.active ? 'navy/900' : 'text-muted', weight: it.active ? 600 : 400, size: 11, line: 14, align: 'center' }),
        ])) as any);
    },
  };
}

// ── Mobile header ────────────────────────────────────────────────────────────

export function mobileHeaderDef(): ComponentDef {
  return {
    name: 'MobileHeader',
    description: 'Top app bar for mobile screens with back or menu affordance.',
    axes: { Kind: ['Menu', 'Back', 'Title-only'] },
    props: [{ name: 'Title', type: 'TEXT', default: 'استكشاف المنح' }],
    defaultProps: { Kind: 'Menu', Title: 'استكشاف المنح' },
    renderVariant: (v, p) => row({ name: 'MobileHeader', w: 'fill', h: 56, bg: 'surface', ps: 16, pe: 16, align: 'center', justify: 'between', border: { color: 'border', w: 1, side: 'bottom' } }, [
      v.Kind === 'Back'
        ? icon('arrow-right', { size: 22, color: 'navy/900' })
        : v.Kind === 'Menu'
          ? icon('menu', { size: 22, color: 'navy/900' })
          : frame({ w: 22, h: 22, hidden: true }),
      text(p.Title, { name: '#Title', role: 'h5', color: 'navy/900', weight: 600, size: 16, line: 24 }),
      v.Kind === 'Menu' ? icon('bell', { size: 20, color: 'text-2' }) : frame({ w: 22, h: 22, hidden: true }),
    ]),
  };
}
