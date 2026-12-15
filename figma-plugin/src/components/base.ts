// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Base components (logo, buttons, inputs, badges, cards, nav, etc.)
// Each definition renders once for Figma (as component sets) and once for HTML QA.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, svg, type VNode, type Overrides, type ColorRef } from '../core/vdom';
import type { ComponentDef } from '../core/components';

// ── Brand ────────────────────────────────────────────────────────────────────

/** MASAR mark: a geometric "path" — three ascending waypoints forming an M-like ascent + arc */
const MARK_SVG = (size: number, fg: string, bg: string) => `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="32" height="32" rx="8" fill="${bg}"/>
  <path d="M8 22.5V12.6C8 12.1 8.6 11.9 8.9 12.3L13.2 17.4C13.6 17.9 14.4 17.9 14.8 17.4L19.1 12.3C19.4 11.9 20 12.1 20 12.6V19.4" stroke="${fg}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M19.8 19.4L24.6 13.2V22.5" stroke="${fg}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
  <circle cx="24.6" cy="11" r="1.9" fill="${fg}"/>
</svg>`;

export const logo = (opts: { size?: number; variant?: 'full' | 'mark'; onDark?: boolean; ar?: boolean } = {}): VNode => {
  const size = opts.size ?? 32;
  const fg = opts.onDark ? '#FFFFFF' : '#142D46';
  const textColor = opts.onDark ? 'text-on-navy' : 'navy/900';
  const subColor = opts.onDark ? 'text-on-navy-3' : 'text-muted';
  const mark = svg(MARK_SVG(size, opts.onDark ? '#FFFFFF' : '#FFFFFF', opts.onDark ? '#26745E' : '#142D46'), size, size, { name: 'Logo mark' });
  if (opts.variant === 'mark') return mark;
  return row({ name: 'Logo', gap: 10, align: 'center', w: 'hug', h: 'hug' }, [
    mark,
    col({ name: 'Wordmark', gap: 0, h: 'hug', w: 'hug' }, [
      text('مسار', { name: 'Wordmark AR', size: Math.round(size * 0.72), line: Math.round(size * 0.86), weight: 700, color: textColor, script: 'ar' }),
      text('MASAR', { name: 'Wordmark EN', size: Math.max(9, Math.round(size * 0.27)), line: Math.round(size * 0.34), weight: 600, color: subColor, ls: 0.14, script: 'en' }),
    ]),
  ]);
};

export function logoBlockDef(): ComponentDef {
  return {
    name: 'LogoBlock',
    description: 'MASAR logo, full lockup (mark + wordmark).',
    props: [],
    defaultProps: {},
    render: () => logo({ size: 36 }),
  };
}

// ── Button ───────────────────────────────────────────────────────────────────

type Tone = { bg: ColorRef; fg: string; border?: ColorRef; hoverBg?: ColorRef };

const NAVY_900 = 'navy/900', NAVY_800 = 'navy/800', WHITE = 'text-on-navy';
const clear: ColorRef = { token: 'surface', a: 0 };

const BTN_TOKENS: Record<string, Tone> = {
  Primary: { bg: 'navy/900', fg: WHITE, hoverBg: 'navy/800' },
  Secondary: { bg: 'surface', fg: 'navy/900', border: 'border-navy', hoverBg: 'navy/50' },
  Accent: { bg: 'green/600', fg: WHITE, hoverBg: 'green/700' },
  Ghost: { bg: clear, fg: 'navy/900', hoverBg: 'navy/50' },
  'Ghost-accent': { bg: clear, fg: 'green/700', hoverBg: 'green/50' },
  Danger: { bg: 'error/600', fg: WHITE, hoverBg: 'error/700' },
  'Danger-soft': { bg: 'error/50', fg: 'error/700', border: 'error/border', hoverBg: 'error/100' },
  'Soft-navy': { bg: 'navy/50', fg: 'navy/800', hoverBg: 'navy/100' },
  'Soft-green': { bg: 'green/50', fg: 'green/700', hoverBg: 'green/100' },
  'On-navy': { bg: 'surface', fg: 'navy/900', hoverBg: 'navy/50' },
  'Outline-on-navy': { bg: clear, fg: WHITE, border: { token: 'surface', a: 0.4 }, hoverBg: { token: 'surface', a: 0.08 } },
};

export function buttonDef(): ComponentDef {
  return {
    name: 'Button',
    description: 'Primary actions across the product. Variants: Variant × Size × State. Text via Label property.',
    axes: {
      Variant: ['Primary', 'Secondary', 'Accent', 'Ghost', 'Ghost-accent', 'Danger', 'Danger-soft', 'Soft-navy', 'Soft-green', 'On-navy', 'Outline-on-navy'],
      Size: ['MD', 'SM'],
      State: ['Default', 'Hover', 'Disabled', 'Loading'],
    },
    filter: (v) => v.State !== 'Hover' || ['Primary', 'Secondary', 'Accent', 'Ghost', 'Danger', 'Soft-navy', 'On-navy', 'Outline-on-navy'].includes(v.Variant),
    props: [
      { name: 'Label', type: 'TEXT', default: 'استكشف المنح' },
      { name: 'Leading icon', type: 'BOOLEAN', default: 'false' },
      { name: 'Trailing icon', type: 'BOOLEAN', default: 'false' },
    ],
    defaultProps: { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'استكشف المنح', 'Leading icon': 'false', 'Trailing icon': 'false' },
    docLayout: 'grid',
    renderVariant: (v, p) => {
      const { Variant, Size, State } = v;
      const tk = BTN_TOKENS[Variant];
      const sm = Size === 'SM';
      const disabled = State === 'Disabled';
      const loading = State === 'Loading';
      const hover = State === 'Hover';

      let bg = tk.bg;
      let fg = tk.fg;
      let border: ColorRef | undefined = tk.border;
      if (hover) {
        bg = tk.hoverBg ?? tk.bg;
        if (Variant === 'Outline-on-navy') border = { token: 'surface', a: 0.6 };
      }
      if (disabled) {
        if (Variant === 'Primary' || Variant === 'Accent' || Variant === 'Danger' || Variant === 'On-navy') bg = 'navy/100';
        else if (Variant === 'Outline-on-navy') bg = { token: 'surface', a: 0.05 };
        else if (Variant === 'Secondary') bg = 'surface-3';
        else if (Variant === 'Ghost' || Variant === 'Ghost-accent') bg = clear;
        else bg = 'surface-3';
        fg = Variant === 'Outline-on-navy' ? 'text-on-navy-3' : 'text-disabled';
        border = Variant === 'Secondary' ? 'border' : Variant === 'Danger-soft' ? 'border' : border;
      }
      const label = p.Label ?? 'Button';
      const showLeading = p['Leading icon'] === 'true' && !loading;
      const showTrailing = p['Trailing icon'] === 'true' && !loading;

      return row({
        name: 'Button', gap: sm ? 6 : 8, w: 'hug', h: sm ? 36 : 44,
        ps: sm ? 14 : 20, pe: sm ? 14 : 20,
        bg, radius: 'md', align: 'center', justify: 'center',
        border: border ? { color: border, w: 1 } : undefined,
      }, [
        loading
          ? icon('loader-circle', { name: '#Loading', size: sm ? 14 : 16, color: fg })
          : (showLeading ? icon('arrow-left', { name: '#Leading', size: sm ? 16 : 18, color: fg }) : frame({ name: '#Leading', w: 0, h: 0, hidden: true })),
        text(label, { name: '#Label', role: sm ? 'button-sm' : 'button', color: fg, weight: 600 }),
        showTrailing
          ? icon('chevron-down', { name: '#Trailing', size: sm ? 16 : 18, color: fg })
          : frame({ name: '#Trailing', w: 0, h: 0, hidden: true }),
      ]);
    },
  };
}

/** Convenience factory used by screens. */
export const btn = (label: string, variant = 'Primary', size = 'MD', extra: Partial<Parameters<typeof inst>[2]> = {}, o?: Overrides, props: Record<string, string> = {}): VNode =>
  inst('Button', { Variant: variant, Size: size, State: 'Default', Label: label, ...props }, o, extra as any);

// ── Badge / status ───────────────────────────────────────────────────────────

const BADGE_TOKENS: Record<string, { bg: string; fg: string; border?: string }> = {
  Neutral: { bg: 'bg-subtle', fg: 'text-2', border: 'border' },
  Navy: { bg: 'navy/50', fg: 'navy/800' },
  Verified: { bg: 'green/50', fg: 'green/700', border: 'green/200' },
  Pending: { bg: 'warning/50', fg: 'warning/700', border: 'warning/border' },
  Expired: { bg: 'bg-subtle', fg: 'text-muted', border: 'border' },
  Rejected: { bg: 'error/50', fg: 'error/700', border: 'error/border' },
  Info: { bg: 'info/50', fg: 'info/700', border: 'info/border' },
  Featured: { bg: 'gold/50', fg: 'gold/700', border: 'gold/border' },
  Solid: { bg: 'green/600', fg: 'text-on-navy' },
  NavySolid: { bg: 'navy/900', fg: 'text-on-navy' },
};

export function badgeDef(): ComponentDef {
  return {
    name: 'Badge',
    description: 'Status badges — verification, scholarship lifecycle, categories.',
    axes: { Tone: Object.keys(BADGE_TOKENS), Size: ['MD', 'SM'] },
    props: [
      { name: 'Label', type: 'TEXT', default: 'موثّقة' },
      { name: 'Dot', type: 'BOOLEAN', default: 'false' },
    ],
    defaultProps: { Tone: 'Verified', Size: 'MD', Label: 'موثّقة', Dot: 'false' },
    docLayout: 'row',
    renderVariant: (v, p) => {
      const tk = BADGE_TOKENS[v.Tone];
      const sm = v.Size === 'SM';
      const dot = p.Dot === 'true';
      return row({
        name: 'Badge', gap: sm ? 4 : 6, w: 'hug', h: sm ? 22 : 26, ps: sm ? 8 : 10, pe: sm ? 8 : 10,
        bg: tk.bg, radius: 'full', align: 'center', justify: 'center',
        border: tk.border ? { color: tk.border, w: 1 } : undefined,
      }, [
        dot ? box({ name: '#Dot', w: 6, h: 6, circle: true, bg: tk.fg }) : frame({ name: '#Dot', w: 0, h: 0, hidden: true }),
        text(p.Label ?? 'Badge', { name: '#Label', role: sm ? 'label-sm' : 'label', color: tk.fg, weight: 500, size: sm ? 11 : 12, line: sm ? 16 : 18 }),
      ]);
    },
  };
}

export const badge = (label: string, tone = 'Neutral', size = 'MD', dot = false, extra: any = {}): VNode =>
  inst('Badge', { Tone: tone, Size: size, Label: label, Dot: dot ? 'true' : 'false' }, undefined, extra);

// ── Input ────────────────────────────────────────────────────────────────────

export function inputDef(): ComponentDef {
  return {
    name: 'Input',
    description: 'Text field. Variants: State (Default, Focus, Filled, Error, Disabled, Success), Size (MD, SM).',
    axes: { State: ['Default', 'Focus', 'Filled', 'Error', 'Disabled', 'Success'], Size: ['MD', 'SM'] },
    props: [
      { name: 'Label', type: 'TEXT', default: 'الاسم الكامل' },
      { name: 'Placeholder', type: 'TEXT', default: 'أدخل اسمك كما في الهوية' },
      { name: 'Helper', type: 'TEXT', default: '' },
      { name: 'Leading icon', type: 'BOOLEAN', default: 'false' },
      { name: 'Trailing icon', type: 'BOOLEAN', default: 'false' },
      { name: 'Icon', type: 'TEXT', default: 'search' },
    ],
    defaultProps: { State: 'Default', Size: 'MD', Label: 'الاسم الكامل', Placeholder: 'أدخل اسمك كما في الهوية', Helper: '', 'Leading icon': 'false', 'Trailing icon': 'false', Icon: 'search' },
    docLayout: 'col',
    renderVariant: (v, p) => {
      const { State, Size } = v;
      const sm = Size === 'SM';
      const err = State === 'Error';
      const focus = State === 'Focus';
      const disabled = State === 'Disabled';
      const filled = State === 'Filled' || State === 'Success';
      const success = State === 'Success';
      const value = filled ? p.Placeholder : '';
      const helper = p.Helper && p.Helper.length ? p.Helper : (err ? 'هذا الحقل مطلوب' : '');
      const fieldH = sm ? 38 : 44;
      return col({ name: 'Input', gap: 6, w: 'fill', h: 'hug' }, [
        p.Label ? text(p.Label, { name: '#Label', role: 'label', color: disabled ? 'text-disabled' : 'text', weight: 500 }) : frame({ hidden: true, w: 0, h: 0 }),
        row({
          name: 'Field', w: 'fill', h: fieldH, radius: 'md', align: 'center', gap: 8, ps: 12, pe: 12,
          bg: disabled ? 'surface-3' : focus ? 'surface' : 'surface',
          border: { color: err ? 'error/600' : success ? 'green/600' : focus ? 'focus' : 'border-strong', w: focus ? 2 : 1 },
        }, [
          p['Leading icon'] === 'true' ? icon(p.Icon || 'search', { name: '#Leading', size: sm ? 16 : 18, color: disabled ? 'text-disabled' : 'text-muted' }) : frame({ name: '#Leading', hidden: true, w: 0, h: 0 }),
          col({ name: 'Value', w: 'fill', h: 'hug', gap: 0, justify: 'center' }, [
            text(value || p.Placeholder, { name: '#Placeholder', role: sm ? 'body-sm' : 'body', color: disabled ? 'text-disabled' : value ? 'text' : 'text-muted' }),
          ]),
          p['Trailing icon'] === 'true' ? icon(err ? 'circle-alert' : success ? 'circle-check' : 'chevron-down', { name: '#Trailing', size: 16, color: err ? 'error/600' : success ? 'green/600' : 'text-muted' }) : frame({ name: '#Trailing', hidden: true, w: 0, h: 0 }),
        ]),
        helper ? text(helper, { name: '#Helper', role: 'meta', color: err ? 'error/600' : success ? 'green/700' : 'text-muted' }) : frame({ name: '#Helper', hidden: true, w: 0, h: 0 }),
      ]);
    },
  };
}

export const input = (label: string, placeholder: string, state = 'Default', extra: any = {}, props: Record<string, string> = {}, o?: Overrides): VNode =>
  inst('Input', { State: state, Size: 'MD', Label: label, Placeholder: placeholder, ...props }, o, extra);
