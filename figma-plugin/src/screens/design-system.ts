// ─────────────────────────────────────────────────────────────────────────────
// 00 — Design System (documentation boards rendered as Figma frames)
// Colours, typography, spacing, radius, elevation, icons, and every component
// with its states, laid out as reusable documentation cards.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, svg, type VNode } from '../core/vdom';
import type { ScreenDef } from './index';
import { tag, code, W } from './kit';
import { COLORS, COLOR_GROUPS, TYPE_ROLES, SPACING, RADIUS, SHADOWS, BREAKPOINTS } from '../core/tokens';
import { ICON_NAMES, ICONS } from '../core/icon-data';

const DS_W = 1440;
const PAD = 64;

function dsPage(title: string, eyebrow: string, children: VNode[], subtitle = ''): VNode {
  return col({ name: `DS / ${title}`, w: DS_W, h: 'hug', bg: 'bg', pb: 64, gap: 0 }, [
    // doc header band
    col({ w: 'fill', h: 'hug', bg: 'navy/900', pt: 40, pb: 40, ps: PAD, pe: PAD, gap: 12 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        row({ gap: 10, align: 'center' }, [
          row({ w: 32, h: 32, radius: 'md', bg: 'green/600', align: 'center', justify: 'center' }, [
            text('م', { role: 'label', color: 'text-on-navy', weight: 700, size: 16, line: 20 }),
          ]),
          col({ gap: 0, h: 'hug' }, [
            text('مسار · نظام التصميم', { role: 'label', color: 'text-on-navy', weight: 600, size: 14, line: 20 }),
            text('MASAR Design System · v1.0', { role: 'meta', color: 'text-on-navy-3', size: 11, line: 16, script: 'en', ls: 0.04 }),
          ]),
        ]),
        row({ gap: 8, align: 'center' }, [
          text(eyebrow, { role: 'overline', color: 'green/200', size: 11 }),
          box({ w: 1, h: 14, bg: { token: 'surface', a: 0.25 } }),
          text('00 — Design System', { role: 'meta', color: 'text-on-navy-2', size: 12, line: 18 }),
        ]),
      ]),
      text(title, { role: 'display-md', color: 'text-on-navy', w: 900 }),
      subtitle ? text(subtitle, { role: 'body-lg', color: 'text-on-navy-2', w: 820 }) : frame({ hidden: true }),
    ]),
    col({ w: 'fill', h: 'hug', ps: PAD, pe: PAD, pt: 40, gap: 40 }, children),
  ]);
}

function board(title: string, note: string, children: VNode[], opts: { pad?: number; gap?: number } = {}): VNode {
  return col({ name: `Board / ${title}`, w: 'fill', h: 'hug', p: opts.pad ?? 28, gap: opts.gap ?? 20, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 } }, [
    row({ w: 'fill', align: 'center', justify: 'between', gap: 16 }, [
      text(title, { role: 'h3', color: 'navy/900', w: 'hug' }),
      note ? text(note, { role: 'meta', color: 'text-muted', align: 'end', w: 'fill', grow: true, size: 12 }) : frame({ hidden: true }),
    ]),
    ...children,
  ]);
}

// ── Colour tokens ────────────────────────────────────────────────────────────

function colorBoard(): VNode {
  const swatch = (key: string) => {
    const hexv = COLORS[key];
    const dark = ['navy/900', 'navy/800', 'navy/700', 'navy/600', 'navy/500', 'green/800', 'green/700', 'green/600', 'green/500', 'scrim'].includes(key);
    return col({ w: 136, h: 'hug', gap: 6 }, [
      row({ w: 136, h: 60, radius: 'md', bg: key as any, align: 'end', justify: 'end', ps: 8, pe: 8, pb: 6, border: { color: 'border', w: 1 } }, [
        dark ? text('Aa', { role: 'meta', color: 'text-on-navy-2', script: 'en', size: 11, line: 14 }) : frame({ hidden: true }),
      ]),
      col({ gap: 0, h: 'hug' }, [
        text('color/' + key, { role: 'meta', color: 'text', weight: 600, size: 11, line: 16, script: 'en', ls: 0 }),
        text(hexv, { role: 'meta', color: 'text-muted', size: 11, line: 16, script: 'en', ls: 0.02 }),
      ]),
    ]);
  };
  return board('Color tokens', 'All colours are Figma variables · collection «MASAR» · bound to every fill and stroke', COLOR_GROUPS.map((g) =>
    col({ w: 'fill', h: 'hug', gap: 10 }, [
      row({ gap: 10, align: 'center' }, [
        text(g.title, { role: 'h5', color: 'navy/900', weight: 600, size: 14, line: 20 }),
        text(g.note, { role: 'meta', color: 'text-muted', size: 12 }),
      ]),
      row({ w: 'fill', gap: 12, wrap: true, align: 'start' }, g.tokens.map(swatch)),
    ]),
  ), { gap: 24 });
}

// ── Typography ───────────────────────────────────────────────────────────────

function typeBoard(): VNode {
  const rowItem = (r: (typeof TYPE_ROLES)[number]) =>
    row({ w: 'fill', align: 'center', gap: 20, pt: 14, pb: 14, border: { color: 'border', w: 1, side: 'bottom' } }, [
      col({ w: 220, h: 'hug', gap: 2 }, [
        text(r.token, { role: 'label', color: 'navy/900', weight: 600, script: 'en', size: 13, line: 18 }),
        text(`${r.ar.size}/${r.ar.line} · w${r.ar.weight} · ${r.group}`, { role: 'meta', color: 'text-muted', size: 11, line: 16, script: 'en' }),
      ]),
      col({ w: 'fill', h: 'hug', gap: 2, grow: true }, [
        text('فرصتك التعليمية تبدأ من هنا', { role: r.token, color: 'navy/900', script: 'ar' }),
        text('Your educational opportunity starts here', { role: r.token, color: 'text-2', script: 'en' }),
      ]),
      col({ w: 120, h: 'hug', gap: 2, align: 'end' }, [
        text(`${r.en.size}/${r.en.line}`, { role: 'meta', color: 'text-muted', script: 'en', size: 11, line: 16 }),
        text(`w${r.en.weight}${r.ls ? ` · ls ${r.ls}em` : ''}`, { role: 'meta', color: 'text-muted', script: 'en', size: 11, line: 16 }),
      ]),
    ]);
  return board('Typography', 'IBM Plex Sans Arabic (AR) + Inter (EN) · 19 text styles bound to font-size / line-height variables', [
    ...TYPE_ROLES.map(rowItem),
    row({ w: 'fill', gap: 24, p: 16, radius: 'md', bg: 'bg', align: 'start' }, [
      col({ gap: 4, w: 'fill', grow: true }, [
        text('Arabic — RTL', { role: 'overline', color: 'green/700', size: 11 }),
        text('الجودة المؤسسية تعني وضوح المعلومة قبل زخرفتها. نص عربي واقعي بمستوى عرض واحد.', { role: 'body', color: 'text' }),
      ]),
      col({ gap: 4, w: 'fill', grow: true }, [
        text('English — LTR', { role: 'overline', color: 'green/700', size: 11 }),
        text('Institutional quality means clarity of information before decoration. Real Latin sample text.', { role: 'body', color: 'text', script: 'en' }),
      ]),
    ]),
  ], { gap: 0 });
}

// ── Spacing / radius / elevation ─────────────────────────────────────────────

function spacingBoard(): VNode {
  return board('Spacing scale', '8-point system · 4 used as half-step · exposed as number variables space/*', [
    row({ w: 'fill', gap: 12, align: 'end', wrap: true }, SPACING.filter((s) => s.value > 0).map((s) =>
      col({ gap: 6, align: 'center', w: 76, h: 'hug' }, [
        box({ w: Math.min(s.value, 96), h: Math.min(s.value, 96), bg: 'navy/100', radius: 'xs', border: { color: 'navy/200', w: 1 } }),
        text(String(s.value), { role: 'label-sm', color: 'navy/900', script: 'en', weight: 600 }),
        text(s.token.replace('space/', ''), { role: 'meta', color: 'text-muted', script: 'en', size: 11, line: 14 }),
      ]),
    )),
    box({ w: 'fill', h: 1, bg: 'border' }),
    col({ gap: 8, w: 'fill' }, [
      text('Usage rules', { role: 'h5', color: 'navy/900', weight: 600, size: 14 }),
      ...['4 — icon-to-label gap, chip padding', '8 — tight component padding, metadata rows', '12 / 16 — form fields, card internals, button padding', '20 / 24 — card padding, gap between cards', '32 — section inner gaps, page grids', '40 / 48 — between sub-sections', '64 / 80 — between page sections; page side margins (Desktop 80, Laptop 56, Tablet 32, Mobile 16)'].map((l) =>
        row({ gap: 8, align: 'center' }, [box({ w: 4, h: 4, circle: true, bg: 'green/600' }), text(l, { role: 'body-sm', color: 'text-2' })]),
      ),
    ]),
  ]);
}

function radiusBoard(): VNode {
  const items: [string, number][] = [['xs', 4], ['sm', 6], ['md', 8], ['lg', 12], ['xl', 16], ['2xl', 24], ['full', 999]];
  return board('Border radius', 'Restrained radii — nothing larger than 16px except pills and the 24px modal shell', [
    row({ w: 'fill', gap: 16, align: 'end', wrap: true }, items.map(([k, v]) =>
      col({ gap: 8, align: 'center', w: 110, h: 'hug' }, [
        row({ w: 88, h: 64, bg: 'navy/50', border: { color: 'navy/200', w: 1 }, radius: v >= 999 ? 'full' : v, align: 'center', justify: 'center' }, [
          text(k, { role: 'label', color: 'navy/800', weight: 600, script: 'en' }),
        ]),
        code(k === 'full' ? '999' : String(v) + 'px'),
      ]),
    )),
    row({ w: 'fill', gap: 24, p: 16, radius: 'md', bg: 'bg' }, [
      col({ gap: 4, w: 'fill', grow: true }, [text('Controls', { role: 'overline', color: 'green/700', size: 11 }), text('Buttons, inputs and selects use md (8). Chips and badges are fully rounded pills.', { role: 'body-sm', color: 'text-2' })]),
      col({ gap: 4, w: 'fill', grow: true }, [text('Containers', { role: 'overline', color: 'green/700', size: 11 }), text('Cards use lg (12). Hero panels use xl (16). Modals use 2xl (24). Tables stay square.', { role: 'body-sm', color: 'text-2' })]),
    ]),
  ]);
}

function elevationBoard(): VNode {
  return board('Elevation', 'Five shadow styles · one direction of light (down) · restrained depth', [
    row({ w: 'fill', gap: 24, align: 'end', wrap: true }, Object.keys(SHADOWS).map((k, i) =>
      col({ gap: 12, align: 'center', w: 220, h: 'hug' }, [
        row({ w: 200, h: 96, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, shadow: k as any, align: 'center', justify: 'center' }, [
          text(k, { role: 'label', color: 'navy/800', weight: 600, script: 'en' }),
        ]),
        col({ gap: 2, align: 'center' }, [
          code('Elevation/' + k),
          text(['resting card', 'raised card, dropdown', 'hover card, hero panel', 'toast, popover', 'modal, command menu'][i] ?? '', { role: 'meta', color: 'text-muted', size: 11, line: 16 }),
        ]),
      ]),
    )),
  ]);
}

function iconBoard(): VNode {
  const names = ['search', 'graduation-cap', 'bookmark', 'bookmark-check', 'bell', 'bell-dot', 'settings', 'log-out', 'user-round', 'users', 'user-check', 'chevron-down', 'chevron-left', 'chevron-right', 'arrow-left', 'arrow-right', 'arrow-up-right', 'external-link', 'globe', 'map-pin', 'calendar-days', 'clock', 'check', 'circle-check', 'circle-alert', 'x', 'alert-triangle', 'info', 'filter', 'sliders-horizontal', 'building', 'landmark', 'wallet', 'hand-coins', 'languages', 'book-open', 'file-text', 'file-check', 'upload', 'download', 'mail', 'lock', 'eye', 'link', 'shield-check', 'badge-check', 'database', 'chart-column', 'chart-line', 'trending-up', 'refresh-cw', 'plus', 'pencil', 'square-pen', 'trash-2', 'copy', 'send', 'message-square', 'circle-help', 'house', 'compass', 'sparkles', 'star', 'award', 'trophy', 'flag', 'heart', 'school', 'clipboard-list', 'clipboard-check', 'history', 'scan-search', 'layers', 'smartphone', 'monitor', 'tablet', 'share-2', 'printer', 'inbox', 'hourglass', 'timer', 'ban', 'scale', 'quote', 'hash', 'percent', 'brain', 'target', 'lightbulb', 'list-checks', 'table', 'layout-dashboard', 'panel-right', 'qr-code', 'key-round', 'folder-open', 'file-badge', 'megaphone', 'newspaper', 'briefcase', 'stethoscope', 'leaf', 'palette'];
  return board('Iconography', `Lucide outline icons · ${ICON_NAMES.length} icons in the library · 24px grid, 1.75px stroke · sizes 14 / 16 / 18 / 20 / 22 / 24`, [
    row({ w: 'fill', gap: 8, wrap: true }, names.map((n) =>
      row({ w: 72, h: 72, radius: 'md', bg: 'bg', align: 'center', justify: 'center', gap: 0, dir: 'none' }, [
        icon(n, { size: 22, color: 'navy/800' }),
      ]),
    )),
    row({ w: 'fill', gap: 24, p: 16, radius: 'md', bg: 'bg', align: 'center' }, [
      row({ gap: 16, align: 'center' }, [
        icon('search', { size: 14, color: 'text-2' }), icon('search', { size: 16, color: 'text-2' }), icon('search', { size: 18, color: 'text-2' }), icon('search', { size: 20, color: 'text-2' }), icon('search', { size: 24, color: 'text-2' }),
      ]),
      text('Sizes: 14 (metadata) · 16 (inputs, inline) · 18 (buttons, nav) · 20 (topbar, tabs) · 24 (empty states, hero)', { role: 'meta', color: 'text-2', size: 12, line: 18, w: 'fill', grow: true }),
    ]),
  ]);
}

function gridBoard(): VNode {
  return board('Layout grid & breakpoints', 'Figma grid styles are attached to each page frame · content is centred with fixed margins', [
    row({ w: 'fill', gap: 16, wrap: true, align: 'start' }, BREAKPOINTS.map((b) =>
      col({ w: 300, h: 'hug', gap: 8, p: 16, radius: 'md', bg: 'bg' }, [
        row({ w: 'fill', justify: 'between', align: 'center' }, [
          text(b.name, { role: 'h5', color: 'navy/900', weight: 600, size: 14 }),
          code(`${b.width}px`),
        ]),
        row({ w: 'fill', gap: 3, h: 36, align: 'center' }, Array.from({ length: b.cols }).map(() => box({ w: 1, h: 28, bg: 'navy/200', growRatio: 1 }))),
        col({ gap: 2 }, [
          text(`${b.cols} columns · gutter ${b.gutter} · margin ${b.margin}`, { role: 'meta', color: 'text-2', size: 12 }),
          text(`content width ${b.content}px`, { role: 'meta', color: 'text-muted', size: 11 }),
        ]),
      ]),
    )),
  ]);
}

// ── Component boards ─────────────────────────────────────────────────────────

function buttonsBoard(): VNode {
  const mk = (variant: string, label: string, state = 'Default') => inst('Button', { Variant: variant, Size: 'MD', State: state, Label: label, 'Trailing icon': 'false' });
  return board('Buttons', 'Variant × Size (MD 44 · SM 36) × State (Default · Hover · Disabled · Loading)', [
    row({ w: 'fill', gap: 16, wrap: true, align: 'center' }, [
      mk('Primary', 'استكشف المنح'), mk('Secondary', 'عرض التفاصيل'), mk('Accent', 'احفظ المنحة'), mk('Ghost', 'تسجيل الدخول'), mk('Ghost-accent', 'عرض الكل'), mk('Danger', 'حذف'), mk('Danger-soft', 'رفض'), mk('Soft-navy', 'قائمة التحقق'), mk('Soft-green', 'موثّقة'), mk('On-navy', 'ابدأ الآن'), mk('Outline-on-navy', 'تعرّف أكثر'),
    ]),
    row({ w: 'fill', gap: 16, wrap: true, align: 'center' }, [
      inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Hover', Label: 'Hover' }), inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Disabled', Label: 'Disabled' }), inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Loading', Label: 'جارٍ الحفظ…' }),
      inst('Button', { Variant: 'Primary', Size: 'SM', State: 'Default', Label: 'صغير · SM' }), inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'تصفية' }),
      inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'Leading icon', 'Leading icon': 'true' }), inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: 'Trailing icon', 'Trailing icon': 'true' }),
    ]),
  ]);
}

function inputsBoard(): VNode {
  return board('Inputs & selection controls', 'Every field has Default · Focus · Filled · Error · Disabled states, label, helper and icon slots', [
    row({ w: 'fill', gap: 24, align: 'start' }, [
      inst('Input', { State: 'Default' }),
      inst('Input', { State: 'Focus', Label: 'البريد الإلكتروني', Placeholder: 'name@example.ps', 'Leading icon': 'true' }),
      inst('Input', { State: 'Filled', Label: 'الاسم الكامل', Placeholder: 'سارة خليل إبراهيم' }),
    ]),
    row({ w: 'fill', gap: 24, align: 'start' }, [
      inst('Input', { State: 'Error', Label: 'اسم الجامعة', Placeholder: 'مثال: جامعة النجاح الوطنية', Helper: 'اسم الجامعة مطلوب لإكمال الملف' }),
      inst('Input', { State: 'Success', Label: 'المعدل التراكمي', Placeholder: '3.62', 'Trailing icon': 'true' }),
      inst('Input', { State: 'Disabled', Label: 'رقم الطالب', Placeholder: 'يُعبّأ تلقائيًا' }),
    ]),
    row({ w: 'fill', gap: 24, align: 'start' }, [
      inst('SelectField', { State: 'Default' }),
      inst('SelectField', { State: 'Focus', Label: 'المستوى الدراسي', Value: 'ماجستير' }),
      inst('SelectField', { State: 'Error', Label: 'الدولة', Value: 'اختر دولة', Helper: 'اختر دولة واحدة على الأقل' }),
    ]),
    row({ w: 'fill', gap: 24, align: 'start' }, [
      inst('Textarea', { State: 'Default' }),
      col({ w: 'fill', gap: 12, h: 'hug' }, [
        row({ gap: 24, wrap: true, align: 'center' }, [
          inst('Checkbox', { State: 'Off' }), inst('Checkbox', { State: 'On', Label: 'أوافق على شروط الاستخدام' }),
        ]),
        row({ gap: 24, wrap: true, align: 'center' }, [
          inst('Checkbox', { State: 'Indeterminate', Label: 'تحديد الكل' }), inst('Checkbox', { State: 'Disabled-On', Label: 'خيار مثبّت' }), inst('Checkbox', { State: 'Error', Label: 'يجب الموافقة للمتابعة' }),
        ]),
        row({ gap: 24, wrap: true, align: 'center' }, [
          inst('Radio', { State: 'On', Label: 'ممولة كليًا' }), inst('Radio', { State: 'Off', Label: 'جزئية' }), inst('Radio', { State: 'Disabled', Label: 'دبلوم' }),
        ]),
        row({ gap: 24, wrap: true, align: 'center' }, [
          inst('Toggle', { State: 'On' }), inst('Toggle', { State: 'Off' }), inst('Toggle', { State: 'Disabled-On' }),
        ]),
      ]),
    ]),
  ]);
}

function chipsBoard(): VNode {
  return board('Chips, badges & status', 'Chips filter; badges state. Status vocabulary is fixed: موثّقة · قيد التحقق · منتهية · مرفوضة', [
    row({ w: 'fill', gap: 10, wrap: true, align: 'center' }, [
      inst('Chip', { State: 'Default', Label: 'تركيا' }), inst('Chip', { State: 'Selected', Label: 'ألمانيا', Trailing: 'true' }), inst('Chip', { State: 'Hover', Label: 'هولندا' }), inst('Chip', { State: 'Disabled', Label: 'قريبًا' }),
    ]),
    row({ w: 'fill', gap: 10, wrap: true, align: 'center' }, [
      inst('Badge', { Tone: 'Verified', Size: 'MD', Label: 'موثّقة', Dot: 'true' }), inst('Badge', { Tone: 'Pending', Size: 'MD', Label: 'قيد التحقق', Dot: 'true' }), inst('Badge', { Tone: 'Expired', Size: 'MD', Label: 'منتهية' }), inst('Badge', { Tone: 'Rejected', Size: 'MD', Label: 'مرفوضة' }), inst('Badge', { Tone: 'Navy', Size: 'MD', Label: 'تركيا' }), inst('Badge', { Tone: 'Featured', Size: 'MD', Label: 'مميزة', Dot: 'false' }), inst('Badge', { Tone: 'Info', Size: 'MD', Label: 'جديد' }), inst('Badge', { Tone: 'Neutral', Size: 'MD', Label: 'اختياري' }), inst('Badge', { Tone: 'Solid', Size: 'MD', Label: 'مباشر', Dot: 'true' }), inst('Badge', { Tone: 'NavySolid', Size: 'MD', Label: 'الإدارة' }),
    ]),
    row({ w: 'fill', gap: 10, wrap: true, align: 'center' }, [
      inst('Badge', { Tone: 'Verified', Size: 'SM', Label: 'موثّقة' }), inst('Badge', { Tone: 'Pending', Size: 'SM', Label: 'قيد التحقق' }), inst('Badge', { Tone: 'Expired', Size: 'SM', Label: 'منتهية' }), inst('Badge', { Tone: 'Navy', Size: 'SM', Label: 'SM · 22px' }), inst('Badge', { Tone: 'Solid', Size: 'SM', Label: 'مباشر', Dot: 'true' }),
    ]),
  ]);
}

function cardsBoard(): VNode {
  return board('Scholarship cards', 'Default (grid) · Horizontal (lists) · Compact (dashboard rails) · Hover & Saved states · Match pill optional', [
    row({ w: 'fill', gap: 24, align: 'start' }, [
      inst('ScholarshipCard', { Layout: 'Default', State: 'Default', Match: 'With' }),
      inst('ScholarshipCard', { Layout: 'Default', State: 'Hover', Match: 'With', Title: 'منحة DAAD للدراسات العليا في الذكاء الاصطناعي', Provider: 'الهيئة الألمانية للتبادل الأكاديمي (DAAD)', Country: 'ألمانيا', University: 'جامعة برلين التقنية', Deadline: '15 فبراير 2027 · باقي 62 يومًا', MatchScore: '89' }),
      inst('ScholarshipCard', { Layout: 'Default', State: 'Saved', Match: 'Without', Title: 'منحة أورانج نوليدج — Orange Knowledge', Provider: 'منظمة التعاون الدولي الهولندية (Nuffic)', Country: 'هولندا', University: 'جامعة دلفت للتكنولوجيا', Deadline: '1 مارس 2027 · باقي 76 يومًا' }),
    ]),
    inst('ScholarshipCard', { Layout: 'Horizontal', State: 'Default', Match: 'With' }),
    col({ gap: 10, w: 'fill' }, [
      inst('ScholarshipCard', { Layout: 'Compact', State: 'Default', Match: 'With' }),
      inst('ScholarshipCard', { Layout: 'Compact', State: 'Default', Match: 'With', Title: 'منحة جامعة هلسنكي للطلاب الدوليين', Provider: 'جامعة هلسنكي', Country: 'فنلندا', University: 'جامعة هلسنكي', Funding: 'ممولة كليًا', Deadline: '4 يناير 2027 · باقي 20 يومًا', MatchScore: '82' }),
    ]),
  ]);
}

function navigationBoard(): VNode {
  return board('Navigation elements', 'PublicHeader · Sidebar (Student | Admin) · Topbar · Tabs · Breadcrumb · Pagination', [
    col({ w: 'fill', gap: 0, radius: 'lg', border: { color: 'border', w: 1 }, clip: true }, [
      inst('PublicHeader', { State: 'Scrolled', Auth: 'Guest' }, undefined, { w: 'fill' }),
    ]),
    row({ w: 'fill', gap: 24 }, [
      inst('Tabs', { Variant: 'Underline', 'Tab 1': 'نظرة عامة', 'Tab 2': 'التمويل والشروط', 'Tab 3': 'المستندات', 'Tab 4': 'الأسئلة' }),
    ]),
    inst('Tabs', { Variant: 'Pill', 'Tab 1': 'الكل', 'Tab 2': 'ماجستير', 'Tab 3': 'دكتوراه', 'Tab 4': 'بكالوريوس' }),
    inst('Breadcrumb', { 'Item 1': 'الرئيسية', 'Item 2': 'المنح', Current: 'منحة الحكومة التركية — Türkiye Bursları' }),
    inst('Pagination', { Size: 'MD', Range: 'عرض 1–10 من 1,284 منحة' }),
    row({ w: 'fill', gap: 24, align: 'start' }, [
      col({ w: 264, h: 520, radius: 'lg', clip: true, border: { color: 'border', w: 1 }, overflow: 'hidden' as any }, [inst('Sidebar', { Role: 'Student' }, undefined, { w: 264, h: 520 })]),
      col({ w: 280, h: 520, radius: 'lg', clip: true, border: { color: 'border', w: 1 } }, [inst('Sidebar', { Role: 'Admin' }, undefined, { w: 280, h: 520 })]),
      col({ w: 'fill', gap: 16, grow: true, h: 'hug' }, [
        inst('Topbar', { Role: 'Student', Title: 'لوحة التحكم', Subtitle: 'مرحبًا بعودتك، سارة', Action: '' }, undefined, { w: 'fill' }),
        inst('Topbar', { Role: 'Admin', Title: 'إدارة المنح', Subtitle: '12 منحة مفتوحة للتقديم', Action: 'إضافة منحة جديدة' }, undefined, { w: 'fill' }),
        inst('MobileHeader', { Kind: 'Menu', Title: 'استكشاف المنح' }, undefined, { w: 390 }),
        inst('MobileTabBar', {}, undefined, { w: 390 }),
      ]),
    ]),
  ]);
}

function tablesBoard(): VNode {
  const head = row({ w: 'fill', h: 40, ps: 16, pe: 16, gap: 12, bg: 'bg-subtle', align: 'center', radius: 'md' }, [
    box({ w: 18, h: 18, radius: 'xs', bg: 'surface', border: { color: 'border-navy', w: 1.5 } }),
    text('المنحة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 'fill', grow: true }),
    text('الدولة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 88 }),
    text('المستوى', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 110 }),
    text('التمويل', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 80 }),
    text('الموعد النهائي', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 96 }),
    text('الحالة', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 86 }),
    text('آخر تحديث', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 88 }),
    text('إجراءات', { role: 'meta', color: 'text-2', weight: 600, size: 12, w: 64, align: 'end' }),
  ]);
  return board('Tables', 'Admin table rows: Default / Hover / Selected × Verified / Pending / Expired · square corners inside cards', [
    col({ w: 'fill', gap: 0, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, clip: true }, [
      head,
      inst('TableRow', { State: 'Default', Status: 'Verified' }),
      inst('TableRow', { State: 'Hover', Status: 'Verified', ID: 'MAS-1041', Title: 'منحة DAAD للدراسات العليا في الذكاء الاصطناعي', Provider: 'الهيئة الألمانية للتبادل الأكاديمي', Country: 'ألمانيا', Level: 'ماجستير', Deadline: '15 فبراير 2027', Updated: 'أمس، 16:02' }),
      inst('TableRow', { State: 'Selected', Status: 'Pending', ID: 'MAS-1040', Title: 'برنامج خادم الحرمين الشريفين للابتعاث الخارجي', Provider: 'وزارة التعليم السعودية', Country: 'السعودية', Level: 'بكالوريوس، ماجستير', Deadline: '10 أبريل 2027', Updated: 'أمس، 09:41' }),
      inst('TableRow', { State: 'Default', Status: 'Expired', ID: 'MAS-1035', Title: 'منحة جامعة بيرشينغ الأوروبية للابتكار', Provider: 'Erasmus Mundus', Country: 'إسبانيا', Level: 'ماجستير', Deadline: '30 نوفمبر 2026', Updated: 'قبل 8 أيام' }),
    ]),
  ]);
}

function feedbackBoard(): VNode {
  return board('Feedback & states', 'Alerts · Toasts · Empty states · Error states · Loading — every async surface has all three', [
    row({ w: 'fill', gap: 16, align: 'start', wrap: true }, [
      col({ w: 'fill', gap: 10, grow: true }, [
        inst('Alert', { Tone: 'Info', Title: 'نسبة التوافق مؤشر إرشادي', Message: 'تُحسب من ملفك الأكاديمي وتفضيلاتك، والقبول النهائي يعود للجهة المانحة.' }),
        inst('Alert', { Tone: 'Success', Title: 'تم حفظ المنحة', Message: 'أضفناها إلى قائمة المحفوظات وأضفنا تذكيرًا بموعدها النهائي.' }),
        inst('Alert', { Tone: 'Warning', Title: 'بقي 20 يومًا على الموعد النهائي', Message: 'أكمل خطاب الدافع وخطابي التوصية قبل 4 يناير 2027.' }),
        inst('Alert', { Tone: 'Error', Title: 'تعذّر إرسال الطلب', Message: 'تحقق من اتصالك بالإنترنت ثم أعد المحاولة. لم تفقد أي بيانات.' }),
      ]),
      col({ w: 380, gap: 12 }, [
        inst('Toast', { Tone: 'Success' }),
        inst('Toast', { Tone: 'Info', Title: 'تحديث على منحة محفوظة', Message: 'حدّثت الحكومة التركية موعد التقديم إلى 20 يناير 2027.' }),
        inst('Toast', { Tone: 'Error', Title: 'لم يتم الحفظ', Message: 'الخدمة غير متاحة مؤقتًا، حاول مرة أخرى.' }),
      ]),
    ]),
    row({ w: 'fill', gap: 24, align: 'start' }, [
      inst('EmptyState', { Tone: 'Neutral', Icon: 'bookmark', Title: 'لم تحفظ أي منحة بعد', Description: 'اضغط أيقونة الحفظ على أي منحة لتظهر هنا وتتابع موعدها النهائي.', Action: 'استكشف المنح' }),
      inst('EmptyState', { Tone: 'Search', Title: 'لا توجد نتائج مطابقة', Description: 'جرّب تعديل الفلاتر أو البحث باسم دولة أو جامعة أخرى.', Action: 'مسح الفلاتر' }),
      inst('EmptyState', { Tone: 'Error', Title: 'تعذّر تحميل المنح', Description: 'حدث خطأ أثناء جلب البيانات. لم نمحو أي شيء — أعد المحاولة الآن.', Action: 'إعادة المحاولة' }),
    ]),
    row({ w: 'fill', gap: 24, align: 'center' }, [
      col({ w: 'fill', gap: 10, grow: true }, [inst('ProgressBar', { Tone: 'Green', Value: '68' }), inst('ProgressBar', { Tone: 'Navy', Value: '42', Label: 'إكمال المستندات' }), inst('ProgressBar', { Tone: 'Warning', Value: '24', Label: 'تقدّم المراجعة' })]),
      col({ w: 200, gap: 8, align: 'center' }, [
        row({ w: 40, h: 40, radius: 'full', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('loader-circle', { size: 20, color: 'navy/800' })]),
        text('Loading — skeleton blocks keep layout stable while data loads', { role: 'meta', color: 'text-muted', align: 'center', size: 12, line: 18 }),
      ]),
    ]),
  ]);
}

function dialogsBoard(): VNode {
  return board('Modals & overlays', 'SM 420 · MD 560 · LG 720 · scrim 40% navy · close on Esc and scrim click', [
    row({ w: 'fill', gap: 24, align: 'start', wrap: true }, [
      inst('Modal', { Size: 'MD', Title: 'تأكيد نشر المنحة', Subtitle: 'راجع البيانات قبل النشر', Primary: 'نشر المنحة', Secondary: 'إلغاء' }),
      col({ w: 'fill', gap: 12, grow: true, h: 'hug' }, [
        inst('Modal', { Size: 'SM', Title: 'حذف المنحة؟', Subtitle: 'لا يمكن التراجع عن هذا الإجراء', Primary: 'حذف نهائيًا', Secondary: 'إلغاء' }),
        inst('Dropdown', { State: 'Open', Label: 'ترتيب حسب', Value: 'ترتيب النتائج' }),
      ]),
    ]),
  ]);
}

function dataBoard(): VNode {
  return board('Data display', 'Stat / KpiCard · MatchBreakdown · DocRow · TimelineItem · Tip · Dropdown · FilterGroup · Avatar', [
    row({ w: 'fill', gap: 16 }, [
      inst('Stat', { Tone: 'Default', Trend: 'Up', Label: 'منح موثّقة', Value: '1,284', Note: 'آخر تحديث: اليوم' }),
      inst('Stat', { Tone: 'Navy', Trend: 'None', Label: 'توصيات هذا الأسبوع', Value: '38' }),
      inst('Stat', { Tone: 'Green', Trend: 'Up', Label: 'طلاب نشطون', Value: '12,400' }),
      inst('Stat', { Tone: 'Warning', Trend: 'None', Label: 'بانتظار التحقق', Value: '3' }),
    ]),
    row({ w: 'fill', gap: 16 }, [
      inst('KpiCard', { Tone: 'Navy' }), inst('KpiCard', { Tone: 'Green', Label: 'منح موثّقة', Value: '1,102', Delta: '+2.8%' }), inst('KpiCard', { Tone: 'Warning', Label: 'قيد التحقق', Value: '38', Delta: '-6', Note: 'منذ بداية الأسبوع' }), inst('KpiCard', { Tone: 'Neutral', Label: 'منتهية', Value: '144', Delta: '+12', Note: 'آخر 30 يومًا' }),
    ]),
    row({ w: 'fill', gap: 24, align: 'start' }, [
      col({ w: 'fill', gap: 16, grow: true }, [inst('MatchBreakdown', { Score: 'High', Label: 'التوافق الأكاديمي', Value: '96', Note: 'تخصص ومعدل مطابقان للشروط' }), inst('MatchBreakdown', { Score: 'Medium', Label: 'توافق اللغة', Value: '85', Note: 'IELTS 7.0 مقبول' }), inst('MatchBreakdown', { Score: 'Low', Label: 'توافق التمويل', Value: '42', Note: 'تمويل جزئي فقط' })]),
      col({ w: 'fill', gap: 10, grow: true }, [inst('DocRow', { State: 'Uploaded' }), inst('DocRow', { State: 'Required', Name: 'كشف علامات الجامعة (Transcript)' }), inst('DocRow', { State: 'Missing', Name: 'خطابا توصية أكاديمية (2)' }), inst('DocRow', { State: 'Optional', Name: 'السيرة الذاتية (CV)' })]),
      col({ w: 'fill', gap: 4, grow: true }, [inst('TimelineItem', { State: 'Done', Title: 'فتح باب التقديم', Date: '1 يناير 2027' }), inst('TimelineItem', { State: 'Current', Title: 'الموعد النهائي للتقديم', Date: '20 يناير 2027', Note: 'باقي 36 يومًا' }), inst('TimelineItem', { State: 'Upcoming', Title: 'إعلان النتائج', Date: 'أبريل 2027' })]),
    ]),
    row({ w: 'fill', gap: 24, align: 'start' }, [
      col({ w: 260, gap: 12 }, [inst('FilterGroup', { Title: 'الدولة', Count: '12' })]),
      col({ w: 260, gap: 12 }, [inst('Dropdown', { State: 'Closed' })]),
      col({ w: 'fill', gap: 12, grow: true }, [inst('Tip', { Title: 'هل معدلك يكفي؟', Body: 'الحد الأدنى للمعدل لهذه المنحة 3.00 من 4.00، ومعدلك 3.62 أعلى من الحد.' }), inst('ProgressBar', { Tone: 'Green', Value: '85', Label: 'اكتمال الملف الأكاديمي' })]),
      row({ w: 260, gap: 12, align: 'center', wrap: true }, [
        inst('Avatar', { Size: 'SM', Tone: 'Navy', Initials: 'سا' }), inst('Avatar', { Size: 'MD', Tone: 'Navy', Initials: 'سا' }), inst('Avatar', { Size: 'LG', Tone: 'Green', Initials: 'مأ' }), inst('Avatar', { Size: 'XL', Tone: 'Neutral', Initials: 'لن' }),
      ]),
    ]),
  ]);
}

export function designSystemScreens(): ScreenDef[] {
  const pages: { key: string; title: string; eyebrow: string; subtitle: string; children: VNode[] }[] = [
    { key: 'ds-foundations', title: 'Foundations — colours, typography, spacing', eyebrow: 'Foundations', subtitle: 'الأساس البصري: الألوان والخطوط والمسافات والزوايا والظلال والشبكة.', children: [colorBoard(), typeBoard(), spacingBoard(), radiusBoard(), elevationBoard(), iconBoard(), gridBoard()] },
    { key: 'ds-components-1', title: 'Core components — actions & inputs', eyebrow: 'Components · 1 of 2', subtitle: 'الأزرار والحقول وعناصر الاختيار والشارات والبطاقات.', children: [buttonsBoard(), inputsBoard(), chipsBoard(), cardsBoard()] },
    { key: 'ds-components-2', title: 'Patterns — navigation, data & feedback', eyebrow: 'Components · 2 of 2', subtitle: 'التنقل والجداول وبيانات التوافق وحالات التغذية الراجعة.', children: [navigationBoard(), tablesBoard(), dialogsBoard(), feedbackBoard(), dataBoard()] },
  ];
  return pages.map((p) => ({
    key: p.key, page: '00', title: `Design System — ${p.title}`, width: DS_W,
    build: () => dsPage(p.title, p.eyebrow, p.children, p.subtitle),
  }));
}
