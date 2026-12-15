// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Composite components: ScholarshipCard, Nav, Tabs, Pagination,
// Tables, Modal, Toast, Empty/Loading/Error states, progress, steppers, etc.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, ring, svg, type VNode, type Overrides } from '../core/vdom';
import type { ComponentDef } from '../core/components';
import { buttonDef, badgeDef, inputDef } from './base';

// ── Avatar ───────────────────────────────────────────────────────────────────

export function avatarDef(): ComponentDef {
  return {
    name: 'Avatar',
    description: 'Round monogram avatar. Variants: Size (SM 28, MD 36, LG 48, XL 64) × Tone.',
    axes: { Size: ['SM', 'MD', 'LG', 'XL'], Tone: ['Navy', 'Green', 'Neutral'] },
    props: [{ name: 'Initials', type: 'TEXT', default: 'سا' }],
    defaultProps: { Size: 'MD', Tone: 'Navy', Initials: 'سا' },
    renderVariant: (v, p) => {
      const d = { SM: 28, MD: 36, LG: 48, XL: 64 }[v.Size] ?? 36;
      const bg = v.Tone === 'Navy' ? 'navy/900' : v.Tone === 'Green' ? 'green/600' : 'bg-subtle';
      const fg = v.Tone === 'Neutral' ? 'text-2' : 'text-on-navy';
      return row({ name: 'Avatar', w: d, h: d, radius: 'full', bg, align: 'center', justify: 'center' }, [
        text(p.Initials ?? 'سا', { name: '#Initials', size: Math.round(d * 0.36), line: Math.round(d * 0.5), weight: 600, color: fg, script: 'ar' }),
      ]);
    },
  };
}

// ── Checkbox / Radio / Toggle / Chip ─────────────────────────────────────────

export function checkboxDef(): ComponentDef {
  return {
    name: 'Checkbox',
    description: 'Selection control. States: Off, On, Indeterminate, Disabled-Off, Disabled-On, Error.',
    axes: { State: ['Off', 'On', 'Indeterminate', 'Disabled-Off', 'Disabled-On', 'Error'] },
    props: [{ name: 'Label', type: 'TEXT', default: 'أوافق على شروط الاستخدام' }],
    defaultProps: { State: 'Off', Label: 'أوافق على شروط الاستخدام' },
    renderVariant: (v, p) => {
      const on = v.State === 'On' || v.State === 'Indeterminate' || v.State === 'Disabled-On';
      const dis = v.State.startsWith('Disabled');
      const err = v.State === 'Error';
      const boxBg = on ? (dis ? 'navy/200' : err ? 'error/600' : 'navy/900') : 'surface';
      return row({ name: 'Checkbox', gap: 8, align: 'center', w: 'hug', h: 'hug' }, [
        row({ name: 'Box', w: 18, h: 18, radius: 'xs', bg: boxBg, align: 'center', justify: 'center', border: on ? undefined : { color: err ? 'error/600' : dis ? 'border' : 'border-navy', w: 1.5 } },
          on ? [icon(v.State === 'Indeterminate' ? 'minus' : 'check', { name: '#Check', size: 12, color: dis ? 'text-disabled' : 'text-on-navy', stroke: 2.5 })] : []),
        text(p.Label ?? '', { name: '#Label', role: 'body-sm', color: dis ? 'text-disabled' : err ? 'error/700' : 'text' }),
      ]);
    },
  };
}

export function radioDef(): ComponentDef {
  return {
    name: 'Radio',
    description: 'Single choice. States: Off, On, Disabled, Disabled-On.',
    axes: { State: ['Off', 'On', 'Disabled', 'Disabled-On'] },
    props: [{ name: 'Label', type: 'TEXT', default: 'الخيار' }],
    defaultProps: { State: 'Off', Label: 'الخيار' },
    renderVariant: (v, p) => {
      const on = v.State === 'On' || v.State === 'Disabled-On';
      const dis = v.State.startsWith('Disabled');
      return row({ name: 'Radio', gap: 8, align: 'center', w: 'hug', h: 'hug' }, [
        row({ name: 'Circle', w: 18, h: 18, radius: 'full', bg: 'surface', align: 'center', justify: 'center', border: { color: on ? (dis ? 'navy/200' : 'navy/900') : dis ? 'border' : 'border-navy', w: on ? 5 : 1.5 } }, []),
        text(p.Label ?? '', { name: '#Label', role: 'body-sm', color: dis ? 'text-disabled' : 'text' }),
      ]);
    },
  };
}

export function toggleDef(): ComponentDef {
  return {
    name: 'Toggle',
    description: 'On/off switch.',
    axes: { State: ['Off', 'On', 'Disabled-Off', 'Disabled-On'] },
    renderVariant: (v) => {
      const on = v.State === 'On' || v.State === 'Disabled-On';
      const dis = v.State.startsWith('Disabled');
      return row({ name: 'Toggle', w: 40, h: 24, radius: 'full', bg: on ? (dis ? 'green/200' : 'green/600') : dis ? 'bg-subtle' : 'navy/200', align: 'center', justify: on ? 'end' : 'start', ps: 3, pe: 3 }, [
        box({ name: 'Thumb', w: 18, h: 18, circle: true, bg: 'surface', shadow: 'xs' }),
      ]);
    },
  };
}

export function chipDef(): ComponentDef {
  return {
    name: 'Chip',
    description: 'Filter chip / selectable tag. States: Default, Selected, Hover, Disabled. Optional trailing count or close icon.',
    axes: { State: ['Default', 'Selected', 'Hover', 'Disabled'] },
    props: [{ name: 'Label', type: 'TEXT', default: 'تركيا' }, { name: 'Trailing', type: 'BOOLEAN', default: 'false' }],
    defaultProps: { State: 'Default', Label: 'تركيا', Trailing: 'false' },
    renderVariant: (v, p) => {
      const sel = v.State === 'Selected';
      const dis = v.State === 'Disabled';
      const hov = v.State === 'Hover';
      const fg = sel ? 'navy/900' : dis ? 'text-disabled' : 'text';
      return row({
        name: 'Chip', gap: 6, w: 'hug', h: 32, ps: 12, pe: p.Trailing === 'true' ? 10 : 12, radius: 'full', align: 'center',
        bg: sel ? 'navy/50' : hov ? 'bg' : 'surface',
        border: { color: sel ? 'navy/900' : dis ? 'border' : 'border-strong', w: 1 },
      }, [
        p.Trailing === 'true' ? icon(sel ? 'x' : 'plus', { name: '#Trailing', size: 14, color: fg }) : frame({ name: '#Trailing', hidden: true, w: 0, h: 0 }),
        text(p.Label ?? '', { name: '#Label', role: 'label', color: fg, weight: sel ? 600 : 500 }),
      ]);
    },
  };
}

// ── Search bar ───────────────────────────────────────────────────────────────

export function searchBarDef(): ComponentDef {
  return {
    name: 'SearchBar',
    description: 'Global / page search with filter button. Variants: Size (LG hero, MD toolbar).',
    axes: { Size: ['LG', 'MD'], State: ['Default', 'Filled'] },
    props: [{ name: 'Placeholder', type: 'TEXT', default: 'ابحث باسم المنحة، الجامعة، أو الدولة' }, { name: 'Value', type: 'TEXT', default: '' }],
    defaultProps: { Size: 'LG', State: 'Default', Placeholder: 'ابحث باسم المنحة، الجامعة، أو الدولة', Value: '' },
    renderVariant: (v, p) => {
      const lg = v.Size === 'LG';
      const filled = v.State === 'Filled';
      return row({ name: 'SearchBar', w: 'fill', h: lg ? 56 : 44, gap: 8, align: 'center', ps: 16, pe: 8, radius: 'lg', bg: 'surface', shadow: lg ? 'md' : undefined, border: { color: lg ? 'border' : 'border-strong', w: 1 } }, [
        icon('search', { size: lg ? 22 : 18, color: 'text-muted' }),
        text(filled ? p.Value : p.Placeholder, { name: '#Placeholder', role: lg ? 'body-lg' : 'body', color: filled ? 'text' : 'text-muted', w: 'fill' }),
        lg ? inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: 'بحث', 'Trailing icon': 'false' }, undefined, { name: 'Search button' }) : icon('sliders-horizontal', { size: 18, color: 'text-2' }),
      ]);
    },
  };
}

// ── Scholarship card ──────────────────────────────────────────────────────────

export interface CardData {
  title: string; provider: string; country: string; university: string;
  levels: string; funding: string; deadline: string; status: string;
  match?: number; saved?: boolean;
}

export function scholarshipCardDef(): ComponentDef {
  return {
    name: 'ScholarshipCard',
    description: 'Core discovery card. Variants: Layout (Default, Horizontal, Compact) × State (Default, Hover, Saved) × Match (With, Without).',
    axes: {
      Layout: ['Default', 'Horizontal', 'Compact'],
      State: ['Default', 'Hover', 'Saved'],
      Match: ['With', 'Without'],
    },
    filter: (v) => !(v.Layout === 'Compact' && v.Match === 'Without'),
    props: [
      { name: 'Title', type: 'TEXT', default: 'منحة الحكومة التركية — Türkiye Bursları' },
      { name: 'Provider', type: 'TEXT', default: 'رئاسة الأتراك في الخارج والمجتمعات ذات الصلة' },
      { name: 'Country', type: 'TEXT', default: 'تركيا' },
      { name: 'University', type: 'TEXT', default: 'جامعة إسطنبول' },
      { name: 'Levels', type: 'TEXT', default: 'ماجستير، دكتوراه' },
      { name: 'Funding', type: 'TEXT', default: 'ممولة كليًا' },
      { name: 'Deadline', type: 'TEXT', default: '20 يناير 2027 · باقي 36 يومًا' },
      { name: 'Status', type: 'TEXT', default: 'Verified' },
      { name: 'MatchScore', type: 'TEXT', default: '94' },
    ],
    defaultProps: {
      Layout: 'Default', State: 'Default', Match: 'With',
      Title: 'منحة الحكومة التركية — Türkiye Bursları', Provider: 'رئاسة الأتراك في الخارج والمجتمعات ذات الصلة',
      Country: 'تركيا', University: 'جامعة إسطنبول', Levels: 'ماجستير، دكتوراه', Funding: 'ممولة كليًا',
      Deadline: '20 يناير 2027 · باقي 36 يومًا', Status: 'Verified', MatchScore: '94',
    },
    docLayout: 'col',
    renderVariant: (v, p) => {
      const hover = v.State === 'Hover';
      const saved = v.State === 'Saved';
      const withMatch = v.Match === 'With';
      const statusTone = p.Status === 'Pending' ? 'Pending' : p.Status === 'Expired' ? 'Expired' : 'Verified';
      const statusLabel = p.Status === 'Pending' ? 'قيد التحقق' : p.Status === 'Expired' ? 'منتهية' : 'موثّقة';

      const meta = (ico: string, label: string, value: string, grow = false) =>
        row({ name: 'Meta ' + label, gap: 8, align: 'center', w: grow ? 'fill' : 'hug', grow }, [
          icon(ico, { size: 16, color: 'text-muted' }),
          col({ gap: 0, w: 'hug', h: 'hug' }, [
            text(label, { role: 'meta', color: 'text-muted', size: 11, line: 16 }),
            text(value, { role: 'label', color: 'text', weight: 500, size: 13, line: 20 }),
          ]),
        ]);

      if (v.Layout === 'Compact') {
        return row({ name: 'ScholarshipCard', gap: 16, w: 'fill', h: 'hug', p: 16, radius: 'lg', bg: 'surface', border: { color: hover ? 'border-navy' : 'border', w: 1 }, shadow: hover ? 'sm' : undefined, align: 'center' }, [
          col({ w: 56, h: 56, radius: 'md', bg: 'green/50', align: 'center', justify: 'center', gap: 2 }, [
            text(p.MatchScore ?? '94', { role: 'kpi-sm', color: 'green/700', size: 20, line: 24 }),
            text('توافق', { role: 'meta', color: 'green/700', size: 10, line: 14 }),
          ]),
          col({ gap: 4, w: 'fill', grow: true }, [
            text(p.Title, { name: '#Title', role: 'h5', color: 'text', truncate: true }),
            text(`${p.Country} · ${p.University} · ${p.Funding}`, { name: 'Meta line', role: 'body-sm', color: 'text-2', truncate: true }),
          ]),
          col({ gap: 4, align: 'end', w: 'hug', h: 'hug' }, [
            text(p.Deadline, { name: '#Deadline', role: 'label-sm', color: 'warning/700' }),
            inst('Badge', { Tone: statusTone, Size: 'SM', Label: statusLabel, Dot: 'false' }),
          ]),
        ]);
      }

      if (v.Layout === 'Horizontal') {
        return row({ name: 'ScholarshipCard', gap: 16, w: 'fill', h: 'hug', p: 16, radius: 'lg', bg: 'surface', border: { color: hover ? 'border-navy' : 'border', w: 1 }, shadow: hover ? 'sm' : undefined, align: 'start' }, [
          col({ w: 64, h: 64, radius: 'md', bg: 'green/50', align: 'center', justify: 'center', gap: 0 }, [
            text(p.MatchScore ?? '94', { role: 'kpi-sm', color: 'green/700', size: 22, line: 26 }),
            text('%', { role: 'meta', color: 'green/700', size: 11, line: 12 }),
          ]),
          col({ gap: 8, w: 'fill', grow: true }, [
            row({ gap: 8, align: 'center', w: 'fill' }, [
              text(p.Title, { name: '#Title', role: 'h5', color: 'text', w: 'fill', grow: true, truncate: true }),
              inst('Badge', { Tone: statusTone, Size: 'SM', Label: statusLabel, Dot: 'false' }),
            ]),
            text(p.Provider, { name: '#Provider', role: 'body-sm', color: 'text-2', truncate: true }),
            row({ gap: 16, align: 'center', w: 'fill', wrap: true }, [
              meta('map-pin', 'الدولة', p.Country),
              meta('building', 'الجامعة', p.University),
              meta('graduation-cap', 'المستوى', p.Levels),
              meta('wallet', 'التمويل', p.Funding),
            ]),
            row({ gap: 12, align: 'center', w: 'fill', justify: 'between' }, [
              row({ gap: 6, align: 'center' }, [icon('calendar-clock', { size: 14, color: 'warning/700' }), text(p.Deadline, { name: '#Deadline', role: 'label-sm', color: 'warning/700' })]),
              row({ gap: 8, align: 'center' }, [
                icon(saved ? 'bookmark-check' : 'bookmark', { name: 'Save icon', size: 18, color: saved ? 'green/700' : 'text-2' }),
                inst('Button', { Variant: 'Secondary', Size: 'SM', State: 'Default', Label: 'عرض التفاصيل', 'Trailing icon': 'false' }),
              ]),
            ]),
          ]),
        ]);
      }

      // Default (grid card)
      return col({ name: 'ScholarshipCard', gap: 14, w: 'fill', h: 'hug', p: 20, radius: 'lg', bg: 'surface', border: { color: hover ? 'border-navy' : 'border', w: 1 }, shadow: hover ? 'md' : 'xs' }, [
        row({ w: 'fill', gap: 8, align: 'start', justify: 'between' }, [
          row({ gap: 6, align: 'center', w: 'hug', h: 'hug' }, [
            inst('Badge', { Tone: statusTone, Size: 'SM', Label: statusLabel, Dot: 'false' }),
            inst('Badge', { Tone: 'Navy', Size: 'SM', Label: p.Country, Dot: 'false' }),
          ]),
          row({ w: 32, h: 32, radius: 'full', bg: saved ? 'green/50' : 'bg', align: 'center', justify: 'center' }, [
            icon(saved ? 'bookmark-check' : 'bookmark', { name: 'Save icon', size: 16, color: saved ? 'green/700' : 'text-2' }),
          ]),
        ]),
        col({ gap: 6, w: 'fill' }, [
          text(p.Title, { name: '#Title', role: 'h3', color: 'text' }),
          text(p.Provider, { name: '#Provider', role: 'body-sm', color: 'text-2' }),
        ]),
        row({ gap: 8, align: 'center', w: 'fill', wrap: true }, [
          pillTag('graduation-cap', p.Levels),
          pillTag('wallet', p.Funding),
        ]),
        row({ gap: 8, align: 'center', w: 'fill', wrap: true }, [
          pillTag('map-pin', p.Country),
          pillTag('building', p.University),
        ]),
        box({ w: 'fill', h: 1, bg: 'border' }),
        row({ gap: 8, align: 'center', w: 'fill', justify: 'between' }, [
          row({ gap: 6, align: 'center' }, [
            icon('calendar-clock', { size: 15, color: 'warning/600' }),
            text(p.Deadline, { name: '#Deadline', role: 'label-sm', color: 'text-2' }),
          ]),
          withMatch ? matchPill(p.MatchScore ?? '94') : frame({ w: 0, h: 0, hidden: true }),
        ]),
      ]);
    },
  };
}

const pillTag = (ico: string, label: string) =>
  row({ gap: 5, align: 'center', h: 26, ps: 8, pe: 8, radius: 'sm', bg: 'bg-subtle', w: 'hug' }, [
    icon(ico, { size: 13, color: 'text-muted' }),
    text(label, { role: 'meta', color: 'text-2', size: 12, line: 16, weight: 500 }),
  ]);

const matchPill = (match: string) =>
  row({ gap: 4, align: 'center', h: 26, ps: 8, pe: 8, radius: 'full', bg: 'green/50', w: 'hug' }, [
    icon('sparkles', { size: 13, color: 'green/700' }),
    text(`${match}% توافق`, { role: 'label-sm', color: 'green/700', weight: 600, size: 12 }),
  ]);

// ── Stat / KPI card ──────────────────────────────────────────────────────────

export function statDef(): ComponentDef {
  return {
    name: 'Stat',
    description: 'KPI summary tile. Variants: Tone (Default, Navy, Green, Warning, Danger) × Trend (None, Up, Down).',
    axes: { Tone: ['Default', 'Navy', 'Green', 'Warning', 'Danger'], Trend: ['None', 'Up', 'Down'] },
    props: [
      { name: 'Label', type: 'TEXT', default: 'منح موثّقة' },
      { name: 'Value', type: 'TEXT', default: '1,284' },
      { name: 'Note', type: 'TEXT', default: 'آخر تحديث: اليوم' },
      { name: 'Delta', type: 'TEXT', default: '4.2%' },
    ],
    defaultProps: { Tone: 'Default', Trend: 'None', Label: 'منح موثّقة', Value: '1,284', Note: 'آخر تحديث: اليوم', Delta: '4.2%' },
    renderVariant: (v, p) => {
      const tone = v.Tone;
      const dark = tone === 'Navy' || tone === 'Green' || tone === 'Danger';
      const bg = tone === 'Default' ? 'surface' : tone === 'Navy' ? 'navy/900' : tone === 'Green' ? 'green/600' : tone === 'Warning' ? 'warning/50' : 'error/50';
      const fg = tone === 'Default' ? 'text' : dark ? 'text-on-navy' : tone === 'Warning' ? 'warning/700' : 'error/700';
      const sub = tone === 'Default' ? 'text-muted' : dark ? 'text-on-navy-2' : fg;
      return col({ name: 'Stat', gap: 6, w: 'fill', h: 'hug', p: 20, radius: 'lg', bg, border: tone === 'Default' || tone === 'Warning' || tone === 'Danger' ? { color: tone === 'Default' ? 'border' : tone === 'Warning' ? 'warning/border' : 'error/border', w: 1 } : undefined }, [
        text(p.Label, { name: '#Label', role: 'label', color: sub, weight: 500 }),
        row({ gap: 8, align: 'end', w: 'fill' }, [
          text(p.Value, { name: '#Value', role: 'kpi', color: fg, w: 'fill' }),
          v.Trend !== 'None' ? row({ gap: 3, align: 'center', h: 26, ps: 6, pe: 6, radius: 'sm', bg: dark ? { token: 'surface', a: 0.15 } : 'surface' }, [
            icon(v.Trend === 'Up' ? 'trending-up' : 'trending-down', { size: 14, color: dark ? 'text-on-navy' : v.Trend === 'Up' ? 'green/700' : 'error/700' }),
            text(p.Delta ?? '', { name: '#Delta', role: 'label-sm', color: dark ? 'text-on-navy' : v.Trend === 'Up' ? 'green/700' : 'error/700', weight: 600 }),
          ]) : frame({ hidden: true, w: 0, h: 0 }),
        ]),
        text(p.Note, { name: '#Note', role: 'meta', color: sub }),
      ]);
    },
  };
}

// ── Section heading ──────────────────────────────────────────────────────────

export function sectionHeadingDef(): ComponentDef {
  return {
    name: 'SectionHeading',
    description: 'Section header with eyebrow, title, optional description and trailing action.',
    axes: { Align: ['Start', 'Center'], Size: ['LG', 'MD'] },
    props: [
      { name: 'Eyebrow', type: 'TEXT', default: 'المنح المميزة' },
      { name: 'Title', type: 'TEXT', default: 'فرص مختارة تنتظرك' },
      { name: 'Description', type: 'TEXT', default: '' },
      { name: 'Action', type: 'TEXT', default: '' },
    ],
    defaultProps: { Align: 'Start', Size: 'LG', Eyebrow: 'المنح المميزة', Title: 'فرص مختارة تنتظرك', Description: '', Action: '' },
    renderVariant: (v, p) => {
      const center = v.Align === 'Center';
      const lg = v.Size === 'LG';
      return col({ name: 'SectionHeading', gap: 8, w: 'fill', h: 'hug', align: center ? 'center' : 'start' }, [
        p.Eyebrow ? row({ gap: 8, align: 'center' }, [
          box({ w: 18, h: 2, bg: 'green/600' }),
          text(p.Eyebrow, { name: '#Eyebrow', role: 'label', color: 'green/700', weight: 600, align: center ? 'center' : 'start' }),
        ]) : frame({ hidden: true, w: 0, h: 0 }),
        row({ gap: 16, w: 'fill', align: 'end', justify: center ? 'center' : 'between', wrap: true }, [
          col({ gap: 6, w: center ? 'fill' : 'hug', h: 'hug', align: center ? 'center' : 'start' }, [
            text(p.Title, { name: '#Title', role: lg ? 'display-md' : 'h2', color: 'navy/900', align: center ? 'center' : 'start', w: center ? 'fill' : undefined }),
            p.Description ? text(p.Description, { name: '#Description', role: 'body-lg', color: 'text-2', align: center ? 'center' : 'start', w: center ? 'fill' : undefined }) : frame({ hidden: true, w: 0, h: 0 }),
          ]),
          p.Action ? row({ gap: 6, align: 'center', on: { click: {} } }, [
            text(p.Action, { name: '#Action', role: 'label', color: 'navy/900', weight: 600 }),
            icon('arrow-left', { size: 16, color: 'navy/900' }),
          ]) : frame({ hidden: true, w: 0, h: 0 }),
        ]),
      ]);
    },
  };
}

// ── Empty / Loading / Error states ──────────────────────────────────────────

export function emptyStateDef(): ComponentDef {
  return {
    name: 'EmptyState',
    description: 'Meaningful empty state with icon, guidance and optional action.',
    axes: { Tone: ['Neutral', 'Error', 'Search'] },
    props: [
      { name: 'Icon', type: 'TEXT', default: 'bookmark' },
      { name: 'Title', type: 'TEXT', default: 'لم تحفظ أي منحة بعد' },
      { name: 'Description', type: 'TEXT', default: 'اضغط أيقونة الحفظ على أي منحة لتظهر هنا وتتابع موعدها النهائي.' },
      { name: 'Action', type: 'TEXT', default: 'استكشف المنح' },
    ],
    defaultProps: { Tone: 'Neutral', Icon: 'bookmark', Title: 'لم تحفظ أي منحة بعد', Description: 'اضغط أيقونة الحفظ على أي منحة لتظهر هنا وتتابع موعدها النهائي.', Action: 'استكشف المنح' },
    renderVariant: (v, p) => {
      const err = v.Tone === 'Error';
      const search = v.Tone === 'Search';
      const icoName = err ? 'alert-triangle' : search ? 'search-x' : (p.Icon || 'bookmark');
      return col({ name: 'EmptyState', gap: 12, w: 'fill', h: 'hug', p: 40, radius: 'lg', bg: err ? 'error/50' : 'surface', border: { color: err ? 'error/border' : 'border', w: 1 }, align: 'center', justify: 'center' }, [
        row({ w: 56, h: 56, radius: 'full', bg: err ? 'surface' : 'bg-subtle', align: 'center', justify: 'center' }, [
          icon(icoName, { size: 24, color: err ? 'error/600' : 'text-2' }),
        ]),
        text(p.Title, { name: '#Title', role: 'h4', color: err ? 'error/700' : 'text', align: 'center' }),
        text(p.Description, { name: '#Description', role: 'body', color: 'text-2', align: 'center', w: 360 }),
        p.Action ? inst('Button', { Variant: err ? 'Danger-soft' : 'Secondary', Size: 'MD', State: 'Default', Label: p.Action, 'Trailing icon': 'false' }, undefined, { name: '#Action' }) : frame({ name: '#Action', hidden: true, w: 0, h: 0 }),
      ]);
    },
  };
}

export function toastDef(): ComponentDef {
  return {
    name: 'Toast',
    description: 'Transient feedback. Variants: Tone (Success, Info, Warning, Error).',
    axes: { Tone: ['Success', 'Info', 'Warning', 'Error'] },
    props: [{ name: 'Title', type: 'TEXT', default: 'تم حفظ المنحة' }, { name: 'Message', type: 'TEXT', default: 'ستجدها في صفحة المنح المحفوظة.' }],
    defaultProps: { Tone: 'Success', Title: 'تم حفظ المنحة', Message: 'ستجدها في صفحة المنح المحفوظة.' },
    renderVariant: (v, p) => {
      const t = {
        Success: { ico: 'circle-check', fg: 'green/700', bg: 'surface', border: 'green/200' },
        Info: { ico: 'info', fg: 'info/700', bg: 'surface', border: 'info/border' },
        Warning: { ico: 'alert-triangle', fg: 'warning/700', bg: 'surface', border: 'warning/border' },
        Error: { ico: 'circle-x', fg: 'error/700', bg: 'surface', border: 'error/border' },
      }[v.Tone]!;
      return row({ name: 'Toast', gap: 12, w: 380, h: 'hug', p: 14, radius: 'lg', bg: t.bg, border: { color: t.border, w: 1 }, shadow: 'lg', align: 'start' }, [
        icon(t.ico, { size: 20, color: t.fg }),
        col({ gap: 2, w: 'fill', grow: true }, [
          text(p.Title, { name: '#Title', role: 'label', color: 'text', weight: 600 }),
          text(p.Message, { name: '#Message', role: 'body-sm', color: 'text-2' }),
        ]),
        icon('x', { size: 16, color: 'text-muted' }),
      ]);
    },
  };
}

export function alertDef(): ComponentDef {
  return {
    name: 'Alert',
    description: 'Inline contextual message. Variants: Tone (Info, Success, Warning, Error).',
    axes: { Tone: ['Info', 'Success', 'Warning', 'Error'] },
    props: [{ name: 'Title', type: 'TEXT', default: 'نسبة التوافق مؤشر إرشادي' }, { name: 'Message', type: 'TEXT', default: 'القبول النهائي يعود للجهة المانحة.' }],
    defaultProps: { Tone: 'Info', Title: 'نسبة التوافق مؤشر إرشادي', Message: 'القبول النهائي يعود للجهة المانحة.' },
    renderVariant: (v, p) => {
      const t = {
        Info: { ico: 'info', fg: 'info/700', bg: 'info/50', border: 'info/border' },
        Success: { ico: 'circle-check', fg: 'green/700', bg: 'green/50', border: 'green/200' },
        Warning: { ico: 'alert-triangle', fg: 'warning/700', bg: 'warning/50', border: 'warning/border' },
        Error: { ico: 'circle-x', fg: 'error/700', bg: 'error/50', border: 'error/border' },
      }[v.Tone]!;
      return row({ name: 'Alert', gap: 10, w: 'fill', h: 'hug', p: 12, radius: 'md', bg: t.bg, border: { color: t.border, w: 1 }, align: 'start' }, [
        icon(t.ico, { size: 18, color: t.fg }),
        col({ gap: 2, w: 'fill', grow: true }, [
          p.Title ? text(p.Title, { name: '#Title', role: 'label', color: t.fg, weight: 600 }) : frame({ hidden: true, w: 0, h: 0 }),
          text(p.Message, { name: '#Message', role: 'body-sm', color: t.fg }),
        ]),
      ]);
    },
  };
}

// ── Tabs / Pagination / Breadcrumb ──────────────────────────────────────────

export function tabsDef(): ComponentDef {
  return {
    name: 'Tabs',
    description: 'Underline tabs. Variant (Primary | Pill).',
    axes: { Variant: ['Underline', 'Pill'] },
    props: [{ name: 'Tab 1', type: 'TEXT', default: 'نظرة عامة' }, { name: 'Tab 2', type: 'TEXT', default: 'التمويل والشروط' }, { name: 'Tab 3', type: 'TEXT', default: 'المستندات' }, { name: 'Tab 4', type: 'TEXT', default: 'الأسئلة' }],
    defaultProps: { Variant: 'Underline', 'Tab 1': 'نظرة عامة', 'Tab 2': 'التمويل والشروط', 'Tab 3': 'المستندات', 'Tab 4': 'الأسئلة' },
    renderVariant: (v, p) => {
      const tabs = [p['Tab 1'], p['Tab 2'], p['Tab 3'], p['Tab 4']].filter(Boolean);
      if (v.Variant === 'Pill') {
        return row({ name: 'Tabs', gap: 6, w: 'fill', h: 'hug', p: 4, radius: 'lg', bg: 'bg-subtle', align: 'center' },
          tabs.map((t, i) => row({ name: 'Tab ' + (i + 1), w: 132, h: 36, radius: 'md', bg: i === 0 ? 'surface' : undefined, shadow: i === 0 ? 'xs' : undefined, align: 'center', justify: 'center' }, [
            text(t, { role: 'label', color: i === 0 ? 'navy/900' : 'text-2', weight: i === 0 ? 600 : 500, truncate: true }),
          ])) as any);
      }
      return row({ name: 'Tabs', gap: 24, w: 'hug', h: 'hug', border: { color: 'border', w: 1, side: 'bottom' } },
        tabs.map((t, i) => col({ name: 'Tab ' + (i + 1), gap: 0, w: 'hug', h: 'hug', align: 'center' }, [
          text(t, { role: 'label', color: i === 0 ? 'navy/900' : 'text-2', weight: i === 0 ? 600 : 500 }),
          box({ w: 'fill', h: 2, bg: i === 0 ? 'navy/900' : { token: 'surface', a: 0 } }),
        ])) as any);
    },
  };
}

export function paginationDef(): ComponentDef {
  return {
    name: 'Pagination',
    description: 'Page navigation for tables and lists. Shows range summary, page numbers, prev/next.',
    axes: { Size: ['MD', 'SM'] },
    props: [{ name: 'Range', type: 'TEXT', default: 'عرض 1–10 من 1,284 منحة' }, { name: 'Pages', type: 'TEXT', default: '1,2,3,…,129' }],
    defaultProps: { Size: 'MD', Range: 'عرض 1–10 من 1,284 منحة', Pages: '1,2,3,…,129' },
    renderVariant: (v, p) => {
      const sm = v.Size === 'SM';
      const num = (n: string, active = false) => row({ w: sm ? 30 : 34, h: sm ? 30 : 34, radius: 'md', bg: active ? 'navy/900' : 'surface', border: active ? undefined : { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [
        text(n, { role: 'label-sm', color: active ? 'text-on-navy' : 'text', weight: active ? 600 : 500, script: 'en' }),
      ]);
      return row({ name: 'Pagination', gap: 12, w: 'fill', align: 'center', justify: 'between' }, [
        text(p.Range, { name: '#Range', role: 'body-sm', color: 'text-2' }),
        row({ gap: 6, align: 'center' }, [
          row({ w: sm ? 30 : 34, h: sm ? 30 : 34, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('chevron-right', { size: 16, color: 'text-muted' })]),
          num('1', true), num('2'), num('3'),
          text('…', { role: 'label-sm', color: 'text-muted', script: 'en' }),
          num('129'),
          row({ w: sm ? 30 : 34, h: sm ? 30 : 34, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center', justify: 'center' }, [icon('chevron-left', { size: 16, color: 'text-2' })]),
        ]),
      ]);
    },
  };
}

export function breadcrumbDef(): ComponentDef {
  return {
    name: 'Breadcrumb',
    description: 'Hierarchical location trail.',
    props: [{ name: 'Item 1', type: 'TEXT', default: 'الرئيسية' }, { name: 'Item 2', type: 'TEXT', default: 'المنح' }, { name: 'Current', type: 'TEXT', default: 'منحة الحكومة التركية' }],
    defaultProps: { 'Item 1': 'الرئيسية', 'Item 2': 'المنح', 'Current': 'منحة الحكومة التركية' },
    render: (p) => row({ name: 'Breadcrumb', gap: 6, w: 'fill', align: 'center' }, [
      text(p['Item 1'], { role: 'meta', color: 'text-muted' }),
      icon('chevron-left', { size: 14, color: 'text-disabled' }),
      text(p['Item 2'], { role: 'meta', color: 'text-muted' }),
      icon('chevron-left', { size: 14, color: 'text-disabled' }),
      text(p.Current, { name: '#Current', role: 'meta', color: 'text', weight: 500 }),
    ]),
  };
}

// ── Modal ────────────────────────────────────────────────────────────────────

export function modalDef(): ComponentDef {
  return {
    name: 'Modal',
    description: 'Dialog shell. Variants: Size (SM 420, MD 560, LG 720). Slot content shown in body.',
    axes: { Size: ['SM', 'MD', 'LG'] },
    props: [{ name: 'Title', type: 'TEXT', default: 'تأكيد نشر المنحة' }, { name: 'Subtitle', type: 'TEXT', default: 'راجع البيانات قبل النشر' }, { name: 'Primary', type: 'TEXT', default: 'نشر المنحة' }, { name: 'Secondary', type: 'TEXT', default: 'إلغاء' }],
    defaultProps: { Size: 'MD', Title: 'تأكيد نشر المنحة', Subtitle: 'راجع البيانات قبل النشر', Primary: 'نشر المنحة', Secondary: 'إلغاء' },
    renderVariant: (v, p) => {
      const w = { SM: 420, MD: 560, LG: 720 }[v.Size] ?? 560;
      return col({ name: 'Modal', w, h: 'hug', radius: 'xl', bg: 'surface', shadow: 'xl', clip: true }, [
        row({ w: 'fill', gap: 12, p: 24, pb: 16, align: 'start', justify: 'between' }, [
          col({ gap: 4, w: 'fill', grow: true }, [
            text(p.Title, { name: '#Title', role: 'h3', color: 'navy/900' }),
            text(p.Subtitle, { name: '#Subtitle', role: 'body-sm', color: 'text-2' }),
          ]),
          icon('x', { size: 20, color: 'text-muted' }),
        ]),
        box({ w: 'fill', h: 1, bg: 'border' }),
        col({ name: 'Body', w: 'fill', gap: 12, p: 24, h: 'hug' }, [
          col({ gap: 6, w: 'fill' }, [
            text('ملخص المنحة', { role: 'label', color: 'text', weight: 600 }),
            text('سيتم نشر منحة «منحة الحكومة التركية — Türkiye Bursları» وتظهر للطلاب ضمن المنح الموثّقة فورًا.', { role: 'body-sm', color: 'text-2' }),
          ]),
        ]),
        row({ w: 'fill', gap: 10, p: 24, pt: 16, bg: 'surface-2', justify: 'end', align: 'center', border: { color: 'border', w: 1, side: 'top' } }, [
          inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: p.Secondary, 'Trailing icon': 'false' }),
          inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: p.Primary, 'Trailing icon': 'false' }),
        ]),
      ]);
    },
  };
}

// ── Progress ─────────────────────────────────────────────────────────────────

export function progressDef(): ComponentDef {
  return {
    name: 'ProgressBar',
    description: 'Linear progress / profile completion.',
    axes: { Tone: ['Green', 'Navy', 'Warning'] },
    props: [{ name: 'Value', type: 'TEXT', default: '68' }, { name: 'Label', type: 'TEXT', default: 'اكتمال الملف الأكاديمي' }],
    defaultProps: { Tone: 'Green', Value: '68', Label: 'اكتمال الملف الأكاديمي' },
    renderVariant: (v, p) => {
      const val = Math.max(0, Math.min(100, Number(p.Value) || 0));
      const c = v.Tone === 'Green' ? 'green/600' : v.Tone === 'Warning' ? 'warning/600' : 'navy/900';
      return col({ name: 'ProgressBar', gap: 8, w: 'fill', h: 'hug' }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          text(p.Label, { name: '#Label', role: 'label-sm', color: 'text-2' }),
          text(`${p.Value}%`, { name: '#Value', role: 'label-sm', color: 'text', weight: 600, script: 'en' }),
        ]),
        row({ name: 'Track', w: 'fill', h: 8, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [
          box({ name: 'Fill', w: 1, h: 8, radius: 'full', bg: c, growRatio: Math.max(val, 0.01) }),
          box({ name: 'Rest', w: 1, h: 8, bg: 'navy/100', growRatio: Math.max(100 - val, 0.01) }),
        ]),
      ]);
    },
  };
}
