// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Data display components: table rows, select/dropdown, eligibility
// breakdown, document checklist row, timeline, KPI tile, filter group, tip.
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, text, icon, box, inst, spacer, ring, divider, type VNode } from '../core/vdom';
import type { ComponentDef } from '../core/components';

// ── Dropdown (trigger + menu) ─────────────────────────────────────────────────

export function dropdownDef(): ComponentDef {
  return {
    name: 'Dropdown',
    description: 'Select menu. Variants: State (Closed, Open).',
    axes: { State: ['Closed', 'Open'] },
    props: [{ name: 'Label', type: 'TEXT', default: 'ترتيب النتائج' }, { name: 'Value', type: 'TEXT', default: 'الأكثر توافقًا' }],
    defaultProps: { State: 'Closed', Label: 'ترتيب النتائج', Value: 'الأكثر توافقًا' },
    renderVariant: (v, p) => {
      const open = v.State === 'Open';
      const item = (label: string, active = false) => row({ w: 'fill', h: 36, ps: 12, pe: 12, radius: 'sm', bg: active ? 'navy/50' : undefined, gap: 8, align: 'center' }, [
        text(label, { role: 'body-sm', color: active ? 'navy/900' : 'text', weight: active ? 600 : 400, w: 'fill', grow: true }),
        active ? icon('check', { size: 14, color: 'navy/900' }) : frame({ hidden: true, w: 0, h: 0 }),
      ]);
      return col({ name: 'Dropdown', w: 240, h: 'hug', gap: 6 }, [
        row({ w: 'fill', h: 40, ps: 12, pe: 12, radius: 'md', bg: 'surface', border: { color: open ? 'focus' : 'border-strong', w: open ? 2 : 1 }, align: 'center', justify: 'between', gap: 8 }, [
          text(p.Value, { name: '#Value', role: 'body-sm', color: 'text', weight: 500, w: 'fill', grow: true, truncate: true }),
          icon('chevron-down', { size: 16, color: 'text-muted' }),
        ]),
        open ? col({ name: 'Menu', w: 'fill', h: 'hug', p: 6, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 }, shadow: 'lg', gap: 2 }, [
          text('ترتيب حسب', { role: 'meta', color: 'text-muted', pad: 0 }),
          item(p.Label, false),
          item('الأكثر توافقًا', true),
          item('الموعد النهائي (الأقرب)', false),
          item('أحدث إضافة', false),
          item('التمويل الأعلى', false),
        ]) : frame({ hidden: true, w: 0, h: 0 }),
      ]);
    },
  };
}

// ── Select field (label + closed dropdown) ──────────────────────────────────

export function selectFieldDef(): ComponentDef {
  return {
    name: 'SelectField',
    description: 'Form select with label, value and helper. States: Default, Focus, Error, Disabled.',
    axes: { State: ['Default', 'Focus', 'Error', 'Disabled'] },
    props: [{ name: 'Label', type: 'TEXT', default: 'الدولة المفضلة' }, { name: 'Value', type: 'TEXT', default: 'تركيا' }, { name: 'Helper', type: 'TEXT', default: '' }],
    defaultProps: { State: 'Default', Label: 'الدولة المفضلة', Value: 'تركيا', Helper: '' },
    renderVariant: (v, p) => {
      const focus = v.State === 'Focus', err = v.State === 'Error', dis = v.State === 'Disabled';
      return col({ name: 'SelectField', gap: 6, w: 'fill', h: 'hug' }, [
        text(p.Label, { name: '#Label', role: 'label', color: dis ? 'text-disabled' : 'text', weight: 500 }),
        row({ w: 'fill', h: 44, ps: 12, pe: 12, radius: 'md', bg: dis ? 'surface-3' : 'surface', border: { color: err ? 'error/600' : focus ? 'focus' : 'border-strong', w: focus ? 2 : 1 }, align: 'center', justify: 'between', gap: 8 }, [
          text(p.Value, { name: '#Value', role: 'body', color: dis ? 'text-disabled' : 'text', w: 'fill', grow: true, truncate: true }),
          icon('chevron-down', { size: 16, color: dis ? 'text-disabled' : 'text-muted' }),
        ]),
        p.Helper ? text(p.Helper, { name: '#Helper', role: 'meta', color: err ? 'error/600' : 'text-muted' }) : frame({ name: '#Helper', hidden: true, w: 0, h: 0 }),
      ]);
    },
  };
}

// ── Textarea ─────────────────────────────────────────────────────────────────

export function textareaDef(): ComponentDef {
  return {
    name: 'Textarea',
    description: 'Multi-line input with counter. States: Default, Focus, Error, Filled.',
    axes: { State: ['Default', 'Focus', 'Error', 'Filled'] },
    props: [{ name: 'Label', type: 'TEXT', default: 'نبذة مختصرة عن أهدافك' }, { name: 'Placeholder', type: 'TEXT', default: 'اكتب لماذا تريد دراسة هذا التخصص…' }, { name: 'Counter', type: 'TEXT', default: '0 / 300' }],
    defaultProps: { State: 'Default', Label: 'نبذة مختصرة عن أهدافك', Placeholder: 'اكتب لماذا تريد دراسة هذا التخصص…', Counter: '0 / 300' },
    renderVariant: (v, p) => {
      const focus = v.State === 'Focus', err = v.State === 'Error';
      return col({ name: 'Textarea', gap: 6, w: 'fill', h: 'hug' }, [
        text(p.Label, { name: '#Label', role: 'label', color: 'text', weight: 500 }),
        col({ w: 'fill', h: 112, ps: 12, pe: 12, pt: 10, pb: 10, radius: 'md', bg: 'surface', border: { color: err ? 'error/600' : focus ? 'focus' : 'border-strong', w: focus ? 2 : 1 }, justify: 'between', gap: 4 }, [
          text(p.Placeholder, { name: '#Placeholder', role: 'body', color: 'text-muted', w: 'fill' }),
          row({ w: 'fill', justify: 'end' }, [text(p.Counter, { name: '#Counter', role: 'meta', color: err ? 'error/600' : 'text-muted', script: 'en' })]),
        ]),
        err ? text('الحد الأدنى 50 حرفًا', { name: '#Helper', role: 'meta', color: 'error/600' }) : frame({ name: '#Helper', hidden: true, w: 0, h: 0 }),
      ]);
    },
  };
}

// ── Table row (admin) ────────────────────────────────────────────────────────

export function tableDef(): ComponentDef {
  return {
    name: 'TableRow',
    description: 'Admin data-table row. Variants: State (Default, Hover, Selected, Checked) × Status (Verified, Pending, Expired).',
    axes: { State: ['Default', 'Hover', 'Selected'], Status: ['Verified', 'Pending', 'Expired'] },
    props: [
      { name: 'ID', type: 'TEXT', default: 'MAS-1042' },
      { name: 'Title', type: 'TEXT', default: 'منحة الحكومة التركية — Türkiye Bursları' },
      { name: 'Provider', type: 'TEXT', default: 'رئاسة الأتراك في الخارج' },
      { name: 'Country', type: 'TEXT', default: 'تركيا' },
      { name: 'Level', type: 'TEXT', default: 'ماجستير، دكتوراه' },
      { name: 'Funding', type: 'TEXT', default: 'ممولة كليًا' },
      { name: 'Deadline', type: 'TEXT', default: '20 يناير 2027' },
      { name: 'Updated', type: 'TEXT', default: 'اليوم، 10:24' },
    ],
    defaultProps: {
      State: 'Default', Status: 'Verified', ID: 'MAS-1042', Title: 'منحة الحكومة التركية — Türkiye Bursları',
      Provider: 'رئاسة الأتراك في الخارج', Country: 'تركيا', Level: 'ماجستير، دكتوراه', Funding: 'ممولة كليًا',
      Deadline: '20 يناير 2027', Updated: 'اليوم، 10:24',
    },
    renderVariant: (v, p) => {
      const hover = v.State === 'Hover', sel = v.State === 'Selected';
      const stTone = v.Status === 'Pending' ? 'Pending' : v.Status === 'Expired' ? 'Expired' : 'Verified';
      const stLabel = v.Status === 'Pending' ? 'قيد التحقق' : v.Status === 'Expired' ? 'منتهية' : 'موثّقة';
      const cell = (w: number, grow: boolean, content: VNode) => col({ w: grow ? 'fill' : w, h: 'hug', justify: 'center', grow, gap: 0 }, [content]);
      return row({ name: 'TableRow', w: 'fill', h: 60, ps: 16, pe: 16, gap: 12, align: 'center', bg: sel ? 'navy/50' : hover ? 'bg' : 'surface', border: { color: 'border', w: 1, side: 'bottom' } }, [
        row({ w: 18, h: 18, radius: 'xs', bg: sel ? 'navy/900' : 'surface', border: sel ? undefined : { color: 'border-navy', w: 1.5 }, align: 'center', justify: 'center' }, sel ? [icon('check', { size: 12, color: 'text-on-navy', stroke: 2.5 })] : []),
        cell(300, true, col({ gap: 1, w: 'fill' }, [
          text(p.Title, { name: '#Title', role: 'label', color: 'text', weight: 600, size: 13, line: 18, truncate: true }),
          row({ gap: 6, align: 'center' }, [
            text(p.ID, { name: '#ID', role: 'meta', color: 'text-muted', script: 'en', size: 11, line: 14 }),
            text('·', { role: 'meta', color: 'text-disabled', size: 11, line: 14 }),
            text(p.Provider, { name: '#Provider', role: 'meta', color: 'text-muted', size: 11, line: 14, truncate: true, w: 'fill', grow: true }),
          ]),
        ])),
        cell(88, false, text(p.Country, { name: '#Country', role: 'body-sm', color: 'text', truncate: true })),
        cell(110, false, text(p.Level, { name: '#Level', role: 'body-sm', color: 'text', truncate: true })),
        cell(80, false, text(p.Funding, { name: '#Funding', role: 'body-sm', color: 'text', truncate: true })),
        cell(96, false, text(p.Deadline, { name: '#Deadline', role: 'num', color: 'text', size: 12, line: 18, weight: 500 })),
        cell(86, false, inst('Badge', { Tone: stTone, Size: 'SM', Label: stLabel, Dot: 'false' })),
        cell(88, false, text(p.Updated, { name: '#Updated', role: 'meta', color: 'text-muted', size: 12, line: 16 })),
        row({ w: 64, gap: 2, align: 'center', justify: 'end' }, [
          row({ w: 28, h: 28, radius: 'sm', align: 'center', justify: 'center' }, [icon('square-pen', { size: 15, color: 'text-2' })]),
          row({ w: 28, h: 28, radius: 'sm', align: 'center', justify: 'center' }, [icon('ellipsis-vertical', { size: 15, color: 'text-2' })]),
        ]),
      ]);
    },
  };
}

// ── Match breakdown row (recommendation) ─────────────────────────────────────

export function matchBreakdownDef(): ComponentDef {
  return {
    name: 'MatchBreakdown',
    description: 'Compatibility signal row: label, score bar and note. Variants: Score (High, Medium, Low).',
    axes: { Score: ['High', 'Medium', 'Low'] },
    props: [{ name: 'Label', type: 'TEXT', default: 'التوافق الأكاديمي' }, { name: 'Value', type: 'TEXT', default: '96' }, { name: 'Note', type: 'TEXT', default: 'تخصص ومعدل مطابقان للشروط' }],
    defaultProps: { Score: 'High', Label: 'التوافق الأكاديمي', Value: '96', Note: 'تخصص ومعدل مطابقان للشروط' },
    renderVariant: (v, p) => {
      const val = Math.max(0, Math.min(100, Number(p.Value) || 0));
      const c = v.Score === 'High' ? 'green/600' : v.Score === 'Medium' ? 'navy/900' : 'warning/600';
      return col({ name: 'MatchBreakdown', gap: 6, w: 'fill', h: 'hug' }, [
        row({ w: 'fill', align: 'center', justify: 'between', gap: 8 }, [
          text(p.Label, { name: '#Label', role: 'label', color: 'text', weight: 500 }),
          text(`${p.Value}%`, { name: '#Value', role: 'label', color: 'text', weight: 600, script: 'en' }),
        ]),
        row({ name: 'Track', w: 'fill', h: 6, radius: 'full', bg: 'navy/100', clip: true, gap: 0 }, [
          box({ w: 1, h: 6, radius: 'full', bg: c, growRatio: Math.max(val, 0.01) }),
          box({ w: 1, h: 6, bg: 'navy/100', growRatio: Math.max(100 - val, 0.01) }),
        ]),
        p.Note ? text(p.Note, { name: '#Note', role: 'meta', color: 'text-muted' }) : frame({ hidden: true, w: 0, h: 0 }),
      ]);
    },
  };
}

// ── Document checklist row ───────────────────────────────────────────────────

export function docRowDef(): ComponentDef {
  return {
    name: 'DocRow',
    description: 'Required-document row with state. Variants: State (Required, Optional, Uploaded, Missing).',
    axes: { State: ['Required', 'Optional', 'Uploaded', 'Missing'] },
    props: [{ name: 'Name', type: 'TEXT', default: 'شهادة البكالوريوس أو إثبات التخرج' }],
    defaultProps: { State: 'Required', Name: 'شهادة البكالوريوس أو إثبات التخرج' },
    renderVariant: (v, p) => {
      const done = v.State === 'Uploaded';
      const miss = v.State === 'Missing';
      const label = done ? 'جاهز' : miss ? 'ناقص' : v.State === 'Optional' ? 'اختياري' : 'مطلوب';
      const tone = done ? 'Verified' : miss ? 'Rejected' : v.State === 'Optional' ? 'Neutral' : 'Navy';
      return row({ name: 'DocRow', w: 'fill', h: 'hug', gap: 12, ps: 14, pe: 14, pt: 12, pb: 12, radius: 'md', bg: 'surface', border: { color: 'border', w: 1 }, align: 'center' }, [
        row({ w: 28, h: 28, radius: 'sm', bg: done ? 'green/50' : miss ? 'error/50' : 'bg-subtle', align: 'center', justify: 'center' }, [
          icon(done ? 'file-check' : miss ? 'file-x' : 'file-text', { size: 15, color: done ? 'green/700' : miss ? 'error/700' : 'text-2' }),
        ]),
        text(p.Name, { name: '#Name', role: 'body-sm', color: 'text', weight: 500, w: 'fill', grow: true }),
        inst('Badge', { Tone: tone, Size: 'SM', Label: label, Dot: 'false' }),
      ]);
    },
  };
}

// ── Timeline row (activity / dates) ──────────────────────────────────────────

export function timelineDef(): ComponentDef {
  return {
    name: 'TimelineItem',
    description: 'Vertical timeline step (important dates, activity feed). Variants: State (Done, Current, Upcoming).',
    axes: { State: ['Done', 'Current', 'Upcoming'] },
    props: [{ name: 'Title', type: 'TEXT', default: 'فتح باب التقديم' }, { name: 'Date', type: 'TEXT', default: '1 يناير 2027' }, { name: 'Note', type: 'TEXT', default: '' }],
    defaultProps: { State: 'Done', Title: 'فتح باب التقديم', Date: '1 يناير 2027', Note: '' },
    renderVariant: (v, p) => {
      const done = v.State === 'Done', cur = v.State === 'Current';
      return row({ name: 'TimelineItem', w: 'fill', h: 'hug', gap: 12, align: 'start' }, [
        col({ w: 20, h: 'hug', align: 'center', gap: 0 }, [
          row({ w: 20, h: 20, radius: 'full', bg: done ? 'green/600' : cur ? 'navy/900' : 'surface', border: cur || done ? undefined : { color: 'border-navy', w: 1.5 }, align: 'center', justify: 'center' }, [
            done ? icon('check', { size: 11, color: 'text-on-navy', stroke: 2.5 }) : box({ w: 6, h: 6, circle: true, bg: cur ? 'surface' : 'navy/200' }),
          ]),
          box({ w: 2, h: 36, bg: 'border' }),
        ]),
        col({ gap: 2, w: 'fill', grow: true, pb: 12 }, [
          text(p.Title, { name: '#Title', role: 'label', color: done || cur ? 'text' : 'text-2', weight: 600 }),
          text(p.Date, { name: '#Date', role: 'meta', color: cur ? 'navy/800' : 'text-muted', weight: cur ? 600 : 400 }),
          p.Note ? text(p.Note, { name: '#Note', role: 'meta', color: 'text-muted' }) : frame({ hidden: true, w: 0, h: 0 }),
        ]),
      ]);
    },
  };
}

// ── KPI tile with sparkline ──────────────────────────────────────────────────

export function kpiCardDef(): ComponentDef {
  return {
    name: 'KpiCard',
    description: 'Compact admin KPI tile with trend and icon.',
    axes: { Tone: ['Navy', 'Green', 'Warning', 'Neutral'] },
    props: [
      { name: 'Label', type: 'TEXT', default: 'إجمالي المنح' },
      { name: 'Value', type: 'TEXT', default: '1,284' },
      { name: 'Delta', type: 'TEXT', default: '+4.2%' },
      { name: 'Note', type: 'TEXT', default: 'مقارنة بالشهر الماضي' },
    ],
    defaultProps: { Tone: 'Navy', Label: 'إجمالي المنح', Value: '1,284', Delta: '+4.2%', Note: 'مقارنة بالشهر الماضي' },
    renderVariant: (v, p) => {
      const t = {
        Navy: { bg: 'navy/50', fg: 'navy/800' },
        Green: { bg: 'green/50', fg: 'green/700' },
        Warning: { bg: 'warning/50', fg: 'warning/700' },
        Neutral: { bg: 'bg-subtle', fg: 'text-2' },
      }[v.Tone]!;
      const ico = { Navy: 'graduation-cap', Green: 'shield-check', Warning: 'hourglass', Neutral: 'calendar-clock' }[v.Tone]!;
      return col({ name: 'KpiCard', w: 'fill', h: 'hug', p: 20, gap: 14, radius: 'lg', bg: 'surface', border: { color: 'border', w: 1 } }, [
        row({ w: 'fill', align: 'center', justify: 'between' }, [
          text(p.Label, { name: '#Label', role: 'label', color: 'text-2', weight: 500 }),
          row({ w: 36, h: 36, radius: 'md', bg: t.bg, align: 'center', justify: 'center' }, [icon(ico, { size: 18, color: t.fg })]),
        ]),
        row({ w: 'fill', align: 'end', gap: 8 }, [
          text(p.Value, { name: '#Value', role: 'kpi-sm', color: 'navy/900', w: 'fill', grow: true }),
          text(p.Delta, { name: '#Delta', role: 'label-sm', color: 'green/700', weight: 600, line: 26, size: 12, align: 'end' }),
        ]),
        text(p.Note, { name: '#Note', role: 'meta', color: 'text-muted' }),
      ]);
    },
  };
}

// ── Filter group ─────────────────────────────────────────────────────────────

export function filterGroupDef(): ComponentDef {
  return {
    name: 'FilterGroup',
    description: 'Explorer filter section: title, optional clear link, checkbox list.',
    props: [
      { name: 'Title', type: 'TEXT', default: 'الدولة' },
      { name: 'Count', type: 'TEXT', default: '12' },
    ],
    defaultProps: { Title: 'الدولة', Count: '12' },
    render: (p) => col({ name: 'FilterGroup', w: 'fill', h: 'hug', gap: 10 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        text(p.Title, { name: '#Title', role: 'label', color: 'navy/900', weight: 600, size: 14 }),
        text('مسح', { role: 'meta', color: 'text-muted' }),
      ]),
      inst('Checkbox', { State: 'On', Label: 'تركيا (24)' }),
      inst('Checkbox', { State: 'Off', Label: 'ألمانيا (18)' }),
      inst('Checkbox', { State: 'Off', Label: 'هولندا (11)' }),
      inst('Checkbox', { State: 'Off', Label: 'فنلندا (9)' }),
      text('عرض الكل (12)', { role: 'label-sm', color: 'navy/800', weight: 600 }),
    ]),
  };
}

// ── Tip / callout ────────────────────────────────────────────────────────────

export function tipDef(): ComponentDef {
  return {
    name: 'Tip',
    description: 'Side info card with icon + title + body (e.g. eligibility guidance).',
    props: [{ name: 'Title', type: 'TEXT', default: 'هل معدلك يكفي؟' }, { name: 'Body', type: 'TEXT', default: 'الحد الأدنى للمعدل لهذه المنحة هو 3.00 من 4.00.' }],
    defaultProps: { Title: 'هل معدلك يكفي؟', Body: 'الحد الأدنى للمعدل لهذه المنحة هو 3.00 من 4.00.' },
    render: (p) => col({ name: 'Tip', w: 'fill', h: 'hug', p: 16, gap: 8, radius: 'lg', bg: 'navy/50', border: { color: 'navy/100', w: 1 } }, [
      row({ gap: 8, align: 'center' }, [
        icon('lightbulb', { size: 18, color: 'navy/800' }),
        text(p.Title, { name: '#Title', role: 'label', color: 'navy/900', weight: 600 }),
      ]),
      text(p.Body, { name: '#Body', role: 'body-sm', color: 'text-2' }),
    ]),
  };
}
