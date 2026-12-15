// ─────────────────────────────────────────────────────────────────────────────
// Screen kit — shared layout helpers used by every screen (section containers,
// page shells, content widths, spacers).
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, type VNode, type Overrides, type FrameSpec } from '../core/vdom';

export const W = {
  desktop: 1440, laptop: 1280, tablet: 768, mobile: 390,
  content: 1280, pad: 80, padLaptop: 56, padTablet: 32, padMobile: 16,
};

/** Section wrapper: full-width bg, centered content column with consistent horizontal padding. */
export function section(spec: Partial<FrameSpec> & { padY?: number; pagePad?: number; innerW?: number | 'fill' }, children: VNode[]): VNode {
  const pagePad = spec.pagePad ?? W.pad;
  const padY = spec.padY ?? 64;
  const innerW = spec.innerW ?? 'fill';
  return col({
    name: spec.name ?? 'Section',
    w: 'fill', h: 'hug', bg: spec.bg, pt: padY, pb: padY, ps: pagePad, pe: pagePad, align: 'center',
    gap: 0, border: spec.border,
  }, [
    col({ name: 'Container', w: innerW, h: 'hug', gap: spec.gap ?? 32, align: spec.align ?? 'start', justify: 'start' }, children),
  ]);
}

/** Page shell (public pages): header, content, footer stacked vertically, full width. */
export function publicPage(opts: { name: string; header: VNode; children: VNode[]; footer?: VNode; bg?: string; height?: number }): VNode {
  return col({ name: opts.name, w: W.desktop, h: 'hug', bg: opts.bg ?? 'bg' }, [
    opts.header,
    ...opts.children,
    opts.footer ?? inst('PublicFooter'),
  ]);
}

/** App shell (signed-in): sidebar + main column. */
export function appShell(opts: { name: string; sidebar: VNode; topbar: VNode; children: VNode[]; bg?: string; mainPad?: number; h?: number }): VNode {
  return row({ name: opts.name, w: W.desktop, h: 'hug', bg: opts.bg ?? 'bg', dir: 'row', align: 'stretch' }, [
    opts.sidebar,
    col({ name: 'Main', w: 'fill', h: 'hug', gap: 0, grow: true }, [
      opts.topbar,
      col({ name: 'Content', w: 'fill', h: 'hug', p: opts.mainPad ?? 32, gap: 24 }, opts.children),
    ]),
  ]);
}

/** Small labelled value pair used in detail panels. */
export function keyValue(label: string, value: string, opts: { w?: any; grow?: boolean; align?: 'start' | 'end' | 'center' } = {}): VNode {
  return col({ w: opts.w ?? 'hug', h: 'hug', gap: 2, grow: opts.grow, align: opts.align ?? 'start' }, [
    text(label, { role: 'meta', color: 'text-muted' }),
    text(value, { role: 'label', color: 'text', weight: 500, size: 14, line: 22 }),
  ]);
}

/** Icon + text inline badge used in metadata rows. */
export function meta(ico: string, value: string, color = 'text-2'): VNode {
  return row({ gap: 6, align: 'center', w: 'hug', h: 'hug' }, [
    icon(ico, { size: 15, color: 'text-muted' }),
    text(value, { role: 'body-sm', color }),
  ]);
}

/** Standard surface card. */
export function card(spec: Partial<FrameSpec>, children: VNode[]): VNode {
  return col({ name: spec.name ?? 'Card', w: 'fill', h: 'hug', p: spec.pad ?? 20, radius: 'lg', bg: spec.bg ?? 'surface', border: spec.border ?? { color: 'border', w: 1 }, gap: spec.gap ?? 16, shadow: spec.shadow, clip: spec.clip, grow: spec.grow, growRatio: spec.growRatio }, children);
}

/** Horizontal scroll-free row of items separated by gap. */
export function grid(cols: number, gap: number, children: VNode[], spec: Partial<FrameSpec> = {}): VNode {
  return row({ name: spec.name ?? 'Grid', w: 'fill', h: 'hug', wrap: true, gap, cols, align: spec.align ?? 'stretch', ...spec }, children);
}

/** Design annotation tag used in docs pages. */
export function tag(label: string, tone: 'navy' | 'green' | 'amber' = 'navy'): VNode {
  const tones = {
    navy: { bg: 'navy/50', fg: 'navy/800' },
    green: { bg: 'green/50', fg: 'green/700' },
    amber: { bg: 'warning/50', fg: 'warning/700' },
  }[tone];
  return row({ w: 'hug', h: 22, ps: 8, pe: 8, radius: 'sm', bg: tones.bg, align: 'center' }, [
    text(label, { role: 'meta', color: tones.fg, weight: 600, size: 11, line: 14 }),
  ]);
}

/** Text with a nested monospace-ish code chip (for token names). */
export function code(t: string): VNode {
  return text(t, { role: 'meta', color: 'navy/800', script: 'en', size: 12, line: 16, weight: 500 });
}
