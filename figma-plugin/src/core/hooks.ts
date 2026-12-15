// Registry factory shared by plugin and preview (no Figma API usage).
import type { ComponentDef, ComponentRegistry, FigmaComponentSet } from './components';

export function makeRegistry(): ComponentRegistry {
  return {
    defs: new Map<string, ComponentDef>(),
    sets: new Map<string, FigmaComponentSet>(),
    register(def: ComponentDef) { this.defs.set(def.name, def); },
    getSet(name: string) { return this.sets.get(name); },
  };
}
