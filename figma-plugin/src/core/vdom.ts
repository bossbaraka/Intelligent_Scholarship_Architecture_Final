// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Renderer-agnostic virtual node model.
// Every screen / component is expressed once as a VNode tree (logical RTL order)
// and rendered either into Figma (auto layout + components + variables) or into
// HTML (for pixel QA previews).
// ─────────────────────────────────────────────────────────────────────────────

export type ColorRef = string | { token: string; a: number };
export type Sizing = number | 'fill' | 'hug';
export type Dir = 'row' | 'col' | 'none';

export interface LinkSpec {
  to?: string; // prototype target key (registered on page 07)
  back?: boolean;
  url?: string;
}

export interface CommonSpec {
  name?: string;
  x?: number;
  y?: number;
  grow?: boolean;
  /** proportional fill: flex-grow ratio (0..n) sharing available space with siblings */
  growRatio?: number;
  opacity?: number;
  hidden?: boolean;
  on?: { click?: LinkSpec };
  /** absolute (when parent dir === 'none' or to float above siblings) */
  abs?: boolean;
}

export interface BorderSpec {
  color: ColorRef;
  w?: number;
  side?: 'all' | 'bottom' | 'top' | 'start' | 'end';
}

export interface FrameSpec extends CommonSpec {
  kind: 'frame';
  dir?: Dir;
  w?: Sizing;
  h?: Sizing;
  bg?: ColorRef;
  border?: BorderSpec | string;
  radius?: number;
  shadow?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  gap?: number;
  pad?: number;
  /** alias for pad (shorthand used in screen code) */
  p?: number;
  pt?: number;
  pb?: number;
  ps?: number;
  pe?: number;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
  clip?: boolean;
  children?: VNode[];
  /** grid: fixed column count, uses wrap + gap */
  cols?: number;
  /** prototype: vertical scroll viewport (Figma overflowDirection) */
  scroll?: boolean;
}

export interface TextSpec extends CommonSpec {
  kind: 'text';
  text: string;
  role?: string;
  color?: string;
  align?: 'start' | 'center' | 'end' | 'left' | 'right';
  w?: Sizing;
  weight?: number;
  size?: number;
  line?: number;
  ls?: number;
  upper?: boolean;
  script?: 'ar' | 'en' | 'auto';
  strike?: boolean;
  underline?: boolean;
  /** truncate with ellipsis on overflow (single line) */
  truncate?: boolean;
  maxH?: number;
}

export interface IconSpec extends CommonSpec {
  kind: 'icon';
  icon: string;
  size?: number;
  color?: string;
  stroke?: number;
}

export interface BoxSpec extends CommonSpec {
  kind: 'box';
  w: Sizing;
  h: Sizing;
  bg?: ColorRef;
  radius?: number;
  border?: BorderSpec | string;
  shadow?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  circle?: boolean;
}

export interface SvgSpec extends CommonSpec {
  kind: 'svg';
  svg: string;
  w: number;
  h: number;
}

export interface RingSpec extends CommonSpec {
  kind: 'ring';
  size: number;
  /** 0..1 */
  value: number;
  color?: string;
  track?: string;
  thickness?: number;
  children?: VNode[];
}

export type Override = {
  text?: string;
  icon?: string;
  color?: string;
  visible?: boolean;
  /** replace a nested instance layer with another component variant */
  inst?: [string, Record<string, string>];
  o?: Overrides;
};

export type Overrides = Record<string, Override>;

export interface InstSpec extends CommonSpec {
  kind: 'inst';
  set: string;
  props?: Record<string, string>;
  o?: Overrides;
  w?: Sizing;
  h?: Sizing;
}

export type VNode = FrameSpec | TextSpec | IconSpec | BoxSpec | SvgSpec | RingSpec | InstSpec;

// ── helpers ─────────────────────────────────────────────────────────────────

export const frame = (spec: Omit<FrameSpec, 'kind'>, children?: VNode[]): FrameSpec => ({
  kind: 'frame', ...spec, children: children ?? spec.children ?? [],
});

export const row = (spec: Omit<FrameSpec, 'kind' | 'dir'>, children?: VNode[]): FrameSpec =>
  frame({ ...spec, dir: 'row' }, children);

export const col = (spec: Omit<FrameSpec, 'kind' | 'dir'>, children?: VNode[]): FrameSpec =>
  frame({ ...spec, dir: 'col' }, children);

export const stack = (spec: Omit<FrameSpec, 'kind' | 'dir'>, children?: VNode[]): FrameSpec =>
  frame({ ...spec, dir: 'none' }, children);

export const text = (t: string, spec: Omit<TextSpec, 'kind' | 'text'> = {}): TextSpec => ({
  kind: 'text', text: t, ...spec,
});

export const icon = (name: string, spec: Omit<IconSpec, 'kind' | 'icon'> = {}): IconSpec => ({
  kind: 'icon', icon: name, ...spec,
});

export const box = (spec: Omit<BoxSpec, 'kind'>): BoxSpec => ({ kind: 'box', ...spec });

export const svg = (raw: string, w: number, h: number, spec: Omit<SvgSpec, 'kind' | 'svg' | 'w' | 'h'> = {}): SvgSpec => ({
  kind: 'svg', svg: raw, w, h, ...spec,
});

export const ring = (size: number, value: number, spec: Omit<RingSpec, 'kind' | 'size' | 'value'> = {}): RingSpec => ({
  kind: 'ring', size, value, ...spec,
});

export const inst = (set: string, props: Record<string, string> = {}, o?: Overrides, spec: Partial<CommonSpec> & { w?: Sizing; h?: Sizing; name?: string } = {}): InstSpec => ({
  kind: 'inst', set, props, o, ...spec,
});

export const spacer = (grow = true, w?: number, h?: number): FrameSpec =>
  frame({ name: 'Spacer', dir: 'row', w: w ?? (grow ? 'fill' : 1), h: h ?? (grow && !w ? 1 : h ?? 0), grow });

/** simple divider */
export const divider = (spec: { color?: string; vertical?: boolean; len?: number; inset?: number } = {}): BoxSpec =>
  spec.vertical
    ? box({ name: 'Divider', w: 1, h: spec.len ?? 'fill' as any, bg: spec.color ?? 'border' })
    : box({ name: 'Divider', w: 'fill' as any, h: 1, bg: spec.color ?? 'border' });

// ── overrides merge helper ──────────────────────────────────────────────────
export function withOverrides(base: Overrides | undefined, extra: Overrides): Overrides {
  return { ...(base ?? {}), ...extra };
}

/** cartesian product of variant axes, skipping any combination rejected by `filter` */
export function variants(
  axes: Record<string, string[]>,
  filter?: (v: Record<string, string>) => boolean,
): Record<string, string>[] {
  const keys = Object.keys(axes);
  let out: Record<string, string>[] = [{}];
  for (const k of keys) {
    const next: Record<string, string>[] = [];
    for (const o of out) for (const val of axes[k]) next.push({ ...o, [k]: val });
    out = next;
  }
  return filter ? out.filter(filter) : out;
}

export const variantName = (props: Record<string, string>) =>
  Object.entries(props).map(([k, v]) => `${k}=${v}`).join(', ');

export const isArabic = (s: string) => /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(s);
