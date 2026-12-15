// Preview entry: renders VNode screens to static HTML (and PNG via scripts/shoot.mjs)
import { htmlDocument, type HtmlContext } from './html/render';
import { makeRegistry } from './core/hooks';
import { registerAllComponents } from './components';
import type { VNode } from './core/vdom';
import { screenRegistry } from './screens';

export interface PreviewScreen {
  key: string;
  title: string;
  page: string;
  vnode: VNode;
  width: number;
  height?: number;
  bg?: string;
  dir?: 'rtl' | 'ltr';
}

let _registry: ReturnType<typeof makeRegistry> | null = null;
export function getRegistry() {
  if (!_registry) {
    _registry = makeRegistry();
    registerAllComponents(_registry);
  }
  return _registry;
}

export function getAllPreviews(): PreviewScreen[] {
  return screenRegistry.map((s) => {
    const vnode = typeof s.build === 'function' ? s.build(getRegistry()) : s.build;
    return { key: s.key, title: s.title, page: s.page, vnode, width: s.width, height: s.height, bg: s.bg, dir: s.dir ?? 'rtl' };
  });
}

export function renderPreviewHtml(s: PreviewScreen): string {
  const ctx: HtmlContext = { registry: getRegistry(), dir: s.dir ?? 'rtl' };
  return htmlDocument(s.vnode, ctx, s.width, s.bg ?? '#F6F8FA');
}
