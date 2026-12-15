// ─────────────────────────────────────────────────────────────────────────────
// Turns ComponentDefs into real Figma ComponentSets (variants + properties).
// Text properties are bound to representative text layers so instances can be
// overridden through the properties panel (and via setProperties()).
// ─────────────────────────────────────────────────────────────────────────────
import type { VNode, Overrides } from '../core/vdom';
import { variantName, variants } from '../core/vdom';
import type { ComponentDef, ComponentRegistry, FigmaComponentSet } from '../core/components';
import { FigmaRenderer, type RenderContext } from './render';

function classifyText(t: string): 'ar' | 'en' {
  return /[\u0600-\u06FF]/.test(t) ? 'ar' : 'en';
}

/** Find the first text node in a VNode tree. */
function firstText(n: VNode): Extract<VNode, { kind: 'text' }> | null {
  if (n.kind === 'text') return n;
  if (n.kind === 'frame') {
    for (const c of n.children ?? []) { const t = firstText(c); if (t) return t; }
  }
  return null;
}

/** Find a node by layer name, breadth-first. */
function findByName(n: VNode, name: string): VNode | null {
  if (n.name === name) return n;
  if (n.kind === 'frame') {
    for (const c of n.children ?? []) { const f = findByName(c, name); if (f) return f; }
  }
  return null;
}

export interface BuiltSetResult {
  figmaSet: ComponentSetNode;
  registryEntry: FigmaComponentSet;
}

/**
 * Build a component set on the page from `def`.
 * Variant axes produce the variants; TEXT props bind to named text layers
 * (`#propName` layer name convention) or the first text layer; BOOLEAN props
 * bind to layers named `#propName`.
 */
export function buildComponentSet(
  renderer: FigmaRenderer,
  def: ComponentDef,
): FigmaComponentSet {
  const ctx = renderer.ctx;
  const page = ctx.page;

  const axisNames = Object.keys(def.axes ?? {});
  const propDefs = def.props ?? [];

  // Which variant combos to build
  let combos: Record<string, string>[];
  if (def.renderVariant) {
    combos = axisNames.length ? variants(def.axes!, def.filter) : [{}];
  } else {
    combos = axisNames.length ? variants(def.axes!, def.filter) : [{}];
  }

  const built: { comp: ComponentNode; variant: Record<string, string> }[] = [];

  for (const variant of combos) {
    const props: Record<string, string> = { ...(def.defaultProps ?? {}), ...variant };
    let vnode: VNode;
    if (def.renderVariant) vnode = def.renderVariant(variant, props);
    else if (def.render) vnode = def.render(props);
    else throw new Error(`Component ${def.name} has no render`);

    if (vnode.kind !== 'frame') throw new Error(`Component ${def.name} root must be a frame`);
    // A component root must be hug or fixed; never 'fill'
    const rootSpec = { ...vnode, w: vnode.w === 'fill' ? 'hug' : vnode.w, h: vnode.h === 'fill' ? 'hug' : vnode.h };

    const comp = renderer.buildComponentRoot(rootSpec);
    comp.name = variantName(variant) || def.name;
    comp.x = 0; comp.y = 0;
    built.push({ comp, variant });
  }

  // Combine into a component set (requires all components to be siblings)
  const comps = built.map((b) => b.comp);
  const set = figma.combineAsVariants(comps, page);
  set.name = def.name;
  if (def.description) set.description = def.description;

  // Layout the variants in a tidy grid inside the set
  layoutVariants(set, built, axisNames);

  // ── Component properties ────────────────────────────────────────────────
  const propEntries: FigmaComponentSet['props'] = [];

  for (const pd of propDefs) {
    if (pd.type === 'TEXT') {
      const key = set.addComponentProperty(pd.name, 'TEXT', pd.default);
      propEntries.push({ name: pd.name, key, type: 'TEXT' });
      // bind to representative layers across all variants
      for (const { comp } of built) {
        bindTextProp(comp, pd.name, key, pd.default);
      }
    } else if (pd.type === 'BOOLEAN') {
      const key = set.addComponentProperty(pd.name, 'BOOLEAN', pd.default === 'true');
      propEntries.push({ name: pd.name, key, type: 'BOOLEAN' });
      for (const { comp } of built) {
        bindBoolProp(comp, pd.name, key);
      }
    }
  }
  // Variant axes are implicit properties; record them for setProperties()
  for (const ax of axisNames) {
    propEntries.push({ name: ax, key: ax, type: 'VARIANT' });
  }

  const byVariant = new Map<string, ComponentNode>();
  for (const b of built) byVariant.set(variantName(b.variant), b.comp);

  // Default variant: the first combo
  const defaultVariant = combos[0] ?? {};

  const entry: FigmaComponentSet = {
    set, name: def.name, props: propEntries, axesKeys: axisNames, byVariant, defaultVariant,
  };
  ctx.components.sets.set(def.name, entry);
  return entry;
}

function layoutVariants(set: ComponentSetNode, built: { comp: ComponentNode; variant: Record<string, string> }[], axisNames: string[]) {
  // Simple flow layout: variants of the last axis vary along X, earlier axes along Y
  const gap = 24;
  let x = 0, y = 0, rowH = 0, colH = 0;
  const maxPerRow = Math.max(1, Math.min(built.length, axisNames.length > 1 ? 4 : 8));
  built.forEach(({ comp }, i) => {
    const col = i % maxPerRow;
    const row = Math.floor(i / maxPerRow);
    comp.x = col * (comp.width + gap);
    comp.y = row * 0;
    if (i === maxPerRow - 1) { rowH = Math.max(rowH, comp.height); void rowH; }
    void colH;
  });
  // Re-flow: compute per-row max height
  let curX = 0, curY = 0, lineH = 0;
  built.forEach(({ comp }, i) => {
    const col = i % maxPerRow;
    if (col === 0 && i > 0) { curY += lineH + gap; curX = 0; lineH = 0; }
    comp.x = curX; comp.y = curY;
    curX += comp.width + gap;
    lineH = Math.max(lineH, comp.height);
  });
  void x; void y;
  // Let the set hug its children
  try {
    set.resize(Math.max(...built.map((b) => b.comp.x + b.comp.width)) + 24, Math.max(...built.map((b) => b.comp.y + b.comp.height)) + 24);
  } catch (e) { /* noop */ }
}

function bindTextProp(comp: ComponentNode, propName: string, key: string, defaultText: string) {
  // Convention 1: a layer named `#propName` (or `#propName` anywhere in the tree)
  let layer: SceneNode | null = null;
  try { layer = comp.findOne((n) => n.name === `#${propName}`); } catch (e) { /* noop */ }
  if (!layer) {
    try { layer = comp.findOne((n) => n.type === 'TEXT' && n.name === propName); } catch (e) { /* noop */ }
  }
  if (layer && layer.type === 'TEXT') {
    try {
      layer.componentPropertyReferences = { characters: key };
      // keep text in sync with the default
      void defaultText;
      return;
    } catch (e) { /* noop */ }
  }
  // Convention 2: any occurrence of the default string inside a text layer
  if (defaultText && defaultText.length > 1) {
    try {
      const texts = comp.findAll((n) => n.type === 'TEXT') as TextNode[];
      const target = texts.find((t) => t.characters.includes(defaultText));
      if (target) {
        target.componentPropertyReferences = { characters: key };
        try { target.setRangeCharacters(0, 1, target.characters.slice(0, 0)); } catch (e) { /* noop */ }
      }
    } catch (e) { /* noop */ }
  }
}

function bindBoolProp(comp: ComponentNode, propName: string, key: string) {
  try {
    const layer = comp.findOne((n) => n.name === `#${propName}` || n.name === `#${propName} 1` || n.name === propName);
    if (layer) layer.componentPropertyReferences = { visible: key };
  } catch (e) { /* noop */ }
}

// ── Registry implementation ───────────────────────────────────────────────────
export function makeRegistry(): ComponentRegistry {
  return {
    defs: new Map(),
    sets: new Map(),
    register(def: ComponentDef) { this.defs.set(def.name, def); },
    getSet(name: string) { return this.sets.get(name); },
  };
}
