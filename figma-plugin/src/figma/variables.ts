// ─────────────────────────────────────────────────────────────────────────────
// Figma variables & shared styles derived from core/tokens.ts
// ─────────────────────────────────────────────────────────────────────────────
import { COLORS, SPACING_VARS, spacingValue, RADIUS, TYPE_ROLES, typeRole, WEIGHT_NAMES, SHADOWS, rgba } from '../core/tokens';
import type { FontRegistry } from './fonts';

export interface TokenStore {
  collection: VariableCollection;
  color: Map<string, Variable>; // 'navy/900' etc.
  radius: Map<string, Variable>;
  space: Map<string, Variable>;
  typeVars: Map<string, Variable>; // fontSize / lineHeight per role
  textStyles: Map<string, TextStyle>;
  paintStyles: Map<string, PaintStyle>;
  effectStyles: Map<string, EffectStyle>;
  gridStyles: Map<string, GridStyle>;
}

export function rgb(hexColor: string): RGB {
  const h = hexColor.replace('#', '');
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255,
  };
}
export function solid(hexColor: string, alpha = 1): SolidPaint {
  return { type: 'SOLID', color: rgb(hexColor), opacity: alpha };
}

/** Build the full token store. Idempotent: re-uses existing collection by name. */
export async function buildTokens(fonts: FontRegistry): Promise<TokenStore> {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  let collection = collections.find((c) => c.name === 'MASAR');
  let fresh = false;
  if (!collection) {
    collection = figma.variables.createVariableCollection('MASAR');
    fresh = true;
  }
  const modeId = collection.defaultModeId;

  const existing = await figma.variables.getLocalVariablesAsync();
  const byName = new Map<string, Variable>();
  for (const v of existing) if (v.variableCollectionId === collection.id) byName.set(v.name, v);

  const ensure = (name: string, type: VariableResolvedDataType, value: VariableValue, description?: string): Variable => {
    let v = byName.get(name);
    if (!v) {
      v = figma.variables.createVariable(name, collection!, type);
      byName.set(name, v);
    }
    v.setValueForMode(modeId, value);
    if (description) v.description = description;
    return v;
  };

  // ── Colors ──────────────────────────────────────────────────────────────
  const color = new Map<string, Variable>();
  for (const [key, hexColor] of Object.entries(COLORS)) {
    const c = rgb(hexColor);
    const value: RGBA = { r: c.r, g: c.g, b: c.b, a: 1 };
    color.set(key, ensure(`color/${key}`, 'COLOR', value));
  }

  // ── Radius ──────────────────────────────────────────────────────────────
  const radius = new Map<string, Variable>();
  for (const [k, v] of Object.entries(RADIUS)) {
    if (k === 'full') continue;
    radius.set(k, ensure(`radius/${k}`, 'FLOAT', v));
  }

  // ── Spacing ─────────────────────────────────────────────────────────────
  const space = new Map<string, Variable>();
  for (const s of SPACING_VARS) {
    space.set(s, ensure(`space/${s}`, 'FLOAT', spacingValue(s)));
  }

  // ── Typography variables (size + line-height per role, AR baseline) ─────
  const typeVars = new Map<string, Variable>();
  for (const role of TYPE_ROLES) {
    typeVars.set(`font-size/${role.token}`, ensure(`type/${role.token}/font-size`, 'FLOAT', role.ar.size));
    typeVars.set(`line-height/${role.token}`, ensure(`type/${role.token}/line-height`, 'FLOAT', role.ar.line));
  }

  // ── Shared styles ───────────────────────────────────────────────────────
  const [paintStyles, textStyles, effectStyles, gridStyles] = await Promise.all([
    figma.getLocalPaintStylesAsync(),
    figma.getLocalTextStylesAsync(),
    figma.getLocalEffectStylesAsync(),
    figma.getLocalGridStylesAsync(),
  ]);
  const paintMap = new Map(paintStyles.map((s) => [s.name, s]));
  const textMap = new Map(textStyles.map((s) => [s.name, s]));
  const effectMap = new Map(effectStyles.map((s) => [s.name, s]));
  const gridMap = new Map(gridStyles.map((s) => [s.name, s]));

  // Paint styles: one per color token (as paint + bound variable)
  for (const [key] of Object.entries(COLORS)) {
    const name = `Color/${key}`;
    let st = paintMap.get(name);
    if (!st) { st = figma.createPaintStyle(); st.name = name; paintMap.set(name, st); }
    const painted = figma.variables.setBoundVariableForPaint(solid(COLORS[key]), 'color', color.get(key)!);
    st.paints = [painted];
    st.description = `MASAR color token · color/${key}`;
  }

  // Text styles: AR and EN variants per role
  for (const role of TYPE_ROLES) {
    for (const lang of ['AR', 'EN'] as const) {
      const m = lang === 'AR' ? role.ar : role.en;
      const name = `Type/${lang}/${role.group}/${role.token}`;
      let st = textMap.get(name);
      if (!st) { st = figma.createTextStyle(); st.name = name; textMap.set(name, st); }
      st.fontName = fonts.fontFor(lang === 'AR' ? 'ar' : 'en', m.weight);
      st.fontSize = m.size;
      st.lineHeight = { unit: 'PIXELS', value: m.line };
      st.letterSpacing = { unit: 'PERCENT', value: (role.ls ?? 0) * 100 };
      st.textCase = role.upper ? 'UPPER' : 'ORIGINAL';
      st.description = `MASAR type role · ${role.token}${role.note ? ' · ' + role.note : ''}`;
      try {
        st.setBoundVariable('fontSize', typeVars.get(`font-size/${role.token}`)!);
        st.setBoundVariable('lineHeight', typeVars.get(`line-height/${role.token}`)!);
      } catch (e) { /* binding is best-effort */ }
    }
  }

  // Effect styles
  for (const [name] of Object.entries(SHADOWS)) {
    const styleName = `Elevation/${name}`;
    let st = effectMap.get(styleName);
    if (!st) { st = figma.createEffectStyle(); st.name = styleName; effectMap.set(styleName, st); }
    st.effects = SHADOWS[name].map((s) => ({
      type: 'DROP_SHADOW' as const, color: { ...rgb(s.color), a: s.alpha },
      offset: { x: s.x, y: s.y }, radius: s.blur, spread: s.spread, visible: true, blendMode: 'NORMAL' as const,
    }));
  }

  // Grid styles per breakpoint (12/8/4 column, 24/16 gutter)
  const grids: { name: string; count: number; gutter: number; margin: number; type: 'COLUMNS' }[] = [
    { name: 'Grid/Desktop 1440', count: 12, gutter: 24, margin: 80, type: 'COLUMNS' },
    { name: 'Grid/Laptop 1280', count: 12, gutter: 24, margin: 56, type: 'COLUMNS' },
    { name: 'Grid/Tablet 768', count: 8, gutter: 16, margin: 32, type: 'COLUMNS' },
    { name: 'Grid/Mobile 390', count: 4, gutter: 16, margin: 16, type: 'COLUMNS' },
  ];
  for (const g of grids) {
    let st = gridMap.get(g.name);
    if (!st) { st = figma.createGridStyle(); st.name = g.name; gridMap.set(g.name, st); }
    st.layoutGrids = [{ pattern: 'COLUMNS', sectionSize: 0, count: g.count, gutterSize: g.gutter, offset: g.margin, alignment: 'STRETCH', visible: true, color: { r: 0.15, g: 0.45, b: 0.7, a: 0.08 } }];
  }

  return { collection, color, radius, space, typeVars, textStyles: textMap, paintStyles: paintMap, effectStyles: effectMap, gridStyles: gridMap };
}

/** Convenience for color lookup that tolerates tokens not in the map. */
export function tokenColor(store: TokenStore, key: string): Variable | undefined {
  return store.color.get(key);
}
