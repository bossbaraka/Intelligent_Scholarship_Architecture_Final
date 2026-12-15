// ─────────────────────────────────────────────────────────────────────────────
// Component registry — shared between the Figma builder and the HTML QA
// renderer so the exact same visual definitions produce both outputs.
// ─────────────────────────────────────────────────────────────────────────────
import type { VNode, Overrides } from './vdom';
import type { ComponentNode } from '@figma/plugin-typings';

export interface PropDef {
  name: string;
  type: 'TEXT' | 'BOOLEAN' | 'VARIANT';
  default: string;
}

export interface ComponentDef {
  /** set name, e.g. 'Button' (exposed as Figma component set) */
  name: string;
  description?: string;
  props?: PropDef[];
  defaultProps?: Record<string, string>;
  /** axes for variant generation, e.g. { Variant: ['Primary','Secondary'], Size: ['MD','SM'] } */
  axes?: Record<string, string[]>;
  /** optional axis combination filter */
  filter?: (v: Record<string, string>) => boolean;
  /** single definition (no variants) or per-variant render */
  render?: (props: Record<string, string>, o?: Overrides) => VNode;
  renderVariant?: (variant: Record<string, string>, props: Record<string, string>, o?: Overrides) => VNode;
  /** docs layout on the design-system page */
  docLayout?: 'row' | 'col' | 'grid';
  /** docs note: show all variants in one row */
  docColumns?: number;
}

export interface FigmaComponentSet {
  set: ComponentSetNode;
  name: string;
  props: { name: string; key: string; type: 'TEXT' | 'BOOLEAN' | 'VARIANT' }[];
  axesKeys: string[];
  byVariant: Map<string, ComponentNode>;
  defaultVariant?: Record<string, string>;
}

export interface ComponentRegistry {
  defs: Map<string, ComponentDef>;
  sets: Map<string, FigmaComponentSet>;
  register(def: ComponentDef): void;
  getSet(name: string): FigmaComponentSet | undefined;
}
