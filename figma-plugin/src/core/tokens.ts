// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Design Tokens (single source of truth)
// Consumed by the Figma builder (variables, styles, components) and the
// HTML QA renderer (pixel previews during design).
// ─────────────────────────────────────────────────────────────────────────────

export type ColorToken = {
  name: string; // variable path, e.g. 'color/navy/900'
  hex: string;
  group: string; // grouping for the token sheet
  note?: string;
};

export const COLORS: Record<string, string> = {
  // Brand — Navy
  'navy/900': '#142D46',
  'navy/800': '#203F5B',
  'navy/700': '#2B4C6B',
  'navy/600': '#3B5E7E',
  'navy/500': '#567596',
  'navy/200': '#C9D6E2',
  'navy/100': '#E1E9F1',
  'navy/50': '#EFF3F7',
  // Brand — Institutional green
  'green/800': '#1D5949',
  'green/700': '#226553',
  'green/600': '#26745E',
  'green/500': '#33876F',
  'green/200': '#BFDDD2',
  'green/100': '#D6E8E1',
  'green/50': '#EAF3EF',
  // Neutrals — surfaces & text
  'bg': '#F6F8FA',
  'bg-subtle': '#F1F4F7',
  'surface': '#FFFFFF',
  'surface-2': '#FAFBFC',
  'surface-3': '#F3F6F9',
  'border': '#E4EAF0',
  'border-strong': '#D2DBE4',
  'border-navy': '#B9C8D8',
  'text': '#243648',
  'text-2': '#5F7183',
  'text-muted': '#788796',
  'text-disabled': '#A5B1BC',
  'text-on-navy': '#FFFFFF',
  'text-on-navy-2': '#C3D1DE',
  'text-on-navy-3': '#93A9BE',
  // Semantic
  'success/700': '#1D5949',
  'success/600': '#26745E',
  'success/50': '#EAF3EF',
  'success/border': '#BFDDD2',
  'warning/700': '#8A5E27',
  'warning/600': '#B9823E',
  'warning/50': '#FBF3E6',
  'warning/border': '#EBD5B3',
  'error/700': '#8F3737',
  'error/600': '#B94D4D',
  'error/50': '#FBEDED',
  'error/border': '#EDC4C4',
  'info/700': '#274E76',
  'info/600': '#2F6296',
  'info/50': '#ECF2F9',
  'info/border': '#C4D6E8',
  // Accent (featured / gold, used sparingly)
  'gold/700': '#8A5E27',
  'gold/600': '#B9823E',
  'gold/50': '#FBF3E6',
  'gold/border': '#EBD5B3',
  // Scrim
  'scrim': '#142D46',
  // Focus ring
  'focus': '#2F7CC4',
  'focus-soft': '#DCEEFB',
};

export const COLOR_GROUPS: { title: string; note: string; tokens: string[] }[] = [
  { title: 'Primary Navy', note: 'Identity, navigation, primary actions', tokens: ['navy/900', 'navy/800', 'navy/700', 'navy/600', 'navy/500', 'navy/200', 'navy/100', 'navy/50'] },
  { title: 'Institutional Green', note: 'Verification, success, recommendation', tokens: ['green/800', 'green/700', 'green/600', 'green/500', 'green/200', 'green/100', 'green/50'] },
  { title: 'Surfaces & Borders', note: 'Backgrounds, surfaces, dividers', tokens: ['bg', 'bg-subtle', 'surface', 'surface-2', 'surface-3', 'border', 'border-strong', 'border-navy'] },
  { title: 'Text', note: 'Foreground, inverse, disabled', tokens: ['text', 'text-2', 'text-muted', 'text-disabled', 'text-on-navy', 'text-on-navy-2', 'text-on-navy-3'] },
  { title: 'Semantic', note: 'Success, warning, error, info', tokens: ['success/700', 'success/600', 'success/50', 'success/border', 'warning/700', 'warning/600', 'warning/50', 'warning/border', 'error/700', 'error/600', 'error/50', 'error/border', 'info/700', 'info/600', 'info/50', 'info/border', 'gold/700', 'gold/600', 'gold/50', 'gold/border'] },
  { title: 'Utility', note: 'Scrim & focus', tokens: ['scrim', 'focus', 'focus-soft'] },
];

const ALIASES: Record<string, string> = {
  'primary': 'navy/900', 'primary-hover': 'navy/800', 'secondary': 'navy/800',
  'accent': 'green/600', 'accent-hover': 'green/700',
  'white': 'surface', 'black': 'navy/900',
};

export function hex(color: string): string {
  const key = ALIASES[color] || color;
  const v = COLORS[key];
  if (!v) throw new Error(`Unknown color token: ${color}`);
  return v;
}
export function colorVarName(color: string): string {
  const key = ALIASES[color] || color;
  return 'color/' + key;
}
export function rgba(hexColor: string, a: number): string {
  const h = hexColor.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

// ── Typography ──────────────────────────────────────────────────────────────
export type TypeRole = {
  token: string;
  group: string;
  // Arabic (IBM Plex Sans Arabic) and Latin (Inter) metrics
  ar: { size: number; line: number; weight: number };
  en: { size: number; line: number; weight: number };
  ls?: number; // letter spacing (EN only typically)
  upper?: boolean;
  note?: string;
};

const R = (token: string, group: string, ar: [number, number, number], en: [number, number, number], extra: Partial<TypeRole> = {}): TypeRole => ({
  token, group,
  ar: { size: ar[0], line: ar[1], weight: ar[2] },
  en: { size: en[0], line: en[1], weight: en[2] },
  ...extra,
});

export const TYPE_ROLES: TypeRole[] = [
  R('display-xl', 'Display', [48, 76, 700], [56, 64, 700], { note: 'Hero headline (public site)' }),
  R('display-lg', 'Display', [40, 64, 700], [44, 52, 700]),
  R('display-md', 'Display', [32, 52, 700], [36, 44, 700]),
  R('h1', 'Heading', [28, 44, 700], [30, 38, 700]),
  R('h2', 'Heading', [22, 36, 600], [24, 32, 600]),
  R('h3', 'Heading', [19, 32, 600], [20, 28, 600]),
  R('h4', 'Heading', [17, 28, 600], [17, 24, 600]),
  R('h5', 'Heading', [15, 26, 600], [15, 22, 600]),
  R('body-lg', 'Body', [17, 30, 400], [17, 28, 400]),
  R('body', 'Body', [15, 26, 400], [15, 24, 400]),
  R('body-sm', 'Body', [13, 22, 400], [13, 20, 400]),
  R('meta', 'Body', [12, 20, 400], [12, 18, 400]),
  R('label', 'Label', [13, 20, 500], [13, 18, 500]),
  R('label-sm', 'Label', [12, 18, 500], [12, 16, 500]),
  R('overline', 'Label', [12, 18, 600], [11, 16, 600], { ls: 0.06, note: 'Section eyebrow, EN uppercased' }),
  R('button', 'Action', [15, 24, 600], [14, 20, 600]),
  R('button-sm', 'Action', [13, 22, 600], [13, 18, 600]),
  R('kpi', 'Data', [32, 44, 700], [32, 40, 700], { note: 'Dashboard headline figures' }),
  R('kpi-sm', 'Data', [24, 34, 700], [24, 32, 700]),
  R('num', 'Data', [14, 22, 500], [14, 22, 500], { note: 'Tabular figures — dates, codes, counts' }),
];

export const typeRole = (token: string): TypeRole => {
  const r = TYPE_ROLES.find((t) => t.token === token);
  if (!r) throw new Error(`Unknown type role: ${token}`);
  return r;
};

// Weight naming (resolved against actual Figma font styles at runtime)
export const WEIGHT_NAMES: Record<number, string> = { 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };

// ── Spacing (8-pt system, 4 as half-step) ───────────────────────────────────
export const SPACING: { token: string; value: number }[] = [
  { token: 'space/0', value: 0 }, { token: 'space/0-5', value: 2 }, { token: 'space/1', value: 4 },
  { token: 'space/1-5', value: 6 }, { token: 'space/2', value: 8 }, { token: 'space/3', value: 12 },
  { token: 'space/4', value: 16 }, { token: 'space/5', value: 20 }, { token: 'space/6', value: 24 },
  { token: 'space/8', value: 32 }, { token: 'space/10', value: 40 }, { token: 'space/12', value: 48 },
  { token: 'space/16', value: 64 }, { token: 'space/20', value: 80 }, { token: 'space/24', value: 96 },
];
export const spacingValue = (t: string): number => {
  const s = SPACING.find((x) => x.token === 'space/' + t);
  if (!s) throw new Error(`Unknown spacing token: ${t}`);
  return s.value;
};
// tokens that get a variable in Figma (keeps the collection focused)
export const SPACING_VARS = ['4', '8', '12', '16', '20', '24', '32', '40', '48', '64', '80', '96'];

// ── Radius ──────────────────────────────────────────────────────────────────
export const RADIUS: Record<string, number> = {
  none: 0, xs: 4, sm: 6, md: 8, lg: 12, xl: 16, '2xl': 24, full: 999,
};
export function radiusValue(r: string | number | undefined): number {
  if (r === undefined) return 0;
  if (typeof r === 'number') return r;
  if (!(r in RADIUS)) throw new Error(`Unknown radius token: ${r}`);
  return RADIUS[r];
}

// ── Elevation ───────────────────────────────────────────────────────────────
export type ShadowDef = { x: number; y: number; blur: number; spread: number; color: string; alpha: number };
export const SHADOWS: Record<string, ShadowDef[]> = {
  xs: [{ x: 0, y: 1, blur: 2, spread: 0, color: '#142D46', alpha: 0.06 }],
  sm: [{ x: 0, y: 1, blur: 3, spread: 0, color: '#142D46', alpha: 0.08 }, { x: 0, y: 1, blur: 2, spread: 0, color: '#142D46', alpha: 0.04 }],
  md: [{ x: 0, y: 4, blur: 12, spread: -2, color: '#142D46', alpha: 0.08 }, { x: 0, y: 2, blur: 4, spread: -1, color: '#142D46', alpha: 0.04 }],
  lg: [{ x: 0, y: 12, blur: 28, spread: -6, color: '#142D46', alpha: 0.14 }, { x: 0, y: 4, blur: 8, spread: -2, color: '#142D46', alpha: 0.06 }],
  xl: [{ x: 0, y: 24, blur: 56, spread: -12, color: '#142D46', alpha: 0.24 }, { x: 0, y: 8, blur: 16, spread: -4, color: '#142D46', alpha: 0.08 }],
};

// ── Breakpoints / grid ──────────────────────────────────────────────────────
export const BREAKPOINTS = [
  { name: 'Desktop', width: 1440, margin: 80, cols: 12, gutter: 24, content: 1280 },
  { name: 'Laptop', width: 1280, margin: 56, cols: 12, gutter: 24, content: 1168 },
  { name: 'Tablet', width: 768, margin: 32, cols: 8, gutter: 16, content: 704 },
  { name: 'Mobile', width: 390, margin: 16, cols: 4, gutter: 16, content: 358 },
];

// ── Motion / z / misc ───────────────────────────────────────────────────────
export const DURATION = { fast: 150, base: 200, slow: 300 };
export const Z = { base: 0, sticky: 10, dropdown: 100, overlay: 1000, toast: 1100 };

export const CONTENT_W = 1280;
export const CONTENT_PAD = 80; // 1440 viewport → 1280 content
