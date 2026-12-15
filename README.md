# MASAR — منصة المنح الدراسية · Design System & Screens

Complete UI/UX system and product screens for **MASAR** — an institutional scholarship discovery & recommendation platform for Palestinian students (Arabic-first, RTL, with LTR/EN support).

Everything is authored once as renderer-agnostic VNode trees (`figma-plugin/src/screens/*`) and rendered either:

- **into Figma** by the plugin (`figma-plugin/src/main.ts` → `plugin/code.js`) — real Auto Layout frames, variables, text/effect/grid styles, component sets with variants, and working prototype reactions;
- **into HTML** for pixel QA (`figma-plugin/scripts/preview.mjs` → `preview/html/*.html`, screenshots in `preview/png/`).

## Figma pages (created by the plugin)

| Page | Contents | Screens |
|---|---|---|
| `00 — Design System` | Foundations, 37 component sets (variants + props), icon library, component boards | 3 boards |
| `01 — Public Website` | Institutional header/footer, hero, featured, how it works, stats, success stories, FAQ | 1 |
| `02 — Student Application` | 6 auth screens · 10 onboarding steps · explorer · recommendations · saved · profile | 22 |
| `03 — Scholarship Details` | Public + signed-in variants: overview, funding, eligibility, language, documents, procedure, dates, source & verification | 2 |
| `04 — Student Dashboard` | Welcome, KPIs, profile completion, deadline list, recent, application tracker, notifications | 1 |
| `05 — Admin Dashboard` | Overview, scholarship table, add, verify, sources, students, recommendation monitoring, notifications, activity log | 9 |
| `06 — Responsive Designs` | Breakpoint rules board + redesigned 1280 / 768 / 390 layouts | 11 |
| `07 — Interactive Prototype` | Prototype map + desktop & mobile frames wired with click reactions (5 flows, flow starting points) | 12 |

## Design language

- **Palette**: Primary Navy `#142D46`, Secondary Navy `#203F5B`, Institutional Green `#26745E`, Muted Green `#EAF3EF`, BG `#F6F8FA`, Surface `#FFFFFF`, Text `#243648`, Secondary text `#788796`, Border `#E4EAF0`, Warning `#B9823E`, Error `#B94D4D` (exposed as `color/*` Figma variables + `Color/*` paint styles).
- **Type**: IBM Plex Sans Arabic (AR) + Inter (EN); 30+ role styles (`Type/AR|EN/...`) with matching line-heights.
- **Spacing**: 8-pt scale (`space/*` variables) · **Radii** `radius/*` · **Elevation** `Elevation/xs..xl` · **Grid** `Grid/Desktop 1440 …`.
- **Icons**: 240 Lucide-style outline icons as `Icon/{name}` components generated into an "Icon library" frame.
- **RTL**: all layout is authored in logical reading order; the Figma renderer mirrors padding/order for RTL pages.

## Build & run

```bash
cd figma-plugin
npm install          # once
node build.mjs       # → plugin/code.js   (Figma plugin bundle)
node scripts/preview.mjs            # → ../preview/html/*.html (60 screens)
node scripts/preview.mjs --only=stu # subset
node scripts/audit.mjs              # static audit: variants, props, icons, color tokens
```

Then in Figma: **Plugins → Development → Import plugin from manifest…** → pick `figma-plugin/manifest.json` → run **MASAR — Design System & Screens Builder**. The plugin is idempotent: re-running rebuilds component sets and replaces screens by name.

## Repository layout

```
figma-plugin/
  src/core/        vdom model, tokens, data (sample content), icon data, registry
  src/components/  37 component definitions (base, patterns, nav, data-display)
  src/screens/     screen definitions — one file per Figma page
  src/figma/       Figma renderer (auto layout, variables, styles, instances, prototype links)
  src/html/        HTML renderer for previews
  src/main.ts      plugin entry
  scripts/         gen-icons.mjs · preview.mjs · audit.mjs
preview/
  html/            static HTML previews (one per screen)
  png/             QA screenshots
```

All content (scholarships, students, activity, stats) is **illustrative sample data** for design purposes.
