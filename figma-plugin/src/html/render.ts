// ─────────────────────────────────────────────────────────────────────────────
// HTML renderer for VNode trees — mirrors the Figma renderer's semantics:
//   • logical child order (start→end); in RTL the first child sits on the right
//   • padding: pt/pb/ps/pe (start = right in RTL)
//   • align: counter-axis; stretch (default) | start | center | end
//   • justify: primary axis; start | center | end | between
//   • x/y on children of auto-layout = absolute positioning
//   • text: Arabic → IBM Plex Sans Arabic, Latin → Inter, start-aligned unless set
//   • components: same defs → InstSpec rendered recursively
// ─────────────────────────────────────────────────────────────────────────────
import { hex, rgba, typeRole, radiusValue, SHADOWS } from '../core/tokens';
import type { VNode, FrameSpec, TextSpec, IconSpec, BoxSpec, SvgSpec, RingSpec, InstSpec, Overrides, Override, ColorRef } from '../core/vdom';
import { isArabic } from '../core/vdom';
import { ICONS } from '../core/icon-data';
import type { ComponentDef, ComponentRegistry } from '../core/components';

export interface HtmlContext {
  registry: ComponentRegistry;
  dir: 'rtl' | 'ltr';
}

type ParentDir = 'row' | 'col' | 'none' | 'page';

const cssColor = (c: ColorRef | undefined): string => {
  if (!c) return 'transparent';
  if (typeof c === 'string') return hex(c);
  return rgba(hex(c.token), c.a);
};

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const shadowCss = (name: string) =>
  SHADOWS[name].map((s) => `${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${rgba(s.color, s.alpha)}`).join(', ');

function borderCss(b: FrameSpec['border'] | BoxSpec['border'] | undefined): string {
  if (!b) return '';
  const spec = typeof b === 'string' ? { color: b, side: 'all' as const } : b;
  const w = spec.w ?? 1;
  const c = cssColor(spec.color);
  switch (spec.side) {
    case 'bottom': return `border-bottom:${w}px solid ${c};`;
    case 'top': return `border-top:${w}px solid ${c};`;
    case 'start': return `border-inline-start:${w}px solid ${c};`;
    case 'end': return `border-inline-end:${w}px solid ${c};`;
    default: return `border:${w}px solid ${c};`;
  }
}

function sizingStyle(w: VNode['w'], h: VNode['h'], parent: ParentDir, growRatio?: number, grow?: boolean): string {
  let css = '';
  if (growRatio !== undefined) return `flex:${growRatio} 1 0;min-width:0;min-height:0;`;
  if (parent === 'col') {
    // cross axis = horizontal
    if (w === 'fill') css += 'align-self:stretch;';
    else if (typeof w === 'number') css += `width:${w}px;flex:none;`;
    else if (w === 'hug') css += 'align-self:flex-start;';
    // main axis = vertical
    // Figma layoutGrow inside a hug-height column behaves like flex:1 0 auto
    if (h === 'fill') css += 'flex:1 1 0;min-height:0;';
    else if (typeof h === 'number') css += `height:${h}px;flex:none;`;
    else if (grow) css += 'flex:1 0 auto;';
  } else if (parent === 'row') {
    if (w === 'fill') css += 'flex:1 1 0;min-width:0;';
    else if (typeof w === 'number') css += `width:${w}px;flex:none;`;
    if (h === 'fill') css += 'align-self:stretch;';
    else if (typeof h === 'number') css += `height:${h}px;flex:none;`;
    else if (grow) css += 'flex:1 1 0;min-height:0;';
  } else {
    if (typeof w === 'number') css += `width:${w}px;`;
    if (typeof h === 'number') css += `height:${h}px;`;
    if (grow) css += 'flex:1 1 0;';
  }
  return css;
}

function alignSelf(a: string | undefined, parent: ParentDir, dir: HtmlContext['dir']): string {
  if (parent === 'none' || parent === 'page') return '';
  if (parent === 'row') {
    // counter axis = vertical
    if (a === 'start') return 'start';
    if (a === 'center') return 'center';
    if (a === 'end') return 'end';
    return 'stretch';
  }
  // parent col: counter axis = horizontal; logical start/end flip in RTL
  if (a === 'stretch' || a === undefined) return 'stretch';
  if (a === 'center') return 'center';
  if (dir === 'rtl') return a === 'start' ? 'end' : 'start';
  return a === 'start' ? 'start' : 'end';
}

export function renderVNode(n: VNode, ctx: HtmlContext, parent: ParentDir, depth = 0): string {
  if (n.hidden) return '';
  switch (n.kind) {
    case 'frame': return renderFrame(n, ctx, parent, depth);
    case 'text': return renderText(n, parent, ctx);
    case 'icon': return renderIcon(n, parent);
    case 'box': return renderBox(n, parent, ctx);
    case 'svg': return renderSvg(n, parent);
    case 'ring': return renderRing(n, ctx, parent, depth);
    case 'inst': return renderInst(n, ctx, parent, depth);
  }
}

function selfAlignCss(n: VNode, parent: ParentDir, ctx: HtmlContext): string {
  if (parent === 'none' || parent === 'page') return '';
  const a = (n as any).alignSelf; // rarely used
  void a;
  return '';
}

function renderFrame(n: FrameSpec, ctx: HtmlContext, parent: ParentDir, depth: number): string {
  const dir = n.dir ?? 'none';
  const st: string[] = ['display:flex', 'box-sizing:border-box', 'position:relative'];
  st.push(dir === 'row' ? 'flex-direction:row' : 'flex-direction:column');

  st.push(sizingStyle(n.w, n.h, parent, n.growRatio, n.grow));

  if (n.bg) st.push(`background:${cssColor(n.bg)}`);
  if (n.radius !== undefined) st.push(`border-radius:${radiusValue(n.radius)}px`);
  if (n.border) st.push(borderCss(n.border));
  if (n.shadow) st.push(`box-shadow:${shadowCss(n.shadow)}`);
  if (n.opacity !== undefined) st.push(`opacity:${n.opacity}`);
  if (n.clip) st.push('overflow:hidden');
  if (n.on?.click) st.push('cursor:pointer');

  if (n.x !== undefined) st.push(`position:absolute;left:${n.x}px;top:${n.y ?? 0}px;`);

  const P = n.pad ?? n.p ?? 0;
  const pt = n.pt ?? P, pb = n.pb ?? P, ps = n.ps ?? P, pe = n.pe ?? P;
  if (pt || pb || ps || pe) st.push(`padding:${pt}px ${pe}px ${pb}px ${ps}px`);

  if (dir !== 'none') {
    st.push(`gap:${n.gap ?? 0}px`);
    const a = n.align ?? (dir === 'row' ? 'stretch' : 'stretch');
    // flex-start / flex-end are direction-aware: in dir=rtl they already mean start=right / end=left
    if (dir === 'row') {
      st.push(`align-items:${a === 'start' ? 'flex-start' : a === 'end' ? 'flex-end' : a === 'center' ? 'center' : 'stretch'}`);
      st.push(`justify-content:${n.justify === 'between' ? 'space-between' : n.justify === 'center' ? 'center' : n.justify === 'end' ? 'flex-end' : 'flex-start'}`);
    } else {
      let ai = 'stretch';
      if (a === 'center') ai = 'center';
      else if (a === 'start') ai = 'flex-start';
      else if (a === 'end') ai = 'flex-end';
      st.push(`align-items:${ai}`);
      st.push(`justify-content:${n.justify === 'between' ? 'space-between' : n.justify === 'center' ? 'center' : n.justify === 'end' ? 'flex-end' : 'flex-start'}`);
    }
    if (n.wrap) {
      st.push('flex-wrap:wrap');
      if (n.cols) st.push(`--cols:${n.cols}`);
    }
  }

  let inner = '';
  const kids = (n.children ?? []).filter((k) => !k.hidden);

  if (n.cols && dir === 'row' && n.wrap) {
    // grid: compute item width via CSS calculation
    const gap = n.gap ?? 0;
    inner = kids.map((c) => `<div class="gitem" style="box-sizing:border-box;width:calc((100% - ${(n.cols! - 1) * gap}px) / ${n.cols});display:flex;flex-direction:column;flex:none;">${renderVNode(c, ctx, 'col', depth + 1)}</div>`).join('');
  } else {
    inner = kids.map((c) => {
      // children of a column stretch by default; if child is a frame with fixed w, keep
      if (dir === 'col' && c.kind === 'frame' && c.w === undefined && (n.align ?? 'stretch') === 'stretch') {
        const patched = { ...c, w: 'fill' as const };
        return renderVNode(patched, ctx, 'col', depth + 1);
      }
      return renderVNode(c, ctx, dir === 'none' ? (parent === 'page' ? 'none' : 'col') : dir, depth + 1);
    }).join('');
  }
  return `<div class="f" style="${st.join(';')}">${inner}</div>`;
}

function renderText(n: TextSpec, parent: ParentDir, ctx: HtmlContext): string {
  const role = typeRole(n.role ?? 'body');
  const arabic = n.script === 'ar' || (n.script !== 'en' && isArabic(n.text));
  const m = arabic ? role.ar : role.en;
  const size = n.size ?? m.size;
  const line = n.line ?? m.line;
  const weight = n.weight ?? m.weight;
  const ls = n.ls ?? (arabic ? 0 : role.ls ?? 0);
  const color = hex(n.color ?? 'text');

  const st: string[] = [
    `font-family:${arabic ? "'IBM Plex Sans Arabic'" : "'Inter'"},sans-serif`,
    `font-size:${size}px`, `line-height:${line}px`, `font-weight:${weight}`, `color:${color}`,
    `letter-spacing:${ls ? ls + 'em' : 'normal'}`, 'margin:0', 'box-sizing:border-box', 'flex:none',
  ];
  st.push(`direction:${arabic ? 'rtl' : n.script === 'en' ? 'ltr' : 'inherit'}`);
  // default alignment: start
  const al = n.align ?? 'start';
  if (al === 'center') st.push('text-align:center');
  else if (al === 'end') st.push('text-align:end');
  else if (al === 'left') st.push('text-align:left');
  else if (al === 'right') st.push('text-align:right');
  else st.push('text-align:start');

  if (n.growRatio !== undefined) st.push(`flex:${n.growRatio} 1 0;min-width:0;`);
  else if (parent === 'row') {
    if (n.w === 'fill' || n.grow) st.push('flex:1 1 0;min-width:0;');
    else if (typeof n.w === 'number') st.push(`width:${n.w}px;flex:none;`);
    else st.push('flex:none;');
  } else if (parent === 'col') {
    if (typeof n.w === 'number') st.push(`width:${n.w}px;flex:none;`);
    else if (n.w === 'hug' && n.align && n.align !== 'start') st.push('align-self:center;');
  }

  if (n.upper) st.push('text-transform:uppercase');
  if (n.strike) st.push('text-decoration:line-through');
  if (n.underline) st.push('text-decoration:underline');
  if (n.truncate) st.push('white-space:nowrap;overflow:hidden;text-overflow:ellipsis;');
  else st.push('white-space:pre-wrap;overflow-wrap:anywhere;');
  if (n.opacity !== undefined) st.push(`opacity:${n.opacity}`);
  if (n.on?.click) st.push('cursor:pointer');
  if (n.x !== undefined) st.push(`position:absolute;left:${n.x}px;top:${n.y ?? 0}px;`);
  return `<div class="t" style="${st.join(';')}">${esc(n.upper ? n.text.toUpperCase() : n.text)}</div>`;
}

function renderIcon(n: IconSpec, parent: ParentDir): string {
  const size = n.size ?? 20;
  const color = hex(n.color ?? 'text-2');
  const raw = ICONS[n.icon];
  if (!raw) throw new Error('Unknown icon: ' + n.icon);
  const svg = raw
    .replace('<svg ', `<svg width="${size}" height="${size}" `)
    .replace(/stroke="currentColor"/g, `stroke="${color}"`)
    .replace(/stroke-width="2"/g, `stroke-width="${n.stroke ?? 1.75}"`);
  const st = ['display:flex', 'align-items:center', 'justify-content:center', 'flex:none', 'width:' + size + 'px', 'height:' + size + 'px'];
  if (n.grow) st.push('flex:1 1 0;');
  if (n.opacity !== undefined) st.push(`opacity:${n.opacity}`);
  if (n.x !== undefined) st.push(`position:absolute;left:${n.x}px;top:${n.y ?? 0}px;`);
  if (parent === 'row') st.push('align-self:center;');
  return `<div class="i" style="${st.join(';')}">${svg}</div>`;
}

function renderBox(n: BoxSpec, parent: ParentDir, ctx: HtmlContext): string {
  const st = ['box-sizing:border-box', 'flex:none'];
  if (n.circle) st.push('border-radius:999px');
  else if (n.radius !== undefined) st.push(`border-radius:${radiusValue(n.radius)}px`);
  if (parent === 'col') {
    if (n.w === 'fill') st.push('align-self:stretch;');
    else if (typeof n.w === 'number') st.push(`width:${n.w}px;`);
    if (n.h === 'fill') st.push('flex:1 1 0;min-height:0;');
    else if (typeof n.h === 'number') st.push(`height:${n.h}px;`);
  } else {
    if (n.w === 'fill') st.push('flex:1 1 0;min-width:0;'); else if (typeof n.w === 'number') st.push(`width:${n.w}px;`);
    if (n.h === 'fill') st.push('align-self:stretch;'); else if (typeof n.h === 'number') st.push(`height:${n.h}px;`);
  }
  if (n.bg) st.push(`background:${cssColor(n.bg)}`);
  if (n.border) st.push(borderCss(n.border));
  if (n.shadow) st.push(`box-shadow:${shadowCss(n.shadow)}`);
  if (n.growRatio !== undefined) st.push(`flex:${n.growRatio} 1 0;`);
  else if (n.grow) st.push('flex:1 1 0;min-width:0;');
  if (n.opacity !== undefined) st.push(`opacity:${n.opacity}`);
  if (n.x !== undefined) st.push(`position:absolute;left:${n.x}px;top:${n.y ?? 0}px;`);
  if (n.on?.click) st.push('cursor:pointer');
  return `<div class="b" style="${st.join(';')}"></div>`;
}

function renderRing(n: RingSpec, ctx: HtmlContext, parent: ParentDir, depth: number): string {
  const th = n.thickness ?? 6;
  const r = (n.size - th) / 2;
  const c = n.size / 2;
  const v = Math.max(0, Math.min(1, n.value));
  const trackC = hex(n.track ?? 'navy/100');
  const valC = hex(n.color ?? 'green/600');
  const circ = 2 * Math.PI * r;
  const svg = `<svg width="${n.size}" height="${n.size}" viewBox="0 0 ${n.size} ${n.size}" style="position:absolute;left:0;top:0">
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${trackC}" stroke-width="${th}"/>
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${valC}" stroke-width="${th}" stroke-linecap="round"
      stroke-dasharray="${(circ * v).toFixed(2)} ${circ.toFixed(2)}" transform="rotate(-90 ${c} ${c})"/>
  </svg>`;
  const kids = (n.children ?? []).map((k) => renderVNode(k, ctx, 'none', depth + 1)).join('');
  const st = [`width:${n.size}px`, `height:${n.size}px`, 'position:relative', 'flex:none', 'display:flex', 'align-items:center', 'justify-content:center'];
  if (n.opacity !== undefined) st.push(`opacity:${n.opacity}`);
  if (n.x !== undefined) st.push(`position:absolute;left:${n.x}px;top:${n.y ?? 0}px;`);
  if (parent === 'row') st.push('align-self:center;');
  return `<div style="${st.join(';')}">${svg}<div style="position:relative;display:flex;align-items:center;justify-content:center;">${kids}</div></div>`;
}

function renderSvg(n: SvgSpec, parent: ParentDir): string {
  const st = [`width:${n.w}px`, `height:${n.h}px`, 'flex:none', 'display:flex'];
  if (n.opacity !== undefined) st.push(`opacity:${n.opacity}`);
  if (n.x !== undefined) st.push(`position:absolute;left:${n.x}px;top:${n.y ?? 0}px;`);
  if (parent === 'row') st.push('align-self:center;');
  return `<div style="${st.join(';')}">${n.svg.replace('<svg ', '<svg style="width:100%;height:100%;display:block" ')}</div>`;
}

function renderInst(n: InstSpec, ctx: HtmlContext, parent: ParentDir, depth: number): string {
  if (depth > 40) return '';
  const def = ctx.registry.defs.get(n.set);
  if (!def) throw new Error('Unknown component set: ' + n.set);
  const props = { ...(def.defaultProps ?? {}), ...(n.props ?? {}) };
  const built = instantiate(def, props);
  let node: VNode = n.o ? applyOverrides(built, n.o, ctx) : built;
  if (n.w !== undefined || n.h !== undefined || n.name) {
    node = { ...node, ...(n.w !== undefined ? { w: n.w } : {}), ...(n.h !== undefined ? { h: n.h } : {}), ...(n.name ? { name: n.name } : {}) } as VNode;
  }
  if (n.grow) node = { ...node, grow: true } as VNode;
  if (n.x !== undefined) node = { ...node, x: n.x, y: n.y } as VNode;
  if (n.opacity !== undefined) node = { ...node, opacity: n.opacity } as VNode;
  return renderVNode(node, ctx, parent, depth + 1);
}

export function instantiate(def: ComponentDef, props: Record<string, string>, o?: Overrides): VNode {
  let v: VNode;
  if (def.renderVariant) {
    const variant: Record<string, string> = {};
    for (const [k, vals] of Object.entries(def.axes ?? {})) variant[k] = props[k] ?? vals[0];
    v = def.renderVariant(variant, props, o);
  } else if (def.render) {
    v = def.render(props, o);
  } else throw new Error(`Component ${def.name} has no renderer`);
  return v;
}

/** Apply an override block to a built VNode tree (by layer name). */
export function applyOverrides(vnode: VNode, o: Overrides | undefined, ctx?: HtmlContext): VNode {
  if (!o) return vnode;
  return applyOverrideDeep(vnode, o, ctx);
}

function applyOverrideDeep(node: VNode, o: Overrides, ctx?: HtmlContext): VNode {
  // First: this node itself may match a key (by name or name prefix)
  const ownKey = node.name;
  let matched: Override | undefined;
  if (ownKey && o[ownKey]) matched = o[ownKey];
  else if (ownKey) {
    for (const k of Object.keys(o)) {
      if (ownKey === k || ownKey.startsWith(k + ' ') || ownKey.startsWith(k + ' #') || ownKey.startsWith(k + '/')) { matched = o[k]; break; }
    }
  }
  let out: VNode = node;
  if (matched) {
    out = applyOne(out, matched, ctx);
  }
  // Then descend into children for remaining keys
  if (out.kind === 'frame' && (out.children?.length ?? 0)) {
    let kids = out.children!.map((c) => applyOverrideDeep(c, o, ctx));
    // Replace instance position with an instantiated variant if override specifies inst
    kids = kids.map((c) => (c as any).__replace ?? c);
    out = { ...out, children: kids };
  }
  return out;
}

function applyOne(node: VNode, ov: Override, ctx?: HtmlContext): VNode {
  let out: VNode = { ...node };
  if (ov.text !== undefined) {
    out = setFirstText(out, ov.text);
  }
  if (ov.icon !== undefined) {
    out = setFirstIcon(out, ov.icon);
  }
  if (ov.color !== undefined && out.kind === 'text') out = { ...out, color: ov.color };
  if (ov.visible === false) out = { ...out, hidden: true };
  if (ov.inst) {
    const [setName, props] = ov.inst;
    out = swapFirstInstance(out, setName, props);
  }
  if (ov.o) {
    // nested overrides: apply only to children (not self) to avoid loops
    if (out.kind === 'frame') {
      out = { ...out, children: (out.children ?? []).map((c) => applyOverrideDeep(c, ov.o!, ctx)) };
    } else {
      // walk down to first frame
      out = applyNested(out, ov.o, ctx);
    }
  }
  return out;
}

function applyNested(node: VNode, o: Overrides, ctx?: HtmlContext): VNode {
  if (node.kind === 'frame') return { ...node, children: (node.children ?? []).map((c) => applyOverrideDeep(c, o, ctx)) };
  if (node.kind === 'inst') {
    // expand the instance so nested overrides can target its internals
    return node;
  }
  return node;
}

function setFirstText(n: VNode, text: string): VNode {
  if (n.kind === 'text') return { ...n, text };
  if (n.kind === 'frame') {
    let done = false;
    const walk = (c: VNode): VNode => {
      if (done) return c;
      if (c.kind === 'text') { done = true; return { ...c, text }; }
      if (c.kind === 'frame') return { ...c, children: (c.children ?? []).map(walk) };
      if (c.kind === 'inst') { done = true; return { ...c, o: { ...(c.o ?? {}), __firstText: { text } } } as VNode; }
      return c;
    };
    return { ...n, children: (n.children ?? []).map(walk) };
  }
  return n;
}

function setFirstIcon(n: VNode, icon: string): VNode {
  if (n.kind === 'icon') return { ...n, icon };
  if (n.kind === 'frame') {
    let done = false;
    const walk = (c: VNode): VNode => {
      if (done) return c;
      if (c.kind === 'icon') { done = true; return { ...c, icon }; }
      if (c.kind === 'frame') return { ...c, children: (c.children ?? []).map(walk) };
      return c;
    };
    return { ...n, children: (n.children ?? []).map(walk) };
  }
  return n;
}

function swapFirstInstance(n: VNode, setName: string, props: Record<string, string>): VNode {
  if (n.kind === 'inst') return { ...n, set: setName, props: { ...(n.props ?? {}), ...props }, o: undefined };
  if (n.kind === 'frame') {
    let done = false;
    const walk = (c: VNode): VNode => {
      if (done) return c;
      if (c.kind === 'inst') { done = true; return { ...c, set: setName, props: { ...(c.props ?? {}), ...props }, o: undefined }; }
      if (c.kind === 'frame') return { ...c, children: (c.children ?? []).map(walk) };
      return c;
    };
    return { ...n, children: (n.children ?? []).map(walk) };
  }
  return n;
}

// ── Document wrapper ────────────────────────────────────────────────────────
const FONT_CSS = `
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:400;src:url('/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC;}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:500;src:url('/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC;}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:600;src:url('/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC;}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:700;src:url('/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC;}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:400;src:url('/fonts/ibm-plex-sans-arabic-latin-400-normal.woff2') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:500;src:url('/fonts/ibm-plex-sans-arabic-latin-500-normal.woff2') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:600;src:url('/fonts/ibm-plex-sans-arabic-latin-600-normal.woff2') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:700;src:url('/fonts/ibm-plex-sans-arabic-latin-700-normal.woff2') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}
@font-face{font-family:'Inter';font-weight:400;src:url('/fonts/inter-latin-400-normal.woff2') format('woff2');}
@font-face{font-family:'Inter';font-weight:500;src:url('/fonts/inter-latin-500-normal.woff2') format('woff2');}
@font-face{font-family:'Inter';font-weight:600;src:url('/fonts/inter-latin-600-normal.woff2') format('woff2');}
@font-face{font-family:'Inter';font-weight:700;src:url('/fonts/inter-latin-700-normal.woff2') format('woff2');}
`;

export function htmlDocument(vnode: VNode, ctx: HtmlContext, w: number, bg = '#F6F8FA', scale = 1): string {
  const body = renderVNode(vnode, ctx, 'page');
  return `<!doctype html><html dir="${ctx.dir}" lang="${ctx.dir === 'rtl' ? 'ar' : 'en'}"><head><meta charset="utf-8"><style>
    ${FONT_CSS}
    *{margin:0;padding:0;box-sizing:border-box}
    html,body{width:${w}px;background:${bg};-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;font-kerning:normal}
    body{display:flex;flex-direction:column}
    .t{direction:inherit}
    ${scale !== 1 ? `body{zoom:${scale}}` : ''}
  </style></head><body>${body}</body></html>`;
}
