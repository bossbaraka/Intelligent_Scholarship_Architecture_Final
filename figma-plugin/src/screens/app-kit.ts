// ─────────────────────────────────────────────────────────────────────────────
// App kit — shared shells for student-facing flows (auth, onboarding, explorer).
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, svg, type VNode } from '../core/vdom';
import { W } from './kit';

/** Split auth layout: form column (start/right in RTL) + navy brand panel (end/left). */
export function authShell(form: VNode, opts: { panelTitle: string; panelBody: string; bullets: string[]; step?: string }): VNode {
  return row({ name: 'Auth shell', w: W.desktop, h: 'hug', bg: 'bg', align: 'stretch', gap: 0 }, [
    // form side (start)
    col({ name: 'Form side', w: 'fill', grow: true, h: 'hug', ps: 96, pe: 96, pt: 40, pb: 48, gap: 0 }, [
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        inst('LogoBlock', {}, undefined, { name: 'Logo' }),
        row({ gap: 8, align: 'center' }, [
          text('العربية', { role: 'meta', color: 'text', weight: 600, size: 12, line: 16 }),
          text('·', { role: 'meta', color: 'text-disabled', size: 12 }),
          text('EN', { role: 'meta', color: 'text-muted', weight: 500, size: 12, line: 16, script: 'en' }),
        ]),
      ]),
      col({ w: 'fill', h: 'hug', align: 'center', pt: 72, pe: 24, ps: 24 }, [form]),
      spacer(true),
      row({ w: 'fill', align: 'center', justify: 'center', gap: 20, pt: 24 }, [
        text('سياسة الخصوصية', { role: 'meta', color: 'text-muted' }),
        text('شروط الاستخدام', { role: 'meta', color: 'text-muted' }),
        text('إمكانية الوصول', { role: 'meta', color: 'text-muted' }),
      ]),
    ]),
    // brand panel (end)
    col({ name: 'Brand panel', w: 560, h: 'hug', bg: 'navy/900', pt: 48, pb: 48, ps: 48, pe: 48, gap: 28, justify: 'between' }, [
      col({ gap: 16, w: 'fill', h: 'hug' }, [
        inst('Badge', { Tone: 'Solid', Size: 'SM', Label: opts.step ?? 'منصة مسار', Dot: 'true' }),
        text(opts.panelTitle, { role: 'display-md', color: 'text-on-navy', w: 'fill' }),
        text(opts.panelBody, { role: 'body-lg', color: 'text-on-navy-2', w: 'fill' }),
      ]),
      col({ gap: 14, w: 'fill', h: 'hug' }, opts.bullets.map((b) =>
        row({ gap: 10, align: 'center', w: 'fill' }, [
          row({ w: 24, h: 24, radius: 'full', bg: { token: 'surface', a: 0.12 }, align: 'center', justify: 'center' }, [icon('check', { size: 13, color: 'green/200', stroke: 2.5 })]),
          text(b, { role: 'body', color: 'text-on-navy-2', w: 'fill', grow: true, size: 15 }),
        ]),
      )),
      // bottom mini-stats
      row({ w: 'fill', gap: 16, pt: 24, border: { color: { token: 'surface', a: 0.14 }, w: 1, side: 'top' } }, [
        col({ gap: 2, w: 'fill', h: 'hug' }, [text('1,284', { role: 'kpi-sm', color: 'text-on-navy', script: 'en' }), text('منحة موثّقة', { role: 'meta', color: 'text-on-navy-3' })]),
        col({ gap: 2, w: 'fill', h: 'hug' }, [text('38', { role: 'kpi-sm', color: 'text-on-navy', script: 'en' }), text('جهة مانحة', { role: 'meta', color: 'text-on-navy-3' })]),
        col({ gap: 2, w: 'fill', h: 'hug' }, [text('12,400', { role: 'kpi-sm', color: 'text-on-navy', script: 'en' }), text('طالب مسجّل', { role: 'meta', color: 'text-on-navy-3' })]),
      ]),
    ]),
  ]);
}

/** Form header: title + subtitle */
export function formHeader(title: string, subtitle: string, extra?: VNode): VNode {
  return col({ w: 440, h: 'hug', gap: 8, align: 'start' }, [
    text(title, { role: 'h1', color: 'navy/900', w: 'fill' }),
    text(subtitle, { role: 'body', color: 'text-2', w: 'fill' }),
    extra ?? frame({ hidden: true }),
  ]);
}

/** Labelled text input using the Input component (with error/success states). */
export function field(label: string, placeholder: string, opts: { state?: string; helper?: string; leading?: boolean; icon?: string; trailing?: string; size?: string } = {}): VNode {
  const props: Record<string, string> = { State: opts.state ?? 'Default', Size: opts.size ?? 'MD', Label: label, Placeholder: placeholder, Helper: opts.helper ?? '', 'Leading icon': opts.leading ? 'true' : 'false', 'Trailing icon': opts.trailing ? 'true' : 'false', Icon: opts.icon ?? 'search' };
  return inst('Input', props, undefined, { w: 'fill' });
}

/** Password field (reuse Input with an eye icon via override) */
export function passwordField(label: string, value: string, state = 'Default', helper = ''): VNode {
  return inst('Input', { State: state, Size: 'MD', Label: label, Placeholder: value, Helper: helper, 'Leading icon': 'false', 'Trailing icon': state !== 'Default' }, { 'Trailing icon': { visible: true, icon: 'eye' } }, { w: 'fill' });
}

/** Social / SSO divider */
export function orDivider(label = 'أو'): VNode {
  return row({ w: 'fill', gap: 12, align: 'center' }, [
    box({ w: 1, h: 1, growRatio: 1, bg: 'border' }),
    text(label, { role: 'meta', color: 'text-muted' }),
    box({ w: 1, h: 1, growRatio: 1, bg: 'border' }),
  ]);
}

/** Inline validation message under a field */
export function fieldError(msg: string): VNode {
  return row({ gap: 6, align: 'center', w: 'fill' }, [
    icon('circle-alert', { size: 14, color: 'error/600' }),
    text(msg, { role: 'meta', color: 'error/700' }),
  ]);
}
