// ─────────────────────────────────────────────────────────────────────────────
// Figma renderer: VNode → real Figma nodes (Auto Layout, variables, styles,
// components/variants/instances, prototype links).
//
// RTL strategy: Figma auto-layout is physically LTR. All VNode trees are
// authored in LOGICAL reading order (first child = start = right in Arabic),
// so horizontal children are reversed when written into Figma, logical
// start/end paddings map to right/left, and counter-axis alignment is
// mirrored. Everything else (text bidi, numbers) is handled by Figma.
// ─────────────────────────────────────────────────────────────────────────────
import { hex, typeRole, radiusValue, SHADOWS, rgba, colorVarName, COLORS } from '../core/tokens';
import { ICONS } from '../core/icon-data';
import type { VNode, FrameSpec, TextSpec, IconSpec, BoxSpec, SvgSpec, RingSpec, InstSpec, Override, Overrides, ColorRef, Sizing } from '../core/vdom';
import { isArabic, variantName } from '../core/vdom';
import type { FontRegistry } from './fonts';
import type { TokenStore } from './variables';
import { solid, rgb } from './variables';
import type { ComponentDef, ComponentRegistry } from '../core/components';

export interface LinkRecord {
  node: SceneNode;
  to?: string;
  back?: boolean;
  url?: string;
}

export interface RenderContext {
  page: PageNode;
  fonts: FontRegistry;
  tokens: TokenStore;
  components: ComponentRegistry; // definitions (for HTML) + Figma sets
  iconLibrary: FrameNode; // holds icon components on page 00
  rtl: boolean;
  prototype: boolean; // collect links (page 07)
  links: LinkRecord[];
  pending: Promise<unknown>[];
  warnings: string[];
}

export interface RenderedScreen {
  node: FrameNode;
  key: string;
}

type Parent = FrameNode | ComponentNode | InstanceNode | ComponentSetNode | PageNode;

const num = (n: Sizing | undefined): number | null => (typeof n === 'number' ? n : null);

export class FigmaRenderer {
  constructor(public ctx: RenderContext) {}

  // ───────────────────────────────────────────────────────────────────────────
  // Entry points
  // ───────────────────────────────────────────────────────────────────────────

  /** Render a screen root (frame) directly onto the page. */
  renderScreen(vnode: VNode, parent: Parent = this.ctx.page): FrameNode {
    if (vnode.kind !== 'frame') throw new Error('Screen root must be a frame');
    const node = this.renderFrame(vnode, parent, true);
    return node as FrameNode;
  }

  /** Build a top-level ComponentNode from a frame spec (used for variant sets). */
  buildComponentRoot(vnode: VNode): ComponentNode {
    if (vnode.kind !== 'frame') throw new Error('Component root must be a frame');
    const f = this.renderFrame({ ...vnode, name: vnode.name ?? 'Component' }, this.ctx.page, true);
    const comp = figma.createComponentFromNode(f);
    return comp;
  }

  /** Renders any VNode into a parent; returns the created node. */
  render(vnode: VNode, parent: Parent): SceneNode {
    switch (vnode.kind) {
      case 'frame': return this.renderFrame(vnode, parent, false);
      case 'text': return this.renderText(vnode, parent);
      case 'icon': return this.renderIcon(vnode, parent);
      case 'box': return this.renderBox(vnode, parent);
      case 'svg': return this.renderSvg(vnode, parent);
      case 'ring': return this.renderRing(vnode, parent);
      case 'inst': return this.renderInstance(vnode, parent);
    }
  }

  async flush() {
    const p = this.ctx.pending;
    this.ctx.pending = [];
    await Promise.all(p);
  }

  // ── Frames ─────────────────────────────────────────────────────────────────
  private renderFrame(spec: FrameSpec, parent: Parent, isRoot: boolean): FrameNode {
    const f = figma.createFrame();
    f.name = spec.name ?? (spec.dir === 'row' ? 'Row' : spec.dir === 'col' ? 'Column' : (isRoot ? 'Frame' : 'Group'));
    f.fills = [];
    f.clipsContent = !!spec.clip;
    f.strokes = [];

    // Basic geometry before auto layout
    if (typeof spec.w === 'number') f.resize(spec.w, typeof spec.h === 'number' ? spec.h : 10);

    parent.appendChild(f);

    // Auto layout setup
    const dir = spec.dir ?? 'none';
    if (dir !== 'none') {
      f.layoutMode = dir === 'row' ? 'HORIZONTAL' : 'VERTICAL';
    }

    // Sizing
    this.applySizing(f, spec, parent, dir);

    // Fill / stroke / radius / effects
    if (spec.bg) f.fills = [this.paint(spec.bg)];
    if (spec.border) this.applyBorder(f, spec.border);
    if (spec.radius !== undefined) {
      const r = radiusValue(spec.radius);
      f.cornerRadius = r;
    }
    if (spec.shadow && this.ctx.tokens.effectStyles.get(spec.shadow)) {
      this.ctx.pending.push(f.setEffectStyleIdAsync(this.ctx.tokens.effectStyles.get(spec.shadow)!.id).catch(() => undefined));
    }

    // Auto-layout inner properties
    if (dir !== 'none') {
      const gap = spec.gap ?? 0;
      f.itemSpacing = gap;
      const P = spec.pad ?? spec.p ?? 0;
      const pt = spec.pt ?? P, pb = spec.pb ?? P;
      const ps = spec.ps ?? P, pe = spec.pe ?? P;
      f.paddingTop = pt; f.paddingBottom = pb;
      if (this.ctx.rtl) { f.paddingRight = ps; f.paddingLeft = pe; } else { f.paddingLeft = ps; f.paddingRight = pe; }

      const j = spec.justify ?? 'start';
      if (j === 'between') f.primaryAxisAlignItems = 'SPACE_BETWEEN';
      else if (j === 'center') f.primaryAxisAlignItems = 'CENTER';
      else if (dir === 'row') {
        // horizontal packing is physical; logical start sits right in RTL
        f.primaryAxisAlignItems = (j === 'end') !== this.ctx.rtl ? 'MAX' : 'MIN';
      } else {
        f.primaryAxisAlignItems = j === 'end' ? 'MAX' : 'MIN';
      }

      const a = spec.align ?? 'stretch';
      if (a !== 'stretch') {
        if (dir === 'row') f.counterAxisAlignItems = a === 'center' ? 'CENTER' : a === 'end' ? 'MAX' : 'MIN';
        else {
          // column: children on the horizontal axis → RTL-aware
          if (!this.ctx.rtl) f.counterAxisAlignItems = a === 'center' ? 'CENTER' : a === 'end' ? 'MAX' : 'MIN';
          else f.counterAxisAlignItems = a === 'center' ? 'CENTER' : a === 'end' ? 'MIN' : 'MAX';
        }
      }
      if (spec.wrap) {
        f.layoutWrap = 'WRAP';
        if (spec.cols) f.counterAxisSpacing = gap;
      }
    }

    // Children
    let kids = spec.children ?? [];

    if (dir === 'row') kids = [...kids].reverse(); // logical → physical (RTL)

    // Grid: compute fixed widths per child when cols is set
    let gridChildW: number | null = null;
    if (spec.cols && dir !== 'none') {
      const total = num(spec.w);
      if (total !== null) {
        const P2 = spec.pad ?? spec.p ?? 0;
        const ps = spec.ps ?? P2, pe = spec.pe ?? P2;
        const gap = spec.gap ?? 0;
        const inner = total - ps - pe - gap * (spec.cols - 1);
        gridChildW = Math.floor(inner / spec.cols);
      }
    }

    for (const c of kids) {
      if (c.hidden) continue;
      let child = c;
      if (gridChildW !== null && !('abs' in c && c.abs) && (child.w === 'fill' || child.w === undefined)) {
        child = { ...child, w: gridChildW } as VNode;
      }
      if (dir === 'col' && (spec.align ?? 'stretch') === 'stretch' && child.kind === 'text' && child.w === undefined && child.x === undefined) {
        child = { ...child, w: 'fill' } as VNode;
      }
      const node = this.render(child, f);
      this.applyChildPlacement(node, child, f, dir);
      if (spec.cols && gridChildW !== null && child.kind !== 'inst') {
        // keep width fixed for grid items
      }
    }

    // Stretch alignment (children fill the counter axis)
    if (dir !== 'none' && (spec.align ?? 'stretch') === 'stretch') {
      const stretchables = f.children.filter((c) => !this.isAbs(c) && !c.layoutPositioning || c.layoutPositioning === 'AUTO');
      // ensure parent counter axis is fixed before stretching children
      const counterIsHug = dir === 'row' ? spec.h === 'hug' || spec.h === undefined : spec.w === 'hug' || spec.w === undefined;
      if (counterIsHug) this.fixCounterAxis(f, dir, spec);
      const specKids = kids.length === f.children.length ? kids : [...f.children];
      for (const c of stretchables) {
        try {
          if (c.layoutPositioning === 'ABS') continue;
          if ('layoutPositioning' in c && (c as any).layoutPositioning === 'ABSOLUTE') continue;
          // map back to the logical spec for counter-axis size checks
          const idx = f.children.indexOf(c);
          const specChild: any = specKids[idx];
          if (dir === 'row' && specChild && (typeof specChild.h === 'number' || specChild.h === 'hug')) continue;
          if (dir === 'col' && specChild && (typeof specChild.w === 'number' || specChild.w === 'hug')) continue;
          (c as FrameNode).layoutAlign = 'STRETCH';
        } catch (e) { /* noop */ }
      }
    }

    // Prototype scroll viewport
    if (spec.scroll) {
      try { f.overflowDirection = 'VERTICAL'; } catch (e) { /* noop */ }
    }

    // Visibility / opacity
    if (spec.hidden) f.visible = false;
    if (spec.opacity !== undefined) f.opacity = spec.opacity;
    this.captureLink(f, spec);
    return f;
  }

  private isAbs(n: SceneNode): boolean {
    return 'layoutPositioning' in n && (n as any).layoutPositioning === 'ABSOLUTE';
  }

  /** After children exist: if a frame had hug on its counter axis but children stretch, fix the size to the max extent. */
  private fixCounterAxis(f: FrameNode, dir: 'row' | 'col', spec: FrameSpec) {
    try {
      const kids = f.children.filter((c) => !this.isAbs(c));
      if (dir === 'row') {
        const maxH = Math.max(1, ...kids.map((k) => k.height));
        f.counterAxisSizingMode = 'FIXED';
        f.resize(f.width, Math.max(f.height, maxH));
      } else {
        const maxW = Math.max(1, ...kids.map((k) => k.width));
        f.counterAxisSizingMode = 'FIXED';
        f.resize(Math.max(f.width, maxW), f.height);
      }
    } catch (e) { this.ctx.warnings.push('fixCounterAxis: ' + String(e)); }
  }

  private applySizing(node: FrameNode | ComponentNode | InstanceNode, spec: { w?: Sizing; h?: Sizing; grow?: boolean }, parent: Parent, dir: 'row' | 'col' | 'none') {
    const inAuto = parent.type !== 'PAGE';
    const parentDir = parent.type !== 'PAGE' && 'layoutMode' in parent ? (parent as any).layoutMode : 'NONE';
    const w = spec.w, h = spec.h;

    try {
      // Horizontal — resize first, then pin the sizing mode
      if (w === 'fill') node.layoutSizingHorizontal = 'FILL';
      else if (w === 'hug') node.layoutSizingHorizontal = 'HUG';
      else if (typeof w === 'number') {
        if (node.width !== w) node.resize(w, node.height);
        node.layoutSizingHorizontal = 'FIXED';
      } else if (inAuto && parentDir === 'VERTICAL') node.layoutSizingHorizontal = 'FILL';
      else node.layoutSizingHorizontal = 'HUG';

      // Vertical
      if (h === 'fill') node.layoutSizingVertical = 'FILL';
      else if (h === 'hug') node.layoutSizingVertical = 'HUG';
      else if (typeof h === 'number') {
        if (node.height !== h) node.resize(node.width, h);
        node.layoutSizingVertical = 'FIXED';
      } else node.layoutSizingVertical = 'HUG';
    } catch (e) {
      try {
        if ('primaryAxisSizingMode' in node) {
          const al = node as FrameNode;
          if (al.layoutMode === 'HORIZONTAL') {
            al.primaryAxisSizingMode = typeof w === 'number' ? 'FIXED' : 'AUTO';
            al.counterAxisSizingMode = typeof h === 'number' ? 'FIXED' : 'AUTO';
          } else if (al.layoutMode === 'VERTICAL') {
            al.primaryAxisSizingMode = typeof h === 'number' ? 'FIXED' : 'AUTO';
            al.counterAxisSizingMode = typeof w === 'number' ? 'FIXED' : 'AUTO';
          }
        }
        if (typeof spec.w === 'number' || typeof spec.h === 'number') {
          node.resize(typeof spec.w === 'number' ? spec.w : node.width, typeof spec.h === 'number' ? spec.h : node.height);
        }
      } catch (e2) { /* noop */ }
    }
    if (spec.grow && inAuto) {
      try { node.layoutGrow = 1; } catch (e) { /* noop */ }
    }
  }

  /** After a child is placed into an auto-layout parent, interpret x/y as absolute positioning. */
  private applyChildPlacement(node: SceneNode, spec: VNode, parent: FrameNode, dir: 'row' | 'col' | 'none') {
    const x = spec.x, y = spec.y;
    if (spec.growRatio !== undefined && dir !== 'none') {
      try {
        if ('layoutGrow' in node) (node as any).layoutGrow = spec.growRatio;
        // ensure the frame is fixed on the main axis so grow applies
        if ('layoutSizingHorizontal' in node && dir === 'row') (node as any).layoutSizingHorizontal = 'FIXED';
        if ('layoutSizingHorizontal' in node && dir === 'col') (node as any).layoutSizingVertical = 'FIXED';
      } catch (e) { /* noop */ }
    }
    if (x === undefined && y === undefined) return;
    if (dir === 'none') {
      // free-positioned children
      try { (node as any).x = x ?? 0; (node as any).y = y ?? 0; } catch (e) { /* noop */ }
      return;
    }
    try {
      if ('layoutPositioning' in node) {
        (node as any).layoutPositioning = 'ABSOLUTE';
        (node as any).x = x ?? 0;
        (node as any).y = y ?? 0;
      }
    } catch (e) { /* noop */ }
  }

  // ── Text ───────────────────────────────────────────────────────────────────
  private renderText(spec: TextSpec, parent: Parent): TextNode {
    const t = figma.createText();
    const role = typeRole(spec.role ?? 'body');
    const arabic = spec.script === 'ar' || (spec.script !== 'en' && isArabic(spec.text));
    const m = arabic ? role.ar : role.en;
    const weight = spec.weight ?? m.weight;
    const hasOverride = spec.size !== undefined || spec.line !== undefined || spec.weight !== undefined;

    t.fontName = this.ctx.fonts.fontFor(arabic ? 'ar' : 'en', weight);
    t.fontSize = spec.size ?? m.size;
    t.lineHeight = { unit: 'PIXELS', value: spec.line ?? m.line };
    const ls = spec.ls !== undefined ? spec.ls : (arabic ? 0 : role.ls ?? 0);
    t.letterSpacing = { unit: 'PERCENT', value: ls * 100 };
    if (spec.upper) t.textCase = 'UPPER';
    if (spec.strike) t.textDecoration = 'STRIKETHROUGH';
    if (spec.underline) t.textDecoration = 'UNDERLINE';
    t.characters = spec.text;

    // Bind text style for consistency (unless overridden inline)
    if (!hasOverride) {
      const key = arabic ? 'ar' : 'en';
      const st = this.ctx.tokens.textStyles.get(`Type/${key.toUpperCase()}/${role.group}/${role.token}`);
      if (st) this.ctx.pending.push(t.setTextStyleIdAsync(st.id).catch(() => undefined));
    }

    t.fills = [this.paint(spec.color ?? 'text')];

    // Alignment
    const al = spec.align ?? 'start';
    if (al === 'center') t.textAlignHorizontal = 'CENTER';
    else if (al === 'end') t.textAlignHorizontal = this.ctx.rtl ? 'LEFT' : 'RIGHT';
    else if (al === 'left') t.textAlignHorizontal = 'LEFT';
    else if (al === 'right') t.textAlignHorizontal = 'RIGHT';
    else t.textAlignHorizontal = this.ctx.rtl ? 'RIGHT' : 'LEFT';

    t.name = spec.name ?? (spec.text.length > 26 ? spec.text.slice(0, 24).trim() + '…' : spec.text || 'Text');
    parent.appendChild(t);

    // Sizing
    const inAuto = parent.type !== 'PAGE';
    const w = spec.w;
    try {
      if (w === 'fill' || spec.grow) {
        t.textAutoResize = 'HEIGHT';
        t.layoutSizingHorizontal = 'FILL';
      } else if (typeof w === 'number') {
        t.resize(w, t.height);
        t.textAutoResize = 'HEIGHT';
        t.layoutSizingHorizontal = 'FIXED';
      } else {
        t.textAutoResize = 'WIDTH_AND_HEIGHT';
      }
      if (spec.h === 'fill') t.layoutSizingVertical = 'FILL';
      if (spec.truncate) {
        if (typeof w === 'number' || w === 'fill' || spec.grow) {
          t.textTruncation = 'ENDING';
          t.maxLines = 1;
        }
      }
    } catch (e) {
      this.ctx.warnings.push('text sizing: ' + String(e));
    }
    if (spec.opacity !== undefined) t.opacity = spec.opacity;
    if (spec.hidden) t.visible = false;
    return t;
  }

  // ── Icons (lazy SVG components → instances) ────────────────────────────────
  private iconComponent(name: string, colorKey: string, size: number, stroke?: number): ComponentNode {
    const lib = this.ctx.iconLibrary;
    const key = `${name}|${colorKey}|${size}|${stroke ?? ''}`;
    const existing = lib.children.find((c) => c.name === key);
    if (existing) return existing as ComponentNode;

    const colorHex = hex(colorKey);
    const raw = ICONS[name];
    if (!raw) throw new Error('Unknown icon: ' + name);
    const svg = raw
      .replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
      .replace(/stroke="currentColor"/g, `stroke="${colorHex}"`)
      .replace(/stroke-width="2"/g, `stroke-width="${stroke ?? 1.75}"`);
    const node = figma.createNodeFromSvg(svg);
    node.fills = [];
    const comp = figma.createComponentFromNode(node);
    comp.name = key;
    comp.fills = [];
    comp.clipsContent = false;
    lib.appendChild(comp);
    return comp;
  }

  private renderIcon(spec: IconSpec, parent: Parent): SceneNode {
    const comp = this.iconComponent(spec.icon, spec.color ?? 'text-2', spec.size ?? 20, spec.stroke);
    const instNode = comp.createInstance();
    instNode.name = `Icon/${spec.icon}`;
    parent.appendChild(instNode);
    if (spec.grow) { try { instNode.layoutGrow = 1; } catch (e) { /* noop */ } }
    if (spec.opacity !== undefined) instNode.opacity = spec.opacity;
    if (spec.hidden) instNode.visible = false;
    return instNode;
  }

  // ── Boxes ──────────────────────────────────────────────────────────────────
  private renderBox(spec: BoxSpec, parent: Parent): RectangleNode {
    const r = figma.createRectangle();
    r.name = spec.name ?? 'Box';
    r.strokes = [];
    r.fills = spec.bg ? [this.paint(spec.bg)] : [];
    r.cornerRadius = spec.circle ? 999 : radiusValue(spec.radius);
    parent.appendChild(r);
    try {
      if (spec.w === 'fill') r.layoutSizingHorizontal = 'FILL';
      else if (typeof spec.w === 'number') { r.resize(spec.w, r.height); r.layoutSizingHorizontal = 'FIXED'; }
      if (spec.h === 'fill') r.layoutSizingVertical = 'FILL';
      else if (typeof spec.h === 'number') { r.resize(r.width, spec.h); r.layoutSizingVertical = 'FIXED'; }
    } catch (e) { this.ctx.warnings.push('box sizing: ' + String(e)); }
    if (spec.border) {
      const b = typeof spec.border === 'string' ? { color: spec.border, side: 'all' as const } : spec.border;
      r.strokes = [this.paint(b.color)];
      r.strokeWeight = b.w ?? 1;
      r.strokeAlign = 'INSIDE';
    }
    if (spec.shadow && this.ctx.tokens.effectStyles.get(spec.shadow)) {
      this.ctx.pending.push(r.setEffectStyleIdAsync(this.ctx.tokens.effectStyles.get(spec.shadow)!.id).catch(() => undefined));
    }
    if (spec.grow) { try { r.layoutGrow = 1; } catch (e) { /* noop */ } }
    if (spec.opacity !== undefined) r.opacity = spec.opacity;
    if (spec.hidden) r.visible = false;
    return r;
  }

  // ── Progress ring (native ellipse arcs + centred content) ───────────────────
  private renderRing(spec: RingSpec, parent: Parent): FrameNode {
    const th = spec.thickness ?? 6;
    const f = figma.createFrame();
    f.name = spec.name ?? 'Progress ring';
    f.fills = [];
    f.clipsContent = false;
    f.resize(spec.size, spec.size);
    parent.appendChild(f);
    try { f.layoutMode = 'NONE'; } catch (e) { /* noop */ }
    f.x = 0; f.y = 0;

    const r = (spec.size - th) / 2;
    const cx = spec.size / 2, cy = spec.size / 2;

    // Track
    const track = figma.createEllipse();
    track.name = 'Track';
    track.resize(spec.size - th, spec.size - th);
    track.x = th / 2; track.y = th / 2;
    track.fills = [];
    track.strokes = [this.paint(spec.track ?? 'navy/100')];
    track.strokeWeight = th;
    track.strokeAlign = 'CENTER';
    f.appendChild(track);

    // Value arc — a vector path so it works identically everywhere
    const v = Math.max(0, Math.min(1, spec.value));
    if (v > 0.001) {
      const start = -Math.PI / 2;
      const end = start + Math.PI * 2 * v;
      const p0 = { x: cx + r * Math.cos(start), y: cy + r * Math.sin(start) };
      const p1 = { x: cx + r * Math.cos(end), y: cy + r * Math.sin(end) };
      const large = v > 0.5 ? 1 : 0;
      let d: string;
      if (v > 0.999) {
        // full circle: two half arcs
        d = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`;
      } else {
        d = `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
      }
      const arc = figma.createVector();
      arc.name = 'Value';
      arc.vectorPaths = [{ windingRule: 'NONE', data: d }];
      arc.fills = [];
      arc.strokes = [this.paint(spec.color ?? 'green/600')];
      arc.strokeWeight = th;
      arc.strokeCap = 'ROUND';
      // vector node origin is its bounding box; align via x/y relative to ring
      f.appendChild(arc);
      arc.x = 0; arc.y = 0;
    }
    // Centre content
    if (spec.children?.length) {
      let i = 0;
      for (const c of spec.children) {
        const node = this.render(c, f);
        if (c.kind === 'frame' || c.kind === 'text') {
          const w = (node as any).width ?? 0, h = (node as any).height ?? 0;
          (node as any).x = Math.round((spec.size - w) / 2) + (c.x ?? 0);
          (node as any).y = Math.round((spec.size - h) / 2) + (c.y ?? 0);
        }
        void i;
        i++;
      }
    }
    if (spec.opacity !== undefined) f.opacity = spec.opacity;
    return f;
  }

  // ── Raw SVG ────────────────────────────────────────────────────────────────
  private renderSvg(spec: SvgSpec, parent: Parent): FrameNode {
    let raw = spec.svg;
    if (!/width=/.test(raw)) raw = raw.replace('<svg', `<svg width="${spec.w}" height="${spec.h}"`);
    const f = figma.createNodeFromSvg(raw);
    f.name = spec.name ?? 'Illustration';
    f.fills = [];
    f.clipsContent = false;
    parent.appendChild(f);
    if (spec.opacity !== undefined) f.opacity = spec.opacity;
    return f;
  }

  // ── Borders ────────────────────────────────────────────────────────────────
  private applyBorder(n: FrameNode | ComponentNode | InstanceNode, border: FrameSpec['border']) {
    if (!border) return;
    const b = typeof border === 'string' ? { color: border, side: 'all' as const } : border;
    n.strokes = [this.paint(b.color)];
    n.strokeWeight = b.w ?? 1;
    n.strokeAlign = 'INSIDE';
    if (b.side && b.side !== 'all') {
      try {
        const w = b.w ?? 1;
        (n as any).strokeTopWeight = b.side === 'top' ? w : 0;
        (n as any).strokeBottomWeight = b.side === 'bottom' ? w : 0;
        if (this.ctx.rtl) {
          (n as any).strokeRightWeight = b.side === 'start' ? w : 0;
          (n as any).strokeLeftWeight = b.side === 'end' ? w : 0;
        } else {
          (n as any).strokeLeftWeight = b.side === 'start' ? w : 0;
          (n as any).strokeRightWeight = b.side === 'end' ? w : 0;
        }
      } catch (e) { this.ctx.warnings.push('border side: ' + String(e)); }
    }
  }

  // ── Paint + variable binding ───────────────────────────────────────────────
  private paint(c: ColorRef): SolidPaint {
    if (typeof c === 'string') {
      const key = colorVarName(c).replace('color/', '');
      const variable = this.ctx.tokens.color.get(key);
      const p = solid(hex(c));
      if (variable) {
        try { return figma.variables.setBoundVariableForPaint(p, 'color', variable); } catch (e) { return p; }
      }
      return p;
    }
    const key = colorVarName(c.token).replace('color/', '');
    const variable = this.ctx.tokens.color.get(key);
    const p = solid(hex(c.token), c.a);
    if (variable) {
      try { return figma.variables.setBoundVariableForPaint(p, 'color', variable); } catch (e) { return p; }
    }
    return p;
  }

  // ── Instances ──────────────────────────────────────────────────────────────
  private renderInstance(spec: InstSpec, parent: Parent): SceneNode {
    const set = this.ctx.components.getSet(spec.set);
    if (!set) throw new Error(`Unknown component set: ${spec.set}`);
    const props = { ...(set.defaultVariant ?? {}), ...(spec.props ?? {}) };
    // Variant lookup uses ONLY the axis keys (TEXT/BOOLEAN props are not part of the key)
    const axisProps: Record<string, string> = {};
    for (const k of set.axesKeys) axisProps[k] = props[k] ?? (set.defaultVariant?.[k] ?? '');
    const variantKey = variantName(axisProps);
    const comp = set.byVariant.get(variantKey);
    if (!comp) throw new Error(`No variant "${variantKey}" in ${spec.set}. Known: ${[...set.byVariant.keys()].slice(0, 6).join(' | ')}`);

    const instance = comp.createInstance();
    if (spec.name) instance.name = spec.name;
    parent.appendChild(instance);

    // Instance-level sizing overrides
    try {
      if (spec.w !== undefined) {
        if (spec.w === 'fill') instance.layoutSizingHorizontal = 'FILL';
        else if (spec.w === 'hug') instance.layoutSizingHorizontal = 'HUG';
        else { instance.layoutSizingHorizontal = 'FIXED'; instance.resize(spec.w, instance.height); }
      }
      if (spec.h !== undefined) {
        if (spec.h === 'fill') instance.layoutSizingVertical = 'FILL';
        else if (spec.h === 'hug') instance.layoutSizingVertical = 'HUG';
        else { instance.layoutSizingVertical = 'FIXED'; instance.resize(instance.width, spec.h); }
      }
      if (spec.grow) instance.layoutGrow = 1;
    } catch (e) { this.ctx.warnings.push('inst sizing: ' + String(e)); }

    // Component properties (text props & boolean props & variant props)
    const setProps: Record<string, string | boolean> = {};
    for (const def of set.props) {
      if (def.type === 'TEXT' && props[def.name] !== undefined) setProps[def.key] = String(props[def.name]);
      else if (def.type === 'BOOLEAN' && props[def.name] !== undefined) setProps[def.key] = props[def.name] === 'true' || (props[def.name] as any) === true;
      else if (def.type === 'VARIANT' && props[def.name] !== undefined) setProps[def.name] = props[def.name];
    }
    if (Object.keys(setProps).length) {
      try { instance.setProperties(setProps); } catch (e) { this.ctx.warnings.push('setProperties: ' + String(e)); }
    }

    // Direct overrides by layer name
    if (spec.o) this.applyOverrides(instance, spec.o);

    if (spec.hidden) instance.visible = false;
    if (spec.on?.click && this.ctx.prototype) this.ctx.links.push({ node: instance, ...spec.on.click });
    else if (spec.on?.click) { /* links only collected on prototype page */ }
    return instance;
  }

  private applyOverrides(inst: InstanceNode, o: Overrides, depth = 0) {
    if (depth > 6) return;
    for (const [key, ov] of Object.entries(o)) {
      // exact match first, then prefix match (handles "Badge 1", duplicates)
      let layer: SceneNode | null = null;
      try {
        layer = inst.findOne((n) => n.name === key);
        if (!layer) layer = inst.findOne((n) => n.name.startsWith(key));
      } catch (e) { /* noop */ }
      if (!layer) continue;
      this.applyOverride(layer, ov, depth);
    }
  }

  private applyOverride(layer: SceneNode, ov: Override, depth: number) {
    try {
      if (ov.text !== undefined) {
        if (layer.type === 'TEXT') { layer.characters = ov.text; layer.name = ov.text.length > 26 ? ov.text.slice(0, 24) + '…' : ov.text || layer.name; }
        else {
          const t = layer.findOne((n) => n.type === 'TEXT');
          if (t) { (t as TextNode).characters = ov.text; }
        }
      }
      if (ov.icon !== undefined) {
        if (layer.type === 'INSTANCE') {
          const main = layer.mainComponent;
          const m = main ? /^([^|]+)\|([^|]+)\|(\d+)\|(.*)$/.exec(main.name) : null;
          if (m) {
            const comp = this.iconComponent(ov.icon, m[2], Number(m[3]), m[4] ? Number(m[4]) : undefined);
            layer.swapComponent(comp);
            layer.name = `Icon/${ov.icon}`;
          }
        }
      }
      if (ov.color !== undefined) {
        if ('fills' in layer) {
          const paint = this.paint(ov.color); (layer as any).fills = [paint];
        }
      }
      if (ov.visible !== undefined) layer.visible = ov.visible;
      if (ov.inst) {
        const [setName, props] = ov.inst;
        const set = this.ctx.components.getSet(setName);
        if (set && layer.type === 'INSTANCE') {
          const variantComp = set.byVariant.get(variantName({ ...(set.defaultVariant ?? {}), ...props }));
          if (variantComp) layer.swapComponent(variantComp);
        }
      }
      if (ov.o) this.applyOverrides(layer as InstanceNode, ov.o, depth + 1);
    } catch (e) {
      this.ctx.warnings.push('override: ' + String(e));
    }
  }

  /** Capture prototype click links for ordinary (non-instance) nodes too. */
  captureLink(node: SceneNode, vnode: VNode) {
    if (vnode.on?.click && this.ctx.prototype) {
      this.ctx.links.push({ node, ...vnode.on.click });
    }
  }
}

// Re-export helpers used by the screen builder for prototype wiring
export async function wirePrototype(links: LinkRecord[], targets: Map<string, FrameNode>) {
  // Resolve target ids first
  const resolved = links.filter((l) => l.back || l.url || (l.to && targets.has(l.to)));
  for (const link of resolved) {
    try {
      let action: Action;
      if (link.back) action = { type: 'BACK' };
      else if (link.url) action = { type: 'URL', url: link.url, openInNewTab: true };
      else {
        const dest = targets.get(link.to!)!;
        action = {
          type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE',
          transition: { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.25 },
          resetScrollPosition: true, resetInteractiveComponents: true,
        } as Action;
      }
      await (link.node as any).setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [action] }]);
    } catch (e) {
      /* reactions may be unsupported on some node types — non-fatal */
    }
  }
  return resolved.length;
}
