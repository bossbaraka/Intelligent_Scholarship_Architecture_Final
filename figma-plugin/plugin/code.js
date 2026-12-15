(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/figma/fonts.ts
  var AR_PREFERRED = ["IBM Plex Sans Arabic", "Noto Sans Arabic", "Noto Kufi Arabic", "Cairo", "Tajawal", "Almarai", "Inter"];
  var EN_PREFERRED = ["Inter", "IBM Plex Sans", "Roboto", "Arial"];
  var WEIGHT_ALIASES = {
    300: ["light", "regular"],
    400: ["regular", "normal", "book", "roman", "medium"],
    500: ["medium", "semibold", "semibold", "regular"],
    600: ["semibold", "semibold", "semi bold", "demibold", "demi bold", "bold", "medium"],
    700: ["bold", "semibold", "black"]
  };
  var norm = (s) => s.toLowerCase().replace(/[\s_-]/g, "");
  async function resolveFonts() {
    const available = await figma.listAvailableFontsAsync();
    const byFamily = /* @__PURE__ */ new Map();
    for (const f of available) {
      if (!byFamily.has(f.fontName.family)) byFamily.set(f.fontName.family, /* @__PURE__ */ new Set());
      byFamily.get(f.fontName.family).add(f.fontName.style);
    }
    const pick = (preferred) => {
      for (const family of preferred) {
        const stylesSet = byFamily.get(family);
        if (!stylesSet) continue;
        const styles = {};
        const list = [...stylesSet];
        for (const w of [300, 400, 500, 600, 700]) {
          const aliases = WEIGHT_ALIASES[w];
          let found;
          for (const a of aliases) {
            found = list.find((s) => norm(s) === a);
            if (found) break;
          }
          if (found) styles[w] = found;
        }
        if (styles[400]) {
          for (const w of [300, 400, 500, 600, 700]) {
            if (styles[w]) continue;
            const keys = Object.keys(styles).map(Number).sort((a, b) => Math.abs(a - w) - Math.abs(b - w));
            styles[w] = styles[keys[0]];
          }
          return { family, styles };
        }
      }
      throw new Error("No usable font family found. Tried: " + preferred.join(", "));
    };
    const ar = pick(AR_PREFERRED);
    const en = pick(EN_PREFERRED);
    const loaded = /* @__PURE__ */ new Set();
    const load = async (f) => {
      const styles = new Set(Object.values(f.styles));
      for (const style of styles) {
        const key = f.family + "::" + style;
        if (loaded.has(key)) continue;
        await figma.loadFontAsync({ family: f.family, style });
        loaded.add(key);
      }
    };
    await load(ar);
    if (en.family !== ar.family) await load(en);
    else en.styles = ar.styles;
    const fontFor = (script, weight) => {
      var _a, _b;
      const face = script === "ar" ? ar : en;
      const w = (_a = [700, 600, 500, 400, 300].find((x) => x <= weight)) != null ? _a : 400;
      return { family: face.family, style: (_b = face.styles[w]) != null ? _b : face.styles[400] };
    };
    return { ar, en, fontFor };
  }

  // src/core/tokens.ts
  var COLORS = {
    // Brand — Navy
    "navy/900": "#142D46",
    "navy/800": "#203F5B",
    "navy/700": "#2B4C6B",
    "navy/600": "#3B5E7E",
    "navy/500": "#567596",
    "navy/200": "#C9D6E2",
    "navy/100": "#E1E9F1",
    "navy/50": "#EFF3F7",
    // Brand — Institutional green
    "green/800": "#1D5949",
    "green/700": "#226553",
    "green/600": "#26745E",
    "green/500": "#33876F",
    "green/200": "#BFDDD2",
    "green/100": "#D6E8E1",
    "green/50": "#EAF3EF",
    // Neutrals — surfaces & text
    "bg": "#F6F8FA",
    "bg-subtle": "#F1F4F7",
    "surface": "#FFFFFF",
    "surface-2": "#FAFBFC",
    "surface-3": "#F3F6F9",
    "border": "#E4EAF0",
    "border-strong": "#D2DBE4",
    "border-navy": "#B9C8D8",
    "text": "#243648",
    "text-2": "#5F7183",
    "text-muted": "#788796",
    "text-disabled": "#A5B1BC",
    "text-on-navy": "#FFFFFF",
    "text-on-navy-2": "#C3D1DE",
    "text-on-navy-3": "#93A9BE",
    // Semantic
    "success/700": "#1D5949",
    "success/600": "#26745E",
    "success/50": "#EAF3EF",
    "success/border": "#BFDDD2",
    "warning/700": "#8A5E27",
    "warning/600": "#B9823E",
    "warning/50": "#FBF3E6",
    "warning/border": "#EBD5B3",
    "error/700": "#8F3737",
    "error/600": "#B94D4D",
    "error/50": "#FBEDED",
    "error/border": "#EDC4C4",
    "info/700": "#274E76",
    "info/600": "#2F6296",
    "info/50": "#ECF2F9",
    "info/border": "#C4D6E8",
    // Accent (featured / gold, used sparingly)
    "gold/700": "#8A5E27",
    "gold/600": "#B9823E",
    "gold/50": "#FBF3E6",
    "gold/border": "#EBD5B3",
    // Scrim
    "scrim": "#142D46",
    // Focus ring
    "focus": "#2F7CC4",
    "focus-soft": "#DCEEFB"
  };
  var COLOR_GROUPS = [
    { title: "Primary Navy", note: "Identity, navigation, primary actions", tokens: ["navy/900", "navy/800", "navy/700", "navy/600", "navy/500", "navy/200", "navy/100", "navy/50"] },
    { title: "Institutional Green", note: "Verification, success, recommendation", tokens: ["green/800", "green/700", "green/600", "green/500", "green/200", "green/100", "green/50"] },
    { title: "Surfaces & Borders", note: "Backgrounds, surfaces, dividers", tokens: ["bg", "bg-subtle", "surface", "surface-2", "surface-3", "border", "border-strong", "border-navy"] },
    { title: "Text", note: "Foreground, inverse, disabled", tokens: ["text", "text-2", "text-muted", "text-disabled", "text-on-navy", "text-on-navy-2", "text-on-navy-3"] },
    { title: "Semantic", note: "Success, warning, error, info", tokens: ["success/700", "success/600", "success/50", "success/border", "warning/700", "warning/600", "warning/50", "warning/border", "error/700", "error/600", "error/50", "error/border", "info/700", "info/600", "info/50", "info/border", "gold/700", "gold/600", "gold/50", "gold/border"] },
    { title: "Utility", note: "Scrim & focus", tokens: ["scrim", "focus", "focus-soft"] }
  ];
  var ALIASES = {
    "primary": "navy/900",
    "primary-hover": "navy/800",
    "secondary": "navy/800",
    "accent": "green/600",
    "accent-hover": "green/700",
    "white": "surface",
    "black": "navy/900"
  };
  function hex(color) {
    const key = ALIASES[color] || color;
    const v = COLORS[key];
    if (!v) throw new Error(`Unknown color token: ${color}`);
    return v;
  }
  function colorVarName(color) {
    const key = ALIASES[color] || color;
    return "color/" + key;
  }
  var R = (token, group, ar, en, extra = {}) => ({
    token,
    group,
    ar: { size: ar[0], line: ar[1], weight: ar[2] },
    en: { size: en[0], line: en[1], weight: en[2] },
    ...extra
  });
  var TYPE_ROLES = [
    R("display-xl", "Display", [48, 76, 700], [56, 64, 700], { note: "Hero headline (public site)" }),
    R("display-lg", "Display", [40, 64, 700], [44, 52, 700]),
    R("display-md", "Display", [32, 52, 700], [36, 44, 700]),
    R("h1", "Heading", [28, 44, 700], [30, 38, 700]),
    R("h2", "Heading", [22, 36, 600], [24, 32, 600]),
    R("h3", "Heading", [19, 32, 600], [20, 28, 600]),
    R("h4", "Heading", [17, 28, 600], [17, 24, 600]),
    R("h5", "Heading", [15, 26, 600], [15, 22, 600]),
    R("body-lg", "Body", [17, 30, 400], [17, 28, 400]),
    R("body", "Body", [15, 26, 400], [15, 24, 400]),
    R("body-sm", "Body", [13, 22, 400], [13, 20, 400]),
    R("meta", "Body", [12, 20, 400], [12, 18, 400]),
    R("label", "Label", [13, 20, 500], [13, 18, 500]),
    R("label-sm", "Label", [12, 18, 500], [12, 16, 500]),
    R("overline", "Label", [12, 18, 600], [11, 16, 600], { ls: 0.06, note: "Section eyebrow, EN uppercased" }),
    R("button", "Action", [15, 24, 600], [14, 20, 600]),
    R("button-sm", "Action", [13, 22, 600], [13, 18, 600]),
    R("kpi", "Data", [32, 44, 700], [32, 40, 700], { note: "Dashboard headline figures" }),
    R("kpi-sm", "Data", [24, 34, 700], [24, 32, 700]),
    R("num", "Data", [14, 22, 500], [14, 22, 500], { note: "Tabular figures \u2014 dates, codes, counts" })
  ];
  var typeRole = (token) => {
    const r = TYPE_ROLES.find((t) => t.token === token);
    if (!r) throw new Error(`Unknown type role: ${token}`);
    return r;
  };
  var SPACING = [
    { token: "space/0", value: 0 },
    { token: "space/0-5", value: 2 },
    { token: "space/1", value: 4 },
    { token: "space/1-5", value: 6 },
    { token: "space/2", value: 8 },
    { token: "space/3", value: 12 },
    { token: "space/4", value: 16 },
    { token: "space/5", value: 20 },
    { token: "space/6", value: 24 },
    { token: "space/8", value: 32 },
    { token: "space/10", value: 40 },
    { token: "space/12", value: 48 },
    { token: "space/16", value: 64 },
    { token: "space/20", value: 80 },
    { token: "space/24", value: 96 }
  ];
  var spacingValue = (t) => {
    const s = SPACING.find((x) => x.token === "space/" + t);
    if (!s) throw new Error(`Unknown spacing token: ${t}`);
    return s.value;
  };
  var SPACING_VARS = ["4", "8", "12", "16", "20", "24", "32", "40", "48", "64", "80", "96"];
  var RADIUS = {
    none: 0,
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
    "2xl": 24,
    full: 999
  };
  function radiusValue(r) {
    if (r === void 0) return 0;
    if (typeof r === "number") return r;
    if (!(r in RADIUS)) throw new Error(`Unknown radius token: ${r}`);
    return RADIUS[r];
  }
  var SHADOWS = {
    xs: [{ x: 0, y: 1, blur: 2, spread: 0, color: "#142D46", alpha: 0.06 }],
    sm: [{ x: 0, y: 1, blur: 3, spread: 0, color: "#142D46", alpha: 0.08 }, { x: 0, y: 1, blur: 2, spread: 0, color: "#142D46", alpha: 0.04 }],
    md: [{ x: 0, y: 4, blur: 12, spread: -2, color: "#142D46", alpha: 0.08 }, { x: 0, y: 2, blur: 4, spread: -1, color: "#142D46", alpha: 0.04 }],
    lg: [{ x: 0, y: 12, blur: 28, spread: -6, color: "#142D46", alpha: 0.14 }, { x: 0, y: 4, blur: 8, spread: -2, color: "#142D46", alpha: 0.06 }],
    xl: [{ x: 0, y: 24, blur: 56, spread: -12, color: "#142D46", alpha: 0.24 }, { x: 0, y: 8, blur: 16, spread: -4, color: "#142D46", alpha: 0.08 }]
  };
  var BREAKPOINTS = [
    { name: "Desktop", width: 1440, margin: 80, cols: 12, gutter: 24, content: 1280 },
    { name: "Laptop", width: 1280, margin: 56, cols: 12, gutter: 24, content: 1168 },
    { name: "Tablet", width: 768, margin: 32, cols: 8, gutter: 16, content: 704 },
    { name: "Mobile", width: 390, margin: 16, cols: 4, gutter: 16, content: 358 }
  ];

  // src/figma/variables.ts
  function rgb(hexColor) {
    const h = hexColor.replace("#", "");
    return {
      r: parseInt(h.slice(0, 2), 16) / 255,
      g: parseInt(h.slice(2, 4), 16) / 255,
      b: parseInt(h.slice(4, 6), 16) / 255
    };
  }
  function solid(hexColor, alpha = 1) {
    return { type: "SOLID", color: rgb(hexColor), opacity: alpha };
  }
  async function buildTokens(fonts) {
    var _a;
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    let collection = collections.find((c) => c.name === "MASAR");
    let fresh = false;
    if (!collection) {
      collection = figma.variables.createVariableCollection("MASAR");
      fresh = true;
    }
    const modeId = collection.defaultModeId;
    const existing = await figma.variables.getLocalVariablesAsync();
    const byName = /* @__PURE__ */ new Map();
    for (const v of existing) if (v.variableCollectionId === collection.id) byName.set(v.name, v);
    const ensure = (name, type, value, description) => {
      let v = byName.get(name);
      if (!v) {
        v = figma.variables.createVariable(name, collection, type);
        byName.set(name, v);
      }
      v.setValueForMode(modeId, value);
      if (description) v.description = description;
      return v;
    };
    const color = /* @__PURE__ */ new Map();
    for (const [key, hexColor] of Object.entries(COLORS)) {
      const c = rgb(hexColor);
      const value = { r: c.r, g: c.g, b: c.b, a: 1 };
      color.set(key, ensure(`color/${key}`, "COLOR", value));
    }
    const radius = /* @__PURE__ */ new Map();
    for (const [k, v] of Object.entries(RADIUS)) {
      if (k === "full") continue;
      radius.set(k, ensure(`radius/${k}`, "FLOAT", v));
    }
    const space = /* @__PURE__ */ new Map();
    for (const s of SPACING_VARS) {
      space.set(s, ensure(`space/${s}`, "FLOAT", spacingValue(s)));
    }
    const typeVars = /* @__PURE__ */ new Map();
    for (const role of TYPE_ROLES) {
      typeVars.set(`font-size/${role.token}`, ensure(`type/${role.token}/font-size`, "FLOAT", role.ar.size));
      typeVars.set(`line-height/${role.token}`, ensure(`type/${role.token}/line-height`, "FLOAT", role.ar.line));
    }
    const [paintStyles, textStyles, effectStyles, gridStyles] = await Promise.all([
      figma.getLocalPaintStylesAsync(),
      figma.getLocalTextStylesAsync(),
      figma.getLocalEffectStylesAsync(),
      figma.getLocalGridStylesAsync()
    ]);
    const paintMap = new Map(paintStyles.map((s) => [s.name, s]));
    const textMap = new Map(textStyles.map((s) => [s.name, s]));
    const effectMap = new Map(effectStyles.map((s) => [s.name, s]));
    const gridMap = new Map(gridStyles.map((s) => [s.name, s]));
    for (const [key] of Object.entries(COLORS)) {
      const name = `Color/${key}`;
      let st = paintMap.get(name);
      if (!st) {
        st = figma.createPaintStyle();
        st.name = name;
        paintMap.set(name, st);
      }
      const painted = figma.variables.setBoundVariableForPaint(solid(COLORS[key]), "color", color.get(key));
      st.paints = [painted];
      st.description = `MASAR color token \xB7 color/${key}`;
    }
    for (const role of TYPE_ROLES) {
      for (const lang of ["AR", "EN"]) {
        const m = lang === "AR" ? role.ar : role.en;
        const name = `Type/${lang}/${role.group}/${role.token}`;
        let st = textMap.get(name);
        if (!st) {
          st = figma.createTextStyle();
          st.name = name;
          textMap.set(name, st);
        }
        st.fontName = fonts.fontFor(lang === "AR" ? "ar" : "en", m.weight);
        st.fontSize = m.size;
        st.lineHeight = { unit: "PIXELS", value: m.line };
        st.letterSpacing = { unit: "PERCENT", value: ((_a = role.ls) != null ? _a : 0) * 100 };
        st.textCase = role.upper ? "UPPER" : "ORIGINAL";
        st.description = `MASAR type role \xB7 ${role.token}${role.note ? " \xB7 " + role.note : ""}`;
        try {
          st.setBoundVariable("fontSize", typeVars.get(`font-size/${role.token}`));
          st.setBoundVariable("lineHeight", typeVars.get(`line-height/${role.token}`));
        } catch (e) {
        }
      }
    }
    for (const [name] of Object.entries(SHADOWS)) {
      const styleName = `Elevation/${name}`;
      let st = effectMap.get(styleName);
      if (!st) {
        st = figma.createEffectStyle();
        st.name = styleName;
        effectMap.set(styleName, st);
      }
      st.effects = SHADOWS[name].map((s) => ({
        type: "DROP_SHADOW",
        color: { ...rgb(s.color), a: s.alpha },
        offset: { x: s.x, y: s.y },
        radius: s.blur,
        spread: s.spread,
        visible: true,
        blendMode: "NORMAL"
      }));
    }
    const grids = [
      { name: "Grid/Desktop 1440", count: 12, gutter: 24, margin: 80, type: "COLUMNS" },
      { name: "Grid/Laptop 1280", count: 12, gutter: 24, margin: 56, type: "COLUMNS" },
      { name: "Grid/Tablet 768", count: 8, gutter: 16, margin: 32, type: "COLUMNS" },
      { name: "Grid/Mobile 390", count: 4, gutter: 16, margin: 16, type: "COLUMNS" }
    ];
    for (const g of grids) {
      let st = gridMap.get(g.name);
      if (!st) {
        st = figma.createGridStyle();
        st.name = g.name;
        gridMap.set(g.name, st);
      }
      st.layoutGrids = [{ pattern: "COLUMNS", sectionSize: 0, count: g.count, gutterSize: g.gutter, offset: g.margin, alignment: "STRETCH", visible: true, color: { r: 0.15, g: 0.45, b: 0.7, a: 0.08 } }];
    }
    return { collection, color, radius, space, typeVars, textStyles: textMap, paintStyles: paintMap, effectStyles: effectMap, gridStyles: gridMap };
  }

  // src/core/icon-data.ts
  var ICON_NAMES = [
    "search",
    "graduation-cap",
    "bookmark",
    "bookmark-check",
    "bookmark-x",
    "bookmark-plus",
    "bell",
    "bell-dot",
    "bell-ring",
    "bell-off",
    "user",
    "user-round",
    "users",
    "user-check",
    "user-x",
    "user-plus",
    "user-cog",
    "user-search",
    "settings",
    "log-out",
    "log-in",
    "chevron-down",
    "chevron-left",
    "chevron-right",
    "chevron-up",
    "chevrons-left",
    "chevrons-right",
    "arrow-left",
    "arrow-right",
    "arrow-up",
    "arrow-down",
    "arrow-up-right",
    "arrow-down-left",
    "arrow-up-down",
    "arrow-down-wide-narrow",
    "arrow-up-narrow-wide",
    "external-link",
    "globe",
    "map-pin",
    "calendar",
    "calendar-clock",
    "calendar-days",
    "calendar-x",
    "clock",
    "check",
    "check-check",
    "square-check",
    "square",
    "circle-check",
    "circle-x",
    "circle-alert",
    "circle-slash",
    "circle-help",
    "circle-user",
    "circle-dot",
    "circle-play",
    "circle-plus",
    "x",
    "alert-triangle",
    "info",
    "octagon-alert",
    "triangle-alert",
    "filter",
    "sliders-horizontal",
    "sliders-vertical",
    "list-filter",
    "layout-grid",
    "list",
    "layout-list",
    "list-checks",
    "list-todo",
    "list-tree",
    "building",
    "building-2",
    "landmark",
    "wallet",
    "banknote",
    "hand-coins",
    "credit-card",
    "languages",
    "book-open",
    "book-open-check",
    "book-open-text",
    "book-marked",
    "file-text",
    "file-check",
    "file-search",
    "file-up",
    "file-badge",
    "file-pen",
    "file-x",
    "file-plus",
    "file-question",
    "files",
    "upload",
    "download",
    "mail",
    "mail-check",
    "mail-open",
    "mail-warning",
    "mail-x",
    "send",
    "send-horizontal",
    "message-square",
    "message-circle",
    "lock",
    "lock-open",
    "eye",
    "eye-off",
    "phone",
    "link",
    "link-2",
    "shield",
    "shield-check",
    "shield-alert",
    "shield-x",
    "badge-check",
    "badge-info",
    "badge-alert",
    "badge-plus",
    "database",
    "activity",
    "chart-column",
    "chart-bar",
    "chart-line",
    "chart-pie",
    "chart-area",
    "trending-up",
    "trending-down",
    "refresh-cw",
    "rotate-cw",
    "plus",
    "minus",
    "ellipsis",
    "ellipsis-vertical",
    "pencil",
    "pen-line",
    "square-pen",
    "trash-2",
    "copy",
    "menu",
    "house",
    "compass",
    "sparkles",
    "star",
    "award",
    "trophy",
    "flag",
    "heart",
    "thumbs-up",
    "thumbs-down",
    "school",
    "library",
    "clipboard-list",
    "clipboard-check",
    "clipboard-pen-line",
    "history",
    "scan-search",
    "scan-line",
    "rss",
    "key-round",
    "key",
    "smartphone",
    "monitor",
    "tablet",
    "layers",
    "maximize-2",
    "share-2",
    "printer",
    "inbox",
    "search-x",
    "hourglass",
    "timer",
    "ban",
    "scale",
    "quote",
    "hash",
    "percent",
    "brain",
    "cpu",
    "bot",
    "network",
    "workflow",
    "git-branch",
    "split",
    "puzzle",
    "target",
    "briefcase",
    "stethoscope",
    "heart-pulse",
    "leaf",
    "flask-conical",
    "atom",
    "palette",
    "music",
    "film",
    "camera",
    "image",
    "newspaper",
    "megaphone",
    "scroll-text",
    "table",
    "columns-3",
    "rows-3",
    "layout-dashboard",
    "layout-template",
    "panel-right",
    "panel-left",
    "scan",
    "qr-code",
    "fingerprint",
    "loader-circle",
    "cloud",
    "server",
    "mouse-pointer-click",
    "undo-2",
    "notebook-pen",
    "folder-open",
    "badge",
    "help-circle",
    "import",
    "clipboard-paste",
    "lightbulb",
    "plane",
    "plane-takeoff",
    "circle",
    "user-round-check",
    "list-restart",
    "circle-minus",
    "arrow-left-right",
    "arrow-right-left",
    "chevron-first",
    "chevron-last",
    "corner-down-right",
    "corner-down-left",
    "id-card",
    "contact",
    "globe-lock",
    "text-search",
    "file-signature"
  ];
  var ICONS = {
    "search": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg>',
    "graduation-cap": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-graduation-cap" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /> <path d="M22 10v6" /> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /> </svg>',
    "bookmark": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bookmark" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" /> </svg>',
    "bookmark-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bookmark-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" /> <path d="m9 10 2 2 4-4" /> </svg>',
    "bookmark-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bookmark-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m14.5 7.5-5 5" /> <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" /> <path d="m9.5 7.5 5 5" /> </svg>',
    "bookmark-plus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bookmark-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 7v6" /> <path d="M15 10H9" /> <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" /> </svg>',
    "bell": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bell" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /> </svg>',
    "bell-dot": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bell-dot" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348" /> <circle cx="18" cy="5" r="3" /> </svg>',
    "bell-ring": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bell-ring" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M22 8c0-2.3-.8-4.3-2-6" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /> <path d="M4 2C2.8 3.7 2 5.7 2 8" /> </svg>',
    "bell-off": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bell-off" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" /> <path d="m2 2 20 20" /> <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" /> </svg>',
    "user": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" /> </svg>',
    "user-round": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user-round" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" /> </svg>',
    "users": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" /> </svg>',
    "user-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 11 2 2 4-4" /> <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> </svg>',
    "user-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="17" x2="22" y1="8" y2="13" /> <line x1="22" x2="17" y1="8" y2="13" /> </svg>',
    "user-plus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="19" x2="19" y1="8" y2="14" /> <line x1="22" x2="16" y1="11" y2="11" /> </svg>',
    "user-cog": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user-cog" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 15H6a4 4 0 0 0-4 4v2" /> <path d="m14.305 16.53.923-.382" /> <path d="m15.228 13.852-.923-.383" /> <path d="m16.852 12.228-.383-.923" /> <path d="m16.852 17.772-.383.924" /> <path d="m19.148 12.228.383-.923" /> <path d="m19.53 18.696-.382-.924" /> <path d="m20.772 13.852.924-.383" /> <path d="m20.772 16.148.924.383" /> <circle cx="18" cy="15" r="3" /> <circle cx="9" cy="7" r="4" /> </svg>',
    "user-search": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="10" cy="7" r="4" /> <path d="M10.3 15H7a4 4 0 0 0-4 4v2" /> <circle cx="17" cy="17" r="3" /> <path d="m21 21-1.9-1.9" /> </svg>',
    "settings": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-settings" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" /> </svg>',
    "log-out": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-log-out" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 17 5-5-5-5" /> <path d="M21 12H9" /> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /> </svg>',
    "log-in": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-log-in" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m10 17 5-5-5-5" /> <path d="M15 12H3" /> <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /> </svg>',
    "chevron-down": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevron-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m6 9 6 6 6-6" /> </svg>',
    "chevron-left": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevron-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15 18-6-6 6-6" /> </svg>',
    "chevron-right": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevron-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6" /> </svg>',
    "chevron-up": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevron-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m18 15-6-6-6 6" /> </svg>',
    "chevrons-left": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevrons-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m11 17-5-5 5-5" /> <path d="m18 17-5-5 5-5" /> </svg>',
    "chevrons-right": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevrons-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m6 17 5-5-5-5" /> <path d="m13 17 5-5-5-5" /> </svg>',
    "arrow-left": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m12 19-7-7 7-7" /> <path d="M19 12H5" /> </svg>',
    "arrow-right": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /> </svg>',
    "arrow-up": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 12 7-7 7 7" /> <path d="M12 19V5" /> </svg>',
    "arrow-down": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg>',
    "arrow-up-right": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-up-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 7h10v10" /> <path d="M7 17 17 7" /> </svg>',
    "arrow-down-left": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-down-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M17 7 7 17" /> <path d="M17 17H7V7" /> </svg>',
    "arrow-up-down": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-up-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 16-4 4-4-4" /> <path d="M17 20V4" /> <path d="m3 8 4-4 4 4" /> <path d="M7 4v16" /> </svg>',
    "arrow-down-wide-narrow": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-down-wide-narrow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m3 16 4 4 4-4" /> <path d="M7 20V4" /> <path d="M11 4h10" /> <path d="M11 8h7" /> <path d="M11 12h4" /> </svg>',
    "arrow-up-narrow-wide": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-up-narrow-wide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m3 8 4-4 4 4" /> <path d="M7 4v16" /> <path d="M11 12h4" /> <path d="M11 16h7" /> <path d="M11 20h10" /> </svg>',
    "external-link": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-external-link" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 3h6v6" /> <path d="M10 14 21 3" /> <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /> </svg>',
    "globe": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-globe" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" /> </svg>',
    "map-pin": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-map-pin" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" /> </svg>',
    "calendar": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-calendar" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 2v3" /> <path d="M16 2v3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> <path d="M3 9h18" /> </svg>',
    "calendar-clock": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-calendar-clock" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 2v3" /> <path d="M17 15.5v1.7l1 .625" /> <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935" /> <path d="M3 9h9.873" /> <path d="M8 2v3" /> <circle cx="17" cy="17" r="5" /> </svg>',
    "calendar-days": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-calendar-days" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 2v3" /> <path d="M16 2v3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> <path d="M3 9h18" /> <path d="M8 13h.01" /> <path d="M12 13h.01" /> <path d="M16 13h.01" /> <path d="M8 17h.01" /> <path d="M12 17h.01" /> <path d="M16 17h.01" /> </svg>',
    "calendar-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-calendar-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 2v3" /> <path d="M16 2v3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> <path d="M3 9h18" /> <path d="m14 13-4 4" /> <path d="m10 13 4 4" /> </svg>',
    "clock": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-clock" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" /> </svg>',
    "check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>',
    "check-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-check-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>',
    "square-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-square-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="m16 9-5.5 5.5L8 12" /> </svg>',
    "square": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-square" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> </svg>',
    "circle-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m16 9-5.5 5.5L8 12" /> </svg>',
    "circle-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m15 9-6 6" /> <path d="m9 9 6 6" /> </svg>',
    "circle-alert": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-alert" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <line x1="12" x2="12" y1="8" y2="12" /> <line x1="12" x2="12.01" y1="16" y2="16" /> </svg>',
    "circle-slash": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-slash" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <line x1="9" x2="15" y1="15" y2="9" /> </svg>',
    "circle-help": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-help" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /> <path d="M12 17h.01" /> </svg>',
    "circle-user": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-user" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <circle cx="12" cy="10" r="3" /> <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" /> </svg>',
    "circle-dot": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-dot" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="1" /> <circle cx="12" cy="12" r="10" /> </svg>',
    "circle-play": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" /> <circle cx="12" cy="12" r="10" /> </svg>',
    "circle-plus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M8 12h8" /> <path d="M12 8v8" /> </svg>',
    "x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg>',
    "alert-triangle": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-alert-triangle" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" /> </svg>',
    "info": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" /> </svg>',
    "octagon-alert": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-octagon-alert" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 16h.01" /> <path d="M12 8v4" /> <path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z" /> </svg>',
    "triangle-alert": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-triangle-alert" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" /> </svg>',
    "filter": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-filter" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" /> </svg>',
    "sliders-horizontal": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-sliders-horizontal" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 5H3" /> <path d="M12 19H3" /> <path d="M14 3v4" /> <path d="M16 17v4" /> <path d="M21 12h-9" /> <path d="M21 19h-5" /> <path d="M21 5h-7" /> <path d="M8 10v4" /> <path d="M8 12H3" /> </svg>',
    "sliders-vertical": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-sliders-vertical" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 8h4" /> <path d="M12 21v-9" /> <path d="M12 8V3" /> <path d="M17 16h4" /> <path d="M19 12V3" /> <path d="M19 21v-5" /> <path d="M3 14h4" /> <path d="M5 10V3" /> <path d="M5 21v-7" /> </svg>',
    "list-filter": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-list-filter" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 5h20" /> <path d="M6 12h12" /> <path d="M9 19h6" /> </svg>',
    "layout-grid": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-layout-grid" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="7" height="7" x="3" y="3" rx="1" /> <rect width="7" height="7" x="14" y="3" rx="1" /> <rect width="7" height="7" x="14" y="14" rx="1" /> <rect width="7" height="7" x="3" y="14" rx="1" /> </svg>',
    "list": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-list" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" /> </svg>',
    "layout-list": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-layout-list" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="7" height="7" x="3" y="3" rx="1" /> <rect width="7" height="7" x="3" y="14" rx="1" /> <path d="M14 4h7" /> <path d="M14 9h7" /> <path d="M14 15h7" /> <path d="M14 20h7" /> </svg>',
    "list-checks": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-list-checks" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13 5h8" /> <path d="M13 12h8" /> <path d="M13 19h8" /> <path d="m3 17 2 2 4-4" /> <path d="m3 7 2 2 4-4" /> </svg>',
    "list-todo": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-list-todo" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13 5h8" /> <path d="M13 12h8" /> <path d="M13 19h8" /> <path d="m3 17 2 2 4-4" /> <rect x="3" y="4" width="6" height="6" rx="1" /> </svg>',
    "list-tree": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-list-tree" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 5h13" /> <path d="M13 12h8" /> <path d="M13 19h8" /> <path d="M3 10a2 2 0 0 0 2 2h3" /> <path d="M3 5v12a2 2 0 0 0 2 2h3" /> </svg>',
    "building": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-building" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 10h.01" /> <path d="M12 14h.01" /> <path d="M12 6h.01" /> <path d="M16 10h.01" /> <path d="M16 14h.01" /> <path d="M16 6h.01" /> <path d="M8 10h.01" /> <path d="M8 14h.01" /> <path d="M8 6h.01" /> <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" /> <rect x="4" y="2" width="16" height="20" rx="2" /> </svg>',
    "building-2": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-building-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 12h4" /> <path d="M10 8h4" /> <path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" /> <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /> </svg>',
    "landmark": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-landmark" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 18v-7" /> <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /> <path d="M14 18v-7" /> <path d="M18 18v-7" /> <path d="M3 22h18" /> <path d="M6 18v-7" /> </svg>',
    "wallet": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-wallet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /> </svg>',
    "banknote": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-banknote" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="12" x="2" y="6" rx="2" /> <circle cx="12" cy="12" r="2" /> <path d="M6 12h.01M18 12h.01" /> </svg>',
    "hand-coins": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-hand-coins" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" /> <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" /> <path d="m2 16 6 6" /> <circle cx="16" cy="9" r="2.9" /> <circle cx="6" cy="5" r="3" /> </svg>',
    "credit-card": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-credit-card" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="14" x="2" y="5" rx="2" /> <line x1="2" x2="22" y1="10" y2="10" /> <path d="M6 14h2" /> </svg>',
    "languages": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-languages" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 8 6 6" /> <path d="m4 14 6-6 2-3" /> <path d="M2 5h12" /> <path d="M7 2h1" /> <path d="m22 22-5-10-5 10" /> <path d="M14 18h6" /> </svg>',
    "book-open": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-book-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v16" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /> </svg>',
    "book-open-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-book-open-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v16" /> <path d="m16 12 2 2 4-4" /> <path d="M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344" /> </svg>',
    "book-open-text": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-book-open-text" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v16" /> <path d="M16 13h2" /> <path d="M16 9h2" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /> <path d="M6 13h2" /> <path d="M6 9h2" /> </svg>',
    "book-marked": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-book-marked" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" /> <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /> </svg>',
    "file-text": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-text" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" /> </svg>',
    "file-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="m9 15 2 2 4-4" /> </svg>',
    "file-search": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <circle cx="11.5" cy="14.5" r="2.5" /> <path d="M13.3 16.3 15 18" /> </svg>',
    "file-up": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M12 12v6" /> <path d="m15 15-3-3-3 3" /> </svg>',
    "file-badge": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-badge" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="m7.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" /> <circle cx="6" cy="14" r="3" /> </svg>',
    "file-pen": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-pen" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" /> </svg>',
    "file-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="m14.5 12.5-5 5" /> <path d="m9.5 12.5 5 5" /> </svg>',
    "file-plus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M9 15h6" /> <path d="M12 18v-6" /> </svg>',
    "file-question": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-question" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /> <path d="M12 17h.01" /> </svg>',
    "files": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-files" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" /> <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" /> <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" /> </svg>',
    "upload": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-upload" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> </svg>',
    "download": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-download" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" /> </svg>',
    "mail": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-mail" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /> </svg>',
    "mail-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-mail-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" /> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /> <path d="m16 19 2 2 4-4" /> </svg>',
    "mail-open": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-mail-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z" /> <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" /> </svg>',
    "mail-warning": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-mail-warning" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" /> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /> <path d="M20 14v4" /> <path d="M20 22v.01" /> </svg>',
    "mail-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-mail-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 12.532V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.792" /> <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <path d="m16.5 16.5 5 5" /> <path d="m21.5 16.5-5 5" /> </svg>',
    "send": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-send" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" /> <path d="M20.7 3.3 9.34 14.66" /> </svg>',
    "send-horizontal": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-send-horizontal" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 12H6" /> <path d="M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z" /> </svg>',
    "message-square": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-message-square" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /> </svg>',
    "message-circle": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-message-circle" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /> </svg>',
    "lock": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-lock" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" /> </svg>',
    "lock-open": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-lock-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 9.9-1" /> </svg>',
    "eye": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" /> </svg>',
    "eye-off": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-eye-off" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" /> </svg>',
    "phone": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-phone" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /> </svg>',
    "link": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-link" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" /> <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" /> <path d="m9 15 6-6" /> </svg>',
    "link-2": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-link-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 17H7A5 5 0 0 1 7 7h2" /> <path d="M15 7h2a5 5 0 1 1 0 10h-2" /> <line x1="8" x2="16" y1="12" y2="12" /> </svg>',
    "shield": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-shield" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> </svg>',
    "shield-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-shield-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" /> </svg>',
    "shield-alert": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-shield-alert" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="M12 8v4" /> <path d="M12 16h.01" /> </svg>',
    "shield-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-shield-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m14.5 9.5-5 5" /> <path d="m9.5 9.5 5 5" /> </svg>',
    "badge-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-badge-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /> <path d="m16 9-5.5 5.5L8 12" /> </svg>',
    "badge-info": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-badge-info" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /> <line x1="12" x2="12" y1="16" y2="12" /> <line x1="12" x2="12.01" y1="8" y2="8" /> </svg>',
    "badge-alert": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-badge-alert" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /> <line x1="12" x2="12" y1="8" y2="12" /> <line x1="12" x2="12.01" y1="16" y2="16" /> </svg>',
    "badge-plus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-badge-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /> <line x1="12" x2="12" y1="8" y2="16" /> <line x1="8" x2="16" y1="12" y2="12" /> </svg>',
    "database": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-database" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <ellipse cx="12" cy="5" rx="9" ry="3" /> <path d="M3 5v14a9 3 0 0 0 18 0V5" /> <path d="M3 12a9 3 0 0 0 18 0" /> </svg>',
    "activity": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-activity" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /> </svg>',
    "chart-column": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chart-column" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M18 17V9" /> <path d="M13 17V5" /> <path d="M8 17v-3" /> </svg>',
    "chart-bar": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chart-bar" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M7 16h8" /> <path d="M7 11h12" /> <path d="M7 6h3" /> </svg>',
    "chart-line": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chart-line" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="m19 9-5 5-4-4-3 3" /> </svg>',
    "chart-pie": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chart-pie" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" /> <path d="M21.21 15.89A10 10 0 1 1 8 2.83" /> </svg>',
    "chart-area": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chart-area" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" /> </svg>',
    "trending-up": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-trending-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 7h6v6" /> <path d="m22 7-8.5 8.5-5-5L2 17" /> </svg>',
    "trending-down": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-trending-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 17h6v-6" /> <path d="m22 17-8.5-8.5-5 5L2 7" /> </svg>',
    "refresh-cw": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-refresh-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" /> </svg>',
    "rotate-cw": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg>',
    "plus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg>',
    "minus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-minus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> </svg>',
    "ellipsis": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-ellipsis" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="1" /> <circle cx="19" cy="12" r="1" /> <circle cx="5" cy="12" r="1" /> </svg>',
    "ellipsis-vertical": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-ellipsis-vertical" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="1" /> <circle cx="12" cy="5" r="1" /> <circle cx="12" cy="19" r="1" /> </svg>',
    "pencil": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-pencil" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" /> </svg>',
    "pen-line": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-pen-line" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13 21h8" /> <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> </svg>',
    "square-pen": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-square-pen" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /> <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" /> </svg>',
    "trash-2": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-trash-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg>',
    "copy": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-copy" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /> </svg>',
    "menu": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-menu" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" /> </svg>',
    "house": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-house" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> </svg>',
    "compass": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-compass" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /> </svg>',
    "sparkles": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" /> </svg>',
    "star": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-star" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /> </svg>',
    "award": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-award" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" /> <circle cx="12" cy="8" r="6" /> </svg>',
    "trophy": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-trophy" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /> <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /> <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /> <path d="M4 22h16" /> <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /> <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" /> </svg>',
    "flag": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-flag" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" /> </svg>',
    "heart": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-heart" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> </svg>',
    "thumbs-up": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-thumbs-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88" /> <path d="M7 10v12" /> </svg>',
    "thumbs-down": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-thumbs-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88" /> <path d="M17 14V2" /> </svg>',
    "school": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-school" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M18 4.933V21" /> <path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" /> <path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" /> <path d="M6 4.933V21" /> <circle cx="12" cy="9" r="2" /> </svg>',
    "library": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-library" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 6 4 14" /> <path d="M12 6v14" /> <path d="M8 8v12" /> <path d="M4 4v16" /> </svg>',
    "clipboard-list": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-clipboard-list" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="8" height="4" x="8" y="2" rx="1" ry="1" /> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /> <path d="M12 11h4" /> <path d="M12 16h4" /> <path d="M8 11h.01" /> <path d="M8 16h.01" /> </svg>',
    "clipboard-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-clipboard-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="8" height="4" x="8" y="2" rx="1" ry="1" /> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /> <path d="m9 14 2 2 4-4" /> </svg>',
    "clipboard-pen-line": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-clipboard-pen-line" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="8" height="4" x="8" y="2" rx="1" /> <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5" /> <path d="M16 4h2a2 2 0 0 1 1.73 1" /> <path d="M8 18h1" /> <path d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" /> </svg>',
    "history": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-history" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> <path d="M12 7v5l4 2" /> </svg>',
    "scan-search": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-scan-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 7V5a2 2 0 0 1 2-2h2" /> <path d="M17 3h2a2 2 0 0 1 2 2v2" /> <path d="M21 17v2a2 2 0 0 1-2 2h-2" /> <path d="M7 21H5a2 2 0 0 1-2-2v-2" /> <circle cx="12" cy="12" r="3" /> <path d="m16 16-1.9-1.9" /> </svg>',
    "scan-line": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-scan-line" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 7V5a2 2 0 0 1 2-2h2" /> <path d="M17 3h2a2 2 0 0 1 2 2v2" /> <path d="M21 17v2a2 2 0 0 1-2 2h-2" /> <path d="M7 21H5a2 2 0 0 1-2-2v-2" /> <path d="M7 12h10" /> </svg>',
    "rss": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-rss" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 11a9 9 0 0 1 9 9" /> <path d="M4 4a16 16 0 0 1 16 16" /> <circle cx="5" cy="19" r="1" /> </svg>',
    "key-round": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-key-round" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" /> </svg>',
    "key": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-key" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m2 21 9.6-9.6" /> <path d="m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19" /> <circle cx="15.5" cy="7.5" r="5.5" /> </svg>',
    "smartphone": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-smartphone" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" /> </svg>',
    "monitor": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-monitor" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="14" x="2" y="3" rx="2" /> <line x1="8" x2="16" y1="21" y2="21" /> <line x1="12" x2="12" y1="17" y2="21" /> </svg>',
    "tablet": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-tablet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="16" height="20" x="4" y="2" rx="2" ry="2" /> <line x1="12" x2="12.01" y1="18" y2="18" /> </svg>',
    "layers": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-layers" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /> </svg>',
    "maximize-2": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-maximize-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 3h6v6" /> <path d="m21 3-7 7" /> <path d="m3 21 7-7" /> <path d="M9 21H3v-6" /> </svg>',
    "share-2": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-share-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="18" cy="5" r="3" /> <circle cx="6" cy="12" r="3" /> <circle cx="18" cy="19" r="3" /> <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /> <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /> </svg>',
    "printer": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-printer" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /> <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /> <rect x="6" y="14" width="12" height="8" rx="1" /> </svg>',
    "inbox": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-inbox" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /> <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" /> </svg>',
    "search-x": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-search-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m13.5 8.5-5 5" /> <path d="m8.5 8.5 5 5" /> <circle cx="11" cy="11" r="8" /> <path d="m21 21-4.3-4.3" /> </svg>',
    "hourglass": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-hourglass" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 22h14" /> <path d="M5 2h14" /> <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /> <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" /> </svg>',
    "timer": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-timer" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" /> </svg>',
    "ban": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-ban" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M4.929 4.929 19.07 19.071" /> </svg>',
    "scale": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-scale" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3v18" /> <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" /> <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" /> <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" /> <path d="M7 21h10" /> </svg>',
    "quote": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-quote" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /> <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /> </svg>',
    "hash": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-hash" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="4" x2="20" y1="9" y2="9" /> <line x1="4" x2="20" y1="15" y2="15" /> <line x1="10" x2="8" y1="3" y2="21" /> <line x1="16" x2="14" y1="3" y2="21" /> </svg>',
    "percent": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-percent" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="19" x2="5" y1="5" y2="19" /> <circle cx="6.5" cy="6.5" r="2.5" /> <circle cx="17.5" cy="17.5" r="2.5" /> </svg>',
    "brain": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-brain" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 18V5" /> <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" /> <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" /> <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" /> <path d="M18 18a4 4 0 0 0 2-7.465" /> <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" /> <path d="M6 18a4 4 0 0 1-2-7.465" /> <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" /> </svg>',
    "cpu": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-cpu" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 20v2" /> <path d="M12 2v2" /> <path d="M17 20v2" /> <path d="M17 2v2" /> <path d="M2 12h2" /> <path d="M2 17h2" /> <path d="M2 7h2" /> <path d="M20 12h2" /> <path d="M20 17h2" /> <path d="M20 7h2" /> <path d="M7 20v2" /> <path d="M7 2v2" /> <rect x="4" y="4" width="16" height="16" rx="2" /> <rect x="8" y="8" width="8" height="8" rx="1" /> </svg>',
    "bot": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-bot" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 8V4H8" /> <rect width="16" height="12" x="4" y="8" rx="2" /> <path d="M2 14h2" /> <path d="M20 14h2" /> <path d="M15 13v2" /> <path d="M9 13v2" /> </svg>',
    "network": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-network" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="16" y="16" width="6" height="6" rx="1" /> <rect x="2" y="16" width="6" height="6" rx="1" /> <rect x="9" y="2" width="6" height="6" rx="1" /> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /> <path d="M12 12V8" /> </svg>',
    "workflow": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-workflow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="8" height="8" x="3" y="3" rx="2" /> <path d="M7 11v4a2 2 0 0 0 2 2h4" /> <rect width="8" height="8" x="13" y="13" rx="2" /> </svg>',
    "git-branch": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-git-branch" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 6a9 9 0 0 0-9 9V3" /> <circle cx="18" cy="6" r="3" /> <circle cx="6" cy="18" r="3" /> </svg>',
    "split": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-split" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 3h5v5" /> <path d="M8 3H3v5" /> <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" /> <path d="m15 9 6-6" /> </svg>',
    "puzzle": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-puzzle" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" /> </svg>',
    "target": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-target" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="6" /> <circle cx="12" cy="12" r="2" /> </svg>',
    "briefcase": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-briefcase" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /> <rect width="20" height="14" x="2" y="6" rx="2" /> </svg>',
    "stethoscope": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-stethoscope" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 2v2" /> <path d="M5 2v2" /> <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /> <path d="M8 15a6 6 0 0 0 12 0v-3" /> <circle cx="20" cy="10" r="2" /> </svg>',
    "heart-pulse": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-heart-pulse" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" /> </svg>',
    "leaf": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-leaf" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" /> <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" /> </svg>',
    "flask-conical": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-flask-conical" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /> <path d="M6.453 15h11.094" /> <path d="M8.5 2h7" /> </svg>',
    "atom": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-atom" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="1" /> <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" /> <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" /> </svg>',
    "palette": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-palette" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /> <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /> </svg>',
    "music": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-music" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" /> <circle cx="18" cy="16" r="3" /> <circle cx="6" cy="19" r="3" /> </svg>',
    "film": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-film" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M7 3v18" /> <path d="M3 7.5h4" /> <path d="M3 12h18" /> <path d="M3 16.5h4" /> <path d="M17 3v18" /> <path d="M17 7.5h4" /> <path d="M17 16.5h4" /> </svg>',
    "camera": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-camera" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" /> </svg>',
    "image": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-image" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /> </svg>',
    "newspaper": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-newspaper" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 18h-5" /> <path d="M18 14h-8" /> <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" /> <rect width="8" height="4" x="10" y="6" rx="1" /> </svg>',
    "megaphone": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-megaphone" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /> <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /> <path d="M8 6v8" /> </svg>',
    "scroll-text": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-scroll-text" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 12h-5" /> <path d="M15 8h-5" /> <path d="M19 17V5a2 2 0 0 0-2-2H4" /> <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" /> </svg>',
    "table": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-table" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3v18" /> <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M3 9h18" /> <path d="M3 15h18" /> </svg>',
    "columns-3": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-columns-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M9 3v18" /> <path d="M15 3v18" /> </svg>',
    "rows-3": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-rows-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M21 9H3" /> <path d="M21 15H3" /> </svg>',
    "layout-dashboard": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-layout-dashboard" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="7" height="9" x="3" y="3" rx="1" /> <rect width="7" height="5" x="14" y="3" rx="1" /> <rect width="7" height="9" x="14" y="12" rx="1" /> <rect width="7" height="5" x="3" y="16" rx="1" /> </svg>',
    "layout-template": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-layout-template" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="7" x="3" y="3" rx="1" /> <rect width="9" height="7" x="3" y="14" rx="1" /> <rect width="5" height="7" x="16" y="14" rx="1" /> </svg>',
    "panel-right": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-panel-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M15 3v18" /> </svg>',
    "panel-left": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-panel-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M9 3v18" /> </svg>',
    "scan": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-scan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 7V5a2 2 0 0 1 2-2h2" /> <path d="M17 3h2a2 2 0 0 1 2 2v2" /> <path d="M21 17v2a2 2 0 0 1-2 2h-2" /> <path d="M7 21H5a2 2 0 0 1-2-2v-2" /> </svg>',
    "qr-code": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-qr-code" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="5" height="5" x="3" y="3" rx="1" /> <rect width="5" height="5" x="16" y="3" rx="1" /> <rect width="5" height="5" x="3" y="16" rx="1" /> <path d="M21 16h-3a2 2 0 0 0-2 2v3" /> <path d="M21 21v.01" /> <path d="M12 7v3a2 2 0 0 1-2 2H7" /> <path d="M3 12h.01" /> <path d="M12 3h.01" /> <path d="M12 16v.01" /> <path d="M16 12h1" /> <path d="M21 12v.01" /> <path d="M12 21v-1" /> </svg>',
    "fingerprint": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-fingerprint" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" /> <path d="M14 13.12c0 2.38 0 6.38-1 8.88" /> <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" /> <path d="M2 12a10 10 0 0 1 18-6" /> <path d="M2 16h.01" /> <path d="M21.8 16c.2-2 .131-5.354 0-6" /> <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" /> <path d="M8.65 22c.21-.66.45-1.32.57-2" /> <path d="M9 6.8a6 6 0 0 1 9 5.2v2" /> </svg>',
    "loader-circle": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-loader-circle" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-6.219-8.56" /> </svg>',
    "cloud": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-cloud" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" /> </svg>',
    "server": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-server" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="8" x="2" y="2" rx="2" ry="2" /> <rect width="20" height="8" x="2" y="14" rx="2" ry="2" /> <line x1="6" x2="6.01" y1="6" y2="6" /> <line x1="6" x2="6.01" y1="18" y2="18" /> </svg>',
    "mouse-pointer-click": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-mouse-pointer-click" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14 4.1 12 6" /> <path d="m5.1 8-2.9-.8" /> <path d="m6 12-1.9 2" /> <path d="M7.2 2.2 8 5.1" /> <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" /> </svg>',
    "undo-2": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-undo-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" /> </svg>',
    "notebook-pen": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-notebook-pen" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" /> <path d="M2 6h4" /> <path d="M2 10h4" /> <path d="M2 14h4" /> <path d="M2 18h4" /> <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" /> </svg>',
    "folder-open": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-folder-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" /> </svg>',
    "badge": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-badge" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /> </svg>',
    "help-circle": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-help-circle" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /> <path d="M12 17h.01" /> </svg>',
    "import": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-import" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3v12" /> <path d="m8 11 4 4 4-4" /> <path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" /> </svg>',
    "clipboard-paste": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-clipboard-paste" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 14h8" /> <path d="M16 4h2a2 2 0 0 1 2 2v2.37" /> <path d="m17 17 3-3-3-3" /> <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" /> <rect x="8" y="2" width="8" height="4" rx="1" /> </svg>',
    "lightbulb": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /> <path d="M9 18h6" /> <path d="M10 22h4" /> </svg>',
    "plane": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-plane" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" /> </svg>',
    "plane-takeoff": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-plane-takeoff" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 22h20" /> <path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.4 2.4 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" /> </svg>',
    "circle": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> </svg>',
    "user-round-check": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-user-round-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 21a8 8 0 0 1 13.292-6" /> <circle cx="10" cy="8" r="5" /> <path d="m16 19 2 2 4-4" /> </svg>',
    "list-restart": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-list-restart" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 5H3" /> <path d="M7 12H3" /> <path d="M7 19H3" /> <path d="M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14" /> <path d="M11 10v4h4" /> </svg>',
    "circle-minus": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-circle-minus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M8 12h8" /> </svg>',
    "arrow-left-right": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-left-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 3 4 7l4 4" /> <path d="M4 7h16" /> <path d="m16 21 4-4-4-4" /> <path d="M20 17H4" /> </svg>',
    "arrow-right-left": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-arrow-right-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 3 4 4-4 4" /> <path d="M20 7H4" /> <path d="m8 21-4-4 4-4" /> <path d="M4 17h16" /> </svg>',
    "chevron-first": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevron-first" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m17 18-6-6 6-6" /> <path d="M7 6v12" /> </svg>',
    "chevron-last": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-chevron-last" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m7 18 6-6-6-6" /> <path d="M17 6v12" /> </svg>',
    "corner-down-right": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-corner-down-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15 10 5 5-5 5" /> <path d="M4 4v7a4 4 0 0 0 4 4h12" /> </svg>',
    "corner-down-left": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-corner-down-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 4v7a4 4 0 0 1-4 4H4" /> <path d="m9 10-5 5 5 5" /> </svg>',
    "id-card": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-id-card" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13 19a4 4 0 0 0-8 0" /> <path d="M16 10h2" /> <path d="M16 14h2" /> <circle cx="9" cy="12" r="3" /> <rect x="2" y="5" width="20" height="14" rx="2" /> </svg>',
    "contact": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-contact" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 2v2" /> <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" /> <path d="M8 2v2" /> <circle cx="12" cy="10" r="3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> </svg>',
    "globe-lock": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-globe-lock" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13" /> <path d="M2 12h8.5" /> <path d="M20 6V4a2 2 0 1 0-4 0v2" /> <rect width="8" height="5" x="14" y="6" rx="1" /> </svg>',
    "text-search": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-text-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 5H3" /> <path d="M10 12H3" /> <path d="M10 19H3" /> <circle cx="17" cy="15" r="3" /> <path d="m21 19-1.9-1.9" /> </svg>',
    "file-signature": '<!-- @license lucide-static v1.92.0 - ISC --> <svg class="lucide lucide-file-signature" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" /> <path d="M14.487 7.858A1 1 0 0 1 14 7V2" /> <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" /> <path d="M8 18h1" /> </svg>'
  };

  // src/core/vdom.ts
  var frame = (spec, children) => {
    var _a;
    return {
      kind: "frame",
      ...spec,
      children: (_a = children != null ? children : spec.children) != null ? _a : []
    };
  };
  var row = (spec, children) => frame({ ...spec, dir: "row" }, children);
  var col = (spec, children) => frame({ ...spec, dir: "col" }, children);
  var text = (t, spec = {}) => ({
    kind: "text",
    text: t,
    ...spec
  });
  var icon = (name, spec = {}) => ({
    kind: "icon",
    icon: name,
    ...spec
  });
  var box = (spec) => ({ kind: "box", ...spec });
  var svg = (raw, w, h, spec = {}) => ({
    kind: "svg",
    svg: raw,
    w,
    h,
    ...spec
  });
  var ring = (size, value, spec = {}) => ({
    kind: "ring",
    size,
    value,
    ...spec
  });
  var inst = (set, props = {}, o, spec = {}) => ({
    kind: "inst",
    set,
    props,
    o,
    ...spec
  });
  var spacer = (grow = true, w, h) => frame({ name: "Spacer", dir: "row", w: w != null ? w : grow ? "fill" : 1, h: h != null ? h : grow && !w ? 1 : h != null ? h : 0, grow });
  function variants(axes, filter) {
    const keys = Object.keys(axes);
    let out = [{}];
    for (const k of keys) {
      const next = [];
      for (const o of out) for (const val of axes[k]) next.push({ ...o, [k]: val });
      out = next;
    }
    return filter ? out.filter(filter) : out;
  }
  var variantName = (props) => Object.entries(props).map(([k, v]) => `${k}=${v}`).join(", ");
  var isArabic = (s) => /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(s);

  // src/figma/render.ts
  var num = (n) => typeof n === "number" ? n : null;
  var FigmaRenderer = class {
    constructor(ctx) {
      __publicField(this, "ctx", ctx);
    }
    // ───────────────────────────────────────────────────────────────────────────
    // Entry points
    // ───────────────────────────────────────────────────────────────────────────
    /** Render a screen root (frame) directly onto the page. */
    renderScreen(vnode, parent = this.ctx.page) {
      if (vnode.kind !== "frame") throw new Error("Screen root must be a frame");
      const node = this.renderFrame(vnode, parent, true);
      return node;
    }
    /** Build a top-level ComponentNode from a frame spec (used for variant sets). */
    buildComponentRoot(vnode) {
      var _a;
      if (vnode.kind !== "frame") throw new Error("Component root must be a frame");
      const f = this.renderFrame({ ...vnode, name: (_a = vnode.name) != null ? _a : "Component" }, this.ctx.page, true);
      const comp = figma.createComponentFromNode(f);
      return comp;
    }
    /** Renders any VNode into a parent; returns the created node. */
    render(vnode, parent) {
      switch (vnode.kind) {
        case "frame":
          return this.renderFrame(vnode, parent, false);
        case "text":
          return this.renderText(vnode, parent);
        case "icon":
          return this.renderIcon(vnode, parent);
        case "box":
          return this.renderBox(vnode, parent);
        case "svg":
          return this.renderSvg(vnode, parent);
        case "ring":
          return this.renderRing(vnode, parent);
        case "inst":
          return this.renderInstance(vnode, parent);
      }
    }
    async flush() {
      const p = this.ctx.pending;
      this.ctx.pending = [];
      await Promise.all(p);
    }
    // ── Frames ─────────────────────────────────────────────────────────────────
    renderFrame(spec, parent, isRoot) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s;
      const f = figma.createFrame();
      f.name = (_a = spec.name) != null ? _a : spec.dir === "row" ? "Row" : spec.dir === "col" ? "Column" : isRoot ? "Frame" : "Group";
      f.fills = [];
      f.clipsContent = !!spec.clip;
      f.strokes = [];
      if (typeof spec.w === "number") f.resize(spec.w, typeof spec.h === "number" ? spec.h : 10);
      parent.appendChild(f);
      const dir = (_b = spec.dir) != null ? _b : "none";
      if (dir !== "none") {
        f.layoutMode = dir === "row" ? "HORIZONTAL" : "VERTICAL";
      }
      this.applySizing(f, spec, parent, dir);
      if (spec.bg) f.fills = [this.paint(spec.bg)];
      if (spec.border) this.applyBorder(f, spec.border);
      if (spec.radius !== void 0) {
        const r = radiusValue(spec.radius);
        f.cornerRadius = r;
      }
      if (spec.shadow && this.ctx.tokens.effectStyles.get(spec.shadow)) {
        this.ctx.pending.push(f.setEffectStyleIdAsync(this.ctx.tokens.effectStyles.get(spec.shadow).id).catch(() => void 0));
      }
      if (dir !== "none") {
        const gap = (_c = spec.gap) != null ? _c : 0;
        f.itemSpacing = gap;
        const P = (_e = (_d = spec.pad) != null ? _d : spec.p) != null ? _e : 0;
        const pt = (_f = spec.pt) != null ? _f : P, pb = (_g = spec.pb) != null ? _g : P;
        const ps = (_h = spec.ps) != null ? _h : P, pe = (_i = spec.pe) != null ? _i : P;
        f.paddingTop = pt;
        f.paddingBottom = pb;
        if (this.ctx.rtl) {
          f.paddingRight = ps;
          f.paddingLeft = pe;
        } else {
          f.paddingLeft = ps;
          f.paddingRight = pe;
        }
        const j = (_j = spec.justify) != null ? _j : "start";
        if (j === "between") f.primaryAxisAlignItems = "SPACE_BETWEEN";
        else if (j === "center") f.primaryAxisAlignItems = "CENTER";
        else if (dir === "row") {
          f.primaryAxisAlignItems = j === "end" !== this.ctx.rtl ? "MAX" : "MIN";
        } else {
          f.primaryAxisAlignItems = j === "end" ? "MAX" : "MIN";
        }
        const a = (_k = spec.align) != null ? _k : "stretch";
        if (a !== "stretch") {
          if (dir === "row") f.counterAxisAlignItems = a === "center" ? "CENTER" : a === "end" ? "MAX" : "MIN";
          else {
            if (!this.ctx.rtl) f.counterAxisAlignItems = a === "center" ? "CENTER" : a === "end" ? "MAX" : "MIN";
            else f.counterAxisAlignItems = a === "center" ? "CENTER" : a === "end" ? "MIN" : "MAX";
          }
        }
        if (spec.wrap) {
          f.layoutWrap = "WRAP";
          if (spec.cols) f.counterAxisSpacing = gap;
        }
      }
      let kids = (_l = spec.children) != null ? _l : [];
      if (dir === "row") kids = [...kids].reverse();
      let gridChildW = null;
      if (spec.cols && dir !== "none") {
        const total = num(spec.w);
        if (total !== null) {
          const P2 = (_n = (_m = spec.pad) != null ? _m : spec.p) != null ? _n : 0;
          const ps = (_o = spec.ps) != null ? _o : P2, pe = (_p = spec.pe) != null ? _p : P2;
          const gap = (_q = spec.gap) != null ? _q : 0;
          const inner = total - ps - pe - gap * (spec.cols - 1);
          gridChildW = Math.floor(inner / spec.cols);
        }
      }
      for (const c of kids) {
        if (c.hidden) continue;
        let child = c;
        if (gridChildW !== null && !("abs" in c && c.abs) && (child.w === "fill" || child.w === void 0)) {
          child = { ...child, w: gridChildW };
        }
        if (dir === "col" && ((_r = spec.align) != null ? _r : "stretch") === "stretch" && child.kind === "text" && child.w === void 0 && child.x === void 0) {
          child = { ...child, w: "fill" };
        }
        const node = this.render(child, f);
        this.applyChildPlacement(node, child, f, dir);
        if (spec.cols && gridChildW !== null && child.kind !== "inst") {
        }
      }
      if (dir !== "none" && ((_s = spec.align) != null ? _s : "stretch") === "stretch") {
        const stretchables = f.children.filter((c) => !this.isAbs(c) && !c.layoutPositioning || c.layoutPositioning === "AUTO");
        const counterIsHug = dir === "row" ? spec.h === "hug" || spec.h === void 0 : spec.w === "hug" || spec.w === void 0;
        if (counterIsHug) this.fixCounterAxis(f, dir, spec);
        const specKids = kids.length === f.children.length ? kids : [...f.children];
        for (const c of stretchables) {
          try {
            if (c.layoutPositioning === "ABS") continue;
            if ("layoutPositioning" in c && c.layoutPositioning === "ABSOLUTE") continue;
            const idx = f.children.indexOf(c);
            const specChild = specKids[idx];
            if (dir === "row" && specChild && (typeof specChild.h === "number" || specChild.h === "hug")) continue;
            if (dir === "col" && specChild && (typeof specChild.w === "number" || specChild.w === "hug")) continue;
            c.layoutAlign = "STRETCH";
          } catch (e) {
          }
        }
      }
      if (spec.scroll) {
        try {
          f.overflowDirection = "VERTICAL";
        } catch (e) {
        }
      }
      if (spec.hidden) f.visible = false;
      if (spec.opacity !== void 0) f.opacity = spec.opacity;
      this.captureLink(f, spec);
      return f;
    }
    isAbs(n) {
      return "layoutPositioning" in n && n.layoutPositioning === "ABSOLUTE";
    }
    /** After children exist: if a frame had hug on its counter axis but children stretch, fix the size to the max extent. */
    fixCounterAxis(f, dir, spec) {
      try {
        const kids = f.children.filter((c) => !this.isAbs(c));
        if (dir === "row") {
          const maxH = Math.max(1, ...kids.map((k) => k.height));
          f.counterAxisSizingMode = "FIXED";
          f.resize(f.width, Math.max(f.height, maxH));
        } else {
          const maxW = Math.max(1, ...kids.map((k) => k.width));
          f.counterAxisSizingMode = "FIXED";
          f.resize(Math.max(f.width, maxW), f.height);
        }
      } catch (e) {
        this.ctx.warnings.push("fixCounterAxis: " + String(e));
      }
    }
    applySizing(node, spec, parent, dir) {
      const inAuto = parent.type !== "PAGE";
      const parentDir = parent.type !== "PAGE" && "layoutMode" in parent ? parent.layoutMode : "NONE";
      const w = spec.w, h = spec.h;
      try {
        if (w === "fill") node.layoutSizingHorizontal = "FILL";
        else if (w === "hug") node.layoutSizingHorizontal = "HUG";
        else if (typeof w === "number") {
          if (node.width !== w) node.resize(w, node.height);
          node.layoutSizingHorizontal = "FIXED";
        } else if (inAuto && parentDir === "VERTICAL") node.layoutSizingHorizontal = "FILL";
        else node.layoutSizingHorizontal = "HUG";
        if (h === "fill") node.layoutSizingVertical = "FILL";
        else if (h === "hug") node.layoutSizingVertical = "HUG";
        else if (typeof h === "number") {
          if (node.height !== h) node.resize(node.width, h);
          node.layoutSizingVertical = "FIXED";
        } else node.layoutSizingVertical = "HUG";
      } catch (e) {
        try {
          if ("primaryAxisSizingMode" in node) {
            const al = node;
            if (al.layoutMode === "HORIZONTAL") {
              al.primaryAxisSizingMode = typeof w === "number" ? "FIXED" : "AUTO";
              al.counterAxisSizingMode = typeof h === "number" ? "FIXED" : "AUTO";
            } else if (al.layoutMode === "VERTICAL") {
              al.primaryAxisSizingMode = typeof h === "number" ? "FIXED" : "AUTO";
              al.counterAxisSizingMode = typeof w === "number" ? "FIXED" : "AUTO";
            }
          }
          if (typeof spec.w === "number" || typeof spec.h === "number") {
            node.resize(typeof spec.w === "number" ? spec.w : node.width, typeof spec.h === "number" ? spec.h : node.height);
          }
        } catch (e2) {
        }
      }
      if (spec.grow && inAuto) {
        try {
          node.layoutGrow = 1;
        } catch (e) {
        }
      }
    }
    /** After a child is placed into an auto-layout parent, interpret x/y as absolute positioning. */
    applyChildPlacement(node, spec, parent, dir) {
      const x = spec.x, y = spec.y;
      if (spec.growRatio !== void 0 && dir !== "none") {
        try {
          if ("layoutGrow" in node) node.layoutGrow = spec.growRatio;
          if ("layoutSizingHorizontal" in node && dir === "row") node.layoutSizingHorizontal = "FIXED";
          if ("layoutSizingHorizontal" in node && dir === "col") node.layoutSizingVertical = "FIXED";
        } catch (e) {
        }
      }
      if (x === void 0 && y === void 0) return;
      if (dir === "none") {
        try {
          node.x = x != null ? x : 0;
          node.y = y != null ? y : 0;
        } catch (e) {
        }
        return;
      }
      try {
        if ("layoutPositioning" in node) {
          node.layoutPositioning = "ABSOLUTE";
          node.x = x != null ? x : 0;
          node.y = y != null ? y : 0;
        }
      } catch (e) {
      }
    }
    // ── Text ───────────────────────────────────────────────────────────────────
    renderText(spec, parent) {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const t = figma.createText();
      const role = typeRole((_a = spec.role) != null ? _a : "body");
      const arabic = spec.script === "ar" || spec.script !== "en" && isArabic(spec.text);
      const m = arabic ? role.ar : role.en;
      const weight = (_b = spec.weight) != null ? _b : m.weight;
      const hasOverride = spec.size !== void 0 || spec.line !== void 0 || spec.weight !== void 0;
      t.fontName = this.ctx.fonts.fontFor(arabic ? "ar" : "en", weight);
      t.fontSize = (_c = spec.size) != null ? _c : m.size;
      t.lineHeight = { unit: "PIXELS", value: (_d = spec.line) != null ? _d : m.line };
      const ls = spec.ls !== void 0 ? spec.ls : arabic ? 0 : (_e = role.ls) != null ? _e : 0;
      t.letterSpacing = { unit: "PERCENT", value: ls * 100 };
      if (spec.upper) t.textCase = "UPPER";
      if (spec.strike) t.textDecoration = "STRIKETHROUGH";
      if (spec.underline) t.textDecoration = "UNDERLINE";
      t.characters = spec.text;
      if (!hasOverride) {
        const key = arabic ? "ar" : "en";
        const st = this.ctx.tokens.textStyles.get(`Type/${key.toUpperCase()}/${role.group}/${role.token}`);
        if (st) this.ctx.pending.push(t.setTextStyleIdAsync(st.id).catch(() => void 0));
      }
      t.fills = [this.paint((_f = spec.color) != null ? _f : "text")];
      const al = (_g = spec.align) != null ? _g : "start";
      if (al === "center") t.textAlignHorizontal = "CENTER";
      else if (al === "end") t.textAlignHorizontal = this.ctx.rtl ? "LEFT" : "RIGHT";
      else if (al === "left") t.textAlignHorizontal = "LEFT";
      else if (al === "right") t.textAlignHorizontal = "RIGHT";
      else t.textAlignHorizontal = this.ctx.rtl ? "RIGHT" : "LEFT";
      t.name = (_h = spec.name) != null ? _h : spec.text.length > 26 ? spec.text.slice(0, 24).trim() + "\u2026" : spec.text || "Text";
      parent.appendChild(t);
      const inAuto = parent.type !== "PAGE";
      const w = spec.w;
      try {
        if (w === "fill" || spec.grow) {
          t.textAutoResize = "HEIGHT";
          t.layoutSizingHorizontal = "FILL";
        } else if (typeof w === "number") {
          t.resize(w, t.height);
          t.textAutoResize = "HEIGHT";
          t.layoutSizingHorizontal = "FIXED";
        } else {
          t.textAutoResize = "WIDTH_AND_HEIGHT";
        }
        if (spec.h === "fill") t.layoutSizingVertical = "FILL";
        if (spec.truncate) {
          if (typeof w === "number" || w === "fill" || spec.grow) {
            t.textTruncation = "ENDING";
            t.maxLines = 1;
          }
        }
      } catch (e) {
        this.ctx.warnings.push("text sizing: " + String(e));
      }
      if (spec.opacity !== void 0) t.opacity = spec.opacity;
      if (spec.hidden) t.visible = false;
      return t;
    }
    // ── Icons (lazy SVG components → instances) ────────────────────────────────
    iconComponent(name, colorKey, size, stroke) {
      const lib = this.ctx.iconLibrary;
      const key = `${name}|${colorKey}|${size}|${stroke != null ? stroke : ""}`;
      const existing = lib.children.find((c) => c.name === key);
      if (existing) return existing;
      const colorHex = hex(colorKey);
      const raw = ICONS[name];
      if (!raw) throw new Error("Unknown icon: " + name);
      const svg6 = raw.replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`).replace(/stroke="currentColor"/g, `stroke="${colorHex}"`).replace(/stroke-width="2"/g, `stroke-width="${stroke != null ? stroke : 1.75}"`);
      const node = figma.createNodeFromSvg(svg6);
      node.fills = [];
      const comp = figma.createComponentFromNode(node);
      comp.name = key;
      comp.fills = [];
      comp.clipsContent = false;
      lib.appendChild(comp);
      return comp;
    }
    renderIcon(spec, parent) {
      var _a, _b;
      const comp = this.iconComponent(spec.icon, (_a = spec.color) != null ? _a : "text-2", (_b = spec.size) != null ? _b : 20, spec.stroke);
      const instNode = comp.createInstance();
      instNode.name = `Icon/${spec.icon}`;
      parent.appendChild(instNode);
      if (spec.grow) {
        try {
          instNode.layoutGrow = 1;
        } catch (e) {
        }
      }
      if (spec.opacity !== void 0) instNode.opacity = spec.opacity;
      if (spec.hidden) instNode.visible = false;
      return instNode;
    }
    // ── Boxes ──────────────────────────────────────────────────────────────────
    renderBox(spec, parent) {
      var _a, _b;
      const r = figma.createRectangle();
      r.name = (_a = spec.name) != null ? _a : "Box";
      r.strokes = [];
      r.fills = spec.bg ? [this.paint(spec.bg)] : [];
      r.cornerRadius = spec.circle ? 999 : radiusValue(spec.radius);
      parent.appendChild(r);
      try {
        if (spec.w === "fill") r.layoutSizingHorizontal = "FILL";
        else if (typeof spec.w === "number") {
          r.resize(spec.w, r.height);
          r.layoutSizingHorizontal = "FIXED";
        }
        if (spec.h === "fill") r.layoutSizingVertical = "FILL";
        else if (typeof spec.h === "number") {
          r.resize(r.width, spec.h);
          r.layoutSizingVertical = "FIXED";
        }
      } catch (e) {
        this.ctx.warnings.push("box sizing: " + String(e));
      }
      if (spec.border) {
        const b = typeof spec.border === "string" ? { color: spec.border, side: "all" } : spec.border;
        r.strokes = [this.paint(b.color)];
        r.strokeWeight = (_b = b.w) != null ? _b : 1;
        r.strokeAlign = "INSIDE";
      }
      if (spec.shadow && this.ctx.tokens.effectStyles.get(spec.shadow)) {
        this.ctx.pending.push(r.setEffectStyleIdAsync(this.ctx.tokens.effectStyles.get(spec.shadow).id).catch(() => void 0));
      }
      if (spec.grow) {
        try {
          r.layoutGrow = 1;
        } catch (e) {
        }
      }
      if (spec.opacity !== void 0) r.opacity = spec.opacity;
      if (spec.hidden) r.visible = false;
      return r;
    }
    // ── Progress ring (native ellipse arcs + centred content) ───────────────────
    renderRing(spec, parent) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      const th = (_a = spec.thickness) != null ? _a : 6;
      const f = figma.createFrame();
      f.name = (_b = spec.name) != null ? _b : "Progress ring";
      f.fills = [];
      f.clipsContent = false;
      f.resize(spec.size, spec.size);
      parent.appendChild(f);
      try {
        f.layoutMode = "NONE";
      } catch (e) {
      }
      f.x = 0;
      f.y = 0;
      const r = (spec.size - th) / 2;
      const cx = spec.size / 2, cy = spec.size / 2;
      const track = figma.createEllipse();
      track.name = "Track";
      track.resize(spec.size - th, spec.size - th);
      track.x = th / 2;
      track.y = th / 2;
      track.fills = [];
      track.strokes = [this.paint((_c = spec.track) != null ? _c : "navy/100")];
      track.strokeWeight = th;
      track.strokeAlign = "CENTER";
      f.appendChild(track);
      const v = Math.max(0, Math.min(1, spec.value));
      if (v > 1e-3) {
        const start = -Math.PI / 2;
        const end = start + Math.PI * 2 * v;
        const p0 = { x: cx + r * Math.cos(start), y: cy + r * Math.sin(start) };
        const p1 = { x: cx + r * Math.cos(end), y: cy + r * Math.sin(end) };
        const large = v > 0.5 ? 1 : 0;
        let d;
        if (v > 0.999) {
          d = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`;
        } else {
          d = `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
        }
        const arc = figma.createVector();
        arc.name = "Value";
        arc.vectorPaths = [{ windingRule: "NONE", data: d }];
        arc.fills = [];
        arc.strokes = [this.paint((_d = spec.color) != null ? _d : "green/600")];
        arc.strokeWeight = th;
        arc.strokeCap = "ROUND";
        f.appendChild(arc);
        arc.x = 0;
        arc.y = 0;
      }
      if ((_e = spec.children) == null ? void 0 : _e.length) {
        let i = 0;
        for (const c of spec.children) {
          const node = this.render(c, f);
          if (c.kind === "frame" || c.kind === "text") {
            const w = (_f = node.width) != null ? _f : 0, h = (_g = node.height) != null ? _g : 0;
            node.x = Math.round((spec.size - w) / 2) + ((_h = c.x) != null ? _h : 0);
            node.y = Math.round((spec.size - h) / 2) + ((_i = c.y) != null ? _i : 0);
          }
          void i;
          i++;
        }
      }
      if (spec.opacity !== void 0) f.opacity = spec.opacity;
      return f;
    }
    // ── Raw SVG ────────────────────────────────────────────────────────────────
    renderSvg(spec, parent) {
      var _a;
      let raw = spec.svg;
      if (!/width=/.test(raw)) raw = raw.replace("<svg", `<svg width="${spec.w}" height="${spec.h}"`);
      const f = figma.createNodeFromSvg(raw);
      f.name = (_a = spec.name) != null ? _a : "Illustration";
      f.fills = [];
      f.clipsContent = false;
      parent.appendChild(f);
      if (spec.opacity !== void 0) f.opacity = spec.opacity;
      return f;
    }
    // ── Borders ────────────────────────────────────────────────────────────────
    applyBorder(n, border) {
      var _a, _b;
      if (!border) return;
      const b = typeof border === "string" ? { color: border, side: "all" } : border;
      n.strokes = [this.paint(b.color)];
      n.strokeWeight = (_a = b.w) != null ? _a : 1;
      n.strokeAlign = "INSIDE";
      if (b.side && b.side !== "all") {
        try {
          const w = (_b = b.w) != null ? _b : 1;
          n.strokeTopWeight = b.side === "top" ? w : 0;
          n.strokeBottomWeight = b.side === "bottom" ? w : 0;
          if (this.ctx.rtl) {
            n.strokeRightWeight = b.side === "start" ? w : 0;
            n.strokeLeftWeight = b.side === "end" ? w : 0;
          } else {
            n.strokeLeftWeight = b.side === "start" ? w : 0;
            n.strokeRightWeight = b.side === "end" ? w : 0;
          }
        } catch (e) {
          this.ctx.warnings.push("border side: " + String(e));
        }
      }
    }
    // ── Paint + variable binding ───────────────────────────────────────────────
    paint(c) {
      if (typeof c === "string") {
        const key2 = colorVarName(c).replace("color/", "");
        const variable2 = this.ctx.tokens.color.get(key2);
        const p2 = solid(hex(c));
        if (variable2) {
          try {
            return figma.variables.setBoundVariableForPaint(p2, "color", variable2);
          } catch (e) {
            return p2;
          }
        }
        return p2;
      }
      const key = colorVarName(c.token).replace("color/", "");
      const variable = this.ctx.tokens.color.get(key);
      const p = solid(hex(c.token), c.a);
      if (variable) {
        try {
          return figma.variables.setBoundVariableForPaint(p, "color", variable);
        } catch (e) {
          return p;
        }
      }
      return p;
    }
    // ── Instances ──────────────────────────────────────────────────────────────
    renderInstance(spec, parent) {
      var _a, _b, _c, _d, _e, _f, _g;
      const set = this.ctx.components.getSet(spec.set);
      if (!set) throw new Error(`Unknown component set: ${spec.set}`);
      const props = { ...(_a = set.defaultVariant) != null ? _a : {}, ...(_b = spec.props) != null ? _b : {} };
      const axisProps = {};
      for (const k of set.axesKeys) axisProps[k] = (_e = props[k]) != null ? _e : (_d = (_c = set.defaultVariant) == null ? void 0 : _c[k]) != null ? _d : "";
      const variantKey = variantName(axisProps);
      const comp = set.byVariant.get(variantKey);
      if (!comp) throw new Error(`No variant "${variantKey}" in ${spec.set}. Known: ${[...set.byVariant.keys()].slice(0, 6).join(" | ")}`);
      const instance = comp.createInstance();
      if (spec.name) instance.name = spec.name;
      parent.appendChild(instance);
      try {
        if (spec.w !== void 0) {
          if (spec.w === "fill") instance.layoutSizingHorizontal = "FILL";
          else if (spec.w === "hug") instance.layoutSizingHorizontal = "HUG";
          else {
            instance.layoutSizingHorizontal = "FIXED";
            instance.resize(spec.w, instance.height);
          }
        }
        if (spec.h !== void 0) {
          if (spec.h === "fill") instance.layoutSizingVertical = "FILL";
          else if (spec.h === "hug") instance.layoutSizingVertical = "HUG";
          else {
            instance.layoutSizingVertical = "FIXED";
            instance.resize(instance.width, spec.h);
          }
        }
        if (spec.grow) instance.layoutGrow = 1;
      } catch (e) {
        this.ctx.warnings.push("inst sizing: " + String(e));
      }
      const setProps = {};
      for (const def of set.props) {
        if (def.type === "TEXT" && props[def.name] !== void 0) setProps[def.key] = String(props[def.name]);
        else if (def.type === "BOOLEAN" && props[def.name] !== void 0) setProps[def.key] = props[def.name] === "true" || props[def.name] === true;
        else if (def.type === "VARIANT" && props[def.name] !== void 0) setProps[def.name] = props[def.name];
      }
      if (Object.keys(setProps).length) {
        try {
          instance.setProperties(setProps);
        } catch (e) {
          this.ctx.warnings.push("setProperties: " + String(e));
        }
      }
      if (spec.o) this.applyOverrides(instance, spec.o);
      if (spec.hidden) instance.visible = false;
      if (((_f = spec.on) == null ? void 0 : _f.click) && this.ctx.prototype) this.ctx.links.push({ node: instance, ...spec.on.click });
      else if ((_g = spec.on) == null ? void 0 : _g.click) {
      }
      return instance;
    }
    applyOverrides(inst2, o, depth = 0) {
      if (depth > 6) return;
      for (const [key, ov] of Object.entries(o)) {
        let layer = null;
        try {
          layer = inst2.findOne((n) => n.name === key);
          if (!layer) layer = inst2.findOne((n) => n.name.startsWith(key));
        } catch (e) {
        }
        if (!layer) continue;
        this.applyOverride(layer, ov, depth);
      }
    }
    applyOverride(layer, ov, depth) {
      var _a;
      try {
        if (ov.text !== void 0) {
          if (layer.type === "TEXT") {
            layer.characters = ov.text;
            layer.name = ov.text.length > 26 ? ov.text.slice(0, 24) + "\u2026" : ov.text || layer.name;
          } else {
            const t = layer.findOne((n) => n.type === "TEXT");
            if (t) {
              t.characters = ov.text;
            }
          }
        }
        if (ov.icon !== void 0) {
          if (layer.type === "INSTANCE") {
            const main2 = layer.mainComponent;
            const m = main2 ? /^([^|]+)\|([^|]+)\|(\d+)\|(.*)$/.exec(main2.name) : null;
            if (m) {
              const comp = this.iconComponent(ov.icon, m[2], Number(m[3]), m[4] ? Number(m[4]) : void 0);
              layer.swapComponent(comp);
              layer.name = `Icon/${ov.icon}`;
            }
          }
        }
        if (ov.color !== void 0) {
          if ("fills" in layer) {
            const paint = this.paint(ov.color);
            layer.fills = [paint];
          }
        }
        if (ov.visible !== void 0) layer.visible = ov.visible;
        if (ov.inst) {
          const [setName, props] = ov.inst;
          const set = this.ctx.components.getSet(setName);
          if (set && layer.type === "INSTANCE") {
            const variantComp = set.byVariant.get(variantName({ ...(_a = set.defaultVariant) != null ? _a : {}, ...props }));
            if (variantComp) layer.swapComponent(variantComp);
          }
        }
        if (ov.o) this.applyOverrides(layer, ov.o, depth + 1);
      } catch (e) {
        this.ctx.warnings.push("override: " + String(e));
      }
    }
    /** Capture prototype click links for ordinary (non-instance) nodes too. */
    captureLink(node, vnode) {
      var _a;
      if (((_a = vnode.on) == null ? void 0 : _a.click) && this.ctx.prototype) {
        this.ctx.links.push({ node, ...vnode.on.click });
      }
    }
  };
  async function wirePrototype(links, targets) {
    const resolved = links.filter((l) => l.back || l.url || l.to && targets.has(l.to));
    for (const link of resolved) {
      try {
        let action;
        if (link.back) action = { type: "BACK" };
        else if (link.url) action = { type: "URL", url: link.url, openInNewTab: true };
        else {
          const dest = targets.get(link.to);
          action = {
            type: "NODE",
            destinationId: dest.id,
            navigation: "NAVIGATE",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.25 },
            resetScrollPosition: true,
            resetInteractiveComponents: true
          };
        }
        await link.node.setReactionsAsync([{ trigger: { type: "ON_CLICK" }, actions: [action] }]);
      } catch (e) {
      }
    }
    return resolved.length;
  }

  // src/figma/components.ts
  function buildComponentSet(renderer, def) {
    var _a, _b, _c, _d;
    const ctx = renderer.ctx;
    const page = ctx.page;
    const axisNames = Object.keys((_a = def.axes) != null ? _a : {});
    const propDefs = (_b = def.props) != null ? _b : [];
    let combos;
    if (def.renderVariant) {
      combos = axisNames.length ? variants(def.axes, def.filter) : [{}];
    } else {
      combos = axisNames.length ? variants(def.axes, def.filter) : [{}];
    }
    const built = [];
    for (const variant of combos) {
      const props = { ...(_c = def.defaultProps) != null ? _c : {}, ...variant };
      let vnode;
      if (def.renderVariant) vnode = def.renderVariant(variant, props);
      else if (def.render) vnode = def.render(props);
      else throw new Error(`Component ${def.name} has no render`);
      if (vnode.kind !== "frame") throw new Error(`Component ${def.name} root must be a frame`);
      const rootSpec = { ...vnode, w: vnode.w === "fill" ? "hug" : vnode.w, h: vnode.h === "fill" ? "hug" : vnode.h };
      const comp = renderer.buildComponentRoot(rootSpec);
      comp.name = variantName(variant) || def.name;
      comp.x = 0;
      comp.y = 0;
      built.push({ comp, variant });
    }
    const comps = built.map((b) => b.comp);
    const set = figma.combineAsVariants(comps, page);
    set.name = def.name;
    if (def.description) set.description = def.description;
    layoutVariants(set, built, axisNames);
    const propEntries = [];
    for (const pd of propDefs) {
      if (pd.type === "TEXT") {
        const key = set.addComponentProperty(pd.name, "TEXT", pd.default);
        propEntries.push({ name: pd.name, key, type: "TEXT" });
        for (const { comp } of built) {
          bindTextProp(comp, pd.name, key, pd.default);
        }
      } else if (pd.type === "BOOLEAN") {
        const key = set.addComponentProperty(pd.name, "BOOLEAN", pd.default === "true");
        propEntries.push({ name: pd.name, key, type: "BOOLEAN" });
        for (const { comp } of built) {
          bindBoolProp(comp, pd.name, key);
        }
      }
    }
    for (const ax of axisNames) {
      propEntries.push({ name: ax, key: ax, type: "VARIANT" });
    }
    const byVariant = /* @__PURE__ */ new Map();
    for (const b of built) byVariant.set(variantName(b.variant), b.comp);
    const defaultVariant = (_d = combos[0]) != null ? _d : {};
    const entry = {
      set,
      name: def.name,
      props: propEntries,
      axesKeys: axisNames,
      byVariant,
      defaultVariant
    };
    ctx.components.sets.set(def.name, entry);
    return entry;
  }
  function layoutVariants(set, built, axisNames) {
    const gap = 24;
    let x = 0, y = 0, rowH = 0, colH = 0;
    const maxPerRow = Math.max(1, Math.min(built.length, axisNames.length > 1 ? 4 : 8));
    built.forEach(({ comp }, i) => {
      const col2 = i % maxPerRow;
      const row2 = Math.floor(i / maxPerRow);
      comp.x = col2 * (comp.width + gap);
      comp.y = row2 * 0;
      if (i === maxPerRow - 1) {
        rowH = Math.max(rowH, comp.height);
        void rowH;
      }
      void colH;
    });
    let curX = 0, curY = 0, lineH = 0;
    built.forEach(({ comp }, i) => {
      const col2 = i % maxPerRow;
      if (col2 === 0 && i > 0) {
        curY += lineH + gap;
        curX = 0;
        lineH = 0;
      }
      comp.x = curX;
      comp.y = curY;
      curX += comp.width + gap;
      lineH = Math.max(lineH, comp.height);
    });
    void x;
    void y;
    try {
      set.resize(Math.max(...built.map((b) => b.comp.x + b.comp.width)) + 24, Math.max(...built.map((b) => b.comp.y + b.comp.height)) + 24);
    } catch (e) {
    }
  }
  function bindTextProp(comp, propName, key, defaultText) {
    let layer = null;
    try {
      layer = comp.findOne((n) => n.name === `#${propName}`);
    } catch (e) {
    }
    if (!layer) {
      try {
        layer = comp.findOne((n) => n.type === "TEXT" && n.name === propName);
      } catch (e) {
      }
    }
    if (layer && layer.type === "TEXT") {
      try {
        layer.componentPropertyReferences = { characters: key };
        void defaultText;
        return;
      } catch (e) {
      }
    }
    if (defaultText && defaultText.length > 1) {
      try {
        const texts = comp.findAll((n) => n.type === "TEXT");
        const target = texts.find((t) => t.characters.includes(defaultText));
        if (target) {
          target.componentPropertyReferences = { characters: key };
          try {
            target.setRangeCharacters(0, 1, target.characters.slice(0, 0));
          } catch (e) {
          }
        }
      } catch (e) {
      }
    }
  }
  function bindBoolProp(comp, propName, key) {
    try {
      const layer = comp.findOne((n) => n.name === `#${propName}` || n.name === `#${propName} 1` || n.name === propName);
      if (layer) layer.componentPropertyReferences = { visible: key };
    } catch (e) {
    }
  }
  function makeRegistry() {
    return {
      defs: /* @__PURE__ */ new Map(),
      sets: /* @__PURE__ */ new Map(),
      register(def) {
        this.defs.set(def.name, def);
      },
      getSet(name) {
        return this.sets.get(name);
      }
    };
  }

  // src/components/patterns.ts
  function avatarDef() {
    return {
      name: "Avatar",
      description: "Round monogram avatar. Variants: Size (SM 28, MD 36, LG 48, XL 64) \xD7 Tone.",
      axes: { Size: ["SM", "MD", "LG", "XL"], Tone: ["Navy", "Green", "Neutral"] },
      props: [{ name: "Initials", type: "TEXT", default: "\u0633\u0627" }],
      defaultProps: { Size: "MD", Tone: "Navy", Initials: "\u0633\u0627" },
      renderVariant: (v, p) => {
        var _a, _b;
        const d = (_a = { SM: 28, MD: 36, LG: 48, XL: 64 }[v.Size]) != null ? _a : 36;
        const bg = v.Tone === "Navy" ? "navy/900" : v.Tone === "Green" ? "green/600" : "bg-subtle";
        const fg = v.Tone === "Neutral" ? "text-2" : "text-on-navy";
        return row({ name: "Avatar", w: d, h: d, radius: "full", bg, align: "center", justify: "center" }, [
          text((_b = p.Initials) != null ? _b : "\u0633\u0627", { name: "#Initials", size: Math.round(d * 0.36), line: Math.round(d * 0.5), weight: 600, color: fg, script: "ar" })
        ]);
      }
    };
  }
  function checkboxDef() {
    return {
      name: "Checkbox",
      description: "Selection control. States: Off, On, Indeterminate, Disabled-Off, Disabled-On, Error.",
      axes: { State: ["Off", "On", "Indeterminate", "Disabled-Off", "Disabled-On", "Error"] },
      props: [{ name: "Label", type: "TEXT", default: "\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" }],
      defaultProps: { State: "Off", Label: "\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" },
      renderVariant: (v, p) => {
        var _a;
        const on = v.State === "On" || v.State === "Indeterminate" || v.State === "Disabled-On";
        const dis = v.State.startsWith("Disabled");
        const err = v.State === "Error";
        const boxBg = on ? dis ? "navy/200" : err ? "error/600" : "navy/900" : "surface";
        return row({ name: "Checkbox", gap: 8, align: "center", w: "hug", h: "hug" }, [
          row(
            { name: "Box", w: 18, h: 18, radius: "xs", bg: boxBg, align: "center", justify: "center", border: on ? void 0 : { color: err ? "error/600" : dis ? "border" : "border-navy", w: 1.5 } },
            on ? [icon(v.State === "Indeterminate" ? "minus" : "check", { name: "#Check", size: 12, color: dis ? "text-disabled" : "text-on-navy", stroke: 2.5 })] : []
          ),
          text((_a = p.Label) != null ? _a : "", { name: "#Label", role: "body-sm", color: dis ? "text-disabled" : err ? "error/700" : "text" })
        ]);
      }
    };
  }
  function radioDef() {
    return {
      name: "Radio",
      description: "Single choice. States: Off, On, Disabled, Disabled-On.",
      axes: { State: ["Off", "On", "Disabled", "Disabled-On"] },
      props: [{ name: "Label", type: "TEXT", default: "\u0627\u0644\u062E\u064A\u0627\u0631" }],
      defaultProps: { State: "Off", Label: "\u0627\u0644\u062E\u064A\u0627\u0631" },
      renderVariant: (v, p) => {
        var _a;
        const on = v.State === "On" || v.State === "Disabled-On";
        const dis = v.State.startsWith("Disabled");
        return row({ name: "Radio", gap: 8, align: "center", w: "hug", h: "hug" }, [
          row({ name: "Circle", w: 18, h: 18, radius: "full", bg: "surface", align: "center", justify: "center", border: { color: on ? dis ? "navy/200" : "navy/900" : dis ? "border" : "border-navy", w: on ? 5 : 1.5 } }, []),
          text((_a = p.Label) != null ? _a : "", { name: "#Label", role: "body-sm", color: dis ? "text-disabled" : "text" })
        ]);
      }
    };
  }
  function toggleDef() {
    return {
      name: "Toggle",
      description: "On/off switch.",
      axes: { State: ["Off", "On", "Disabled-Off", "Disabled-On"] },
      renderVariant: (v) => {
        const on = v.State === "On" || v.State === "Disabled-On";
        const dis = v.State.startsWith("Disabled");
        return row({ name: "Toggle", w: 40, h: 24, radius: "full", bg: on ? dis ? "green/200" : "green/600" : dis ? "bg-subtle" : "navy/200", align: "center", justify: on ? "end" : "start", ps: 3, pe: 3 }, [
          box({ name: "Thumb", w: 18, h: 18, circle: true, bg: "surface", shadow: "xs" })
        ]);
      }
    };
  }
  function chipDef() {
    return {
      name: "Chip",
      description: "Filter chip / selectable tag. States: Default, Selected, Hover, Disabled. Optional trailing count or close icon.",
      axes: { State: ["Default", "Selected", "Hover", "Disabled"] },
      props: [{ name: "Label", type: "TEXT", default: "\u062A\u0631\u0643\u064A\u0627" }, { name: "Trailing", type: "BOOLEAN", default: "false" }],
      defaultProps: { State: "Default", Label: "\u062A\u0631\u0643\u064A\u0627", Trailing: "false" },
      renderVariant: (v, p) => {
        var _a;
        const sel = v.State === "Selected";
        const dis = v.State === "Disabled";
        const hov = v.State === "Hover";
        const fg = sel ? "navy/900" : dis ? "text-disabled" : "text";
        return row({
          name: "Chip",
          gap: 6,
          w: "hug",
          h: 32,
          ps: 12,
          pe: p.Trailing === "true" ? 10 : 12,
          radius: "full",
          align: "center",
          bg: sel ? "navy/50" : hov ? "bg" : "surface",
          border: { color: sel ? "navy/900" : dis ? "border" : "border-strong", w: 1 }
        }, [
          p.Trailing === "true" ? icon(sel ? "x" : "plus", { name: "#Trailing", size: 14, color: fg }) : frame({ name: "#Trailing", hidden: true, w: 0, h: 0 }),
          text((_a = p.Label) != null ? _a : "", { name: "#Label", role: "label", color: fg, weight: sel ? 600 : 500 })
        ]);
      }
    };
  }
  function searchBarDef() {
    return {
      name: "SearchBar",
      description: "Global / page search with filter button. Variants: Size (LG hero, MD toolbar).",
      axes: { Size: ["LG", "MD"], State: ["Default", "Filled"] },
      props: [{ name: "Placeholder", type: "TEXT", default: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062D\u0629\u060C \u0627\u0644\u062C\u0627\u0645\u0639\u0629\u060C \u0623\u0648 \u0627\u0644\u062F\u0648\u0644\u0629" }, { name: "Value", type: "TEXT", default: "" }],
      defaultProps: { Size: "LG", State: "Default", Placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062D\u0629\u060C \u0627\u0644\u062C\u0627\u0645\u0639\u0629\u060C \u0623\u0648 \u0627\u0644\u062F\u0648\u0644\u0629", Value: "" },
      renderVariant: (v, p) => {
        const lg = v.Size === "LG";
        const filled = v.State === "Filled";
        return row({ name: "SearchBar", w: "fill", h: lg ? 56 : 44, gap: 8, align: "center", ps: 16, pe: 8, radius: "lg", bg: "surface", shadow: lg ? "md" : void 0, border: { color: lg ? "border" : "border-strong", w: 1 } }, [
          icon("search", { size: lg ? 22 : 18, color: "text-muted" }),
          text(filled ? p.Value : p.Placeholder, { name: "#Placeholder", role: lg ? "body-lg" : "body", color: filled ? "text" : "text-muted", w: "fill" }),
          lg ? inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0628\u062D\u062B", "Trailing icon": "false" }, void 0, { name: "Search button" }) : icon("sliders-horizontal", { size: 18, color: "text-2" })
        ]);
      }
    };
  }
  function scholarshipCardDef() {
    return {
      name: "ScholarshipCard",
      description: "Core discovery card. Variants: Layout (Default, Horizontal, Compact) \xD7 State (Default, Hover, Saved) \xD7 Match (With, Without).",
      axes: {
        Layout: ["Default", "Horizontal", "Compact"],
        State: ["Default", "Hover", "Saved"],
        Match: ["With", "Without"]
      },
      filter: (v) => !(v.Layout === "Compact" && v.Match === "Without"),
      props: [
        { name: "Title", type: "TEXT", default: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131" },
        { name: "Provider", type: "TEXT", default: "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0635\u0644\u0629" },
        { name: "Country", type: "TEXT", default: "\u062A\u0631\u0643\u064A\u0627" },
        { name: "University", type: "TEXT", default: "\u062C\u0627\u0645\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644" },
        { name: "Levels", type: "TEXT", default: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647" },
        { name: "Funding", type: "TEXT", default: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627" },
        { name: "Deadline", type: "TEXT", default: "20 \u064A\u0646\u0627\u064A\u0631 2027 \xB7 \u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627" },
        { name: "Status", type: "TEXT", default: "Verified" },
        { name: "MatchScore", type: "TEXT", default: "94" }
      ],
      defaultProps: {
        Layout: "Default",
        State: "Default",
        Match: "With",
        Title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131",
        Provider: "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0635\u0644\u0629",
        Country: "\u062A\u0631\u0643\u064A\u0627",
        University: "\u062C\u0627\u0645\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644",
        Levels: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647",
        Funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
        Deadline: "20 \u064A\u0646\u0627\u064A\u0631 2027 \xB7 \u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627",
        Status: "Verified",
        MatchScore: "94"
      },
      docLayout: "col",
      renderVariant: (v, p) => {
        var _a, _b, _c;
        const hover = v.State === "Hover";
        const saved = v.State === "Saved";
        const withMatch = v.Match === "With";
        const statusTone = p.Status === "Pending" ? "Pending" : p.Status === "Expired" ? "Expired" : "Verified";
        const statusLabel = p.Status === "Pending" ? "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642" : p.Status === "Expired" ? "\u0645\u0646\u062A\u0647\u064A\u0629" : "\u0645\u0648\u062B\u0651\u0642\u0629";
        const meta6 = (ico, label, value, grow = false) => row({ name: "Meta " + label, gap: 8, align: "center", w: grow ? "fill" : "hug", grow }, [
          icon(ico, { size: 16, color: "text-muted" }),
          col({ gap: 0, w: "hug", h: "hug" }, [
            text(label, { role: "meta", color: "text-muted", size: 11, line: 16 }),
            text(value, { role: "label", color: "text", weight: 500, size: 13, line: 20 })
          ])
        ]);
        if (v.Layout === "Compact") {
          return row({ name: "ScholarshipCard", gap: 16, w: "fill", h: "hug", p: 16, radius: "lg", bg: "surface", border: { color: hover ? "border-navy" : "border", w: 1 }, shadow: hover ? "sm" : void 0, align: "center" }, [
            col({ w: 56, h: 56, radius: "md", bg: "green/50", align: "center", justify: "center", gap: 2 }, [
              text((_a = p.MatchScore) != null ? _a : "94", { role: "kpi-sm", color: "green/700", size: 20, line: 24 }),
              text("\u062A\u0648\u0627\u0641\u0642", { role: "meta", color: "green/700", size: 10, line: 14 })
            ]),
            col({ gap: 4, w: "fill", grow: true }, [
              text(p.Title, { name: "#Title", role: "h5", color: "text", truncate: true }),
              text(`${p.Country} \xB7 ${p.University} \xB7 ${p.Funding}`, { name: "Meta line", role: "body-sm", color: "text-2", truncate: true })
            ]),
            col({ gap: 4, align: "end", w: "hug", h: "hug" }, [
              text(p.Deadline, { name: "#Deadline", role: "label-sm", color: "warning/700" }),
              inst("Badge", { Tone: statusTone, Size: "SM", Label: statusLabel, Dot: "false" })
            ])
          ]);
        }
        if (v.Layout === "Horizontal") {
          return row({ name: "ScholarshipCard", gap: 16, w: "fill", h: "hug", p: 16, radius: "lg", bg: "surface", border: { color: hover ? "border-navy" : "border", w: 1 }, shadow: hover ? "sm" : void 0, align: "start" }, [
            col({ w: 64, h: 64, radius: "md", bg: "green/50", align: "center", justify: "center", gap: 0 }, [
              text((_b = p.MatchScore) != null ? _b : "94", { role: "kpi-sm", color: "green/700", size: 22, line: 26 }),
              text("%", { role: "meta", color: "green/700", size: 11, line: 12 })
            ]),
            col({ gap: 8, w: "fill", grow: true }, [
              row({ gap: 8, align: "center", w: "fill" }, [
                text(p.Title, { name: "#Title", role: "h5", color: "text", w: "fill", grow: true, truncate: true }),
                inst("Badge", { Tone: statusTone, Size: "SM", Label: statusLabel, Dot: "false" })
              ]),
              text(p.Provider, { name: "#Provider", role: "body-sm", color: "text-2", truncate: true }),
              row({ gap: 16, align: "center", w: "fill", wrap: true }, [
                meta6("map-pin", "\u0627\u0644\u062F\u0648\u0644\u0629", p.Country),
                meta6("building", "\u0627\u0644\u062C\u0627\u0645\u0639\u0629", p.University),
                meta6("graduation-cap", "\u0627\u0644\u0645\u0633\u062A\u0648\u0649", p.Levels),
                meta6("wallet", "\u0627\u0644\u062A\u0645\u0648\u064A\u0644", p.Funding)
              ]),
              row({ gap: 12, align: "center", w: "fill", justify: "between" }, [
                row({ gap: 6, align: "center" }, [icon("calendar-clock", { size: 14, color: "warning/700" }), text(p.Deadline, { name: "#Deadline", role: "label-sm", color: "warning/700" })]),
                row({ gap: 8, align: "center" }, [
                  icon(saved ? "bookmark-check" : "bookmark", { name: "Save icon", size: 18, color: saved ? "green/700" : "text-2" }),
                  inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", "Trailing icon": "false" })
                ])
              ])
            ])
          ]);
        }
        return col({ name: "ScholarshipCard", gap: 14, w: "fill", h: "hug", p: 20, radius: "lg", bg: "surface", border: { color: hover ? "border-navy" : "border", w: 1 }, shadow: hover ? "md" : "xs" }, [
          row({ w: "fill", gap: 8, align: "start", justify: "between" }, [
            row({ gap: 6, align: "center", w: "hug", h: "hug" }, [
              inst("Badge", { Tone: statusTone, Size: "SM", Label: statusLabel, Dot: "false" }),
              inst("Badge", { Tone: "Navy", Size: "SM", Label: p.Country, Dot: "false" })
            ]),
            row({ w: 32, h: 32, radius: "full", bg: saved ? "green/50" : "bg", align: "center", justify: "center" }, [
              icon(saved ? "bookmark-check" : "bookmark", { name: "Save icon", size: 16, color: saved ? "green/700" : "text-2" })
            ])
          ]),
          col({ gap: 6, w: "fill" }, [
            text(p.Title, { name: "#Title", role: "h3", color: "text" }),
            text(p.Provider, { name: "#Provider", role: "body-sm", color: "text-2" })
          ]),
          row({ gap: 8, align: "center", w: "fill", wrap: true }, [
            pillTag("graduation-cap", p.Levels),
            pillTag("wallet", p.Funding)
          ]),
          row({ gap: 8, align: "center", w: "fill", wrap: true }, [
            pillTag("map-pin", p.Country),
            pillTag("building", p.University)
          ]),
          box({ w: "fill", h: 1, bg: "border" }),
          row({ gap: 8, align: "center", w: "fill", justify: "between" }, [
            row({ gap: 6, align: "center" }, [
              icon("calendar-clock", { size: 15, color: "warning/600" }),
              text(p.Deadline, { name: "#Deadline", role: "label-sm", color: "text-2" })
            ]),
            withMatch ? matchPill((_c = p.MatchScore) != null ? _c : "94") : frame({ w: 0, h: 0, hidden: true })
          ])
        ]);
      }
    };
  }
  var pillTag = (ico, label) => row({ gap: 5, align: "center", h: 26, ps: 8, pe: 8, radius: "sm", bg: "bg-subtle", w: "hug" }, [
    icon(ico, { size: 13, color: "text-muted" }),
    text(label, { role: "meta", color: "text-2", size: 12, line: 16, weight: 500 })
  ]);
  var matchPill = (match) => row({ gap: 4, align: "center", h: 26, ps: 8, pe: 8, radius: "full", bg: "green/50", w: "hug" }, [
    icon("sparkles", { size: 13, color: "green/700" }),
    text(`${match}% \u062A\u0648\u0627\u0641\u0642`, { role: "label-sm", color: "green/700", weight: 600, size: 12 })
  ]);
  function statDef() {
    return {
      name: "Stat",
      description: "KPI summary tile. Variants: Tone (Default, Navy, Green, Warning, Danger) \xD7 Trend (None, Up, Down).",
      axes: { Tone: ["Default", "Navy", "Green", "Warning", "Danger"], Trend: ["None", "Up", "Down"] },
      props: [
        { name: "Label", type: "TEXT", default: "\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629" },
        { name: "Value", type: "TEXT", default: "1,284" },
        { name: "Note", type: "TEXT", default: "\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B: \u0627\u0644\u064A\u0648\u0645" },
        { name: "Delta", type: "TEXT", default: "4.2%" }
      ],
      defaultProps: { Tone: "Default", Trend: "None", Label: "\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629", Value: "1,284", Note: "\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B: \u0627\u0644\u064A\u0648\u0645", Delta: "4.2%" },
      renderVariant: (v, p) => {
        var _a;
        const tone = v.Tone;
        const dark = tone === "Navy" || tone === "Green" || tone === "Danger";
        const bg = tone === "Default" ? "surface" : tone === "Navy" ? "navy/900" : tone === "Green" ? "green/600" : tone === "Warning" ? "warning/50" : "error/50";
        const fg = tone === "Default" ? "text" : dark ? "text-on-navy" : tone === "Warning" ? "warning/700" : "error/700";
        const sub = tone === "Default" ? "text-muted" : dark ? "text-on-navy-2" : fg;
        return col({ name: "Stat", gap: 6, w: "fill", h: "hug", p: 20, radius: "lg", bg, border: tone === "Default" || tone === "Warning" || tone === "Danger" ? { color: tone === "Default" ? "border" : tone === "Warning" ? "warning/border" : "error/border", w: 1 } : void 0 }, [
          text(p.Label, { name: "#Label", role: "label", color: sub, weight: 500 }),
          row({ gap: 8, align: "end", w: "fill" }, [
            text(p.Value, { name: "#Value", role: "kpi", color: fg, w: "fill" }),
            v.Trend !== "None" ? row({ gap: 3, align: "center", h: 26, ps: 6, pe: 6, radius: "sm", bg: dark ? { token: "surface", a: 0.15 } : "surface" }, [
              icon(v.Trend === "Up" ? "trending-up" : "trending-down", { size: 14, color: dark ? "text-on-navy" : v.Trend === "Up" ? "green/700" : "error/700" }),
              text((_a = p.Delta) != null ? _a : "", { name: "#Delta", role: "label-sm", color: dark ? "text-on-navy" : v.Trend === "Up" ? "green/700" : "error/700", weight: 600 })
            ]) : frame({ hidden: true, w: 0, h: 0 })
          ]),
          text(p.Note, { name: "#Note", role: "meta", color: sub })
        ]);
      }
    };
  }
  function sectionHeadingDef() {
    return {
      name: "SectionHeading",
      description: "Section header with eyebrow, title, optional description and trailing action.",
      axes: { Align: ["Start", "Center"], Size: ["LG", "MD"] },
      props: [
        { name: "Eyebrow", type: "TEXT", default: "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0645\u064A\u0632\u0629" },
        { name: "Title", type: "TEXT", default: "\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u062A\u0646\u062A\u0638\u0631\u0643" },
        { name: "Description", type: "TEXT", default: "" },
        { name: "Action", type: "TEXT", default: "" }
      ],
      defaultProps: { Align: "Start", Size: "LG", Eyebrow: "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0645\u064A\u0632\u0629", Title: "\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u062A\u0646\u062A\u0638\u0631\u0643", Description: "", Action: "" },
      renderVariant: (v, p) => {
        const center = v.Align === "Center";
        const lg = v.Size === "LG";
        return col({ name: "SectionHeading", gap: 8, w: "fill", h: "hug", align: center ? "center" : "start" }, [
          p.Eyebrow ? row({ gap: 8, align: "center" }, [
            box({ w: 18, h: 2, bg: "green/600" }),
            text(p.Eyebrow, { name: "#Eyebrow", role: "label", color: "green/700", weight: 600, align: center ? "center" : "start" })
          ]) : frame({ hidden: true, w: 0, h: 0 }),
          row({ gap: 16, w: "fill", align: "end", justify: center ? "center" : "between", wrap: true }, [
            col({ gap: 6, w: center ? "fill" : "hug", h: "hug", align: center ? "center" : "start" }, [
              text(p.Title, { name: "#Title", role: lg ? "display-md" : "h2", color: "navy/900", align: center ? "center" : "start", w: center ? "fill" : void 0 }),
              p.Description ? text(p.Description, { name: "#Description", role: "body-lg", color: "text-2", align: center ? "center" : "start", w: center ? "fill" : void 0 }) : frame({ hidden: true, w: 0, h: 0 })
            ]),
            p.Action ? row({ gap: 6, align: "center", on: { click: {} } }, [
              text(p.Action, { name: "#Action", role: "label", color: "navy/900", weight: 600 }),
              icon("arrow-left", { size: 16, color: "navy/900" })
            ]) : frame({ hidden: true, w: 0, h: 0 })
          ])
        ]);
      }
    };
  }
  function emptyStateDef() {
    return {
      name: "EmptyState",
      description: "Meaningful empty state with icon, guidance and optional action.",
      axes: { Tone: ["Neutral", "Error", "Search"] },
      props: [
        { name: "Icon", type: "TEXT", default: "bookmark" },
        { name: "Title", type: "TEXT", default: "\u0644\u0645 \u062A\u062D\u0641\u0638 \u0623\u064A \u0645\u0646\u062D\u0629 \u0628\u0639\u062F" },
        { name: "Description", type: "TEXT", default: "\u0627\u0636\u063A\u0637 \u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u062D\u0641\u0638 \u0639\u0644\u0649 \u0623\u064A \u0645\u0646\u062D\u0629 \u0644\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0648\u062A\u062A\u0627\u0628\u0639 \u0645\u0648\u0639\u062F\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0626\u064A." },
        { name: "Action", type: "TEXT", default: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D" }
      ],
      defaultProps: { Tone: "Neutral", Icon: "bookmark", Title: "\u0644\u0645 \u062A\u062D\u0641\u0638 \u0623\u064A \u0645\u0646\u062D\u0629 \u0628\u0639\u062F", Description: "\u0627\u0636\u063A\u0637 \u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u062D\u0641\u0638 \u0639\u0644\u0649 \u0623\u064A \u0645\u0646\u062D\u0629 \u0644\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0648\u062A\u062A\u0627\u0628\u0639 \u0645\u0648\u0639\u062F\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0626\u064A.", Action: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D" },
      renderVariant: (v, p) => {
        const err = v.Tone === "Error";
        const search = v.Tone === "Search";
        const icoName = err ? "alert-triangle" : search ? "search-x" : p.Icon || "bookmark";
        return col({ name: "EmptyState", gap: 12, w: "fill", h: "hug", p: 40, radius: "lg", bg: err ? "error/50" : "surface", border: { color: err ? "error/border" : "border", w: 1 }, align: "center", justify: "center" }, [
          row({ w: 56, h: 56, radius: "full", bg: err ? "surface" : "bg-subtle", align: "center", justify: "center" }, [
            icon(icoName, { size: 24, color: err ? "error/600" : "text-2" })
          ]),
          text(p.Title, { name: "#Title", role: "h4", color: err ? "error/700" : "text", align: "center" }),
          text(p.Description, { name: "#Description", role: "body", color: "text-2", align: "center", w: 360 }),
          p.Action ? inst("Button", { Variant: err ? "Danger-soft" : "Secondary", Size: "MD", State: "Default", Label: p.Action, "Trailing icon": "false" }, void 0, { name: "#Action" }) : frame({ name: "#Action", hidden: true, w: 0, h: 0 })
        ]);
      }
    };
  }
  function toastDef() {
    return {
      name: "Toast",
      description: "Transient feedback. Variants: Tone (Success, Info, Warning, Error).",
      axes: { Tone: ["Success", "Info", "Warning", "Error"] },
      props: [{ name: "Title", type: "TEXT", default: "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0645\u0646\u062D\u0629" }, { name: "Message", type: "TEXT", default: "\u0633\u062A\u062C\u062F\u0647\u0627 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629." }],
      defaultProps: { Tone: "Success", Title: "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0645\u0646\u062D\u0629", Message: "\u0633\u062A\u062C\u062F\u0647\u0627 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629." },
      renderVariant: (v, p) => {
        const t = {
          Success: { ico: "circle-check", fg: "green/700", bg: "surface", border: "green/200" },
          Info: { ico: "info", fg: "info/700", bg: "surface", border: "info/border" },
          Warning: { ico: "alert-triangle", fg: "warning/700", bg: "surface", border: "warning/border" },
          Error: { ico: "circle-x", fg: "error/700", bg: "surface", border: "error/border" }
        }[v.Tone];
        return row({ name: "Toast", gap: 12, w: 380, h: "hug", p: 14, radius: "lg", bg: t.bg, border: { color: t.border, w: 1 }, shadow: "lg", align: "start" }, [
          icon(t.ico, { size: 20, color: t.fg }),
          col({ gap: 2, w: "fill", grow: true }, [
            text(p.Title, { name: "#Title", role: "label", color: "text", weight: 600 }),
            text(p.Message, { name: "#Message", role: "body-sm", color: "text-2" })
          ]),
          icon("x", { size: 16, color: "text-muted" })
        ]);
      }
    };
  }
  function alertDef() {
    return {
      name: "Alert",
      description: "Inline contextual message. Variants: Tone (Info, Success, Warning, Error).",
      axes: { Tone: ["Info", "Success", "Warning", "Error"] },
      props: [{ name: "Title", type: "TEXT", default: "\u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0645\u0624\u0634\u0631 \u0625\u0631\u0634\u0627\u062F\u064A" }, { name: "Message", type: "TEXT", default: "\u0627\u0644\u0642\u0628\u0648\u0644 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u0639\u0648\u062F \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629." }],
      defaultProps: { Tone: "Info", Title: "\u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0645\u0624\u0634\u0631 \u0625\u0631\u0634\u0627\u062F\u064A", Message: "\u0627\u0644\u0642\u0628\u0648\u0644 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u0639\u0648\u062F \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629." },
      renderVariant: (v, p) => {
        const t = {
          Info: { ico: "info", fg: "info/700", bg: "info/50", border: "info/border" },
          Success: { ico: "circle-check", fg: "green/700", bg: "green/50", border: "green/200" },
          Warning: { ico: "alert-triangle", fg: "warning/700", bg: "warning/50", border: "warning/border" },
          Error: { ico: "circle-x", fg: "error/700", bg: "error/50", border: "error/border" }
        }[v.Tone];
        return row({ name: "Alert", gap: 10, w: "fill", h: "hug", p: 12, radius: "md", bg: t.bg, border: { color: t.border, w: 1 }, align: "start" }, [
          icon(t.ico, { size: 18, color: t.fg }),
          col({ gap: 2, w: "fill", grow: true }, [
            p.Title ? text(p.Title, { name: "#Title", role: "label", color: t.fg, weight: 600 }) : frame({ hidden: true, w: 0, h: 0 }),
            text(p.Message, { name: "#Message", role: "body-sm", color: t.fg })
          ])
        ]);
      }
    };
  }
  function tabsDef() {
    return {
      name: "Tabs",
      description: "Underline tabs. Variant (Primary | Pill).",
      axes: { Variant: ["Underline", "Pill"] },
      props: [{ name: "Tab 1", type: "TEXT", default: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629" }, { name: "Tab 2", type: "TEXT", default: "\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0627\u0644\u0634\u0631\u0648\u0637" }, { name: "Tab 3", type: "TEXT", default: "\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A" }, { name: "Tab 4", type: "TEXT", default: "\u0627\u0644\u0623\u0633\u0626\u0644\u0629" }],
      defaultProps: { Variant: "Underline", "Tab 1": "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", "Tab 2": "\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0627\u0644\u0634\u0631\u0648\u0637", "Tab 3": "\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A", "Tab 4": "\u0627\u0644\u0623\u0633\u0626\u0644\u0629" },
      renderVariant: (v, p) => {
        const tabs = [p["Tab 1"], p["Tab 2"], p["Tab 3"], p["Tab 4"]].filter(Boolean);
        if (v.Variant === "Pill") {
          return row(
            { name: "Tabs", gap: 6, w: "fill", h: "hug", p: 4, radius: "lg", bg: "bg-subtle", align: "center" },
            tabs.map((t, i) => row({ name: "Tab " + (i + 1), w: 132, h: 36, radius: "md", bg: i === 0 ? "surface" : void 0, shadow: i === 0 ? "xs" : void 0, align: "center", justify: "center" }, [
              text(t, { role: "label", color: i === 0 ? "navy/900" : "text-2", weight: i === 0 ? 600 : 500, truncate: true })
            ]))
          );
        }
        return row(
          { name: "Tabs", gap: 24, w: "hug", h: "hug", border: { color: "border", w: 1, side: "bottom" } },
          tabs.map((t, i) => col({ name: "Tab " + (i + 1), gap: 0, w: "hug", h: "hug", align: "center" }, [
            text(t, { role: "label", color: i === 0 ? "navy/900" : "text-2", weight: i === 0 ? 600 : 500 }),
            box({ w: "fill", h: 2, bg: i === 0 ? "navy/900" : { token: "surface", a: 0 } })
          ]))
        );
      }
    };
  }
  function paginationDef() {
    return {
      name: "Pagination",
      description: "Page navigation for tables and lists. Shows range summary, page numbers, prev/next.",
      axes: { Size: ["MD", "SM"] },
      props: [{ name: "Range", type: "TEXT", default: "\u0639\u0631\u0636 1\u201310 \u0645\u0646 1,284 \u0645\u0646\u062D\u0629" }, { name: "Pages", type: "TEXT", default: "1,2,3,\u2026,129" }],
      defaultProps: { Size: "MD", Range: "\u0639\u0631\u0636 1\u201310 \u0645\u0646 1,284 \u0645\u0646\u062D\u0629", Pages: "1,2,3,\u2026,129" },
      renderVariant: (v, p) => {
        const sm = v.Size === "SM";
        const num2 = (n, active = false) => row({ w: sm ? 30 : 34, h: sm ? 30 : 34, radius: "md", bg: active ? "navy/900" : "surface", border: active ? void 0 : { color: "border", w: 1 }, align: "center", justify: "center" }, [
          text(n, { role: "label-sm", color: active ? "text-on-navy" : "text", weight: active ? 600 : 500, script: "en" })
        ]);
        return row({ name: "Pagination", gap: 12, w: "fill", align: "center", justify: "between" }, [
          text(p.Range, { name: "#Range", role: "body-sm", color: "text-2" }),
          row({ gap: 6, align: "center" }, [
            row({ w: sm ? 30 : 34, h: sm ? 30 : 34, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("chevron-right", { size: 16, color: "text-muted" })]),
            num2("1", true),
            num2("2"),
            num2("3"),
            text("\u2026", { role: "label-sm", color: "text-muted", script: "en" }),
            num2("129"),
            row({ w: sm ? 30 : 34, h: sm ? 30 : 34, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("chevron-left", { size: 16, color: "text-2" })])
          ])
        ]);
      }
    };
  }
  function breadcrumbDef() {
    return {
      name: "Breadcrumb",
      description: "Hierarchical location trail.",
      props: [{ name: "Item 1", type: "TEXT", default: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" }, { name: "Item 2", type: "TEXT", default: "\u0627\u0644\u0645\u0646\u062D" }, { name: "Current", type: "TEXT", default: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629" }],
      defaultProps: { "Item 1": "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Item 2": "\u0627\u0644\u0645\u0646\u062D", "Current": "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629" },
      render: (p) => row({ name: "Breadcrumb", gap: 6, w: "fill", align: "center" }, [
        text(p["Item 1"], { role: "meta", color: "text-muted" }),
        icon("chevron-left", { size: 14, color: "text-disabled" }),
        text(p["Item 2"], { role: "meta", color: "text-muted" }),
        icon("chevron-left", { size: 14, color: "text-disabled" }),
        text(p.Current, { name: "#Current", role: "meta", color: "text", weight: 500 })
      ])
    };
  }
  function modalDef() {
    return {
      name: "Modal",
      description: "Dialog shell. Variants: Size (SM 420, MD 560, LG 720). Slot content shown in body.",
      axes: { Size: ["SM", "MD", "LG"] },
      props: [{ name: "Title", type: "TEXT", default: "\u062A\u0623\u0643\u064A\u062F \u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062D\u0629" }, { name: "Subtitle", type: "TEXT", default: "\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631" }, { name: "Primary", type: "TEXT", default: "\u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062D\u0629" }, { name: "Secondary", type: "TEXT", default: "\u0625\u0644\u063A\u0627\u0621" }],
      defaultProps: { Size: "MD", Title: "\u062A\u0623\u0643\u064A\u062F \u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062D\u0629", Subtitle: "\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631", Primary: "\u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062D\u0629", Secondary: "\u0625\u0644\u063A\u0627\u0621" },
      renderVariant: (v, p) => {
        var _a;
        const w = (_a = { SM: 420, MD: 560, LG: 720 }[v.Size]) != null ? _a : 560;
        return col({ name: "Modal", w, h: "hug", radius: "xl", bg: "surface", shadow: "xl", clip: true }, [
          row({ w: "fill", gap: 12, p: 24, pb: 16, align: "start", justify: "between" }, [
            col({ gap: 4, w: "fill", grow: true }, [
              text(p.Title, { name: "#Title", role: "h3", color: "navy/900" }),
              text(p.Subtitle, { name: "#Subtitle", role: "body-sm", color: "text-2" })
            ]),
            icon("x", { size: 20, color: "text-muted" })
          ]),
          box({ w: "fill", h: 1, bg: "border" }),
          col({ name: "Body", w: "fill", gap: 12, p: 24, h: "hug" }, [
            col({ gap: 6, w: "fill" }, [
              text("\u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0646\u062D\u0629", { role: "label", color: "text", weight: 600 }),
              text("\u0633\u064A\u062A\u0645 \u0646\u0634\u0631 \u0645\u0646\u062D\u0629 \xAB\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131\xBB \u0648\u062A\u0638\u0647\u0631 \u0644\u0644\u0637\u0644\u0627\u0628 \u0636\u0645\u0646 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629 \u0641\u0648\u0631\u064B\u0627.", { role: "body-sm", color: "text-2" })
            ])
          ]),
          row({ w: "fill", gap: 10, p: 24, pt: 16, bg: "surface-2", justify: "end", align: "center", border: { color: "border", w: 1, side: "top" } }, [
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: p.Secondary, "Trailing icon": "false" }),
            inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: p.Primary, "Trailing icon": "false" })
          ])
        ]);
      }
    };
  }
  function progressDef() {
    return {
      name: "ProgressBar",
      description: "Linear progress / profile completion.",
      axes: { Tone: ["Green", "Navy", "Warning"] },
      props: [{ name: "Value", type: "TEXT", default: "68" }, { name: "Label", type: "TEXT", default: "\u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" }],
      defaultProps: { Tone: "Green", Value: "68", Label: "\u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" },
      renderVariant: (v, p) => {
        const val = Math.max(0, Math.min(100, Number(p.Value) || 0));
        const c = v.Tone === "Green" ? "green/600" : v.Tone === "Warning" ? "warning/600" : "navy/900";
        return col({ name: "ProgressBar", gap: 8, w: "fill", h: "hug" }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            text(p.Label, { name: "#Label", role: "label-sm", color: "text-2" }),
            text(`${p.Value}%`, { name: "#Value", role: "label-sm", color: "text", weight: 600, script: "en" })
          ]),
          row({ name: "Track", w: "fill", h: 8, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [
            box({ name: "Fill", w: 1, h: 8, radius: "full", bg: c, growRatio: Math.max(val, 0.01) }),
            box({ name: "Rest", w: 1, h: 8, bg: "navy/100", growRatio: Math.max(100 - val, 0.01) })
          ])
        ]);
      }
    };
  }

  // src/components/base.ts
  var MARK_SVG = (size, fg, bg) => `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="32" height="32" rx="8" fill="${bg}"/>
  <path d="M8 22.5V12.6C8 12.1 8.6 11.9 8.9 12.3L13.2 17.4C13.6 17.9 14.4 17.9 14.8 17.4L19.1 12.3C19.4 11.9 20 12.1 20 12.6V19.4" stroke="${fg}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M19.8 19.4L24.6 13.2V22.5" stroke="${fg}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
  <circle cx="24.6" cy="11" r="1.9" fill="${fg}"/>
</svg>`;
  var logo = (opts = {}) => {
    var _a;
    const size = (_a = opts.size) != null ? _a : 32;
    const fg = opts.onDark ? "#FFFFFF" : "#142D46";
    const textColor = opts.onDark ? "text-on-navy" : "navy/900";
    const subColor = opts.onDark ? "text-on-navy-3" : "text-muted";
    const mark = svg(MARK_SVG(size, opts.onDark ? "#FFFFFF" : "#FFFFFF", opts.onDark ? "#26745E" : "#142D46"), size, size, { name: "Logo mark" });
    if (opts.variant === "mark") return mark;
    return row({ name: "Logo", gap: 10, align: "center", w: "hug", h: "hug" }, [
      mark,
      col({ name: "Wordmark", gap: 0, h: "hug", w: "hug" }, [
        text("\u0645\u0633\u0627\u0631", { name: "Wordmark AR", size: Math.round(size * 0.72), line: Math.round(size * 0.86), weight: 700, color: textColor, script: "ar" }),
        text("MASAR", { name: "Wordmark EN", size: Math.max(9, Math.round(size * 0.27)), line: Math.round(size * 0.34), weight: 600, color: subColor, ls: 0.14, script: "en" })
      ])
    ]);
  };
  function logoBlockDef() {
    return {
      name: "LogoBlock",
      description: "MASAR logo, full lockup (mark + wordmark).",
      props: [],
      defaultProps: {},
      render: () => logo({ size: 36 })
    };
  }
  var WHITE = "text-on-navy";
  var clear = { token: "surface", a: 0 };
  var BTN_TOKENS = {
    Primary: { bg: "navy/900", fg: WHITE, hoverBg: "navy/800" },
    Secondary: { bg: "surface", fg: "navy/900", border: "border-navy", hoverBg: "navy/50" },
    Accent: { bg: "green/600", fg: WHITE, hoverBg: "green/700" },
    Ghost: { bg: clear, fg: "navy/900", hoverBg: "navy/50" },
    "Ghost-accent": { bg: clear, fg: "green/700", hoverBg: "green/50" },
    Danger: { bg: "error/600", fg: WHITE, hoverBg: "error/700" },
    "Danger-soft": { bg: "error/50", fg: "error/700", border: "error/border", hoverBg: "error/100" },
    "Soft-navy": { bg: "navy/50", fg: "navy/800", hoverBg: "navy/100" },
    "Soft-green": { bg: "green/50", fg: "green/700", hoverBg: "green/100" },
    "On-navy": { bg: "surface", fg: "navy/900", hoverBg: "navy/50" },
    "Outline-on-navy": { bg: clear, fg: WHITE, border: { token: "surface", a: 0.4 }, hoverBg: { token: "surface", a: 0.08 } }
  };
  function buttonDef() {
    return {
      name: "Button",
      description: "Primary actions across the product. Variants: Variant \xD7 Size \xD7 State. Text via Label property.",
      axes: {
        Variant: ["Primary", "Secondary", "Accent", "Ghost", "Ghost-accent", "Danger", "Danger-soft", "Soft-navy", "Soft-green", "On-navy", "Outline-on-navy"],
        Size: ["MD", "SM"],
        State: ["Default", "Hover", "Disabled", "Loading"]
      },
      filter: (v) => v.State !== "Hover" || ["Primary", "Secondary", "Accent", "Ghost", "Danger", "Soft-navy", "On-navy", "Outline-on-navy"].includes(v.Variant),
      props: [
        { name: "Label", type: "TEXT", default: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D" },
        { name: "Leading icon", type: "BOOLEAN", default: "false" },
        { name: "Trailing icon", type: "BOOLEAN", default: "false" }
      ],
      defaultProps: { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "Leading icon": "false", "Trailing icon": "false" },
      docLayout: "grid",
      renderVariant: (v, p) => {
        var _a, _b;
        const { Variant, Size, State } = v;
        const tk = BTN_TOKENS[Variant];
        const sm = Size === "SM";
        const disabled = State === "Disabled";
        const loading = State === "Loading";
        const hover = State === "Hover";
        let bg = tk.bg;
        let fg = tk.fg;
        let border = tk.border;
        if (hover) {
          bg = (_a = tk.hoverBg) != null ? _a : tk.bg;
          if (Variant === "Outline-on-navy") border = { token: "surface", a: 0.6 };
        }
        if (disabled) {
          if (Variant === "Primary" || Variant === "Accent" || Variant === "Danger" || Variant === "On-navy") bg = "navy/100";
          else if (Variant === "Outline-on-navy") bg = { token: "surface", a: 0.05 };
          else if (Variant === "Secondary") bg = "surface-3";
          else if (Variant === "Ghost" || Variant === "Ghost-accent") bg = clear;
          else bg = "surface-3";
          fg = Variant === "Outline-on-navy" ? "text-on-navy-3" : "text-disabled";
          border = Variant === "Secondary" ? "border" : Variant === "Danger-soft" ? "border" : border;
        }
        const label = (_b = p.Label) != null ? _b : "Button";
        const showLeading = p["Leading icon"] === "true" && !loading;
        const showTrailing = p["Trailing icon"] === "true" && !loading;
        return row({
          name: "Button",
          gap: sm ? 6 : 8,
          w: "hug",
          h: sm ? 36 : 44,
          ps: sm ? 14 : 20,
          pe: sm ? 14 : 20,
          bg,
          radius: "md",
          align: "center",
          justify: "center",
          border: border ? { color: border, w: 1 } : void 0
        }, [
          loading ? icon("loader-circle", { name: "#Loading", size: sm ? 14 : 16, color: fg }) : showLeading ? icon("arrow-left", { name: "#Leading", size: sm ? 16 : 18, color: fg }) : frame({ name: "#Leading", w: 0, h: 0, hidden: true }),
          text(label, { name: "#Label", role: sm ? "button-sm" : "button", color: fg, weight: 600 }),
          showTrailing ? icon("chevron-down", { name: "#Trailing", size: sm ? 16 : 18, color: fg }) : frame({ name: "#Trailing", w: 0, h: 0, hidden: true })
        ]);
      }
    };
  }
  var BADGE_TOKENS = {
    Neutral: { bg: "bg-subtle", fg: "text-2", border: "border" },
    Navy: { bg: "navy/50", fg: "navy/800" },
    Verified: { bg: "green/50", fg: "green/700", border: "green/200" },
    Pending: { bg: "warning/50", fg: "warning/700", border: "warning/border" },
    Expired: { bg: "bg-subtle", fg: "text-muted", border: "border" },
    Rejected: { bg: "error/50", fg: "error/700", border: "error/border" },
    Info: { bg: "info/50", fg: "info/700", border: "info/border" },
    Featured: { bg: "gold/50", fg: "gold/700", border: "gold/border" },
    Solid: { bg: "green/600", fg: "text-on-navy" },
    NavySolid: { bg: "navy/900", fg: "text-on-navy" }
  };
  function badgeDef() {
    return {
      name: "Badge",
      description: "Status badges \u2014 verification, scholarship lifecycle, categories.",
      axes: { Tone: Object.keys(BADGE_TOKENS), Size: ["MD", "SM"] },
      props: [
        { name: "Label", type: "TEXT", default: "\u0645\u0648\u062B\u0651\u0642\u0629" },
        { name: "Dot", type: "BOOLEAN", default: "false" }
      ],
      defaultProps: { Tone: "Verified", Size: "MD", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" },
      docLayout: "row",
      renderVariant: (v, p) => {
        var _a;
        const tk = BADGE_TOKENS[v.Tone];
        const sm = v.Size === "SM";
        const dot = p.Dot === "true";
        return row({
          name: "Badge",
          gap: sm ? 4 : 6,
          w: "hug",
          h: sm ? 22 : 26,
          ps: sm ? 8 : 10,
          pe: sm ? 8 : 10,
          bg: tk.bg,
          radius: "full",
          align: "center",
          justify: "center",
          border: tk.border ? { color: tk.border, w: 1 } : void 0
        }, [
          dot ? box({ name: "#Dot", w: 6, h: 6, circle: true, bg: tk.fg }) : frame({ name: "#Dot", w: 0, h: 0, hidden: true }),
          text((_a = p.Label) != null ? _a : "Badge", { name: "#Label", role: sm ? "label-sm" : "label", color: tk.fg, weight: 500, size: sm ? 11 : 12, line: sm ? 16 : 18 })
        ]);
      }
    };
  }
  function inputDef() {
    return {
      name: "Input",
      description: "Text field. Variants: State (Default, Focus, Filled, Error, Disabled, Success), Size (MD, SM).",
      axes: { State: ["Default", "Focus", "Filled", "Error", "Disabled", "Success"], Size: ["MD", "SM"] },
      props: [
        { name: "Label", type: "TEXT", default: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644" },
        { name: "Placeholder", type: "TEXT", default: "\u0623\u062F\u062E\u0644 \u0627\u0633\u0645\u0643 \u0643\u0645\u0627 \u0641\u064A \u0627\u0644\u0647\u0648\u064A\u0629" },
        { name: "Helper", type: "TEXT", default: "" },
        { name: "Leading icon", type: "BOOLEAN", default: "false" },
        { name: "Trailing icon", type: "BOOLEAN", default: "false" },
        { name: "Icon", type: "TEXT", default: "search" }
      ],
      defaultProps: { State: "Default", Size: "MD", Label: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644", Placeholder: "\u0623\u062F\u062E\u0644 \u0627\u0633\u0645\u0643 \u0643\u0645\u0627 \u0641\u064A \u0627\u0644\u0647\u0648\u064A\u0629", Helper: "", "Leading icon": "false", "Trailing icon": "false", Icon: "search" },
      docLayout: "col",
      renderVariant: (v, p) => {
        const { State, Size } = v;
        const sm = Size === "SM";
        const err = State === "Error";
        const focus = State === "Focus";
        const disabled = State === "Disabled";
        const filled = State === "Filled" || State === "Success";
        const success = State === "Success";
        const value = filled ? p.Placeholder : "";
        const helper = p.Helper && p.Helper.length ? p.Helper : err ? "\u0647\u0630\u0627 \u0627\u0644\u062D\u0642\u0644 \u0645\u0637\u0644\u0648\u0628" : "";
        const fieldH = sm ? 38 : 44;
        return col({ name: "Input", gap: 6, w: "fill", h: "hug" }, [
          p.Label ? text(p.Label, { name: "#Label", role: "label", color: disabled ? "text-disabled" : "text", weight: 500 }) : frame({ hidden: true, w: 0, h: 0 }),
          row({
            name: "Field",
            w: "fill",
            h: fieldH,
            radius: "md",
            align: "center",
            gap: 8,
            ps: 12,
            pe: 12,
            bg: disabled ? "surface-3" : focus ? "surface" : "surface",
            border: { color: err ? "error/600" : success ? "green/600" : focus ? "focus" : "border-strong", w: focus ? 2 : 1 }
          }, [
            p["Leading icon"] === "true" ? icon(p.Icon || "search", { name: "#Leading", size: sm ? 16 : 18, color: disabled ? "text-disabled" : "text-muted" }) : frame({ name: "#Leading", hidden: true, w: 0, h: 0 }),
            col({ name: "Value", w: "fill", h: "hug", gap: 0, justify: "center" }, [
              text(value || p.Placeholder, { name: "#Placeholder", role: sm ? "body-sm" : "body", color: disabled ? "text-disabled" : value ? "text" : "text-muted" })
            ]),
            p["Trailing icon"] === "true" ? icon(err ? "circle-alert" : success ? "circle-check" : "chevron-down", { name: "#Trailing", size: 16, color: err ? "error/600" : success ? "green/600" : "text-muted" }) : frame({ name: "#Trailing", hidden: true, w: 0, h: 0 })
          ]),
          helper ? text(helper, { name: "#Helper", role: "meta", color: err ? "error/600" : success ? "green/700" : "text-muted" }) : frame({ name: "#Helper", hidden: true, w: 0, h: 0 })
        ]);
      }
    };
  }

  // src/components/nav.ts
  function publicHeaderDef() {
    return {
      name: "PublicHeader",
      description: "Institutional site header. Variants: State (Default, Scrolled, Active), Lang (AR, EN).",
      axes: { State: ["Default", "Scrolled"], Auth: ["Guest", "Signed-in"] },
      props: [],
      defaultProps: { State: "Default", Auth: "Guest" },
      renderVariant: (v) => {
        const scrolled = v.State === "Scrolled";
        const signed = v.Auth === "Signed-in";
        const links = ["\u0627\u0644\u0645\u0646\u062D", "\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0646\u0635\u0629", "\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629"];
        return col({ name: "PublicHeader", w: "fill", h: "hug", bg: "surface", border: { color: "border", w: 1, side: "bottom" }, shadow: scrolled ? "xs" : void 0 }, [
          row({ name: "Top strip", w: "fill", h: 34, bg: "navy/900", ps: 80, pe: 80, align: "center", justify: "between" }, [
            row({ gap: 8, align: "center" }, [
              icon("shield-check", { size: 14, color: "text-on-navy-2" }),
              text("\u0645\u0646\u0635\u0629 \u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629 \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629", { role: "meta", color: "text-on-navy-2", size: 12, line: 16 })
            ]),
            row({ gap: 16, align: "center" }, [
              text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "meta", color: "text-on-navy", weight: 600, size: 12, line: 16 }),
              text("EN", { role: "meta", color: "text-on-navy-3", weight: 500, size: 12, line: 16, script: "en" })
            ])
          ]),
          row({ name: "Main bar", w: "fill", h: 72, bg: "surface", ps: 80, pe: 80, align: "center", justify: "between" }, [
            logo({ size: 36 }),
            row({ gap: 32, align: "center" }, links.map((l, i) => col({ gap: 0, w: "hug", h: "hug" }, [
              text(l, { role: "label", color: i === 0 ? "navy/900" : "text-2", weight: i === 0 ? 600 : 500, size: 14, line: 20 }),
              i === 0 ? box({ w: "fill", h: 2, bg: "green/600" }) : void 0
            ].filter(Boolean)))),
            signed ? row({ gap: 12, align: "center" }, [
              icon("bell", { size: 20, color: "text-2" }),
              row({ gap: 8, align: "center" }, [
                inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" }),
                text("\u0633\u0627\u0631\u0629", { role: "label", color: "text", weight: 500 })
              ])
            ]) : row({ gap: 10, align: "center" }, [
              inst("Button", { Variant: "Ghost", Size: "MD", State: "Default", Label: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "Trailing icon": "false" }),
              inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" })
            ])
          ])
        ]);
      }
    };
  }
  function publicFooterDef() {
    return {
      name: "PublicFooter",
      description: "Institutional footer with link columns, legal strip and language switch.",
      props: [],
      defaultProps: {},
      render: () => {
        const linkCol = (title, items) => col({ gap: 12, w: "fill", h: "hug" }, [
          text(title, { role: "label", color: "text-on-navy", weight: 600, size: 13 }),
          ...items.map((i) => text(i, { role: "body-sm", color: "text-on-navy-2" }))
        ]);
        return col({ name: "PublicFooter", w: "fill", h: "hug", bg: "navy/900", pt: 56, pb: 32, ps: 80, pe: 80, gap: 40 }, [
          row({ w: "fill", gap: 48, align: "start" }, [
            col({ gap: 16, w: 320, h: "hug" }, [
              logo({ size: 36, onDark: true }),
              text("\u0645\u0646\u0635\u0629 \u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629\u060C \u062A\u062C\u0645\u0639 \u0627\u0644\u0641\u0631\u0635 \u0648\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.", { role: "body-sm", color: "text-on-navy-2", w: 300 }),
              row({ gap: 8, align: "center" }, [
                icon("mail", { size: 16, color: "text-on-navy-3" }),
                text("hello@masar.ps", { role: "body-sm", color: "text-on-navy-2", script: "en" })
              ])
            ]),
            linkCol("\u0627\u0644\u0645\u0646\u0635\u0629", ["\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0646\u0635\u0629", "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629"]),
            linkCol("\u0644\u0644\u062C\u0647\u0627\u062A", ["\u0623\u0636\u0641 \u0645\u0646\u062D\u0629", "\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627"]),
            linkCol("\u0627\u0644\u0645\u0635\u0627\u062F\u0631", ["\u062F\u0644\u064A\u0644 \u0627\u0644\u062A\u0642\u062F\u064A\u0645", "\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629", "\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629", "\u0627\u0644\u0645\u062F\u0648\u0646\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"])
          ]),
          box({ w: "fill", h: 1, bg: { token: "surface", a: 0.12 } }),
          row({ w: "fill", align: "center", justify: "between" }, [
            text("\xA9 2026 \u0645\u0646\u0635\u0629 \u0645\u0633\u0627\u0631. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.", { role: "meta", color: "text-on-navy-3" }),
            row({ gap: 20, align: "center" }, [
              text("\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629", { role: "meta", color: "text-on-navy-2" }),
              text("\u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645", { role: "meta", color: "text-on-navy-2" }),
              text("\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644", { role: "meta", color: "text-on-navy-2" })
            ])
          ])
        ]);
      }
    };
  }
  var STUDENT_NAV = [
    { icon: "layout-dashboard", label: "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", active: true },
    { icon: "search", label: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D" },
    { icon: "sparkles", label: "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", badge: "4" },
    { icon: "bookmark", label: "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629", badge: "6" },
    { icon: "bell", label: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", badge: "2" },
    { icon: "user-round", label: "\u0645\u0644\u0641\u064A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" }
  ];
  var ADMIN_NAV = [
    { icon: "layout-dashboard", label: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", active: true },
    { icon: "graduation-cap", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D", badge: "12" },
    { icon: "clipboard-check", label: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", badge: "3" },
    { icon: "link", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0635\u0627\u062F\u0631" },
    { icon: "users", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0627\u0628" },
    { icon: "sparkles", label: "\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A" },
    { icon: "bell", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A" },
    { icon: "history", label: "\u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637" }
  ];
  function sidebarDef() {
    return {
      name: "Sidebar",
      description: "App shell sidebar. Variants: Role (Student, Admin). Active/items change per screen via overrides.",
      axes: { Role: ["Student", "Admin"] },
      props: [],
      defaultProps: { Role: "Student" },
      renderVariant: (v) => {
        const admin = v.Role === "Admin";
        const items = admin ? ADMIN_NAV : STUDENT_NAV;
        const w = admin ? 248 : 256;
        return col({ name: "Sidebar", w, h: "fill", bg: "surface", border: { color: "border", w: 1, side: "end" }, gap: 0, clip: true }, [
          row({ w: "fill", h: 72, ps: 20, pe: 20, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
            logo({ size: 32 }),
            admin ? inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0627\u0644\u0625\u062F\u0627\u0631\u0629", Dot: "false" }) : frame({ hidden: true, w: 0, h: 0 })
          ]),
          col({ w: "fill", gap: 4, pt: 16, pb: 16, ps: 12, pe: 12, h: "hug" }, [
            text(admin ? "\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0639\u0645\u0644" : "\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", { role: "overline", color: "text-muted", upper: false, size: 11, line: 16, weight: 600 }),
            ...items.map((it) => navRow(it, admin))
          ]),
          spacer(true),
          admin ? col({ w: "fill", gap: 8, p: 12, h: "hug" }, [
            col({ name: "Queue card", w: "fill", gap: 6, p: 14, radius: "lg", bg: "navy/50", h: "hug" }, [
              row({ gap: 8, align: "center" }, [
                icon("clipboard-check", { size: 16, color: "navy/800" }),
                text("\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", { role: "label", color: "navy/900", weight: 600 })
              ]),
              text("\u0663 \u0645\u0646\u062D \u062C\u062F\u064A\u062F\u0629 \u062A\u062D\u062A\u0627\u062C \u062A\u062D\u0642\u0642\u064B\u0627 \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631.", { role: "meta", color: "text-2" }),
              inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0641\u062A\u062D \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", "Trailing icon": "false" }, void 0, { name: "Queue CTA" })
            ])
          ]) : frame({ hidden: true, w: 0, h: 0 }),
          row({ w: "fill", gap: 10, p: 16, align: "center", border: { color: "border", w: 1, side: "top" } }, [
            inst("Avatar", { Size: "MD", Tone: admin ? "Green" : "Navy", Initials: admin ? "\u0644\u062D" : "\u0633\u0627" }),
            col({ gap: 1, w: "fill", grow: true }, [
              text(admin ? "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646" : "\u0633\u0627\u0631\u0629 \u0625\u0628\u0631\u0627\u0647\u064A\u0645", { role: "label", color: "text", weight: 600, truncate: true }),
              text(admin ? "\u0645\u0634\u0631\u0641\u0629 \u0645\u0646\u062D" : "\u0637\u0627\u0644\u0628\u0629 \xB7 \u0645\u0627\u062C\u0633\u062A\u064A\u0631", { role: "meta", color: "text-muted", truncate: true })
            ]),
            icon("log-out", { size: 18, color: "text-muted" })
          ])
        ]);
      }
    };
  }
  function navRow(it, admin) {
    const active = !!it.active;
    return row({
      name: "Nav/" + it.label,
      w: "fill",
      h: 40,
      gap: 10,
      ps: 12,
      pe: 12,
      radius: "md",
      bg: active ? admin ? "navy/900" : "navy/50" : void 0,
      align: "center"
    }, [
      icon(it.icon, { size: 18, color: active ? admin ? "text-on-navy" : "navy/900" : "text-2" }),
      text(it.label, { role: "label", color: active ? admin ? "text-on-navy" : "navy/900" : "text-2", weight: active ? 600 : 500, w: "fill", grow: true, truncate: true }),
      it.badge ? row({ w: 22, h: 20, radius: "full", bg: active ? admin ? { token: "surface", a: 0.16 } : "surface" : "bg-subtle", align: "center", justify: "center" }, [
        text(it.badge, { role: "meta", color: active ? admin ? "text-on-navy" : "navy/900" : "text-2", weight: 600, size: 11, line: 14, script: "en" })
      ]) : frame({ hidden: true, w: 0, h: 0 })
    ]);
  }
  function topbarDef() {
    return {
      name: "Topbar",
      description: "Page header inside the app shell: title + description + actions. Variants: Role (Student, Admin).",
      axes: { Role: ["Student", "Admin"] },
      props: [
        { name: "Title", type: "TEXT", default: "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645" },
        { name: "Subtitle", type: "TEXT", default: "\u0645\u0631\u062D\u0628\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643\u060C \u0633\u0627\u0631\u0629" },
        { name: "Action", type: "TEXT", default: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062D\u0629 \u062C\u062F\u064A\u062F\u0629" }
      ],
      defaultProps: { Role: "Student", Title: "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", Subtitle: "\u0645\u0631\u062D\u0628\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643\u060C \u0633\u0627\u0631\u0629", Action: "" },
      renderVariant: (v, p) => {
        const admin = v.Role === "Admin";
        return row({ name: "Topbar", w: "fill", h: 72, bg: "surface", ps: admin ? 32 : 32, pe: admin ? 32 : 32, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
          row({ gap: 12, align: "center", w: "fill", grow: true }, [
            admin ? frame({ hidden: true }) : frame({ hidden: true }),
            col({ gap: 0, w: "hug", h: "hug" }, [
              text(p.Title, { name: "#Title", role: "h5", color: "navy/900", weight: 600, size: 17, line: 24 }),
              p.Subtitle ? text(p.Subtitle, { name: "#Subtitle", role: "meta", color: "text-muted" }) : frame({ hidden: true, w: 0, h: 0 })
            ])
          ]),
          row({ gap: 10, align: "center" }, [
            admin ? frame({ dir: "row", gap: 8, w: 280, h: 38, ps: 12, pe: 12, radius: "md", bg: "bg", align: "center" }, [
              icon("search", { size: 16, color: "text-muted" }),
              text("\u0627\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u0645\u0646\u062D \u0648\u0627\u0644\u0637\u0644\u0627\u0628\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })
            ]) : frame({ hidden: true, w: 0, h: 0 }),
            row({ w: 38, h: 38, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [
              icon("bell", { size: 18, color: "text-2" })
            ]),
            p.Action ? inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: p.Action, "Leading icon": "true" }, void 0, { name: "#Action" }) : frame({ name: "#Action", hidden: true, w: 0, h: 0 })
          ])
        ]);
      }
    };
  }
  function mobileTabBarDef() {
    return {
      name: "MobileTabBar",
      description: "Bottom navigation for the student app (mobile 390). 5 destinations.",
      props: [],
      defaultProps: {},
      render: () => {
        const items = [
          { ico: "layout-dashboard", label: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", active: true },
          { ico: "search", label: "\u0627\u0644\u0645\u0646\u062D" },
          { ico: "sparkles", label: "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A" },
          { ico: "bookmark", label: "\u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629" },
          { ico: "user-round", label: "\u0645\u0644\u0641\u064A" }
        ];
        return row(
          { name: "MobileTabBar", w: "fill", h: 64, bg: "surface", ps: 8, pe: 8, align: "center", justify: "between", border: { color: "border", w: 1, side: "top" } },
          items.map((it) => col({ gap: 2, w: "fill", h: "hug", align: "center", justify: "center" }, [
            icon(it.ico, { size: 20, color: it.active ? "navy/900" : "text-muted" }),
            text(it.label, { role: "meta", color: it.active ? "navy/900" : "text-muted", weight: it.active ? 600 : 400, size: 11, line: 14, align: "center" })
          ]))
        );
      }
    };
  }
  function mobileHeaderDef() {
    return {
      name: "MobileHeader",
      description: "Top app bar for mobile screens with back or menu affordance.",
      axes: { Kind: ["Menu", "Back", "Title-only"] },
      props: [{ name: "Title", type: "TEXT", default: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D" }],
      defaultProps: { Kind: "Menu", Title: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D" },
      renderVariant: (v, p) => row({ name: "MobileHeader", w: "fill", h: 56, bg: "surface", ps: 16, pe: 16, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        v.Kind === "Back" ? icon("arrow-right", { size: 22, color: "navy/900" }) : v.Kind === "Menu" ? icon("menu", { size: 22, color: "navy/900" }) : frame({ w: 22, h: 22, hidden: true }),
        text(p.Title, { name: "#Title", role: "h5", color: "navy/900", weight: 600, size: 16, line: 24 }),
        v.Kind === "Menu" ? icon("bell", { size: 20, color: "text-2" }) : frame({ w: 22, h: 22, hidden: true })
      ])
    };
  }

  // src/components/data-display.ts
  function dropdownDef() {
    return {
      name: "Dropdown",
      description: "Select menu. Variants: State (Closed, Open).",
      axes: { State: ["Closed", "Open"] },
      props: [{ name: "Label", type: "TEXT", default: "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0646\u062A\u0627\u0626\u062C" }, { name: "Value", type: "TEXT", default: "\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627" }],
      defaultProps: { State: "Closed", Label: "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0646\u062A\u0627\u0626\u062C", Value: "\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627" },
      renderVariant: (v, p) => {
        const open = v.State === "Open";
        const item = (label, active = false) => row({ w: "fill", h: 36, ps: 12, pe: 12, radius: "sm", bg: active ? "navy/50" : void 0, gap: 8, align: "center" }, [
          text(label, { role: "body-sm", color: active ? "navy/900" : "text", weight: active ? 600 : 400, w: "fill", grow: true }),
          active ? icon("check", { size: 14, color: "navy/900" }) : frame({ hidden: true, w: 0, h: 0 })
        ]);
        return col({ name: "Dropdown", w: 240, h: "hug", gap: 6 }, [
          row({ w: "fill", h: 40, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: open ? "focus" : "border-strong", w: open ? 2 : 1 }, align: "center", justify: "between", gap: 8 }, [
            text(p.Value, { name: "#Value", role: "body-sm", color: "text", weight: 500, w: "fill", grow: true, truncate: true }),
            icon("chevron-down", { size: 16, color: "text-muted" })
          ]),
          open ? col({ name: "Menu", w: "fill", h: "hug", p: 6, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, shadow: "lg", gap: 2 }, [
            text("\u062A\u0631\u062A\u064A\u0628 \u062D\u0633\u0628", { role: "meta", color: "text-muted", pad: 0 }),
            item(p.Label, false),
            item("\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", true),
            item("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A (\u0627\u0644\u0623\u0642\u0631\u0628)", false),
            item("\u0623\u062D\u062F\u062B \u0625\u0636\u0627\u0641\u0629", false),
            item("\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0627\u0644\u0623\u0639\u0644\u0649", false)
          ]) : frame({ hidden: true, w: 0, h: 0 })
        ]);
      }
    };
  }
  function selectFieldDef() {
    return {
      name: "SelectField",
      description: "Form select with label, value and helper. States: Default, Focus, Error, Disabled.",
      axes: { State: ["Default", "Focus", "Error", "Disabled"] },
      props: [{ name: "Label", type: "TEXT", default: "\u0627\u0644\u062F\u0648\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" }, { name: "Value", type: "TEXT", default: "\u062A\u0631\u0643\u064A\u0627" }, { name: "Helper", type: "TEXT", default: "" }],
      defaultProps: { State: "Default", Label: "\u0627\u0644\u062F\u0648\u0644\u0629 \u0627\u0644\u0645\u0641\u0636\u0644\u0629", Value: "\u062A\u0631\u0643\u064A\u0627", Helper: "" },
      renderVariant: (v, p) => {
        const focus = v.State === "Focus", err = v.State === "Error", dis = v.State === "Disabled";
        return col({ name: "SelectField", gap: 6, w: "fill", h: "hug" }, [
          text(p.Label, { name: "#Label", role: "label", color: dis ? "text-disabled" : "text", weight: 500 }),
          row({ w: "fill", h: 44, ps: 12, pe: 12, radius: "md", bg: dis ? "surface-3" : "surface", border: { color: err ? "error/600" : focus ? "focus" : "border-strong", w: focus ? 2 : 1 }, align: "center", justify: "between", gap: 8 }, [
            text(p.Value, { name: "#Value", role: "body", color: dis ? "text-disabled" : "text", w: "fill", grow: true, truncate: true }),
            icon("chevron-down", { size: 16, color: dis ? "text-disabled" : "text-muted" })
          ]),
          p.Helper ? text(p.Helper, { name: "#Helper", role: "meta", color: err ? "error/600" : "text-muted" }) : frame({ name: "#Helper", hidden: true, w: 0, h: 0 })
        ]);
      }
    };
  }
  function textareaDef() {
    return {
      name: "Textarea",
      description: "Multi-line input with counter. States: Default, Focus, Error, Filled.",
      axes: { State: ["Default", "Focus", "Error", "Filled"] },
      props: [{ name: "Label", type: "TEXT", default: "\u0646\u0628\u0630\u0629 \u0645\u062E\u062A\u0635\u0631\u0629 \u0639\u0646 \u0623\u0647\u062F\u0627\u0641\u0643" }, { name: "Placeholder", type: "TEXT", default: "\u0627\u0643\u062A\u0628 \u0644\u0645\u0627\u0630\u0627 \u062A\u0631\u064A\u062F \u062F\u0631\u0627\u0633\u0629 \u0647\u0630\u0627 \u0627\u0644\u062A\u062E\u0635\u0635\u2026" }, { name: "Counter", type: "TEXT", default: "0 / 300" }],
      defaultProps: { State: "Default", Label: "\u0646\u0628\u0630\u0629 \u0645\u062E\u062A\u0635\u0631\u0629 \u0639\u0646 \u0623\u0647\u062F\u0627\u0641\u0643", Placeholder: "\u0627\u0643\u062A\u0628 \u0644\u0645\u0627\u0630\u0627 \u062A\u0631\u064A\u062F \u062F\u0631\u0627\u0633\u0629 \u0647\u0630\u0627 \u0627\u0644\u062A\u062E\u0635\u0635\u2026", Counter: "0 / 300" },
      renderVariant: (v, p) => {
        const focus = v.State === "Focus", err = v.State === "Error";
        return col({ name: "Textarea", gap: 6, w: "fill", h: "hug" }, [
          text(p.Label, { name: "#Label", role: "label", color: "text", weight: 500 }),
          col({ w: "fill", h: 112, ps: 12, pe: 12, pt: 10, pb: 10, radius: "md", bg: "surface", border: { color: err ? "error/600" : focus ? "focus" : "border-strong", w: focus ? 2 : 1 }, justify: "between", gap: 4 }, [
            text(p.Placeholder, { name: "#Placeholder", role: "body", color: "text-muted", w: "fill" }),
            row({ w: "fill", justify: "end" }, [text(p.Counter, { name: "#Counter", role: "meta", color: err ? "error/600" : "text-muted", script: "en" })])
          ]),
          err ? text("\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 50 \u062D\u0631\u0641\u064B\u0627", { name: "#Helper", role: "meta", color: "error/600" }) : frame({ name: "#Helper", hidden: true, w: 0, h: 0 })
        ]);
      }
    };
  }
  function tableDef() {
    return {
      name: "TableRow",
      description: "Admin data-table row. Variants: State (Default, Hover, Selected, Checked) \xD7 Status (Verified, Pending, Expired).",
      axes: { State: ["Default", "Hover", "Selected"], Status: ["Verified", "Pending", "Expired"] },
      props: [
        { name: "ID", type: "TEXT", default: "MAS-1042" },
        { name: "Title", type: "TEXT", default: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131" },
        { name: "Provider", type: "TEXT", default: "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C" },
        { name: "Country", type: "TEXT", default: "\u062A\u0631\u0643\u064A\u0627" },
        { name: "Level", type: "TEXT", default: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647" },
        { name: "Funding", type: "TEXT", default: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627" },
        { name: "Deadline", type: "TEXT", default: "20 \u064A\u0646\u0627\u064A\u0631 2027" },
        { name: "Updated", type: "TEXT", default: "\u0627\u0644\u064A\u0648\u0645\u060C 10:24" }
      ],
      defaultProps: {
        State: "Default",
        Status: "Verified",
        ID: "MAS-1042",
        Title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131",
        Provider: "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C",
        Country: "\u062A\u0631\u0643\u064A\u0627",
        Level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647",
        Funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
        Deadline: "20 \u064A\u0646\u0627\u064A\u0631 2027",
        Updated: "\u0627\u0644\u064A\u0648\u0645\u060C 10:24"
      },
      renderVariant: (v, p) => {
        const hover = v.State === "Hover", sel = v.State === "Selected";
        const stTone = v.Status === "Pending" ? "Pending" : v.Status === "Expired" ? "Expired" : "Verified";
        const stLabel = v.Status === "Pending" ? "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642" : v.Status === "Expired" ? "\u0645\u0646\u062A\u0647\u064A\u0629" : "\u0645\u0648\u062B\u0651\u0642\u0629";
        const cell = (w, grow, content) => col({ w: grow ? "fill" : w, h: "hug", justify: "center", grow, gap: 0 }, [content]);
        return row({ name: "TableRow", w: "fill", h: 60, ps: 16, pe: 16, gap: 12, align: "center", bg: sel ? "navy/50" : hover ? "bg" : "surface", border: { color: "border", w: 1, side: "bottom" } }, [
          row({ w: 18, h: 18, radius: "xs", bg: sel ? "navy/900" : "surface", border: sel ? void 0 : { color: "border-navy", w: 1.5 }, align: "center", justify: "center" }, sel ? [icon("check", { size: 12, color: "text-on-navy", stroke: 2.5 })] : []),
          cell(300, true, col({ gap: 1, w: "fill" }, [
            text(p.Title, { name: "#Title", role: "label", color: "text", weight: 600, size: 13, line: 18, truncate: true }),
            row({ gap: 6, align: "center" }, [
              text(p.ID, { name: "#ID", role: "meta", color: "text-muted", script: "en", size: 11, line: 14 }),
              text("\xB7", { role: "meta", color: "text-disabled", size: 11, line: 14 }),
              text(p.Provider, { name: "#Provider", role: "meta", color: "text-muted", size: 11, line: 14, truncate: true, w: "fill", grow: true })
            ])
          ])),
          cell(88, false, text(p.Country, { name: "#Country", role: "body-sm", color: "text", truncate: true })),
          cell(110, false, text(p.Level, { name: "#Level", role: "body-sm", color: "text", truncate: true })),
          cell(80, false, text(p.Funding, { name: "#Funding", role: "body-sm", color: "text", truncate: true })),
          cell(96, false, text(p.Deadline, { name: "#Deadline", role: "num", color: "text", size: 12, line: 18, weight: 500 })),
          cell(86, false, inst("Badge", { Tone: stTone, Size: "SM", Label: stLabel, Dot: "false" })),
          cell(88, false, text(p.Updated, { name: "#Updated", role: "meta", color: "text-muted", size: 12, line: 16 })),
          row({ w: 64, gap: 2, align: "center", justify: "end" }, [
            row({ w: 28, h: 28, radius: "sm", align: "center", justify: "center" }, [icon("square-pen", { size: 15, color: "text-2" })]),
            row({ w: 28, h: 28, radius: "sm", align: "center", justify: "center" }, [icon("ellipsis-vertical", { size: 15, color: "text-2" })])
          ])
        ]);
      }
    };
  }
  function matchBreakdownDef() {
    return {
      name: "MatchBreakdown",
      description: "Compatibility signal row: label, score bar and note. Variants: Score (High, Medium, Low).",
      axes: { Score: ["High", "Medium", "Low"] },
      props: [{ name: "Label", type: "TEXT", default: "\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" }, { name: "Value", type: "TEXT", default: "96" }, { name: "Note", type: "TEXT", default: "\u062A\u062E\u0635\u0635 \u0648\u0645\u0639\u062F\u0644 \u0645\u0637\u0627\u0628\u0642\u0627\u0646 \u0644\u0644\u0634\u0631\u0648\u0637" }],
      defaultProps: { Score: "High", Label: "\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", Value: "96", Note: "\u062A\u062E\u0635\u0635 \u0648\u0645\u0639\u062F\u0644 \u0645\u0637\u0627\u0628\u0642\u0627\u0646 \u0644\u0644\u0634\u0631\u0648\u0637" },
      renderVariant: (v, p) => {
        const val = Math.max(0, Math.min(100, Number(p.Value) || 0));
        const c = v.Score === "High" ? "green/600" : v.Score === "Medium" ? "navy/900" : "warning/600";
        return col({ name: "MatchBreakdown", gap: 6, w: "fill", h: "hug" }, [
          row({ w: "fill", align: "center", justify: "between", gap: 8 }, [
            text(p.Label, { name: "#Label", role: "label", color: "text", weight: 500 }),
            text(`${p.Value}%`, { name: "#Value", role: "label", color: "text", weight: 600, script: "en" })
          ]),
          row({ name: "Track", w: "fill", h: 6, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [
            box({ w: 1, h: 6, radius: "full", bg: c, growRatio: Math.max(val, 0.01) }),
            box({ w: 1, h: 6, bg: "navy/100", growRatio: Math.max(100 - val, 0.01) })
          ]),
          p.Note ? text(p.Note, { name: "#Note", role: "meta", color: "text-muted" }) : frame({ hidden: true, w: 0, h: 0 })
        ]);
      }
    };
  }
  function docRowDef() {
    return {
      name: "DocRow",
      description: "Required-document row with state. Variants: State (Required, Optional, Uploaded, Missing).",
      axes: { State: ["Required", "Optional", "Uploaded", "Missing"] },
      props: [{ name: "Name", type: "TEXT", default: "\u0634\u0647\u0627\u062F\u0629 \u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0623\u0648 \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062A\u062E\u0631\u062C" }],
      defaultProps: { State: "Required", Name: "\u0634\u0647\u0627\u062F\u0629 \u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0623\u0648 \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062A\u062E\u0631\u062C" },
      renderVariant: (v, p) => {
        const done = v.State === "Uploaded";
        const miss = v.State === "Missing";
        const label = done ? "\u062C\u0627\u0647\u0632" : miss ? "\u0646\u0627\u0642\u0635" : v.State === "Optional" ? "\u0627\u062E\u062A\u064A\u0627\u0631\u064A" : "\u0645\u0637\u0644\u0648\u0628";
        const tone = done ? "Verified" : miss ? "Rejected" : v.State === "Optional" ? "Neutral" : "Navy";
        return row({ name: "DocRow", w: "fill", h: "hug", gap: 12, ps: 14, pe: 14, pt: 12, pb: 12, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center" }, [
          row({ w: 28, h: 28, radius: "sm", bg: done ? "green/50" : miss ? "error/50" : "bg-subtle", align: "center", justify: "center" }, [
            icon(done ? "file-check" : miss ? "file-x" : "file-text", { size: 15, color: done ? "green/700" : miss ? "error/700" : "text-2" })
          ]),
          text(p.Name, { name: "#Name", role: "body-sm", color: "text", weight: 500, w: "fill", grow: true }),
          inst("Badge", { Tone: tone, Size: "SM", Label: label, Dot: "false" })
        ]);
      }
    };
  }
  function timelineDef() {
    return {
      name: "TimelineItem",
      description: "Vertical timeline step (important dates, activity feed). Variants: State (Done, Current, Upcoming).",
      axes: { State: ["Done", "Current", "Upcoming"] },
      props: [{ name: "Title", type: "TEXT", default: "\u0641\u062A\u062D \u0628\u0627\u0628 \u0627\u0644\u062A\u0642\u062F\u064A\u0645" }, { name: "Date", type: "TEXT", default: "1 \u064A\u0646\u0627\u064A\u0631 2027" }, { name: "Note", type: "TEXT", default: "" }],
      defaultProps: { State: "Done", Title: "\u0641\u062A\u062D \u0628\u0627\u0628 \u0627\u0644\u062A\u0642\u062F\u064A\u0645", Date: "1 \u064A\u0646\u0627\u064A\u0631 2027", Note: "" },
      renderVariant: (v, p) => {
        const done = v.State === "Done", cur = v.State === "Current";
        return row({ name: "TimelineItem", w: "fill", h: "hug", gap: 12, align: "start" }, [
          col({ w: 20, h: "hug", align: "center", gap: 0 }, [
            row({ w: 20, h: 20, radius: "full", bg: done ? "green/600" : cur ? "navy/900" : "surface", border: cur || done ? void 0 : { color: "border-navy", w: 1.5 }, align: "center", justify: "center" }, [
              done ? icon("check", { size: 11, color: "text-on-navy", stroke: 2.5 }) : box({ w: 6, h: 6, circle: true, bg: cur ? "surface" : "navy/200" })
            ]),
            box({ w: 2, h: 36, bg: "border" })
          ]),
          col({ gap: 2, w: "fill", grow: true, pb: 12 }, [
            text(p.Title, { name: "#Title", role: "label", color: done || cur ? "text" : "text-2", weight: 600 }),
            text(p.Date, { name: "#Date", role: "meta", color: cur ? "navy/800" : "text-muted", weight: cur ? 600 : 400 }),
            p.Note ? text(p.Note, { name: "#Note", role: "meta", color: "text-muted" }) : frame({ hidden: true, w: 0, h: 0 })
          ])
        ]);
      }
    };
  }
  function kpiCardDef() {
    return {
      name: "KpiCard",
      description: "Compact admin KPI tile with trend and icon.",
      axes: { Tone: ["Navy", "Green", "Warning", "Neutral"] },
      props: [
        { name: "Label", type: "TEXT", default: "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0646\u062D" },
        { name: "Value", type: "TEXT", default: "1,284" },
        { name: "Delta", type: "TEXT", default: "+4.2%" },
        { name: "Note", type: "TEXT", default: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064A" }
      ],
      defaultProps: { Tone: "Navy", Label: "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0646\u062D", Value: "1,284", Delta: "+4.2%", Note: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064A" },
      renderVariant: (v, p) => {
        const t = {
          Navy: { bg: "navy/50", fg: "navy/800" },
          Green: { bg: "green/50", fg: "green/700" },
          Warning: { bg: "warning/50", fg: "warning/700" },
          Neutral: { bg: "bg-subtle", fg: "text-2" }
        }[v.Tone];
        const ico = { Navy: "graduation-cap", Green: "shield-check", Warning: "hourglass", Neutral: "calendar-clock" }[v.Tone];
        return col({ name: "KpiCard", w: "fill", h: "hug", p: 20, gap: 14, radius: "lg", bg: "surface", border: { color: "border", w: 1 } }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            text(p.Label, { name: "#Label", role: "label", color: "text-2", weight: 500 }),
            row({ w: 36, h: 36, radius: "md", bg: t.bg, align: "center", justify: "center" }, [icon(ico, { size: 18, color: t.fg })])
          ]),
          row({ w: "fill", align: "end", gap: 8 }, [
            text(p.Value, { name: "#Value", role: "kpi-sm", color: "navy/900", w: "fill", grow: true }),
            text(p.Delta, { name: "#Delta", role: "label-sm", color: "green/700", weight: 600, line: 26, size: 12, align: "end" })
          ]),
          text(p.Note, { name: "#Note", role: "meta", color: "text-muted" })
        ]);
      }
    };
  }
  function filterGroupDef() {
    return {
      name: "FilterGroup",
      description: "Explorer filter section: title, optional clear link, checkbox list.",
      props: [
        { name: "Title", type: "TEXT", default: "\u0627\u0644\u062F\u0648\u0644\u0629" },
        { name: "Count", type: "TEXT", default: "12" }
      ],
      defaultProps: { Title: "\u0627\u0644\u062F\u0648\u0644\u0629", Count: "12" },
      render: (p) => col({ name: "FilterGroup", w: "fill", h: "hug", gap: 10 }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          text(p.Title, { name: "#Title", role: "label", color: "navy/900", weight: 600, size: 14 }),
          text("\u0645\u0633\u062D", { role: "meta", color: "text-muted" })
        ]),
        inst("Checkbox", { State: "On", Label: "\u062A\u0631\u0643\u064A\u0627 (24)" }),
        inst("Checkbox", { State: "Off", Label: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627 (18)" }),
        inst("Checkbox", { State: "Off", Label: "\u0647\u0648\u0644\u0646\u062F\u0627 (11)" }),
        inst("Checkbox", { State: "Off", Label: "\u0641\u0646\u0644\u0646\u062F\u0627 (9)" }),
        text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 (12)", { role: "label-sm", color: "navy/800", weight: 600 })
      ])
    };
  }
  function tipDef() {
    return {
      name: "Tip",
      description: "Side info card with icon + title + body (e.g. eligibility guidance).",
      props: [{ name: "Title", type: "TEXT", default: "\u0647\u0644 \u0645\u0639\u062F\u0644\u0643 \u064A\u0643\u0641\u064A\u061F" }, { name: "Body", type: "TEXT", default: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u0645\u0639\u062F\u0644 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u062D\u0629 \u0647\u0648 3.00 \u0645\u0646 4.00." }],
      defaultProps: { Title: "\u0647\u0644 \u0645\u0639\u062F\u0644\u0643 \u064A\u0643\u0641\u064A\u061F", Body: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u0645\u0639\u062F\u0644 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u062D\u0629 \u0647\u0648 3.00 \u0645\u0646 4.00." },
      render: (p) => col({ name: "Tip", w: "fill", h: "hug", p: 16, gap: 8, radius: "lg", bg: "navy/50", border: { color: "navy/100", w: 1 } }, [
        row({ gap: 8, align: "center" }, [
          icon("lightbulb", { size: 18, color: "navy/800" }),
          text(p.Title, { name: "#Title", role: "label", color: "navy/900", weight: 600 })
        ]),
        text(p.Body, { name: "#Body", role: "body-sm", color: "text-2" })
      ])
    };
  }

  // src/components/index.ts
  function registerAllComponents(reg) {
    for (const def of [
      buttonDef(),
      badgeDef(),
      inputDef(),
      logoBlockDef(),
      avatarDef(),
      checkboxDef(),
      radioDef(),
      toggleDef(),
      chipDef(),
      searchBarDef(),
      scholarshipCardDef(),
      statDef(),
      sectionHeadingDef(),
      emptyStateDef(),
      toastDef(),
      alertDef(),
      tabsDef(),
      paginationDef(),
      breadcrumbDef(),
      modalDef(),
      progressDef(),
      publicHeaderDef(),
      publicFooterDef(),
      sidebarDef(),
      topbarDef(),
      mobileTabBarDef(),
      mobileHeaderDef(),
      tableDef(),
      dropdownDef(),
      matchBreakdownDef(),
      docRowDef(),
      timelineDef(),
      selectFieldDef(),
      textareaDef(),
      kpiCardDef(),
      filterGroupDef(),
      tipDef()
    ]) reg.register(def);
  }

  // src/screens/kit.ts
  var W = {
    desktop: 1440,
    laptop: 1280,
    tablet: 768,
    mobile: 390,
    content: 1280,
    pad: 80,
    padLaptop: 56,
    padTablet: 32,
    padMobile: 16
  };
  function section(spec, children) {
    var _a, _b, _c, _d, _e, _f;
    const pagePad = (_a = spec.pagePad) != null ? _a : W.pad;
    const padY = (_b = spec.padY) != null ? _b : 64;
    const innerW = (_c = spec.innerW) != null ? _c : "fill";
    return col({
      name: (_d = spec.name) != null ? _d : "Section",
      w: "fill",
      h: "hug",
      bg: spec.bg,
      pt: padY,
      pb: padY,
      ps: pagePad,
      pe: pagePad,
      align: "center",
      gap: 0,
      border: spec.border
    }, [
      col({ name: "Container", w: innerW, h: "hug", gap: (_e = spec.gap) != null ? _e : 32, align: (_f = spec.align) != null ? _f : "start", justify: "start" }, children)
    ]);
  }
  function keyValue(label, value, opts = {}) {
    var _a, _b;
    return col({ w: (_a = opts.w) != null ? _a : "hug", h: "hug", gap: 2, grow: opts.grow, align: (_b = opts.align) != null ? _b : "start" }, [
      text(label, { role: "meta", color: "text-muted" }),
      text(value, { role: "label", color: "text", weight: 500, size: 14, line: 22 })
    ]);
  }
  function meta(ico, value, color = "text-2") {
    return row({ gap: 6, align: "center", w: "hug", h: "hug" }, [
      icon(ico, { size: 15, color: "text-muted" }),
      text(value, { role: "body-sm", color })
    ]);
  }
  function card(spec, children) {
    var _a, _b, _c, _d, _e;
    return col({ name: (_a = spec.name) != null ? _a : "Card", w: "fill", h: "hug", p: (_b = spec.pad) != null ? _b : 20, radius: "lg", bg: (_c = spec.bg) != null ? _c : "surface", border: (_d = spec.border) != null ? _d : { color: "border", w: 1 }, gap: (_e = spec.gap) != null ? _e : 16, shadow: spec.shadow, clip: spec.clip, grow: spec.grow, growRatio: spec.growRatio }, children);
  }
  function code(t) {
    return text(t, { role: "meta", color: "navy/800", script: "en", size: 12, line: 16, weight: 500 });
  }

  // src/core/data.ts
  var S = {
    student: {
      name: "\u0633\u0627\u0631\u0629 \u062E\u0644\u064A\u0644 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
      firstName: "\u0633\u0627\u0631\u0629",
      initials: "\u0633\u0627",
      email: "sara.ibrahim@example.ps",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0646\u062C\u0627\u062D \u0627\u0644\u0648\u0637\u0646\u064A\u0629",
      degree: "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628",
      gradYear: "2026",
      gpa: "3.62",
      gpaScale: "4.00",
      hours: "132",
      city: "\u0646\u0627\u0628\u0644\u0633"
    }
  };
  var COUNTRIES = [
    { name: "\u062A\u0631\u0643\u064A\u0627", code: "TR" },
    { name: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", code: "DE" },
    { name: "\u0647\u0648\u0644\u0646\u062F\u0627", code: "NL" },
    { name: "\u0641\u0646\u0644\u0646\u062F\u0627", code: "FI" },
    { name: "\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629", code: "GB" },
    { name: "\u0643\u0646\u062F\u0627", code: "CA" },
    { name: "\u0627\u0644\u0648\u0644\u0627\u064A\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u0629", code: "US" },
    { name: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", code: "SA" },
    { name: "\u0642\u0637\u0631", code: "QA" },
    { name: "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A", code: "AE" },
    { name: "\u0645\u0627\u0644\u064A\u0632\u064A\u0627", code: "MY" },
    { name: "\u0627\u0644\u0645\u062C\u0631", code: "HU" },
    { name: "\u0627\u0644\u0633\u0648\u064A\u062F", code: "SE" },
    { name: "\u0627\u0644\u0623\u0631\u062F\u0646", code: "JO" },
    { name: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627", code: "IT" },
    { name: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627", code: "ES" },
    { name: "\u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627", code: "AU" },
    { name: "\u0627\u0644\u0646\u0631\u0648\u064A\u062C", code: "NO" }
  ];
  var SCHOLARSHIPS = [
    {
      id: "tr-burslari",
      title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131",
      provider: "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0635\u0644\u0629",
      country: "\u062A\u0631\u0643\u064A\u0627",
      countryCode: "TR",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631", "\u062F\u0643\u062A\u0648\u0631\u0627\u0647"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-01-20",
      daysLeft: 36,
      status: "verified",
      featured: true,
      match: 94,
      field: "\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0648\u0639\u0644\u0648\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A",
      language: "\u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0643\u0627\u0645\u0644\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u062A\u0623\u0645\u064A\u0646 \u0635\u062D\u064A", "\u062A\u0630\u0643\u0631\u0629 \u0633\u0641\u0631", "\u062F\u0648\u0631\u0629 \u0644\u063A\u0629 \u062A\u0631\u0643\u064A\u0629"],
      updated: "\u0642\u0628\u0644 3 \u0623\u064A\u0627\u0645"
    },
    {
      id: "daad-ai",
      title: "\u0645\u0646\u062D\u0629 DAAD \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627 \u0641\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",
      provider: "\u0627\u0644\u0647\u064A\u0626\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0644\u0644\u062A\u0628\u0627\u062F\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A (DAAD)",
      country: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
      countryCode: "DE",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0628\u0631\u0644\u064A\u0646 \u0627\u0644\u062A\u0642\u0646\u064A\u0629",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-02-15",
      daysLeft: 62,
      status: "verified",
      featured: true,
      match: 89,
      field: "\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0623\u0648 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A 934 \u064A\u0648\u0631\u0648", "\u062A\u0623\u0645\u064A\u0646 \u0635\u062D\u064A", "\u0628\u062F\u0644 \u0633\u0641\u0631"],
      updated: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646"
    },
    {
      id: "nl-orange",
      title: "\u0645\u0646\u062D\u0629 \u0623\u0648\u0631\u0627\u0646\u062C \u0646\u0648\u0644\u064A\u062F\u062C \u2014 Orange Knowledge",
      provider: "\u0645\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u0639\u0627\u0648\u0646 \u0627\u0644\u062F\u0648\u0644\u064A \u0627\u0644\u0647\u0648\u0644\u0646\u062F\u064A\u0629 (Nuffic)",
      country: "\u0647\u0648\u0644\u0646\u062F\u0627",
      countryCode: "NL",
      university: "\u062C\u0627\u0645\u0639\u0629 \u062F\u0644\u0641\u062A \u0644\u0644\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-03-01",
      daysLeft: 76,
      status: "verified",
      featured: true,
      match: 86,
      field: "\u0639\u0644\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 (IELTS 6.5)",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0645\u0639\u064A\u0634\u0629", "\u062A\u0623\u0645\u064A\u0646", "\u062F\u0639\u0645 \u0627\u0644\u0633\u0641\u0631"],
      updated: "\u0642\u0628\u0644 5 \u0623\u064A\u0627\u0645"
    },
    {
      id: "fi-edufi",
      title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646",
      provider: "\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A",
      country: "\u0641\u0646\u0644\u0646\u062F\u0627",
      countryCode: "FI",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-01-04",
      daysLeft: 20,
      status: "verified",
      match: 82,
      field: "\u0639\u0644\u0648\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 (IELTS 6.5)",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0643\u0627\u0645\u0644\u0629", "\u0645\u0646\u062D\u0629 \u0645\u0639\u064A\u0634\u0629 5,000 \u064A\u0648\u0631\u0648"],
      updated: "\u0642\u0628\u0644 \u0623\u0633\u0628\u0648\u0639"
    },
    {
      id: "uk-chevening",
      title: "\u0628\u0631\u0646\u0627\u0645\u062C \u062A\u0634\u064A\u0641\u0646\u0646\u063A \u0644\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u2014 Chevening",
      provider: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629",
      country: "\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629",
      countryCode: "GB",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0646\u0634\u0633\u062A\u0631",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-11-05",
      daysLeft: 325,
      status: "verified",
      match: 79,
      field: "\u0627\u0644\u0633\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0627\u0645\u0629 \u0648\u062A\u0642\u0646\u064A\u0629 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 (IELTS 6.5)",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u062A\u0630\u0627\u0643\u0631 \u0633\u0641\u0631", "\u062A\u0623\u0645\u064A\u0646"],
      updated: "\u0642\u0628\u0644 6 \u0623\u064A\u0627\u0645"
    },
    {
      id: "ca-vanier",
      title: "\u0645\u0646\u062D\u0629 \u0641\u0627\u0646\u064A\u064A\u0647 \u0627\u0644\u0643\u0646\u062F\u064A\u0629 \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627 \u2014 Vanier",
      provider: "\u0627\u0644\u0645\u062C\u0644\u0633 \u0627\u0644\u0643\u0646\u062F\u064A \u0644\u0644\u0639\u0644\u0648\u0645",
      country: "\u0643\u0646\u062F\u0627",
      countryCode: "CA",
      university: "\u062C\u0627\u0645\u0639\u0629 \u062A\u0648\u0631\u0646\u062A\u0648",
      levels: ["\u062F\u0643\u062A\u0648\u0631\u0627\u0647"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-02-01",
      daysLeft: 48,
      status: "verified",
      match: 74,
      field: "\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0623\u0648 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",
      coverage: ["50,000 \u062F\u0648\u0644\u0627\u0631 \u0643\u0646\u062F\u064A \u0633\u0646\u0648\u064A\u064B\u0627 \u0644\u0645\u062F\u0629 3 \u0633\u0646\u0648\u0627\u062A"],
      updated: "\u0642\u0628\u0644 9 \u0623\u064A\u0627\u0645"
    },
    {
      id: "hu-stipendium",
      title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u0645\u062C\u0631\u064A\u0629 \u2014 Stipendium Hungaricum",
      provider: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0627\u0644\u062A\u062C\u0627\u0631\u0629 \u0627\u0644\u0645\u062C\u0631\u064A\u0629",
      country: "\u0627\u0644\u0645\u062C\u0631",
      countryCode: "HU",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0628\u0648\u062F\u0627\u0628\u0633\u062A \u0644\u0644\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627 \u0648\u0627\u0644\u0627\u0642\u062A\u0635\u0627\u062F",
      levels: ["\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633", "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", "\u062F\u0643\u062A\u0648\u0631\u0627\u0647"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-01-15",
      daysLeft: 31,
      status: "verified",
      match: 71,
      field: "\u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0628\u0631\u0645\u062C\u064A\u0627\u062A",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0623\u0648 \u0627\u0644\u0645\u062C\u0631\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u0633\u0643\u0646", "\u062A\u0623\u0645\u064A\u0646 \u0635\u062D\u064A"],
      updated: "\u0642\u0628\u0644 4 \u0623\u064A\u0627\u0645"
    },
    {
      id: "qa-hbku",
      title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u062D\u0645\u062F \u0628\u0646 \u062E\u0644\u064A\u0641\u0629 \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627",
      provider: "\u062C\u0627\u0645\u0639\u0629 \u062D\u0645\u062F \u0628\u0646 \u062E\u0644\u064A\u0641\u0629",
      country: "\u0642\u0637\u0631",
      countryCode: "QA",
      university: "\u062C\u0627\u0645\u0639\u0629 \u062D\u0645\u062F \u0628\u0646 \u062E\u0644\u064A\u0641\u0629",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631", "\u062F\u0643\u062A\u0648\u0631\u0627\u0647"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-02-28",
      daysLeft: 75,
      status: "verified",
      match: 68,
      field: "\u0627\u0644\u0623\u0645\u0646 \u0627\u0644\u0633\u064A\u0628\u0631\u0627\u0646\u064A",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0633\u0643\u0646 \u0637\u0644\u0627\u0628\u064A", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u062A\u0623\u0645\u064A\u0646"],
      updated: "\u0642\u0628\u0644 11 \u064A\u0648\u0645\u064B\u0627"
    },
    {
      id: "sa-kau",
      title: "\u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A",
      provider: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
      country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
      countryCode: "SA",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0644\u0643 \u0639\u0628\u062F \u0627\u0644\u0639\u0632\u064A\u0632",
      levels: ["\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633", "\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-04-10",
      daysLeft: 116,
      status: "pending",
      match: 64,
      field: "\u0627\u0644\u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u062A\u0630\u0627\u0643\u0631 \u0633\u0641\u0631"],
      updated: "\u0642\u0628\u0644 12 \u0633\u0627\u0639\u0629"
    },
    {
      id: "ae-khalifa",
      title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u062E\u0644\u064A\u0641\u0629 \u0644\u0644\u0639\u0644\u0648\u0645 \u0648\u0627\u0644\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627",
      provider: "\u062C\u0627\u0645\u0639\u0629 \u062E\u0644\u064A\u0641\u0629",
      country: "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",
      countryCode: "AE",
      university: "\u062C\u0627\u0645\u0639\u0629 \u062E\u0644\u064A\u0641\u0629",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631", "\u062F\u0643\u062A\u0648\u0631\u0627\u0647"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-03-15",
      daysLeft: 90,
      status: "verified",
      match: 62,
      field: "\u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u062D\u0627\u0633\u0648\u0628",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u062A\u0623\u0645\u064A\u0646"],
      updated: "\u0642\u0628\u0644 \u0623\u0633\u0628\u0648\u0639\u064A\u0646"
    },
    {
      id: "my-um",
      title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0644\u0627\u064A\u0627 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646",
      provider: "\u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0644\u0627\u064A\u0627",
      country: "\u0645\u0627\u0644\u064A\u0632\u064A\u0627",
      countryCode: "MY",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0644\u0627\u064A\u0627",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u062C\u0632\u0626\u064A\u0629",
      fundingType: "partial",
      deadline: "2027-03-30",
      daysLeft: 105,
      status: "verified",
      match: 59,
      field: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0639\u0645\u0627\u0644",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      coverage: ["50% \u0645\u0646 \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"],
      updated: "\u0642\u0628\u0644 3 \u0623\u0633\u0627\u0628\u064A\u0639"
    },
    {
      id: "us-fulbright",
      title: "\u0628\u0631\u0646\u0627\u0645\u062C \u0641\u0648\u0644\u0628\u0631\u0627\u064A\u062A \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646 \u2014 Fulbright",
      provider: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629",
      country: "\u0627\u0644\u0648\u0644\u0627\u064A\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u0629",
      countryCode: "US",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0645\u064A\u0634\u064A\u063A\u0627\u0646",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2027-05-20",
      daysLeft: 156,
      status: "verified",
      match: 57,
      field: "\u0639\u0644\u0648\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 (TOEFL 90)",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0645\u0639\u064A\u0634\u0629", "\u062A\u0623\u0645\u064A\u0646", "\u062A\u0630\u0643\u0631\u0629 \u0633\u0641\u0631"],
      updated: "\u0642\u0628\u0644 \u0634\u0647\u0631"
    },
    {
      id: "expired-1",
      title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0628\u064A\u0631\u0634\u064A\u0646\u063A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0644\u0644\u0627\u0628\u062A\u0643\u0627\u0631",
      provider: "\u0645\u0624\u0633\u0633\u0629 \u0625\u064A\u0631\u0627\u0633\u0645\u0648\u0633 \u0645\u0648\u0646\u062F\u0648\u0633",
      country: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
      countryCode: "ES",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0628\u0631\u0634\u0644\u0648\u0646\u0629",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627",
      fundingType: "full",
      deadline: "2026-11-30",
      daysLeft: -15,
      status: "expired",
      field: "\u0627\u0644\u0627\u0628\u062A\u0643\u0627\u0631 \u0627\u0644\u0631\u0642\u0645\u064A",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0645\u0639\u064A\u0634\u0629"],
      updated: "\u0642\u0628\u0644 \u0634\u0647\u0631\u064A\u0646"
    },
    {
      id: "no-nhh",
      title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u0646\u0631\u0648\u064A\u062C\u064A\u0629 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646",
      provider: "\u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u0646\u0631\u0648\u064A\u062C\u064A \u0644\u0644\u062A\u0639\u0627\u0648\u0646 \u0627\u0644\u062F\u0648\u0644\u064A \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645",
      country: "\u0627\u0644\u0646\u0631\u0648\u064A\u062C",
      countryCode: "NO",
      university: "\u062C\u0627\u0645\u0639\u0629 \u0623\u0648\u0633\u0644\u0648",
      levels: ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631"],
      funding: "\u062C\u0632\u0626\u064A\u0629",
      fundingType: "partial",
      deadline: "2027-02-10",
      daysLeft: 57,
      status: "pending",
      field: "\u0627\u0644\u0639\u0644\u0648\u0645 \u0627\u0644\u0628\u064A\u0626\u064A\u0629",
      language: "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      coverage: ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0628\u062F\u0644 \u0633\u0641\u0631"],
      updated: "\u0642\u0628\u0644 \u064A\u0648\u0645"
    }
  ];
  var VERIFIED = SCHOLARSHIPS.filter((s) => s.status === "verified");
  var FEATURED = SCHOLARSHIPS.filter((s) => s.featured);
  var DOCUMENTS = [
    { name: "\u0634\u0647\u0627\u062F\u0629 \u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0623\u0648 \u0625\u062B\u0628\u0627\u062A \u0627\u0644\u062A\u062E\u0631\u062C", required: true },
    { name: "\u0643\u0634\u0641 \u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062C\u0627\u0645\u0639\u0629 (Transcript)", required: true },
    { name: "\u0634\u0647\u0627\u062F\u0629 \u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 (IELTS/TOEFL)", required: true },
    { name: "\u062E\u0637\u0627\u0628 \u062F\u0627\u0641\u0639 (Motivation Letter)", required: true },
    { name: "\u062E\u0637\u0627\u0628\u0627 \u062A\u0648\u0635\u064A\u0629 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 (2)", required: true },
    { name: "\u0635\u0648\u0631\u0629 \u062C\u0648\u0627\u0632 \u0627\u0644\u0633\u0641\u0631", required: true },
    { name: "\u0627\u0644\u0633\u064A\u0631\u0629 \u0627\u0644\u0630\u0627\u062A\u064A\u0629 (CV)", required: false }
  ];
  var FAQS = [
    { q: "\u0647\u0644 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0645\u0648\u062B\u0651\u0642\u0629\u061F", a: "\u0643\u0644 \u0645\u0646\u062D\u0629 \u062A\u0645\u0631\u0651 \u0628\u0645\u0631\u0627\u062C\u0639\u0629 \u064A\u062F\u0648\u064A\u0629 \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629 \u0648\u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0631\u0633\u0645\u064A \u0648\u0634\u0631\u0648\u0637 \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0642\u0628\u0644 \u0646\u0634\u0631\u0647\u0627. \u062A\u062D\u0645\u0644 \u0627\u0644\u0645\u0646\u062D\u0629 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629 \u0634\u0627\u0631\u0629 \xAB\u0645\u0648\u062B\u0651\u0642\u0629\xBB \u0645\u0639 \u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u062A\u062D\u0642\u0642 \u0648\u0645\u0635\u062F\u0631 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A." },
    { q: "\u0645\u0627 \u0627\u0644\u0641\u0631\u0642 \u0628\u064A\u0646 \u0627\u0644\u0645\u0646\u062D\u0629 \u0627\u0644\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627 \u0648\u0627\u0644\u062C\u0632\u0626\u064A\u0629\u061F", a: "\u0627\u0644\u0645\u0646\u062D\u0629 \u0627\u0644\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627 \u062A\u063A\u0637\u064A \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0645\u0635\u0627\u0631\u064A\u0641 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629\u060C \u0628\u064A\u0646\u0645\u0627 \u062A\u063A\u0637\u064A \u0627\u0644\u0645\u0646\u062D\u0629 \u0627\u0644\u062C\u0632\u0626\u064A\u0629 \u062C\u0632\u0621\u064B\u0627 \u0645\u0646 \u0627\u0644\u0631\u0633\u0648\u0645 \u0623\u0648 \u0628\u062F\u0644\u064B\u0627 \u0645\u062D\u062F\u0648\u062F\u064B\u0627. \u064A\u0648\u0636\u0651\u062D \u0642\u0633\u0645 \xAB\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629\xBB \u0641\u064A \u0635\u0641\u062D\u0629 \u0643\u0644 \u0645\u0646\u062D\u0629 \u0645\u0627 \u064A\u0634\u0645\u0644\u0647 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0628\u062F\u0642\u0629." },
    { q: "\u0643\u064A\u0641 \u062A\u064F\u062D\u0633\u0628 \u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0645\u0639 \u0645\u0644\u0641\u064A\u061F", a: "\u062A\u064F\u0642\u0627\u0631\u0646 \u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0628\u064A\u0646 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A (\u0627\u0644\u062A\u062E\u0635\u0635\u060C \u0627\u0644\u0645\u0639\u062F\u0644\u060C \u0627\u0644\u0633\u0627\u0639\u0627\u062A\u060C \u0627\u0644\u0644\u063A\u0629) \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643 (\u0627\u0644\u062F\u0648\u0644\u0629\u060C \u0627\u0644\u0645\u0633\u062A\u0648\u0649\u060C \u0627\u0644\u062A\u0645\u0648\u064A\u0644) \u0645\u0639 \u0634\u0631\u0648\u0637 \u0643\u0644 \u0645\u0646\u062D\u0629. \u0627\u0644\u0646\u0633\u0628\u0629 \u0645\u0624\u0634\u0631 \u0625\u0631\u0634\u0627\u062F\u064A \u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0641\u0631\u0635 \u0648\u0644\u0627 \u062A\u0639\u0646\u064A \u0642\u0628\u0648\u0644\u064B\u0627 \u0645\u0636\u0645\u0648\u0646\u064B\u0627\u061B \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u062F\u0627\u0626\u0645\u064B\u0627 \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629." },
    { q: "\u0647\u0644 \u064A\u062A\u0637\u0644\u0628 \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0631\u0633\u0648\u0645\u064B\u0627\u061F", a: "\u0644\u0627. \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0648\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0648\u062D\u0641\u0638\u0647\u0627 \u0645\u062C\u0627\u0646\u064A \u0628\u0627\u0644\u0643\u0627\u0645\u0644. \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u062D \u064A\u062A\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629." },
    { q: "\u0645\u0627\u0630\u0627 \u064A\u062D\u062F\u062B \u0625\u0630\u0627 \u062A\u063A\u064A\u0651\u0631\u062A \u0634\u0631\u0648\u0637 \u0627\u0644\u0645\u0646\u062D\u0629\u061F", a: "\u0646\u0631\u0627\u062C\u0639 \u0643\u0644 \u0645\u0646\u062D\u0629 \u062F\u0648\u0631\u064A\u064B\u0627. \u0639\u0646\u062F \u0623\u064A \u062A\u0639\u062F\u064A\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0623\u0648 \u0627\u0644\u0634\u0631\u0648\u0637 \u062A\u064F\u062D\u062F\u064E\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629 \u0648\u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0641\u064A \u0633\u062C\u0644 \u0627\u0644\u062A\u062D\u0642\u0642\u060C \u0648\u064A\u0635\u0644 \u0625\u0634\u0639\u0627\u0631 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0630\u064A\u0646 \u062D\u0641\u0638\u0648\u0627 \u0627\u0644\u0645\u0646\u062D\u0629." }
  ];
  var HOW_IT_WORKS = [
    { step: "01", title: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", desc: "\u0623\u0636\u0641 \u062A\u062E\u0635\u0635\u0643 \u0648\u0645\u0639\u062F\u0644\u0643 \u0648\u0633\u0627\u0639\u0627\u062A\u0643 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0648\u0645\u0633\u062A\u0648\u0649 \u0644\u063A\u062A\u0643 \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0641\u064A \u062E\u0637\u0648\u0627\u062A \u0645\u0648\u062C\u0651\u0647\u0629." },
    { step: "02", title: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u062A\u0648\u0635\u064A\u0627\u062A \u0645\u062E\u0635\u0635\u0629", desc: "\u0646\u0637\u0627\u0628\u0642 \u0645\u0644\u0641\u0643 \u0645\u0639 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629 \u0648\u0646\u0648\u0636\u062D \u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u0623\u0633\u0628\u0627\u0628 \u0627\u0644\u062A\u0631\u0634\u064A\u062D \u0648\u0627\u0644\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0646\u0627\u0642\u0635\u0629." },
    { step: "03", title: "\u0627\u062D\u0641\u0638 \u0648\u062A\u0627\u0628\u0639 \u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F", desc: "\u0627\u062D\u0641\u0638 \u0627\u0644\u0641\u0631\u0635 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0648\u062A\u0627\u0628\u0639 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0648\u062D\u0627\u0644\u0629 \u0643\u0644 \u0645\u0646\u062D\u0629 \u0645\u0646 \u0644\u0648\u062D\u0629 \u0648\u0627\u062D\u062F\u0629." },
    { step: "04", title: "\u0642\u062F\u0651\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", desc: "\u0646\u0648\u062C\u0651\u0647\u0643 \u0625\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629 \u0645\u0639 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0648\u0627\u0644\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u062C\u0627\u0647\u0632\u0629." }
  ];
  var RECOMMEND = [
    {
      id: "tr-burslari",
      match: 94,
      breakdown: [
        { label: "\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", value: 96, note: "\u062A\u062E\u0635\u0635 \u0648\u0645\u0639\u062F\u0644 \u0645\u0637\u0627\u0628\u0642\u0627\u0646 \u0644\u0644\u0634\u0631\u0648\u0637" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0644\u063A\u0629", value: 90, note: "IELTS 7.0 \u064A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 6.5" },
        { label: "\u062A\u0641\u0636\u064A\u0644 \u0627\u0644\u062F\u0648\u0644\u0629", value: 100, note: "\u062A\u0631\u0643\u064A\u0627 \u0636\u0645\u0646 \u062F\u0648\u0644\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", value: 92, note: "\u0645\u0646\u062D\u0629 \u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627" }
      ],
      missing: [],
      reasons: ["\u062A\u062E\u0635\u0635\u0643 \u0641\u064A \u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628 \u0636\u0645\u0646 \u0627\u0644\u0645\u062C\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u0642\u0628\u0648\u0644\u0629", "\u0645\u0639\u062F\u0644\u0643 3.62 \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 3.00", "\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 (\u0645\u0627\u062C\u0633\u062A\u064A\u0631) \u0636\u0645\u0646 \u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643", "\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u0645\u0646\u062D\u0643 36 \u064A\u0648\u0645\u064B\u0627 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0637\u0644\u0628"]
    },
    {
      id: "daad-ai",
      match: 89,
      breakdown: [
        { label: "\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", value: 92, note: "\u062A\u062E\u0635\u0635 \u0645\u0637\u0627\u0628\u0642 \u0648\u0645\u0639\u062F\u0644 \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u062D\u062F" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0644\u063A\u0629", value: 85, note: "IELTS 7.0 \u0645\u0642\u0628\u0648\u0644" },
        { label: "\u062A\u0641\u0636\u064A\u0644 \u0627\u0644\u062F\u0648\u0644\u0629", value: 100, note: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627 \u0636\u0645\u0646 \u062F\u0648\u0644\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", value: 80, note: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627 \u0645\u0639 \u0628\u062F\u0644 \u0634\u0647\u0631\u064A" }
      ],
      missing: ["\u062E\u0637\u0627\u0628\u0627 \u062A\u0648\u0635\u064A\u0629 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", "\u0625\u062B\u0628\u0627\u062A \u062E\u0628\u0631\u0629 \u0628\u062D\u062B\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"],
      reasons: ["\u0627\u0644\u0645\u0646\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0648\u062A\u062E\u0635\u0635\u0643 \u0642\u0631\u064A\u0628 \u0645\u0646\u0647\u0627", "\u0645\u0639\u062F\u0644\u0643 \u0636\u0645\u0646 \u0623\u0639\u0644\u0649 10% \u0645\u0646 \u0627\u0644\u0645\u062A\u0642\u062F\u0645\u064A\u0646 \u0627\u0644\u0645\u0639\u062A\u0627\u062F\u064A\u0646", "\u062A\u0634\u062A\u0631\u0637 \u062E\u0628\u0631\u0629 \u0639\u0645\u0644\u064A\u0629 \u0628\u0633\u064A\u0637\u0629 \u064A\u0645\u0643\u0646 \u0627\u0633\u062A\u0643\u0645\u0627\u0644\u0647\u0627 \u0628\u0645\u0634\u0631\u0648\u0639\u0643 \u0627\u0644\u062C\u0627\u0645\u0639\u064A"]
    },
    {
      id: "nl-orange",
      match: 86,
      breakdown: [
        { label: "\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", value: 88, note: "\u062A\u062E\u0635\u0635 \u0630\u0648 \u0635\u0644\u0629" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0644\u063A\u0629", value: 80, note: "IELTS 6.5 \u0647\u0648 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649" },
        { label: "\u062A\u0641\u0636\u064A\u0644 \u0627\u0644\u062F\u0648\u0644\u0629", value: 100, note: "\u0647\u0648\u0644\u0646\u062F\u0627 \u0636\u0645\u0646 \u062F\u0648\u0644\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", value: 78, note: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627" }
      ],
      missing: ["\u0625\u062B\u0628\u0627\u062A \u062E\u0628\u0631\u0629 \u0645\u0647\u0646\u064A\u0629 \u0644\u0627 \u062A\u0642\u0644 \u0639\u0646 \u0633\u0646\u0629 (\u063A\u064A\u0631 \u0645\u0637\u0644\u0648\u0628 \u0644\u0644\u0645\u062A\u062E\u0631\u062C\u064A\u0646 \u0627\u0644\u062C\u062F\u062F)"],
      reasons: ["\u0627\u0644\u0645\u0646\u062D\u0629 \u062A\u0633\u062A\u0647\u062F\u0641 \u0645\u062C\u0627\u0644\u0627\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u062A\u062A\u0637\u0644\u0628 \u062E\u0637\u0627\u0628 \u062F\u0627\u0641\u0639 \u064A\u0648\u0636\u062D \u0623\u062B\u0631 \u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0639\u0644\u0649 \u0641\u0644\u0633\u0637\u064A\u0646"]
    },
    {
      id: "fi-edufi",
      match: 82,
      breakdown: [
        { label: "\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", value: 84, note: "\u0645\u0639\u062F\u0644 \u0648\u0633\u0627\u0639\u0627\u062A \u0645\u0639\u062A\u0645\u062F\u0629 \u0643\u0627\u0641\u064A\u0629" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0644\u063A\u0629", value: 78, note: "IELTS 6.5 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A \u0645\u0639\u0638\u0645 \u0627\u0644\u062A\u062E\u0635\u0635\u0627\u062A" },
        { label: "\u062A\u0641\u0636\u064A\u0644 \u0627\u0644\u062F\u0648\u0644\u0629", value: 100, note: "\u0641\u0646\u0644\u0646\u062F\u0627 \u0636\u0645\u0646 \u062F\u0648\u0644\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" },
        { label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", value: 68, note: "\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u064A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0627\u0644\u0642\u0628\u0648\u0644 \u0627\u0644\u062C\u0627\u0645\u0639\u064A" }
      ],
      missing: ["\u062E\u0637\u0627\u0628 \u062F\u0627\u0641\u0639 \u0623\u0643\u0627\u062F\u064A\u0645\u064A", "\u062E\u0637\u0629 \u062F\u0631\u0627\u0633\u064A\u0629 \u0645\u062E\u062A\u0635\u0631\u0629"],
      reasons: ["\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A \u062A\u0642\u062F\u0645 \u0628\u0631\u0646\u0627\u0645\u062C \u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u0641\u064A \u0639\u0644\u0648\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628", "\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0642\u0631\u064A\u0628 (20 \u064A\u0648\u0645\u064B\u0627) \u2014 \u062A\u062D\u062A\u0627\u062C \u062A\u0631\u062A\u064A\u0628 \u0645\u0633\u062A\u0646\u062F\u0627\u062A\u0643 \u0627\u0644\u0622\u0646"]
    }
  ];
  var NOTIFICATIONS = [
    { id: "1", title: "\u0645\u0646\u062D\u0629 DAAD \u0644\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0645\u062A\u0648\u0627\u0641\u0642\u0629 \u0645\u0639 \u0645\u0644\u0641\u0643 \u0628\u0646\u0633\u0628\u0629 89%", time: "\u0642\u0628\u0644 25 \u062F\u0642\u064A\u0642\u0629", type: "match", unread: true },
    { id: "2", title: "\u0628\u0642\u064A 20 \u064A\u0648\u0645\u064B\u0627 \u0639\u0644\u0649 \u0625\u063A\u0644\u0627\u0642 \u0628\u0627\u0628 \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0644\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", time: "\u0642\u0628\u0644 3 \u0633\u0627\u0639\u0627\u062A", type: "deadline", unread: true },
    { id: "3", title: "\u062A\u0645 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0634\u0631\u0648\u0637 \u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0648\u062A\u062D\u062F\u064A\u062B \u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u062A\u0642\u062F\u064A\u0645", time: "\u0623\u0645\u0633", type: "update", unread: false },
    { id: "4", title: "\u0623\u0636\u0641 \u062E\u0637\u0627\u0628 \u0627\u0644\u062A\u0648\u0635\u064A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A \u0644\u0625\u0643\u0645\u0627\u0644 \u0645\u0644\u0641\u0643 \u0628\u0646\u0633\u0628\u0629 100%", time: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646", type: "profile", unread: false },
    { id: "5", title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0644\u0627\u064A\u0627 \u0623\u0636\u0627\u0641\u062A \u062A\u062E\u0635\u0635 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0625\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062E\u0635\u0635\u0627\u062A", time: "\u0642\u0628\u0644 3 \u0623\u064A\u0627\u0645", type: "update", unread: false }
  ];
  var ADMIN_ROWS = [
    { id: "MAS-1042", title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131", provider: "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C", country: "\u062A\u0631\u0643\u064A\u0627", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "20 \u064A\u0646\u0627\u064A\u0631 2027", status: "verified", updated: "\u0627\u0644\u064A\u0648\u0645\u060C 10:24", editor: "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646" },
    { id: "MAS-1041", title: "\u0645\u0646\u062D\u0629 DAAD \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627 \u0641\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", provider: "\u0627\u0644\u0647\u064A\u0626\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0644\u0644\u062A\u0628\u0627\u062F\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", country: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "15 \u0641\u0628\u0631\u0627\u064A\u0631 2027", status: "verified", updated: "\u0623\u0645\u0633\u060C 16:02", editor: "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646" },
    { id: "MAS-1040", title: "\u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", provider: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", level: "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633\u060C \u0645\u0627\u062C\u0633\u062A\u064A\u0631", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "10 \u0623\u0628\u0631\u064A\u0644 2027", status: "pending", updated: "\u0623\u0645\u0633\u060C 09:41", editor: "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0627\u0644\u0645\u064A" },
    { id: "MAS-1039", title: "\u0645\u0646\u062D\u0629 \u0623\u0648\u0631\u0627\u0646\u062C \u0646\u0648\u0644\u064A\u062F\u062C \u2014 Orange Knowledge", provider: "Nuffic", country: "\u0647\u0648\u0644\u0646\u062F\u0627", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "1 \u0645\u0627\u0631\u0633 2027", status: "verified", updated: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646", editor: "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646" },
    { id: "MAS-1038", title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u0646\u0631\u0648\u064A\u062C\u064A\u0629 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646", provider: "SIU", country: "\u0627\u0644\u0646\u0631\u0648\u064A\u062C", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", funding: "\u062C\u0632\u0626\u064A\u0629", deadline: "10 \u0641\u0628\u0631\u0627\u064A\u0631 2027", status: "pending", updated: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646", editor: "\u0645\u0646\u0627\u0631 \u0639\u0644\u064A" },
    { id: "MAS-1037", title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0644\u0627\u064A\u0627 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646", provider: "\u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0644\u0627\u064A\u0627", country: "\u0645\u0627\u0644\u064A\u0632\u064A\u0627", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", funding: "\u062C\u0632\u0626\u064A\u0629", deadline: "30 \u0645\u0627\u0631\u0633 2027", status: "verified", updated: "\u0642\u0628\u0644 3 \u0623\u064A\u0627\u0645", editor: "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0627\u0644\u0645\u064A" },
    { id: "MAS-1036", title: "\u0645\u0646\u062D\u0629 \u0641\u0627\u0646\u064A\u064A\u0647 \u0627\u0644\u0643\u0646\u062F\u064A\u0629 \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627", provider: "\u0627\u0644\u0645\u062C\u0644\u0633 \u0627\u0644\u0643\u0646\u062F\u064A \u0644\u0644\u0639\u0644\u0648\u0645", country: "\u0643\u0646\u062F\u0627", level: "\u062F\u0643\u062A\u0648\u0631\u0627\u0647", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "1 \u0641\u0628\u0631\u0627\u064A\u0631 2027", status: "verified", updated: "\u0642\u0628\u0644 4 \u0623\u064A\u0627\u0645", editor: "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646" },
    { id: "MAS-1035", title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0628\u064A\u0631\u0634\u064A\u0646\u063A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0644\u0644\u0627\u0628\u062A\u0643\u0627\u0631", provider: "Erasmus Mundus", country: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "30 \u0646\u0648\u0641\u0645\u0628\u0631 2026", status: "expired", updated: "\u0642\u0628\u0644 8 \u0623\u064A\u0627\u0645", editor: "\u0645\u0646\u0627\u0631 \u0639\u0644\u064A" },
    { id: "MAS-1034", title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u062D\u0645\u062F \u0628\u0646 \u062E\u0644\u064A\u0641\u0629 \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627", provider: "\u062C\u0627\u0645\u0639\u0629 \u062D\u0645\u062F \u0628\u0646 \u062E\u0644\u064A\u0641\u0629", country: "\u0642\u0637\u0631", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "28 \u0641\u0628\u0631\u0627\u064A\u0631 2027", status: "verified", updated: "\u0642\u0628\u0644 9 \u0623\u064A\u0627\u0645", editor: "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0627\u0644\u0645\u064A" },
    { id: "MAS-1033", title: "\u0628\u0631\u0646\u0627\u0645\u062C \u062A\u0634\u064A\u0641\u0646\u0646\u063A \u0644\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", provider: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629", country: "\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", deadline: "5 \u0646\u0648\u0641\u0645\u0628\u0631 2027", status: "verified", updated: "\u0642\u0628\u0644 10 \u0623\u064A\u0627\u0645", editor: "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646" }
  ];
  var SOURCES = [
    { name: "T\xFCrkiye Burslar\u0131 \u2014 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629", url: "turkiyeburslari.gov.tr", type: "\u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629", scholarships: 1, status: "verified", lastCheck: "\u0627\u0644\u064A\u0648\u0645" },
    { name: "DAAD \u2014 \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0646\u062D", url: "daad.de", type: "\u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629", scholarships: 3, status: "verified", lastCheck: "\u0623\u0645\u0633" },
    { name: "Nuffic / Study in NL", url: "studyinnl.org", type: "\u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629", scholarships: 2, status: "verified", lastCheck: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646" },
    { name: "Study in Finland", url: "studyinfinland.fi", type: "\u0628\u0648\u0627\u0628\u0629 \u062A\u0639\u0644\u064A\u0645\u064A\u0629", scholarships: 2, status: "verified", lastCheck: "\u0642\u0628\u0644 3 \u0623\u064A\u0627\u0645" },
    { name: "\u062C\u0627\u0645\u0639\u0629 \u0645\u0627\u0644\u0627\u064A\u0627 \u2014 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0648\u0644\u064A\u0629", url: "um.edu.my", type: "\u0645\u0624\u0633\u0633\u0629 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", scholarships: 1, status: "pending", lastCheck: "\u0642\u0628\u0644 5 \u0623\u064A\u0627\u0645" },
    { name: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", url: "moe.gov.sa", type: "\u062C\u0647\u0629 \u062D\u0643\u0648\u0645\u064A\u0629", scholarships: 1, status: "review", lastCheck: "\u0642\u0628\u0644 6 \u0623\u064A\u0627\u0645" }
  ];
  var ACTIVITY = [
    { actor: "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646", action: "\u062A\u062D\u0642\u0642\u062A \u0645\u0646 \u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0648\u0646\u0634\u0631\u062A\u0647\u0627", target: "MAS-1042", time: "\u0627\u0644\u064A\u0648\u0645\u060C 10:24", type: "verify" },
    { actor: "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0627\u0644\u0645\u064A", action: "\u0623\u0631\u0633\u0644 \u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u062D\u0645\u062F \u0628\u0646 \u062E\u0644\u064A\u0641\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629", target: "MAS-1040", time: "\u0623\u0645\u0633\u060C 09:41", type: "submit" },
    { actor: "\u0627\u0644\u0646\u0638\u0627\u0645", action: "\u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u0629 \u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0628\u064A\u0631\u0634\u064A\u0646\u063A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A\u0629", target: "MAS-1035", time: "\u0623\u0645\u0633\u060C 00:05", type: "expire" },
    { actor: "\u0645\u0646\u0627\u0631 \u0639\u0644\u064A", action: "\u062D\u062F\u0651\u062B\u062A \u0645\u0648\u0639\u062F \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0644\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u0646\u0631\u0648\u064A\u062C\u064A\u0629", target: "MAS-1038", time: "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646\u060C 14:30", type: "edit" },
    { actor: "\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646", action: "\u0623\u0636\u0627\u0641\u062A \u0645\u0635\u062F\u0631\u064B\u0627 \u062C\u062F\u064A\u062F\u064B\u0627: \u0628\u0648\u0627\u0628\u0629 Study in Finland", target: "SRC-018", time: "\u0642\u0628\u0644 3 \u0623\u064A\u0627\u0645", type: "source" },
    { actor: "\u0627\u0644\u0646\u0638\u0627\u0645", action: "\u0623\u0631\u0633\u0644 \u0625\u0634\u0639\u0627\u0631 \u0645\u0648\u0639\u062F \u0646\u0647\u0627\u0626\u064A \u0625\u0644\u0649 214 \u0637\u0627\u0644\u0628\u064B\u0627 \u062D\u0641\u0638\u0648\u0627 \u0645\u0646\u062D\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", target: "NOTIF-2291", time: "\u0642\u0628\u0644 3 \u0623\u064A\u0627\u0645", type: "notify" }
  ];
  var STUDENTS_ADMIN = [
    { name: "\u0633\u0627\u0631\u0629 \u062E\u0644\u064A\u0644 \u0625\u0628\u0631\u0627\u0647\u064A\u0645", email: "sara.ibrahim@example.ps", country: "\u0641\u0644\u0633\u0637\u064A\u0646", university: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0646\u062C\u0627\u062D \u0627\u0644\u0648\u0637\u0646\u064A\u0629", completeness: 85, saved: 6, status: "\u0646\u0634\u0637", joined: "\u0623\u0643\u062A\u0648\u0628\u0631 2026" },
    { name: "\u0645\u062D\u0645\u062F \u0623\u0645\u064A\u0646 \u062F\u0631\u0627\u063A\u0645\u0629", email: "m.daraghmeh@example.ps", country: "\u0641\u0644\u0633\u0637\u064A\u0646", university: "\u062C\u0627\u0645\u0639\u0629 \u0628\u064A\u0631\u0632\u064A\u062A", completeness: 100, saved: 11, status: "\u0646\u0634\u0637", joined: "\u0633\u0628\u062A\u0645\u0628\u0631 2026" },
    { name: "\u0644\u064A\u0646\u0627 \u0646\u0627\u0635\u0631 \u0642\u0627\u0633\u0645", email: "lina.qasem@example.ps", country: "\u0641\u0644\u0633\u0637\u064A\u0646", university: "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064A\u0629 \u0628\u063A\u0632\u0629", completeness: 60, saved: 2, status: "\u0646\u0634\u0637", joined: "\u0646\u0648\u0641\u0645\u0628\u0631 2026" },
    { name: "\u064A\u0648\u0633\u0641 \u0633\u0645\u064A\u0631 \u0639\u0648\u062F\u0629", email: "yousef.awda@example.ps", country: "\u0641\u0644\u0633\u0637\u064A\u0646", university: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u062E\u0644\u064A\u0644", completeness: 45, saved: 0, status: "\u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644", joined: "\u062F\u064A\u0633\u0645\u0628\u0631 2026" },
    { name: "\u0647\u0628\u0629 \u0627\u0644\u0644\u0647 \u0632\u064A\u0627\u062F \u0634\u0642\u0648\u0631", email: "heba.shaqour@example.ps", country: "\u0641\u0644\u0633\u0637\u064A\u0646", university: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0642\u062F\u0633", completeness: 92, saved: 8, status: "\u0646\u0634\u0637", joined: "\u0623\u063A\u0633\u0637\u0633 2026" },
    { name: "\u0643\u0631\u064A\u0645 \u0648\u0644\u064A\u062F \u062C\u0631\u0627\u0631", email: "karim.jarrar@example.ps", country: "\u0641\u0644\u0633\u0637\u064A\u0646", university: "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629", completeness: 78, saved: 4, status: "\u0646\u0634\u0637", joined: "\u0623\u0643\u062A\u0648\u0628\u0631 2026" }
  ];

  // src/screens/public-home.ts
  var POPULAR = ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u0641\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0645\u0646\u062D \u062A\u0631\u0643\u064A\u0627", "\u0645\u0646\u062D \u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", "\u0645\u0646\u062D \u0623\u0644\u0645\u0627\u0646\u064A\u0627", "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633"];
  function hero() {
    return row({ name: "Hero", w: "fill", h: "hug", pt: 56, pb: 64, ps: W.pad, pe: W.pad, bg: "bg", gap: 56, align: "center", justify: "center" }, [
      // Start column (right in RTL) — value proposition + search
      col({ name: "Hero content", w: "fill", grow: true, h: "hug", gap: 24 }, [
        row({ gap: 8, align: "center", w: "hug", h: "hug" }, [
          inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0646\u0635\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }),
          text("\u0645\u0646\u062D \u062F\u0648\u0644\u064A\u0629 \u0645\u0631\u0627\u062C\u064E\u0639\u0629 \u064A\u062F\u0648\u064A\u064B\u0627 \u0645\u0646 \u0645\u0635\u0627\u062F\u0631\u0647\u0627 \u0627\u0644\u0631\u0633\u0645\u064A\u0629", { role: "meta", color: "text-2", size: 13, line: 20 })
        ]),
        text("\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", { name: "Headline", role: "display-xl", color: "navy/900", w: 640 }),
        text("\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0624\u0647\u0644\u0627\u062A\u0643\u060C \u0648\u062A\u0627\u0628\u0639 \u0641\u0631\u0635\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0646 \u0645\u0646\u0635\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0648\u062B\u0648\u0642\u0629.", { name: "Supporting text", role: "body-lg", color: "text-2", w: 580 }),
        inst("SearchBar", { Size: "LG", State: "Default" }, void 0, { name: "Hero search", w: 640 }),
        row({ gap: 12, align: "center", w: "fill", wrap: true }, [
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "Leading icon": "true" }, void 0, { name: "CTA primary" }),
          inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" }, void 0, { name: "CTA secondary" })
        ]),
        col({ gap: 8, w: "fill", h: "hug" }, [
          text("\u0627\u0644\u0623\u0643\u062B\u0631 \u0628\u062D\u062B\u064B\u0627", { role: "meta", color: "text-muted" }),
          row({ gap: 8, align: "center", wrap: true, w: "fill" }, POPULAR.map((p) => inst("Chip", { State: "Default", Label: p, Trailing: "false" })))
        ])
      ]),
      // End column (left in RTL) — institutional "opportunity snapshot" panel
      col({ name: "Hero panel", w: 440, h: "hug", radius: "xl", bg: "navy/900", p: 24, gap: 16, shadow: "lg" }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          text("\u0645\u0642\u062A\u0637\u0641 \u0645\u0646 \u0627\u0644\u0645\u0646\u0635\u0629", { role: "overline", color: "text-on-navy-3", size: 11, ls: 0.08 }),
          inst("Badge", { Tone: "Solid", Size: "SM", Label: "\u0645\u0628\u0627\u0634\u0631", Dot: "true" })
        ]),
        col({ w: "fill", h: "hug", p: 16, radius: "lg", bg: "surface", gap: 10 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" }),
            text("\u062A\u0631\u0643\u064A\u0627", { role: "meta", color: "text-muted" })
          ]),
          text("\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131", { role: "h4", color: "navy/900" }),
          text("\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647 \xB7 \u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", { role: "body-sm", color: "text-2" }),
          row({ w: "fill", align: "center", justify: "between", pt: 4 }, [
            row({ gap: 6, align: "center" }, [
              icon("calendar-clock", { size: 15, color: "warning/600" }),
              text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "label-sm", color: "text-2" })
            ]),
            row({ gap: 4, align: "center", h: 24, ps: 8, pe: 8, radius: "full", bg: "green/50" }, [
              icon("sparkles", { size: 13, color: "green/700" }),
              text("94% \u062A\u0648\u0627\u0641\u0642", { role: "label-sm", color: "green/700", weight: 600, size: 12 })
            ])
          ])
        ]),
        col({ w: "fill", gap: 10, h: "hug" }, [
          row({ w: "fill", gap: 8, align: "center" }, [
            icon("shield-check", { size: 16, color: "text-on-navy-2" }),
            text("\u0622\u062E\u0631 \u0663 \u0645\u0646\u062D \u062C\u0631\u0649 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646\u0647\u0627 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639", { role: "meta", color: "text-on-navy-2", size: 12, line: 18, w: "fill", grow: true })
          ]),
          row({ w: "fill", gap: 8, align: "center" }, [
            box({ w: 1, h: 1, growRatio: 1, bg: "surface" })
          ]),
          ...["DAAD \u2014 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0623\u0648\u0631\u0627\u0646\u062C \u0646\u0648\u0644\u064A\u062F\u062C \u2014 \u0647\u0648\u0644\u0646\u062F\u0627", "\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A \u2014 \u0641\u0646\u0644\u0646\u062F\u0627"].map(
            (t) => row({ w: "fill", gap: 8, align: "center" }, [
              icon("circle-check", { size: 14, color: "green/200" }),
              text(t, { role: "meta", color: "text-on-navy-2", size: 12, line: 18, w: "fill", grow: true, truncate: true }),
              text("\u0645\u0648\u062B\u0651\u0642\u0629", { role: "meta", color: "text-on-navy-3", size: 11, line: 16 })
            ])
          )
        ])
      ])
    ]);
  }
  function featured() {
    const cards = FEATURED.slice(0, 3).map(
      (s) => inst("ScholarshipCard", {
        Layout: "Default",
        State: "Default",
        Match: "Without",
        Title: s.title,
        Provider: s.provider,
        Country: s.country,
        University: s.university,
        Levels: s.levels.join("\u060C "),
        Funding: s.funding,
        Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`,
        Status: "Verified"
      })
    );
    return section({ name: "Featured", padY: 64, gap: 32, bg: "bg" }, [
      inst("SectionHeading", { Align: "Start", Size: "LG", Eyebrow: "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0645\u064A\u0632\u0629", Title: "\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0639\u0646\u0627\u064A\u0629", Description: "\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629 \u0645\u0646 \u062C\u0647\u0627\u062A \u0645\u0627\u0646\u062D\u0629 \u062F\u0648\u0644\u064A\u0629 \u0645\u0639\u0631\u0648\u0641\u0629\u060C \u0627\u062C\u062A\u0627\u0632\u062A \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0627\u0644\u0634\u0631\u0648\u0637.", Action: "\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0646\u062D" }),
      row({ w: "fill", gap: 24, align: "stretch", cols: 3, wrap: true }, cards),
      row({ w: "fill", gap: 8, align: "center", justify: "center" }, [
        icon("shield-check", { size: 15, color: "green/600" }),
        text("\u0643\u0644 \u0645\u0646\u062D\u0629 \u062A\u0639\u0631\u0636 \u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u062A\u062D\u0642\u0642 \u0648\u0645\u0635\u062F\u0631 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A \u0641\u064A \u0635\u0641\u062D\u0629 \u062A\u0641\u0627\u0635\u064A\u0644\u0647\u0627.", { role: "body-sm", color: "text-2" })
      ])
    ]);
  }
  function howItWorks() {
    return section({ name: "HowItWorks", padY: 64, gap: 32, bg: "surface", border: { color: "border", w: 1, side: "top" } }, [
      inst("SectionHeading", { Align: "Start", Size: "LG", Eyebrow: "\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0646\u0635\u0629", Title: "\u0645\u0646 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0625\u0644\u0649 \u0627\u0644\u062A\u0642\u062F\u064A\u0645\u060C \u0641\u064A \u0623\u0631\u0628\u0639 \u062E\u0637\u0648\u0627\u062A", Description: "", Action: "" }),
      row({ w: "fill", gap: 24, align: "start", cols: 4, wrap: true }, HOW_IT_WORKS.map(
        (st, i) => col({ name: `Step ${st.step}`, w: 303, h: "hug", gap: 14 }, [
          row({ w: "fill", align: "center", gap: 12 }, [
            row({ w: 40, h: 40, radius: "md", bg: i === 0 ? "navy/900" : "navy/50", align: "center", justify: "center" }, [
              text(st.step, { role: "label", color: i === 0 ? "text-on-navy" : "navy/800", weight: 700, script: "en", size: 14, line: 18 })
            ]),
            box({ w: 1, h: 1, growRatio: 1, bg: "border" })
          ]),
          col({ gap: 6, w: "fill" }, [
            text(st.title, { role: "h4", color: "navy/900" }),
            text(st.desc, { role: "body-sm", color: "text-2" })
          ])
        ])
      ))
    ]);
  }
  function statistics() {
    const stats = [
      { v: "1,284", l: "\u0645\u0646\u062D\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", n: "\u0645\u0646 46 \u062F\u0648\u0644\u0629" },
      { v: "38", l: "\u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629", n: "\u062D\u0643\u0648\u0645\u064A\u0629 \u0648\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629" },
      { v: "12,400", l: "\u0637\u0627\u0644\u0628 \u0645\u0633\u062C\u0651\u0644", n: "\u0645\u0646 \u0627\u0644\u0636\u0641\u0629 \u0648\u0627\u0644\u0642\u0637\u0627\u0639 \u0648\u0627\u0644\u0634\u062A\u0627\u062A" },
      { v: "94%", l: "\u062F\u0642\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", n: "\u0622\u062E\u0631 \u062A\u062F\u0642\u064A\u0642 \u0631\u0628\u0639 \u0633\u0646\u0648\u064A" }
    ];
    return col({ name: "PlatformStats", w: "fill", h: "hug", bg: "navy/900", pt: 48, pb: 48, ps: W.pad, pe: W.pad, gap: 28, align: "center" }, [
      row({ w: "fill", gap: 24, align: "center", justify: "between" }, [
        col({ gap: 6, w: "hug", h: "hug" }, [
          text("\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u0646\u0635\u0629", { role: "overline", color: "green/200", size: 12, ls: 0.06 }),
          text("\u0645\u0646\u0635\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u0643\u0644 \u0627\u0644\u0641\u0631\u0635 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629", { role: "h2", color: "text-on-navy" })
        ]),
        row({ gap: 8, align: "center" }, [
          icon("refresh-cw", { size: 14, color: "text-on-navy-3" }),
          text("\u062A\u064F\u062D\u062F\u064E\u0651\u062B \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0634\u0647\u0631\u064A\u064B\u0627 \xB7 \u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B \u062F\u064A\u0633\u0645\u0628\u0631 2026", { role: "meta", color: "text-on-navy-3", size: 12, line: 18 })
        ])
      ]),
      row({ w: "fill", gap: 16, align: "stretch", cols: 4, wrap: true }, stats.map(
        (s) => col({ w: 303, h: "hug", gap: 4, pt: 4, ps: 20, border: { color: { token: "surface", a: 0.14 }, w: 1, side: "start" } }, [
          text(s.v, { role: "kpi", color: "text-on-navy", script: "en" }),
          text(s.l, { role: "label", color: "text-on-navy", weight: 600, size: 14 }),
          text(s.n, { role: "meta", color: "text-on-navy-3", size: 12 })
        ])
      ))
    ]);
  }
  function verifiedSection() {
    const pillars = [
      { ico: "scan-search", t: "\u0641\u062D\u0635 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", d: "\u0646\u0631\u0628\u0637 \u0643\u0644 \u0645\u0646\u062D\u0629 \u0628\u0645\u0648\u0642\u0639 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629 \u0627\u0644\u0631\u0633\u0645\u064A \u0648\u0646\u062A\u0623\u0643\u062F \u0645\u0646 \u0646\u0634\u0631 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0623\u0635\u0644\u064A.", tag: "\u0627\u0644\u062E\u0637\u0648\u0629 \u0661" },
      { ico: "clipboard-check", t: "\u0645\u0631\u0627\u062C\u0639\u0629 \u064A\u062F\u0648\u064A\u0629 \u0644\u0644\u0634\u0631\u0648\u0637", d: "\u064A\u0631\u0627\u062C\u0639 \u0641\u0631\u064A\u0642 \u0627\u0644\u062A\u062D\u0642\u0642 \u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0648\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631.", tag: "\u0627\u0644\u062E\u0637\u0648\u0629 \u0662" },
      { ico: "history", t: "\u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0642\u0642 \u062F\u0648\u0631\u064A\u0629", d: "\u062A\u064F\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u062F\u0648\u0631\u064A\u064B\u0627 \u0648\u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0623\u064A \u062A\u063A\u064A\u064A\u0631 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0623\u0648 \u0627\u0644\u0634\u0631\u0648\u0637.", tag: "\u0627\u0644\u062E\u0637\u0648\u0629 \u0663" }
    ];
    return section({ name: "Verified", padY: 64, gap: 32, bg: "bg" }, [
      inst("SectionHeading", { Align: "Start", Size: "LG", Eyebrow: "\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0645\u0646\u062D", Title: "\u0643\u064A\u0641 \u0646\u0636\u0645\u0646 \u0623\u0646 \u0643\u0644 \u0641\u0631\u0635\u0629 \u062A\u0633\u062A\u062D\u0642 \u0648\u0642\u062A\u0643\u061F", Description: "\u0644\u0627 \u062A\u064F\u0646\u0634\u0631 \u0623\u064A \u0645\u0646\u062D\u0629 \u0642\u0628\u0644 \u0627\u0644\u0645\u0631\u0648\u0631 \u0628\u0645\u0633\u0627\u0631 \u062A\u062D\u0642\u0642 \u0645\u0646 \u062B\u0644\u0627\u062B \u062E\u0637\u0648\u0627\u062A\u060C \u0648\u0643\u0644 \u0645\u0646\u062D\u0629 \u062A\u062D\u0645\u0644 \u0633\u062C\u0644 \u062A\u062D\u0642\u0642 \u0638\u0627\u0647\u0631\u064B\u0627 \u0644\u0644\u0637\u0627\u0644\u0628.", Action: "" }),
      row({ w: "fill", gap: 24, align: "start", wrap: true }, [
        col({ w: 820, gap: 16, h: "hug", grow: true }, pillars.map(
          (p) => card({ name: "Pillar", pad: 20, gap: 12, grow: true }, [
            row({ w: "fill", align: "center", gap: 12 }, [
              row({ w: 44, h: 44, radius: "md", bg: "green/50", align: "center", justify: "center" }, [icon(p.ico, { size: 22, color: "green/700" })]),
              col({ gap: 2, w: "fill", grow: true }, [
                text(p.t, { role: "h4", color: "navy/900" }),
                text(p.d, { role: "body-sm", color: "text-2" })
              ]),
              inst("Badge", { Tone: "Neutral", Size: "SM", Label: p.tag, Dot: "false" })
            ])
          ])
        )),
        // Sample verification ledger
        card({ name: "Verification ledger", w: 436, pad: 20, gap: 14 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            text("\u0633\u062C\u0644 \u0627\u0644\u062A\u062D\u0642\u0642", { role: "h5", color: "navy/900", weight: 600 }),
            inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" })
          ]),
          box({ w: "fill", h: 1, bg: "border" }),
          keyValue("\u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0635\u0644\u0629"),
          keyValue("\u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", "turkiyeburslari.gov.tr"),
          row({ w: "fill", gap: 16 }, [keyValue("\u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u062A\u062D\u0642\u0642", "12 \u062F\u064A\u0633\u0645\u0628\u0631 2026", { grow: true }), keyValue("\u0627\u0644\u0645\u0633\u0624\u0648\u0644", "\u0641\u0631\u064A\u0642 \u0627\u0644\u062A\u062D\u0642\u0642", { grow: true })]),
          row({ w: "fill", gap: 16 }, [keyValue("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", "20 \u064A\u0646\u0627\u064A\u0631 2027", { grow: true }), keyValue("\u0627\u0644\u062D\u0627\u0644\u0629", "\u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0644\u062A\u0642\u062F\u064A\u0645", { grow: true })]),
          row({ w: "fill", gap: 8, align: "center", p: 10, radius: "md", bg: "green/50" }, [
            icon("shield-check", { size: 16, color: "green/700" }),
            text("\u0622\u062E\u0631 \u062A\u063A\u064A\u064A\u0631: \u062A\u062D\u062F\u064A\u062B \u0645\u0648\u0639\u062F \u0627\u0644\u062A\u0642\u062F\u064A\u0645 (\u0633\u064F\u062C\u0651\u0644 \u0641\u064A 9 \u062F\u064A\u0633\u0645\u0628\u0631 2026)", { role: "meta", color: "green/700", size: 12, line: 18, w: "fill", grow: true })
          ]),
          row({ w: "fill", gap: 8, align: "center" }, [
            icon("external-link", { size: 14, color: "text-2" }),
            text("\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A", { role: "label-sm", color: "navy/800", weight: 600 })
          ])
        ])
      ])
    ]);
  }
  function stories() {
    const quotes = [
      { q: "\u0623\u0648\u0644 \u0645\u0631\u0629 \u0623\u0639\u0631\u0641 \u0623\u0646 \u0645\u0639\u062F\u0644\u064A \u064A\u0624\u0647\u0644\u0646\u064A \u0644\u0645\u0646\u062D\u0629 \u0641\u064A \u0623\u0644\u0645\u0627\u0646\u064A\u0627. \u0627\u0644\u0645\u0642\u0627\u0631\u0646\u0629 \u0645\u0639 \u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0636\u0651\u062D\u062A \u0644\u064A \u0628\u0627\u0644\u0636\u0628\u0637 \u0645\u0627 \u064A\u0646\u0642\u0635\u0646\u064A \u0642\u0628\u0644 \u0627\u0644\u062A\u0642\u062F\u064A\u0645.", n: "\u0645\u062D\u0645\u062F \u0623\u0645\u064A\u0646 \u062F\u0631\u0627\u063A\u0645\u0629", u: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0628\u0631\u0645\u062C\u064A\u0627\u062A \xB7 \u062C\u0627\u0645\u0639\u0629 \u0628\u0631\u0644\u064A\u0646 \u0627\u0644\u062A\u0642\u0646\u064A\u0629", i: "\u0645\u0623" },
      { q: "\u062A\u0627\u0628\u0639\u062A \u062B\u0644\u0627\u062B \u0645\u0646\u062D \u0641\u064A \u0635\u0641\u062D\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0648\u0644\u0645 \u0623\u0641\u0648\u0651\u062A \u0645\u0648\u0639\u062F\u064B\u0627 \u0646\u0647\u0627\u0626\u064A\u064B\u0627 \u0628\u0641\u0636\u0644 \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A.", n: "\u0647\u0628\u0629 \u0627\u0644\u0644\u0647 \u0632\u064A\u0627\u062F \u0634\u0642\u0648\u0631", u: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u0627\u0644\u0635\u062D\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \xB7 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", i: "\u0647\u0632" },
      { q: "\u0633\u062C\u0644 \u0627\u0644\u062A\u062D\u0642\u0642 \u0623\u0639\u0637\u0627\u0646\u064A \u062B\u0642\u0629 \u0623\u0646 \u0627\u0644\u0634\u0631\u0648\u0637 \u0635\u062D\u064A\u062D\u0629\u060C \u0641\u0644\u0645 \u0623\u0636\u064A\u0651\u0639 \u0648\u0642\u062A\u064B\u0627 \u0639\u0644\u0649 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0642\u062F\u064A\u0645\u0629.", n: "\u0644\u064A\u0646\u0627 \u0646\u0627\u0635\u0631 \u0642\u0627\u0633\u0645", u: "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0627\u0644\u0637\u0628 \xB7 \u062C\u0627\u0645\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644", i: "\u0644\u0646" }
    ];
    return section({ name: "Stories", padY: 64, gap: 32, bg: "surface", border: { color: "border", w: 1, side: "top" } }, [
      inst("SectionHeading", { Align: "Start", Size: "LG", Eyebrow: "\u0623\u062B\u0631 \u0627\u0644\u0645\u0646\u0635\u0629", Title: "\u0642\u0635\u0635 \u0637\u0644\u0627\u0628 \u0648\u0635\u0644\u0648\u0627 \u0625\u0644\u0649 \u0645\u0642\u0627\u0639\u062F\u0647\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", Description: "", Action: "\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0642\u0635\u0635" }),
      row({ w: "fill", gap: 24, align: "stretch", wrap: true, cols: 3 }, quotes.map(
        (s) => card({ name: "Story", w: 400, pad: 24, gap: 16 }, [
          row({ gap: 4, align: "center" }, [
            icon("quote", { size: 18, color: "green/600" }),
            text("\u0642\u0635\u0629 \u0646\u062C\u0627\u062D", { role: "overline", color: "green/700", size: 11 })
          ]),
          text(s.q, { role: "body", color: "text", w: "fill" }),
          spacer(true),
          row({ w: "fill", gap: 12, align: "center", pt: 8, border: { color: "border", w: 1, side: "top" } }, [
            inst("Avatar", { Size: "LG", Tone: "Navy", Initials: s.i }),
            col({ gap: 1, w: "fill", grow: true }, [
              text(s.n, { role: "label", color: "navy/900", weight: 600, size: 14 }),
              text(s.u, { role: "meta", color: "text-muted", size: 12, line: 18 })
            ])
          ])
        ])
      )),
      row({ w: "fill", gap: 24, align: "center", justify: "start", p: 20, radius: "lg", bg: "bg" }, [
        icon("info", { size: 16, color: "text-muted" }),
        text("\u0627\u0644\u0642\u0635\u0635 \u0645\u0646\u0634\u0648\u0631\u0629 \u0628\u0645\u0648\u0627\u0641\u0642\u0629 \u0623\u0635\u062D\u0627\u0628\u0647\u0627. \u062A\u064F\u0639\u0631\u0636 \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u0648\u0644\u0627 \u062A\u064F\u0639\u062F\u0651 \u0648\u0639\u062F\u064B\u0627 \u0628\u0627\u0644\u0642\u0628\u0648\u0644.", { role: "meta", color: "text-muted", size: 12, line: 18 })
      ])
    ]);
  }
  function faq() {
    const item = (f, open) => col({ name: "FAQ Item", w: "fill", h: "hug", radius: "lg", bg: "surface", border: { color: open ? "border-navy" : "border", w: 1 }, p: 20, gap: open ? 10 : 0 }, [
      row({ w: "fill", align: "center", gap: 12 }, [
        text(f.q, { role: "h5", color: "navy/900", weight: 600, size: 15, line: 24, w: "fill", grow: true }),
        icon(open ? "minus" : "plus", { size: 18, color: "navy/900" })
      ]),
      open ? text(f.a, { role: "body", color: "text-2", w: "fill" }) : frame({ hidden: true })
    ]);
    return section({ name: "FAQ", padY: 64, gap: 32, bg: "bg" }, [
      row({ w: "fill", gap: 48, align: "start" }, [
        col({ w: 400, gap: 12, h: "hug" }, [
          text("\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629", { role: "overline", color: "green/700", size: 12 }),
          text("\u0623\u0633\u0626\u0644\u0629 \u064A\u0633\u0623\u0644\u0647\u0627 \u0627\u0644\u0637\u0644\u0627\u0628 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0628\u062F\u0623\u0648\u0627", { role: "h2", color: "navy/900" }),
          text("\u0644\u0645 \u062A\u062C\u062F \u0625\u062C\u0627\u0628\u062A\u0643\u061F \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0645\u0633\u0627\u0631 \u0648\u0633\u0646\u0639\u0648\u062F \u0625\u0644\u064A\u0643 \u062E\u0644\u0627\u0644 \u064A\u0648\u0645 \u0639\u0645\u0644.", { role: "body", color: "text-2" }),
          inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627", "Trailing icon": "false" })
        ]),
        col({ w: "fill", gap: 10, grow: true }, FAQS.map((f, i) => item(f, i === 0)))
      ])
    ]);
  }
  function closingBand() {
    return col({ name: "Closing CTA", w: "fill", h: "hug", bg: "green/50", border: { color: "green/200", w: 1, side: "top" }, pt: 40, pb: 40, ps: W.pad, pe: W.pad }, [
      row({ w: "fill", align: "center", justify: "between", gap: 24 }, [
        col({ gap: 6, w: "hug", h: "hug" }, [
          text("\u062C\u0627\u0647\u0632 \u0644\u0644\u0628\u062F\u0621\u061F", { role: "overline", color: "green/700", size: 12 }),
          text("\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0641\u064A \u062E\u0645\u0633 \u062F\u0642\u0627\u0626\u0642 \u0648\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u062A\u0648\u0635\u064A\u0627\u062A\u0643 \u0627\u0644\u0623\u0648\u0644\u0649", { role: "h2", color: "navy/900", w: 820 })
        ]),
        row({ gap: 12, align: "center" }, [
          inst("Button", { Variant: "Accent", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "true" }),
          inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D \u0623\u0648\u0644\u064B\u0627", "Trailing icon": "false" })
        ])
      ])
    ]);
  }
  function publicHome() {
    return [
      {
        key: "pub-home",
        page: "01",
        title: "\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u2014 Homepage (1440)",
        width: W.desktop,
        build: () => col({ name: "Public / Home \u2014 1440", w: W.desktop, h: "hug", bg: "bg" }, [
          inst("PublicHeader", { State: "Default", Auth: "Guest" }, void 0, { name: "Header" }),
          hero(),
          featured(),
          howItWorks(),
          statistics(),
          verifiedSection(),
          stories(),
          faq(),
          closingBand(),
          inst("PublicFooter", {}, void 0, { name: "Footer" })
        ])
      }
    ];
  }

  // src/screens/design-system.ts
  var DS_W = 1440;
  var PAD = 64;
  function dsPage(title, eyebrow, children, subtitle = "") {
    return col({ name: `DS / ${title}`, w: DS_W, h: "hug", bg: "bg", pb: 64, gap: 0 }, [
      // doc header band
      col({ w: "fill", h: "hug", bg: "navy/900", pt: 40, pb: 40, ps: PAD, pe: PAD, gap: 12 }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          row({ gap: 10, align: "center" }, [
            row({ w: 32, h: 32, radius: "md", bg: "green/600", align: "center", justify: "center" }, [
              text("\u0645", { role: "label", color: "text-on-navy", weight: 700, size: 16, line: 20 })
            ]),
            col({ gap: 0, h: "hug" }, [
              text("\u0645\u0633\u0627\u0631 \xB7 \u0646\u0638\u0627\u0645 \u0627\u0644\u062A\u0635\u0645\u064A\u0645", { role: "label", color: "text-on-navy", weight: 600, size: 14, line: 20 }),
              text("MASAR Design System \xB7 v1.0", { role: "meta", color: "text-on-navy-3", size: 11, line: 16, script: "en", ls: 0.04 })
            ])
          ]),
          row({ gap: 8, align: "center" }, [
            text(eyebrow, { role: "overline", color: "green/200", size: 11 }),
            box({ w: 1, h: 14, bg: { token: "surface", a: 0.25 } }),
            text("00 \u2014 Design System", { role: "meta", color: "text-on-navy-2", size: 12, line: 18 })
          ])
        ]),
        text(title, { role: "display-md", color: "text-on-navy", w: 900 }),
        subtitle ? text(subtitle, { role: "body-lg", color: "text-on-navy-2", w: 820 }) : frame({ hidden: true })
      ]),
      col({ w: "fill", h: "hug", ps: PAD, pe: PAD, pt: 40, gap: 40 }, children)
    ]);
  }
  function board(title, note, children, opts = {}) {
    var _a, _b;
    return col({ name: `Board / ${title}`, w: "fill", h: "hug", p: (_a = opts.pad) != null ? _a : 28, gap: (_b = opts.gap) != null ? _b : 20, radius: "lg", bg: "surface", border: { color: "border", w: 1 } }, [
      row({ w: "fill", align: "center", justify: "between", gap: 16 }, [
        text(title, { role: "h3", color: "navy/900", w: "hug" }),
        note ? text(note, { role: "meta", color: "text-muted", align: "end", w: "fill", grow: true, size: 12 }) : frame({ hidden: true })
      ]),
      ...children
    ]);
  }
  function colorBoard() {
    const swatch = (key) => {
      const hexv = COLORS[key];
      const dark = ["navy/900", "navy/800", "navy/700", "navy/600", "navy/500", "green/800", "green/700", "green/600", "green/500", "scrim"].includes(key);
      return col({ w: 136, h: "hug", gap: 6 }, [
        row({ w: 136, h: 60, radius: "md", bg: key, align: "end", justify: "end", ps: 8, pe: 8, pb: 6, border: { color: "border", w: 1 } }, [
          dark ? text("Aa", { role: "meta", color: "text-on-navy-2", script: "en", size: 11, line: 14 }) : frame({ hidden: true })
        ]),
        col({ gap: 0, h: "hug" }, [
          text("color/" + key, { role: "meta", color: "text", weight: 600, size: 11, line: 16, script: "en", ls: 0 }),
          text(hexv, { role: "meta", color: "text-muted", size: 11, line: 16, script: "en", ls: 0.02 })
        ])
      ]);
    };
    return board("Color tokens", "All colours are Figma variables \xB7 collection \xABMASAR\xBB \xB7 bound to every fill and stroke", COLOR_GROUPS.map(
      (g) => col({ w: "fill", h: "hug", gap: 10 }, [
        row({ gap: 10, align: "center" }, [
          text(g.title, { role: "h5", color: "navy/900", weight: 600, size: 14, line: 20 }),
          text(g.note, { role: "meta", color: "text-muted", size: 12 })
        ]),
        row({ w: "fill", gap: 12, wrap: true, align: "start" }, g.tokens.map(swatch))
      ])
    ), { gap: 24 });
  }
  function typeBoard() {
    const rowItem = (r) => row({ w: "fill", align: "center", gap: 20, pt: 14, pb: 14, border: { color: "border", w: 1, side: "bottom" } }, [
      col({ w: 220, h: "hug", gap: 2 }, [
        text(r.token, { role: "label", color: "navy/900", weight: 600, script: "en", size: 13, line: 18 }),
        text(`${r.ar.size}/${r.ar.line} \xB7 w${r.ar.weight} \xB7 ${r.group}`, { role: "meta", color: "text-muted", size: 11, line: 16, script: "en" })
      ]),
      col({ w: "fill", h: "hug", gap: 2, grow: true }, [
        text("\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", { role: r.token, color: "navy/900", script: "ar" }),
        text("Your educational opportunity starts here", { role: r.token, color: "text-2", script: "en" })
      ]),
      col({ w: 120, h: "hug", gap: 2, align: "end" }, [
        text(`${r.en.size}/${r.en.line}`, { role: "meta", color: "text-muted", script: "en", size: 11, line: 16 }),
        text(`w${r.en.weight}${r.ls ? ` \xB7 ls ${r.ls}em` : ""}`, { role: "meta", color: "text-muted", script: "en", size: 11, line: 16 })
      ])
    ]);
    return board("Typography", "IBM Plex Sans Arabic (AR) + Inter (EN) \xB7 19 text styles bound to font-size / line-height variables", [
      ...TYPE_ROLES.map(rowItem),
      row({ w: "fill", gap: 24, p: 16, radius: "md", bg: "bg", align: "start" }, [
        col({ gap: 4, w: "fill", grow: true }, [
          text("Arabic \u2014 RTL", { role: "overline", color: "green/700", size: 11 }),
          text("\u0627\u0644\u062C\u0648\u062F\u0629 \u0627\u0644\u0645\u0624\u0633\u0633\u064A\u0629 \u062A\u0639\u0646\u064A \u0648\u0636\u0648\u062D \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0629 \u0642\u0628\u0644 \u0632\u062E\u0631\u0641\u062A\u0647\u0627. \u0646\u0635 \u0639\u0631\u0628\u064A \u0648\u0627\u0642\u0639\u064A \u0628\u0645\u0633\u062A\u0648\u0649 \u0639\u0631\u0636 \u0648\u0627\u062D\u062F.", { role: "body", color: "text" })
        ]),
        col({ gap: 4, w: "fill", grow: true }, [
          text("English \u2014 LTR", { role: "overline", color: "green/700", size: 11 }),
          text("Institutional quality means clarity of information before decoration. Real Latin sample text.", { role: "body", color: "text", script: "en" })
        ])
      ])
    ], { gap: 0 });
  }
  function spacingBoard() {
    return board("Spacing scale", "8-point system \xB7 4 used as half-step \xB7 exposed as number variables space/*", [
      row({ w: "fill", gap: 12, align: "end", wrap: true }, SPACING.filter((s) => s.value > 0).map(
        (s) => col({ gap: 6, align: "center", w: 76, h: "hug" }, [
          box({ w: Math.min(s.value, 96), h: Math.min(s.value, 96), bg: "navy/100", radius: "xs", border: { color: "navy/200", w: 1 } }),
          text(String(s.value), { role: "label-sm", color: "navy/900", script: "en", weight: 600 }),
          text(s.token.replace("space/", ""), { role: "meta", color: "text-muted", script: "en", size: 11, line: 14 })
        ])
      )),
      box({ w: "fill", h: 1, bg: "border" }),
      col({ gap: 8, w: "fill" }, [
        text("Usage rules", { role: "h5", color: "navy/900", weight: 600, size: 14 }),
        ...["4 \u2014 icon-to-label gap, chip padding", "8 \u2014 tight component padding, metadata rows", "12 / 16 \u2014 form fields, card internals, button padding", "20 / 24 \u2014 card padding, gap between cards", "32 \u2014 section inner gaps, page grids", "40 / 48 \u2014 between sub-sections", "64 / 80 \u2014 between page sections; page side margins (Desktop 80, Laptop 56, Tablet 32, Mobile 16)"].map(
          (l) => row({ gap: 8, align: "center" }, [box({ w: 4, h: 4, circle: true, bg: "green/600" }), text(l, { role: "body-sm", color: "text-2" })])
        )
      ])
    ]);
  }
  function radiusBoard() {
    const items = [["xs", 4], ["sm", 6], ["md", 8], ["lg", 12], ["xl", 16], ["2xl", 24], ["full", 999]];
    return board("Border radius", "Restrained radii \u2014 nothing larger than 16px except pills and the 24px modal shell", [
      row({ w: "fill", gap: 16, align: "end", wrap: true }, items.map(
        ([k, v]) => col({ gap: 8, align: "center", w: 110, h: "hug" }, [
          row({ w: 88, h: 64, bg: "navy/50", border: { color: "navy/200", w: 1 }, radius: v >= 999 ? "full" : v, align: "center", justify: "center" }, [
            text(k, { role: "label", color: "navy/800", weight: 600, script: "en" })
          ]),
          code(k === "full" ? "999" : String(v) + "px")
        ])
      )),
      row({ w: "fill", gap: 24, p: 16, radius: "md", bg: "bg" }, [
        col({ gap: 4, w: "fill", grow: true }, [text("Controls", { role: "overline", color: "green/700", size: 11 }), text("Buttons, inputs and selects use md (8). Chips and badges are fully rounded pills.", { role: "body-sm", color: "text-2" })]),
        col({ gap: 4, w: "fill", grow: true }, [text("Containers", { role: "overline", color: "green/700", size: 11 }), text("Cards use lg (12). Hero panels use xl (16). Modals use 2xl (24). Tables stay square.", { role: "body-sm", color: "text-2" })])
      ])
    ]);
  }
  function elevationBoard() {
    return board("Elevation", "Five shadow styles \xB7 one direction of light (down) \xB7 restrained depth", [
      row({ w: "fill", gap: 24, align: "end", wrap: true }, Object.keys(SHADOWS).map(
        (k, i) => {
          var _a;
          return col({ gap: 12, align: "center", w: 220, h: "hug" }, [
            row({ w: 200, h: 96, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, shadow: k, align: "center", justify: "center" }, [
              text(k, { role: "label", color: "navy/800", weight: 600, script: "en" })
            ]),
            col({ gap: 2, align: "center" }, [
              code("Elevation/" + k),
              text((_a = ["resting card", "raised card, dropdown", "hover card, hero panel", "toast, popover", "modal, command menu"][i]) != null ? _a : "", { role: "meta", color: "text-muted", size: 11, line: 16 })
            ])
          ]);
        }
      ))
    ]);
  }
  function iconBoard() {
    const names = ["search", "graduation-cap", "bookmark", "bookmark-check", "bell", "bell-dot", "settings", "log-out", "user-round", "users", "user-check", "chevron-down", "chevron-left", "chevron-right", "arrow-left", "arrow-right", "arrow-up-right", "external-link", "globe", "map-pin", "calendar-days", "clock", "check", "circle-check", "circle-alert", "x", "alert-triangle", "info", "filter", "sliders-horizontal", "building", "landmark", "wallet", "hand-coins", "languages", "book-open", "file-text", "file-check", "upload", "download", "mail", "lock", "eye", "link", "shield-check", "badge-check", "database", "chart-column", "chart-line", "trending-up", "refresh-cw", "plus", "pencil", "square-pen", "trash-2", "copy", "send", "message-square", "circle-help", "house", "compass", "sparkles", "star", "award", "trophy", "flag", "heart", "school", "clipboard-list", "clipboard-check", "history", "scan-search", "layers", "smartphone", "monitor", "tablet", "share-2", "printer", "inbox", "hourglass", "timer", "ban", "scale", "quote", "hash", "percent", "brain", "target", "lightbulb", "list-checks", "table", "layout-dashboard", "panel-right", "qr-code", "key-round", "folder-open", "file-badge", "megaphone", "newspaper", "briefcase", "stethoscope", "leaf", "palette"];
    return board("Iconography", `Lucide outline icons \xB7 ${ICON_NAMES.length} icons in the library \xB7 24px grid, 1.75px stroke \xB7 sizes 14 / 16 / 18 / 20 / 22 / 24`, [
      row({ w: "fill", gap: 8, wrap: true }, names.map(
        (n) => row({ w: 72, h: 72, radius: "md", bg: "bg", align: "center", justify: "center", gap: 0, dir: "none" }, [
          icon(n, { size: 22, color: "navy/800" })
        ])
      )),
      row({ w: "fill", gap: 24, p: 16, radius: "md", bg: "bg", align: "center" }, [
        row({ gap: 16, align: "center" }, [
          icon("search", { size: 14, color: "text-2" }),
          icon("search", { size: 16, color: "text-2" }),
          icon("search", { size: 18, color: "text-2" }),
          icon("search", { size: 20, color: "text-2" }),
          icon("search", { size: 24, color: "text-2" })
        ]),
        text("Sizes: 14 (metadata) \xB7 16 (inputs, inline) \xB7 18 (buttons, nav) \xB7 20 (topbar, tabs) \xB7 24 (empty states, hero)", { role: "meta", color: "text-2", size: 12, line: 18, w: "fill", grow: true })
      ])
    ]);
  }
  function gridBoard() {
    return board("Layout grid & breakpoints", "Figma grid styles are attached to each page frame \xB7 content is centred with fixed margins", [
      row({ w: "fill", gap: 16, wrap: true, align: "start" }, BREAKPOINTS.map(
        (b) => col({ w: 300, h: "hug", gap: 8, p: 16, radius: "md", bg: "bg" }, [
          row({ w: "fill", justify: "between", align: "center" }, [
            text(b.name, { role: "h5", color: "navy/900", weight: 600, size: 14 }),
            code(`${b.width}px`)
          ]),
          row({ w: "fill", gap: 3, h: 36, align: "center" }, Array.from({ length: b.cols }).map(() => box({ w: 1, h: 28, bg: "navy/200", growRatio: 1 }))),
          col({ gap: 2 }, [
            text(`${b.cols} columns \xB7 gutter ${b.gutter} \xB7 margin ${b.margin}`, { role: "meta", color: "text-2", size: 12 }),
            text(`content width ${b.content}px`, { role: "meta", color: "text-muted", size: 11 })
          ])
        ])
      ))
    ]);
  }
  function buttonsBoard() {
    const mk = (variant, label, state = "Default") => inst("Button", { Variant: variant, Size: "MD", State: state, Label: label, "Trailing icon": "false" });
    return board("Buttons", "Variant \xD7 Size (MD 44 \xB7 SM 36) \xD7 State (Default \xB7 Hover \xB7 Disabled \xB7 Loading)", [
      row({ w: "fill", gap: 16, wrap: true, align: "center" }, [
        mk("Primary", "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D"),
        mk("Secondary", "\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"),
        mk("Accent", "\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0646\u062D\u0629"),
        mk("Ghost", "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"),
        mk("Ghost-accent", "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644"),
        mk("Danger", "\u062D\u0630\u0641"),
        mk("Danger-soft", "\u0631\u0641\u0636"),
        mk("Soft-navy", "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642"),
        mk("Soft-green", "\u0645\u0648\u062B\u0651\u0642\u0629"),
        mk("On-navy", "\u0627\u0628\u062F\u0623 \u0627\u0644\u0622\u0646"),
        mk("Outline-on-navy", "\u062A\u0639\u0631\u0651\u0641 \u0623\u0643\u062B\u0631")
      ]),
      row({ w: "fill", gap: 16, wrap: true, align: "center" }, [
        inst("Button", { Variant: "Primary", Size: "MD", State: "Hover", Label: "Hover" }),
        inst("Button", { Variant: "Primary", Size: "MD", State: "Disabled", Label: "Disabled" }),
        inst("Button", { Variant: "Primary", Size: "MD", State: "Loading", Label: "\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026" }),
        inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: "\u0635\u063A\u064A\u0631 \xB7 SM" }),
        inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u062A\u0635\u0641\u064A\u0629" }),
        inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "Leading icon", "Leading icon": "true" }),
        inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "Trailing icon", "Trailing icon": "true" })
      ])
    ]);
  }
  function inputsBoard() {
    return board("Inputs & selection controls", "Every field has Default \xB7 Focus \xB7 Filled \xB7 Error \xB7 Disabled states, label, helper and icon slots", [
      row({ w: "fill", gap: 24, align: "start" }, [
        inst("Input", { State: "Default" }),
        inst("Input", { State: "Focus", Label: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", Placeholder: "name@example.ps", "Leading icon": "true" }),
        inst("Input", { State: "Filled", Label: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644", Placeholder: "\u0633\u0627\u0631\u0629 \u062E\u0644\u064A\u0644 \u0625\u0628\u0631\u0627\u0647\u064A\u0645" })
      ]),
      row({ w: "fill", gap: 24, align: "start" }, [
        inst("Input", { State: "Error", Label: "\u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629", Placeholder: "\u0645\u062B\u0627\u0644: \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0646\u062C\u0627\u062D \u0627\u0644\u0648\u0637\u0646\u064A\u0629", Helper: "\u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0645\u0637\u0644\u0648\u0628 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641" }),
        inst("Input", { State: "Success", Label: "\u0627\u0644\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A", Placeholder: "3.62", "Trailing icon": "true" }),
        inst("Input", { State: "Disabled", Label: "\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0644\u0628", Placeholder: "\u064A\u064F\u0639\u0628\u0651\u0623 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627" })
      ]),
      row({ w: "fill", gap: 24, align: "start" }, [
        inst("SelectField", { State: "Default" }),
        inst("SelectField", { State: "Focus", Label: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062F\u0631\u0627\u0633\u064A", Value: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631" }),
        inst("SelectField", { State: "Error", Label: "\u0627\u0644\u062F\u0648\u0644\u0629", Value: "\u0627\u062E\u062A\u0631 \u062F\u0648\u0644\u0629", Helper: "\u0627\u062E\u062A\u0631 \u062F\u0648\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" })
      ]),
      row({ w: "fill", gap: 24, align: "start" }, [
        inst("Textarea", { State: "Default" }),
        col({ w: "fill", gap: 12, h: "hug" }, [
          row({ gap: 24, wrap: true, align: "center" }, [
            inst("Checkbox", { State: "Off" }),
            inst("Checkbox", { State: "On", Label: "\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" })
          ]),
          row({ gap: 24, wrap: true, align: "center" }, [
            inst("Checkbox", { State: "Indeterminate", Label: "\u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0643\u0644" }),
            inst("Checkbox", { State: "Disabled-On", Label: "\u062E\u064A\u0627\u0631 \u0645\u062B\u0628\u0651\u062A" }),
            inst("Checkbox", { State: "Error", Label: "\u064A\u062C\u0628 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629" })
          ]),
          row({ gap: 24, wrap: true, align: "center" }, [
            inst("Radio", { State: "On", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627" }),
            inst("Radio", { State: "Off", Label: "\u062C\u0632\u0626\u064A\u0629" }),
            inst("Radio", { State: "Disabled", Label: "\u062F\u0628\u0644\u0648\u0645" })
          ]),
          row({ gap: 24, wrap: true, align: "center" }, [
            inst("Toggle", { State: "On" }),
            inst("Toggle", { State: "Off" }),
            inst("Toggle", { State: "Disabled-On" })
          ])
        ])
      ])
    ]);
  }
  function chipsBoard() {
    return board("Chips, badges & status", "Chips filter; badges state. Status vocabulary is fixed: \u0645\u0648\u062B\u0651\u0642\u0629 \xB7 \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642 \xB7 \u0645\u0646\u062A\u0647\u064A\u0629 \xB7 \u0645\u0631\u0641\u0648\u0636\u0629", [
      row({ w: "fill", gap: 10, wrap: true, align: "center" }, [
        inst("Chip", { State: "Default", Label: "\u062A\u0631\u0643\u064A\u0627" }),
        inst("Chip", { State: "Selected", Label: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", Trailing: "true" }),
        inst("Chip", { State: "Hover", Label: "\u0647\u0648\u0644\u0646\u062F\u0627" }),
        inst("Chip", { State: "Disabled", Label: "\u0642\u0631\u064A\u0628\u064B\u0627" })
      ]),
      row({ w: "fill", gap: 10, wrap: true, align: "center" }, [
        inst("Badge", { Tone: "Verified", Size: "MD", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }),
        inst("Badge", { Tone: "Pending", Size: "MD", Label: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642", Dot: "true" }),
        inst("Badge", { Tone: "Expired", Size: "MD", Label: "\u0645\u0646\u062A\u0647\u064A\u0629" }),
        inst("Badge", { Tone: "Rejected", Size: "MD", Label: "\u0645\u0631\u0641\u0648\u0636\u0629" }),
        inst("Badge", { Tone: "Navy", Size: "MD", Label: "\u062A\u0631\u0643\u064A\u0627" }),
        inst("Badge", { Tone: "Featured", Size: "MD", Label: "\u0645\u0645\u064A\u0632\u0629", Dot: "false" }),
        inst("Badge", { Tone: "Info", Size: "MD", Label: "\u062C\u062F\u064A\u062F" }),
        inst("Badge", { Tone: "Neutral", Size: "MD", Label: "\u0627\u062E\u062A\u064A\u0627\u0631\u064A" }),
        inst("Badge", { Tone: "Solid", Size: "MD", Label: "\u0645\u0628\u0627\u0634\u0631", Dot: "true" }),
        inst("Badge", { Tone: "NavySolid", Size: "MD", Label: "\u0627\u0644\u0625\u062F\u0627\u0631\u0629" })
      ]),
      row({ w: "fill", gap: 10, wrap: true, align: "center" }, [
        inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629" }),
        inst("Badge", { Tone: "Pending", Size: "SM", Label: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642" }),
        inst("Badge", { Tone: "Expired", Size: "SM", Label: "\u0645\u0646\u062A\u0647\u064A\u0629" }),
        inst("Badge", { Tone: "Navy", Size: "SM", Label: "SM \xB7 22px" }),
        inst("Badge", { Tone: "Solid", Size: "SM", Label: "\u0645\u0628\u0627\u0634\u0631", Dot: "true" })
      ])
    ]);
  }
  function cardsBoard() {
    return board("Scholarship cards", "Default (grid) \xB7 Horizontal (lists) \xB7 Compact (dashboard rails) \xB7 Hover & Saved states \xB7 Match pill optional", [
      row({ w: "fill", gap: 24, align: "start" }, [
        inst("ScholarshipCard", { Layout: "Default", State: "Default", Match: "With" }),
        inst("ScholarshipCard", { Layout: "Default", State: "Hover", Match: "With", Title: "\u0645\u0646\u062D\u0629 DAAD \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627 \u0641\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", Provider: "\u0627\u0644\u0647\u064A\u0626\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0644\u0644\u062A\u0628\u0627\u062F\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A (DAAD)", Country: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", University: "\u062C\u0627\u0645\u0639\u0629 \u0628\u0631\u0644\u064A\u0646 \u0627\u0644\u062A\u0642\u0646\u064A\u0629", Deadline: "15 \u0641\u0628\u0631\u0627\u064A\u0631 2027 \xB7 \u0628\u0627\u0642\u064A 62 \u064A\u0648\u0645\u064B\u0627", MatchScore: "89" }),
        inst("ScholarshipCard", { Layout: "Default", State: "Saved", Match: "Without", Title: "\u0645\u0646\u062D\u0629 \u0623\u0648\u0631\u0627\u0646\u062C \u0646\u0648\u0644\u064A\u062F\u062C \u2014 Orange Knowledge", Provider: "\u0645\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u0639\u0627\u0648\u0646 \u0627\u0644\u062F\u0648\u0644\u064A \u0627\u0644\u0647\u0648\u0644\u0646\u062F\u064A\u0629 (Nuffic)", Country: "\u0647\u0648\u0644\u0646\u062F\u0627", University: "\u062C\u0627\u0645\u0639\u0629 \u062F\u0644\u0641\u062A \u0644\u0644\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627", Deadline: "1 \u0645\u0627\u0631\u0633 2027 \xB7 \u0628\u0627\u0642\u064A 76 \u064A\u0648\u0645\u064B\u0627" })
      ]),
      inst("ScholarshipCard", { Layout: "Horizontal", State: "Default", Match: "With" }),
      col({ gap: 10, w: "fill" }, [
        inst("ScholarshipCard", { Layout: "Compact", State: "Default", Match: "With" }),
        inst("ScholarshipCard", { Layout: "Compact", State: "Default", Match: "With", Title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646", Provider: "\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", Country: "\u0641\u0646\u0644\u0646\u062F\u0627", University: "\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", Funding: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Deadline: "4 \u064A\u0646\u0627\u064A\u0631 2027 \xB7 \u0628\u0627\u0642\u064A 20 \u064A\u0648\u0645\u064B\u0627", MatchScore: "82" })
      ])
    ]);
  }
  function navigationBoard() {
    return board("Navigation elements", "PublicHeader \xB7 Sidebar (Student | Admin) \xB7 Topbar \xB7 Tabs \xB7 Breadcrumb \xB7 Pagination", [
      col({ w: "fill", gap: 0, radius: "lg", border: { color: "border", w: 1 }, clip: true }, [
        inst("PublicHeader", { State: "Scrolled", Auth: "Guest" }, void 0, { w: "fill" })
      ]),
      row({ w: "fill", gap: 24 }, [
        inst("Tabs", { Variant: "Underline", "Tab 1": "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", "Tab 2": "\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0627\u0644\u0634\u0631\u0648\u0637", "Tab 3": "\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A", "Tab 4": "\u0627\u0644\u0623\u0633\u0626\u0644\u0629" })
      ]),
      inst("Tabs", { Variant: "Pill", "Tab 1": "\u0627\u0644\u0643\u0644", "Tab 2": "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", "Tab 3": "\u062F\u0643\u062A\u0648\u0631\u0627\u0647", "Tab 4": "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633" }),
      inst("Breadcrumb", { "Item 1": "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Item 2": "\u0627\u0644\u0645\u0646\u062D", Current: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131" }),
      inst("Pagination", { Size: "MD", Range: "\u0639\u0631\u0636 1\u201310 \u0645\u0646 1,284 \u0645\u0646\u062D\u0629" }),
      row({ w: "fill", gap: 24, align: "start" }, [
        col({ w: 264, h: 520, radius: "lg", clip: true, border: { color: "border", w: 1 }, overflow: "hidden" }, [inst("Sidebar", { Role: "Student" }, void 0, { w: 264, h: 520 })]),
        col({ w: 280, h: 520, radius: "lg", clip: true, border: { color: "border", w: 1 } }, [inst("Sidebar", { Role: "Admin" }, void 0, { w: 280, h: 520 })]),
        col({ w: "fill", gap: 16, grow: true, h: "hug" }, [
          inst("Topbar", { Role: "Student", Title: "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", Subtitle: "\u0645\u0631\u062D\u0628\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643\u060C \u0633\u0627\u0631\u0629", Action: "" }, void 0, { w: "fill" }),
          inst("Topbar", { Role: "Admin", Title: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D", Subtitle: "12 \u0645\u0646\u062D\u0629 \u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0644\u062A\u0642\u062F\u064A\u0645", Action: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062D\u0629 \u062C\u062F\u064A\u062F\u0629" }, void 0, { w: "fill" }),
          inst("MobileHeader", { Kind: "Menu", Title: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D" }, void 0, { w: 390 }),
          inst("MobileTabBar", {}, void 0, { w: 390 })
        ])
      ])
    ]);
  }
  function tablesBoard() {
    const head = row({ w: "fill", h: 40, ps: 16, pe: 16, gap: 12, bg: "bg-subtle", align: "center", radius: "md" }, [
      box({ w: 18, h: 18, radius: "xs", bg: "surface", border: { color: "border-navy", w: 1.5 } }),
      text("\u0627\u0644\u0645\u0646\u062D\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: "fill", grow: true }),
      text("\u0627\u0644\u062F\u0648\u0644\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: 88 }),
      text("\u0627\u0644\u0645\u0633\u062A\u0648\u0649", { role: "meta", color: "text-2", weight: 600, size: 12, w: 110 }),
      text("\u0627\u0644\u062A\u0645\u0648\u064A\u0644", { role: "meta", color: "text-2", weight: 600, size: 12, w: 80 }),
      text("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", { role: "meta", color: "text-2", weight: 600, size: 12, w: 96 }),
      text("\u0627\u0644\u062D\u0627\u0644\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: 86 }),
      text("\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B", { role: "meta", color: "text-2", weight: 600, size: 12, w: 88 }),
      text("\u0625\u062C\u0631\u0627\u0621\u0627\u062A", { role: "meta", color: "text-2", weight: 600, size: 12, w: 64, align: "end" })
    ]);
    return board("Tables", "Admin table rows: Default / Hover / Selected \xD7 Verified / Pending / Expired \xB7 square corners inside cards", [
      col({ w: "fill", gap: 0, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, clip: true }, [
        head,
        inst("TableRow", { State: "Default", Status: "Verified" }),
        inst("TableRow", { State: "Hover", Status: "Verified", ID: "MAS-1041", Title: "\u0645\u0646\u062D\u0629 DAAD \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627 \u0641\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", Provider: "\u0627\u0644\u0647\u064A\u0626\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0644\u0644\u062A\u0628\u0627\u062F\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", Country: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", Level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", Deadline: "15 \u0641\u0628\u0631\u0627\u064A\u0631 2027", Updated: "\u0623\u0645\u0633\u060C 16:02" }),
        inst("TableRow", { State: "Selected", Status: "Pending", ID: "MAS-1040", Title: "\u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", Provider: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", Country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", Level: "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633\u060C \u0645\u0627\u062C\u0633\u062A\u064A\u0631", Deadline: "10 \u0623\u0628\u0631\u064A\u0644 2027", Updated: "\u0623\u0645\u0633\u060C 09:41" }),
        inst("TableRow", { State: "Default", Status: "Expired", ID: "MAS-1035", Title: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0628\u064A\u0631\u0634\u064A\u0646\u063A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0644\u0644\u0627\u0628\u062A\u0643\u0627\u0631", Provider: "Erasmus Mundus", Country: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627", Level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", Deadline: "30 \u0646\u0648\u0641\u0645\u0628\u0631 2026", Updated: "\u0642\u0628\u0644 8 \u0623\u064A\u0627\u0645" })
      ])
    ]);
  }
  function feedbackBoard() {
    return board("Feedback & states", "Alerts \xB7 Toasts \xB7 Empty states \xB7 Error states \xB7 Loading \u2014 every async surface has all three", [
      row({ w: "fill", gap: 16, align: "start", wrap: true }, [
        col({ w: "fill", gap: 10, grow: true }, [
          inst("Alert", { Tone: "Info", Title: "\u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0645\u0624\u0634\u0631 \u0625\u0631\u0634\u0627\u062F\u064A", Message: "\u062A\u064F\u062D\u0633\u0628 \u0645\u0646 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643\u060C \u0648\u0627\u0644\u0642\u0628\u0648\u0644 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u064A\u0639\u0648\u062F \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629." }),
          inst("Alert", { Tone: "Success", Title: "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0645\u0646\u062D\u0629", Message: "\u0623\u0636\u0641\u0646\u0627\u0647\u0627 \u0625\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0627\u062A \u0648\u0623\u0636\u0641\u0646\u0627 \u062A\u0630\u0643\u064A\u0631\u064B\u0627 \u0628\u0645\u0648\u0639\u062F\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0626\u064A." }),
          inst("Alert", { Tone: "Warning", Title: "\u0628\u0642\u064A 20 \u064A\u0648\u0645\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", Message: "\u0623\u0643\u0645\u0644 \u062E\u0637\u0627\u0628 \u0627\u0644\u062F\u0627\u0641\u0639 \u0648\u062E\u0637\u0627\u0628\u064A \u0627\u0644\u062A\u0648\u0635\u064A\u0629 \u0642\u0628\u0644 4 \u064A\u0646\u0627\u064A\u0631 2027." }),
          inst("Alert", { Tone: "Error", Title: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628", Message: "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644\u0643 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629. \u0644\u0645 \u062A\u0641\u0642\u062F \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A." })
        ]),
        col({ w: 380, gap: 12 }, [
          inst("Toast", { Tone: "Success" }),
          inst("Toast", { Tone: "Info", Title: "\u062A\u062D\u062F\u064A\u062B \u0639\u0644\u0649 \u0645\u0646\u062D\u0629 \u0645\u062D\u0641\u0648\u0638\u0629", Message: "\u062D\u062F\u0651\u062B\u062A \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0645\u0648\u0639\u062F \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0625\u0644\u0649 20 \u064A\u0646\u0627\u064A\u0631 2027." }),
          inst("Toast", { Tone: "Error", Title: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u062D\u0641\u0638", Message: "\u0627\u0644\u062E\u062F\u0645\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0645\u0624\u0642\u062A\u064B\u0627\u060C \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649." })
        ])
      ]),
      row({ w: "fill", gap: 24, align: "start" }, [
        inst("EmptyState", { Tone: "Neutral", Icon: "bookmark", Title: "\u0644\u0645 \u062A\u062D\u0641\u0638 \u0623\u064A \u0645\u0646\u062D\u0629 \u0628\u0639\u062F", Description: "\u0627\u0636\u063A\u0637 \u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u062D\u0641\u0638 \u0639\u0644\u0649 \u0623\u064A \u0645\u0646\u062D\u0629 \u0644\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0648\u062A\u062A\u0627\u0628\u0639 \u0645\u0648\u0639\u062F\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0626\u064A.", Action: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D" }),
        inst("EmptyState", { Tone: "Search", Title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629", Description: "\u062C\u0631\u0651\u0628 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0641\u0644\u0627\u062A\u0631 \u0623\u0648 \u0627\u0644\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u062F\u0648\u0644\u0629 \u0623\u0648 \u062C\u0627\u0645\u0639\u0629 \u0623\u062E\u0631\u0649.", Action: "\u0645\u0633\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631" }),
        inst("EmptyState", { Tone: "Error", Title: "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0646\u062D", Description: "\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u062C\u0644\u0628 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u0644\u0645 \u0646\u0645\u062D\u0648 \u0623\u064A \u0634\u064A\u0621 \u2014 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u0622\u0646.", Action: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629" })
      ]),
      row({ w: "fill", gap: 24, align: "center" }, [
        col({ w: "fill", gap: 10, grow: true }, [inst("ProgressBar", { Tone: "Green", Value: "68" }), inst("ProgressBar", { Tone: "Navy", Value: "42", Label: "\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A" }), inst("ProgressBar", { Tone: "Warning", Value: "24", Label: "\u062A\u0642\u062F\u0651\u0645 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629" })]),
        col({ w: 200, gap: 8, align: "center" }, [
          row({ w: 40, h: 40, radius: "full", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("loader-circle", { size: 20, color: "navy/800" })]),
          text("Loading \u2014 skeleton blocks keep layout stable while data loads", { role: "meta", color: "text-muted", align: "center", size: 12, line: 18 })
        ])
      ])
    ]);
  }
  function dialogsBoard() {
    return board("Modals & overlays", "SM 420 \xB7 MD 560 \xB7 LG 720 \xB7 scrim 40% navy \xB7 close on Esc and scrim click", [
      row({ w: "fill", gap: 24, align: "start", wrap: true }, [
        inst("Modal", { Size: "MD", Title: "\u062A\u0623\u0643\u064A\u062F \u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062D\u0629", Subtitle: "\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631", Primary: "\u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062D\u0629", Secondary: "\u0625\u0644\u063A\u0627\u0621" }),
        col({ w: "fill", gap: 12, grow: true, h: "hug" }, [
          inst("Modal", { Size: "SM", Title: "\u062D\u0630\u0641 \u0627\u0644\u0645\u0646\u062D\u0629\u061F", Subtitle: "\u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0647\u0630\u0627 \u0627\u0644\u0625\u062C\u0631\u0627\u0621", Primary: "\u062D\u0630\u0641 \u0646\u0647\u0627\u0626\u064A\u064B\u0627", Secondary: "\u0625\u0644\u063A\u0627\u0621" }),
          inst("Dropdown", { State: "Open", Label: "\u062A\u0631\u062A\u064A\u0628 \u062D\u0633\u0628", Value: "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0646\u062A\u0627\u0626\u062C" })
        ])
      ])
    ]);
  }
  function dataBoard() {
    return board("Data display", "Stat / KpiCard \xB7 MatchBreakdown \xB7 DocRow \xB7 TimelineItem \xB7 Tip \xB7 Dropdown \xB7 FilterGroup \xB7 Avatar", [
      row({ w: "fill", gap: 16 }, [
        inst("Stat", { Tone: "Default", Trend: "Up", Label: "\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629", Value: "1,284", Note: "\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B: \u0627\u0644\u064A\u0648\u0645" }),
        inst("Stat", { Tone: "Navy", Trend: "None", Label: "\u062A\u0648\u0635\u064A\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639", Value: "38" }),
        inst("Stat", { Tone: "Green", Trend: "Up", Label: "\u0637\u0644\u0627\u0628 \u0646\u0634\u0637\u0648\u0646", Value: "12,400" }),
        inst("Stat", { Tone: "Warning", Trend: "None", Label: "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u062A\u062D\u0642\u0642", Value: "3" })
      ]),
      row({ w: "fill", gap: 16 }, [
        inst("KpiCard", { Tone: "Navy" }),
        inst("KpiCard", { Tone: "Green", Label: "\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629", Value: "1,102", Delta: "+2.8%" }),
        inst("KpiCard", { Tone: "Warning", Label: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642", Value: "38", Delta: "-6", Note: "\u0645\u0646\u0630 \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639" }),
        inst("KpiCard", { Tone: "Neutral", Label: "\u0645\u0646\u062A\u0647\u064A\u0629", Value: "144", Delta: "+12", Note: "\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627" })
      ]),
      row({ w: "fill", gap: 24, align: "start" }, [
        col({ w: "fill", gap: 16, grow: true }, [inst("MatchBreakdown", { Score: "High", Label: "\u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", Value: "96", Note: "\u062A\u062E\u0635\u0635 \u0648\u0645\u0639\u062F\u0644 \u0645\u0637\u0627\u0628\u0642\u0627\u0646 \u0644\u0644\u0634\u0631\u0648\u0637" }), inst("MatchBreakdown", { Score: "Medium", Label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u0644\u063A\u0629", Value: "85", Note: "IELTS 7.0 \u0645\u0642\u0628\u0648\u0644" }), inst("MatchBreakdown", { Score: "Low", Label: "\u062A\u0648\u0627\u0641\u0642 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", Value: "42", Note: "\u062A\u0645\u0648\u064A\u0644 \u062C\u0632\u0626\u064A \u0641\u0642\u0637" })]),
        col({ w: "fill", gap: 10, grow: true }, [inst("DocRow", { State: "Uploaded" }), inst("DocRow", { State: "Required", Name: "\u0643\u0634\u0641 \u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062C\u0627\u0645\u0639\u0629 (Transcript)" }), inst("DocRow", { State: "Missing", Name: "\u062E\u0637\u0627\u0628\u0627 \u062A\u0648\u0635\u064A\u0629 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 (2)" }), inst("DocRow", { State: "Optional", Name: "\u0627\u0644\u0633\u064A\u0631\u0629 \u0627\u0644\u0630\u0627\u062A\u064A\u0629 (CV)" })]),
        col({ w: "fill", gap: 4, grow: true }, [inst("TimelineItem", { State: "Done", Title: "\u0641\u062A\u062D \u0628\u0627\u0628 \u0627\u0644\u062A\u0642\u062F\u064A\u0645", Date: "1 \u064A\u0646\u0627\u064A\u0631 2027" }), inst("TimelineItem", { State: "Current", Title: "\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u062A\u0642\u062F\u064A\u0645", Date: "20 \u064A\u0646\u0627\u064A\u0631 2027", Note: "\u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627" }), inst("TimelineItem", { State: "Upcoming", Title: "\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C", Date: "\u0623\u0628\u0631\u064A\u0644 2027" })])
      ]),
      row({ w: "fill", gap: 24, align: "start" }, [
        col({ w: 260, gap: 12 }, [inst("FilterGroup", { Title: "\u0627\u0644\u062F\u0648\u0644\u0629", Count: "12" })]),
        col({ w: 260, gap: 12 }, [inst("Dropdown", { State: "Closed" })]),
        col({ w: "fill", gap: 12, grow: true }, [inst("Tip", { Title: "\u0647\u0644 \u0645\u0639\u062F\u0644\u0643 \u064A\u0643\u0641\u064A\u061F", Body: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u0645\u0639\u062F\u0644 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u062D\u0629 3.00 \u0645\u0646 4.00\u060C \u0648\u0645\u0639\u062F\u0644\u0643 3.62 \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u062D\u062F." }), inst("ProgressBar", { Tone: "Green", Value: "85", Label: "\u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" })]),
        row({ w: 260, gap: 12, align: "center", wrap: true }, [
          inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" }),
          inst("Avatar", { Size: "MD", Tone: "Navy", Initials: "\u0633\u0627" }),
          inst("Avatar", { Size: "LG", Tone: "Green", Initials: "\u0645\u0623" }),
          inst("Avatar", { Size: "XL", Tone: "Neutral", Initials: "\u0644\u0646" })
        ])
      ])
    ]);
  }
  function designSystemScreens() {
    const pages = [
      { key: "ds-foundations", title: "Foundations \u2014 colours, typography, spacing", eyebrow: "Foundations", subtitle: "\u0627\u0644\u0623\u0633\u0627\u0633 \u0627\u0644\u0628\u0635\u0631\u064A: \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u0627\u0644\u062E\u0637\u0648\u0637 \u0648\u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0648\u0627\u0644\u0632\u0648\u0627\u064A\u0627 \u0648\u0627\u0644\u0638\u0644\u0627\u0644 \u0648\u0627\u0644\u0634\u0628\u0643\u0629.", children: [colorBoard(), typeBoard(), spacingBoard(), radiusBoard(), elevationBoard(), iconBoard(), gridBoard()] },
      { key: "ds-components-1", title: "Core components \u2014 actions & inputs", eyebrow: "Components \xB7 1 of 2", subtitle: "\u0627\u0644\u0623\u0632\u0631\u0627\u0631 \u0648\u0627\u0644\u062D\u0642\u0648\u0644 \u0648\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0648\u0627\u0644\u0634\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A.", children: [buttonsBoard(), inputsBoard(), chipsBoard(), cardsBoard()] },
      { key: "ds-components-2", title: "Patterns \u2014 navigation, data & feedback", eyebrow: "Components \xB7 2 of 2", subtitle: "\u0627\u0644\u062A\u0646\u0642\u0644 \u0648\u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0648\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u062D\u0627\u0644\u0627\u062A \u0627\u0644\u062A\u063A\u0630\u064A\u0629 \u0627\u0644\u0631\u0627\u062C\u0639\u0629.", children: [navigationBoard(), tablesBoard(), dialogsBoard(), feedbackBoard(), dataBoard()] }
    ];
    return pages.map((p) => ({
      key: p.key,
      page: "00",
      title: `Design System \u2014 ${p.title}`,
      width: DS_W,
      build: () => dsPage(p.title, p.eyebrow, p.children, p.subtitle)
    }));
  }

  // src/screens/app-kit.ts
  function authShell(form, opts) {
    var _a;
    return row({ name: "Auth shell", w: W.desktop, h: "hug", bg: "bg", align: "stretch", gap: 0 }, [
      // form side (start)
      col({ name: "Form side", w: "fill", grow: true, h: "hug", ps: 96, pe: 96, pt: 40, pb: 48, gap: 0 }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          inst("LogoBlock", {}, void 0, { name: "Logo" }),
          row({ gap: 8, align: "center" }, [
            text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "meta", color: "text", weight: 600, size: 12, line: 16 }),
            text("\xB7", { role: "meta", color: "text-disabled", size: 12 }),
            text("EN", { role: "meta", color: "text-muted", weight: 500, size: 12, line: 16, script: "en" })
          ])
        ]),
        col({ w: "fill", h: "hug", align: "center", pt: 72, pe: 24, ps: 24 }, [form]),
        spacer(true),
        row({ w: "fill", align: "center", justify: "center", gap: 20, pt: 24 }, [
          text("\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629", { role: "meta", color: "text-muted" }),
          text("\u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645", { role: "meta", color: "text-muted" }),
          text("\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644", { role: "meta", color: "text-muted" })
        ])
      ]),
      // brand panel (end)
      col({ name: "Brand panel", w: 560, h: "hug", bg: "navy/900", pt: 48, pb: 48, ps: 48, pe: 48, gap: 28, justify: "between" }, [
        col({ gap: 16, w: "fill", h: "hug" }, [
          inst("Badge", { Tone: "Solid", Size: "SM", Label: (_a = opts.step) != null ? _a : "\u0645\u0646\u0635\u0629 \u0645\u0633\u0627\u0631", Dot: "true" }),
          text(opts.panelTitle, { role: "display-md", color: "text-on-navy", w: "fill" }),
          text(opts.panelBody, { role: "body-lg", color: "text-on-navy-2", w: "fill" })
        ]),
        col({ gap: 14, w: "fill", h: "hug" }, opts.bullets.map(
          (b) => row({ gap: 10, align: "center", w: "fill" }, [
            row({ w: 24, h: 24, radius: "full", bg: { token: "surface", a: 0.12 }, align: "center", justify: "center" }, [icon("check", { size: 13, color: "green/200", stroke: 2.5 })]),
            text(b, { role: "body", color: "text-on-navy-2", w: "fill", grow: true, size: 15 })
          ])
        )),
        // bottom mini-stats
        row({ w: "fill", gap: 16, pt: 24, border: { color: { token: "surface", a: 0.14 }, w: 1, side: "top" } }, [
          col({ gap: 2, w: "fill", h: "hug" }, [text("1,284", { role: "kpi-sm", color: "text-on-navy", script: "en" }), text("\u0645\u0646\u062D\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", { role: "meta", color: "text-on-navy-3" })]),
          col({ gap: 2, w: "fill", h: "hug" }, [text("38", { role: "kpi-sm", color: "text-on-navy", script: "en" }), text("\u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629", { role: "meta", color: "text-on-navy-3" })]),
          col({ gap: 2, w: "fill", h: "hug" }, [text("12,400", { role: "kpi-sm", color: "text-on-navy", script: "en" }), text("\u0637\u0627\u0644\u0628 \u0645\u0633\u062C\u0651\u0644", { role: "meta", color: "text-on-navy-3" })])
        ])
      ])
    ]);
  }
  function formHeader(title, subtitle, extra) {
    return col({ w: 440, h: "hug", gap: 8, align: "start" }, [
      text(title, { role: "h1", color: "navy/900", w: "fill" }),
      text(subtitle, { role: "body", color: "text-2", w: "fill" }),
      extra != null ? extra : frame({ hidden: true })
    ]);
  }
  function field(label, placeholder, opts = {}) {
    var _a, _b, _c, _d;
    const props = { State: (_a = opts.state) != null ? _a : "Default", Size: (_b = opts.size) != null ? _b : "MD", Label: label, Placeholder: placeholder, Helper: (_c = opts.helper) != null ? _c : "", "Leading icon": opts.leading ? "true" : "false", "Trailing icon": opts.trailing ? "true" : "false", Icon: (_d = opts.icon) != null ? _d : "search" };
    return inst("Input", props, void 0, { w: "fill" });
  }
  function orDivider(label = "\u0623\u0648") {
    return row({ w: "fill", gap: 12, align: "center" }, [
      box({ w: 1, h: 1, growRatio: 1, bg: "border" }),
      text(label, { role: "meta", color: "text-muted" }),
      box({ w: 1, h: 1, growRatio: 1, bg: "border" })
    ]);
  }

  // src/screens/auth.ts
  var PANEL = {
    panelTitle: "\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627",
    panelBody: "\u0645\u0646\u0635\u0629 \u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629\u060C \u0648\u0645\u062A\u0627\u0628\u0639\u0629 \u0641\u0631\u0635\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0645\u0646 \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.",
    bullets: ["\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629 \u064A\u062F\u0648\u064A\u064B\u0627 \u0645\u0646 \u0645\u0635\u0627\u062F\u0631\u0647\u0627 \u0627\u0644\u0631\u0633\u0645\u064A\u0629", "\u062A\u0648\u0635\u064A\u0627\u062A \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0628\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0642\u0628\u0644 \u0623\u0646 \u062A\u0641\u0648\u062A\u0643"]
  };
  var btnPrimary = (label, extra = {}, o) => inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: label, "Leading icon": "false" }, o, { w: "fill", ...extra });
  var btnSecondary = (label, extra = {}) => inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: label, "Trailing icon": "false" }, void 0, { w: "fill", ...extra });
  function loginForm() {
    return col({ w: 440, h: "hug", gap: 20 }, [
      formHeader("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "\u0623\u062F\u062E\u0644 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0644\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A."),
      col({ gap: 10, w: "fill" }, [
        field("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", "name@example.ps", { leading: true, icon: "mail" }),
        field("\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", { trailing: "eye" }),
        row({ w: "fill", align: "center", justify: "between" }, [
          inst("Checkbox", { State: "On", Label: "\u062A\u0630\u0643\u0651\u0631\u0646\u064A" }),
          text("\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F", { role: "label", color: "navy/800", weight: 600 })
        ])
      ]),
      btnPrimary("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", { name: "Submit login" }, { Label: { text: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" } }),
      orDivider("\u0623\u0648"),
      row({ gap: 12, w: "fill" }, [
        row({ w: "fill", h: 44, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", justify: "center", gap: 8, grow: true }, [
          icon("mail", { size: 18, color: "text-2" }),
          text("\u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0628\u0631 Google", { role: "button", color: "text", weight: 500 })
        ]),
        row({ w: "fill", h: 44, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", justify: "center", gap: 8, grow: true }, [
          icon("smartphone", { size: 18, color: "text-2" }),
          text("\u0631\u0645\u0632 \u0639\u0628\u0631 \u0627\u0644\u0647\u0627\u062A\u0641", { role: "button", color: "text", weight: 500 })
        ])
      ]),
      row({ w: "fill", justify: "center", gap: 6, pt: 4 }, [
        text("\u0644\u064A\u0633 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628\u061F", { role: "body-sm", color: "text-2" }),
        text("\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", { role: "label", color: "navy/900", weight: 600 })
      ])
    ]);
  }
  function loginInactive() {
    return col({ w: 440, h: "hug", gap: 20 }, [
      formHeader("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "\u0623\u062F\u062E\u0644 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0644\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A."),
      inst("Alert", { Tone: "Error", Title: "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629", Message: "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u060C \u0623\u0648 \u0623\u0639\u062F \u062A\u0639\u064A\u064A\u0646 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631." }),
      col({ gap: 10, w: "fill" }, [
        field("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", "sara.ibrahim@example.ps", { leading: true, icon: "mail" }),
        field("\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", { state: "Error", trailing: "eye", helper: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629" }),
        row({ w: "fill", align: "center", justify: "between" }, [
          inst("Checkbox", { State: "Off", Label: "\u062A\u0630\u0643\u0651\u0631\u0646\u064A" }),
          text("\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F", { role: "label", color: "navy/800", weight: 600 })
        ])
      ]),
      btnPrimary("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"),
      row({ w: "fill", justify: "center", gap: 6 }, [
        text("\u0644\u064A\u0633 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628\u061F", { role: "body-sm", color: "text-2" }),
        text("\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", { role: "label", color: "navy/900", weight: 600 })
      ])
    ]);
  }
  function registerForm() {
    return col({ w: 440, h: "hug", gap: 20 }, [
      formHeader("\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F", "\u0627\u0628\u062F\u0623 \u0628\u0625\u0646\u0634\u0627\u0621 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0643."),
      col({ gap: 10, w: "fill" }, [
        field("\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644", "\u0633\u0627\u0631\u0629 \u062E\u0644\u064A\u0644 \u0625\u0628\u0631\u0627\u0647\u064A\u0645"),
        field("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", "name@example.ps", { leading: true, icon: "mail" }),
        field("\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)", "+970 5X XXX XXXX", { leading: true, icon: "phone" }),
        field("\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", "8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644", { trailing: "eye" })
      ]),
      // password strength checklist
      row({ w: "fill", gap: 8, wrap: true }, [
        row({ gap: 4, align: "center" }, [icon("circle-check", { size: 14, color: "green/600" }), text("8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644", { role: "meta", color: "green/700", size: 12 })]),
        row({ gap: 4, align: "center" }, [icon("circle-check", { size: 14, color: "green/600" }), text("\u062D\u0631\u0641 \u0648\u0631\u0642\u0645", { role: "meta", color: "green/700", size: 12 })]),
        row({ gap: 4, align: "center" }, [icon("circle", { size: 12, color: "text-disabled" }), text("\u0631\u0645\u0632 \u062E\u0627\u0635 (\u0645\u0648\u0635\u0649 \u0628\u0647)", { role: "meta", color: "text-muted", size: 12 })])
      ]),
      inst("Checkbox", { State: "On", Label: "\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0648\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629" }),
      btnPrimary("\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628"),
      orDivider("\u0623\u0648"),
      row({ w: "fill", h: 44, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", justify: "center", gap: 8 }, [
        icon("mail", { size: 18, color: "text-2" }),
        text("\u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0639\u0628\u0631 Google", { role: "button", color: "text", weight: 500 })
      ]),
      row({ w: "fill", justify: "center", gap: 6 }, [
        text("\u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628 \u0628\u0627\u0644\u0641\u0639\u0644\u061F", { role: "body-sm", color: "text-2" }),
        text("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", { role: "label", color: "navy/900", weight: 600 })
      ])
    ]);
  }
  function recoverForm() {
    return col({ w: 440, h: "hug", gap: 20 }, [
      row({ gap: 6, align: "center" }, [icon("arrow-right", { size: 16, color: "text-2" }), text("\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", { role: "label", color: "text-2", weight: 500 })]),
      col({ w: "fill", h: "hug", gap: 8 }, [
        row({ w: 48, h: 48, radius: "lg", bg: "navy/50", align: "center", justify: "center" }, [icon("key-round", { size: 22, color: "navy/800" })]),
        text("\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", { role: "h1", color: "navy/900", w: "fill" }),
        text("\u0623\u062F\u062E\u0644 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0648\u0633\u0646\u0631\u0633\u0644 \u0625\u0644\u064A\u0643 \u0631\u0627\u0628\u0637\u064B\u0627 \u0644\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631. \u0627\u0644\u0631\u0627\u0628\u0637 \u0635\u0627\u0644\u062D \u0644\u0645\u062F\u0629 30 \u062F\u0642\u064A\u0642\u0629.", { role: "body", color: "text-2", w: "fill" })
      ]),
      col({ gap: 10, w: "fill" }, [
        field("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", "name@example.ps", { leading: true, icon: "mail" })
      ]),
      btnPrimary("\u0625\u0631\u0633\u0627\u0644 \u0631\u0627\u0628\u0637 \u0627\u0644\u0627\u0633\u062A\u0639\u0627\u062F\u0629"),
      inst("Alert", { Tone: "Info", Title: "", Message: "\u0644\u0623\u0633\u0628\u0627\u0628 \u0623\u0645\u0646\u064A\u0629\u060C \u0644\u0627 \u0646\u0643\u0634\u0641 \u0645\u0627 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0627\u0644\u0628\u0631\u064A\u062F \u0645\u0633\u062C\u0651\u0644\u064B\u0627 \u0644\u062F\u064A\u0646\u0627. \u0633\u062A\u0635\u0644 \u0631\u0633\u0627\u0644\u0629 \u0641\u0642\u0637 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0627\u0644\u062D\u0633\u0627\u0628 \u0645\u0648\u062C\u0648\u062F\u064B\u0627." })
    ]);
  }
  function recoverSentForm() {
    return col({ w: 440, h: "hug", gap: 20 }, [
      col({ w: "fill", h: "hug", gap: 10, align: "center", pt: 16 }, [
        row({ w: 56, h: 56, radius: "full", bg: "green/50", align: "center", justify: "center" }, [icon("mail-check", { size: 26, color: "green/700" })]),
        text("\u062A\u062D\u0642\u0642 \u0645\u0646 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", { role: "h2", color: "navy/900", align: "center", w: "fill" }),
        text("\u0623\u0631\u0633\u0644\u0646\u0627 \u0631\u0627\u0628\u0637 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0639\u064A\u064A\u0646 \u0625\u0644\u0649 sara.ibrahim@example.ps. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0648\u0627\u0631\u062F \u0623\u0648 \u0645\u062C\u0644\u062F \u0627\u0644\u0628\u0631\u064A\u062F \u063A\u064A\u0631 \u0627\u0644\u0645\u0631\u063A\u0648\u0628 \u0641\u064A\u0647.", { role: "body", color: "text-2", align: "center", w: "fill" })
      ]),
      inst("Alert", { Tone: "Success", Title: "\u0623\u064F\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0628\u0646\u062C\u0627\u062D", Message: "\u0627\u0644\u0631\u0627\u0628\u0637 \u0635\u0627\u0644\u062D \u0644\u0645\u062F\u0629 30 \u062F\u0642\u064A\u0642\u0629 \u0648\u0644\u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u0642\u0637." }),
      btnSecondary("\u0625\u0639\u0627\u062F\u0629 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0627\u0628\u0637"),
      row({ w: "fill", justify: "center" }, [text("\u0627\u0633\u062A\u062E\u062F\u0645 \u0628\u0631\u064A\u062F\u064B\u0627 \u0622\u062E\u0631\u064B\u0627", { role: "label", color: "navy/800", weight: 600 })])
    ]);
  }
  function verifyEmailForm() {
    const codeBox = (d, filled = true) => row({ w: 52, h: 60, radius: "md", bg: filled ? "surface" : "surface-2", border: { color: filled ? "border-navy" : "border-strong", w: 1 }, align: "center", justify: "center" }, [
      text(d, { role: "h3", color: "navy/900", script: "en", size: 22, line: 28, weight: 600 })
    ]);
    return col({ w: 440, h: "hug", gap: 20 }, [
      col({ w: "fill", h: "hug", gap: 10, align: "center", pt: 8 }, [
        row({ w: 56, h: 56, radius: "full", bg: "navy/50", align: "center", justify: "center" }, [icon("shield-check", { size: 26, color: "navy/800" })]),
        text("\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", { role: "h1", color: "navy/900", align: "center", w: "fill" }),
        text("\u0623\u062F\u062E\u0644 \u0627\u0644\u0631\u0645\u0632 \u0627\u0644\u0645\u0643\u0648\u0651\u0646 \u0645\u0646 6 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0630\u064A \u0623\u0631\u0633\u0644\u0646\u0627\u0647 \u0625\u0644\u0649 sara.ibrahim@example.ps", { role: "body", color: "text-2", align: "center", w: "fill" })
      ]),
      row({ w: "fill", gap: 10, align: "center", justify: "center" }, [codeBox("4"), codeBox("9"), codeBox("2"), codeBox("1"), codeBox("7"), row({ w: 52, h: 60, radius: "md", bg: "surface", border: { color: "focus", w: 2 }, align: "center", justify: "center" }, [box({ w: 2, h: 22, bg: "navy/900" })])]),
      row({ w: "fill", align: "center", justify: "center", gap: 6 }, [
        text("\u0644\u0645 \u064A\u0635\u0644\u0643 \u0627\u0644\u0631\u0645\u0632\u061F", { role: "body-sm", color: "text-2" }),
        text("\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u062E\u0644\u0627\u0644 00:42", { role: "label", color: "text-muted", weight: 500 })
      ]),
      btnPrimary("\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0628\u0631\u064A\u062F \u0648\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629"),
      inst("Alert", { Tone: "Info", Title: "", Message: "\u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u0648\u0627\u0631\u062F \u0648\u0645\u062C\u0644\u062F \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u063A\u064A\u0631 \u0627\u0644\u0645\u0631\u063A\u0648\u0628 \u0641\u064A\u0647\u0627. \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u0631\u0645\u0632 10 \u062F\u0642\u0627\u0626\u0642." })
    ]);
  }
  function authScreens() {
    const mk = (key, title, form, panel = PANEL) => ({
      key,
      page: "02",
      title,
      width: W.desktop,
      build: () => authShell(form, panel)
    });
    return [
      mk("auth-login", "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u2014 Login", loginForm()),
      mk("auth-login-error", "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u2014 \u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629 (Error state)", loginInactive()),
      mk("auth-register", "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u2014 Registration", registerForm()),
      mk("auth-recover", "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u2014 Password recovery", recoverForm()),
      mk("auth-recover-sent", "\u0625\u0631\u0633\u0627\u0644 \u0631\u0627\u0628\u0637 \u0627\u0644\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u2014 Confirmation", recoverSentForm()),
      mk("auth-verify-email", "\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u2014 Email verification", verifyEmailForm())
    ];
  }

  // src/screens/onboarding.ts
  var STEPS = [
    { n: "01", t: "\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629", d: "\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0648\u0627\u0635\u0644" },
    { n: "02", t: "\u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", d: "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629" },
    { n: "03", t: "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635", d: "\u0645\u0624\u0633\u0633\u062A\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629" },
    { n: "04", t: "\u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A", d: "\u0627\u0644\u0623\u062F\u0627\u0621 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" },
    { n: "05", t: "\u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0644\u063A\u0627\u062A", d: "\u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A" },
    { n: "06", t: "\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0643\u0641\u0627\u0621\u0627\u062A", d: "\u0645\u0627 \u062A\u062A\u0642\u0646\u0647" },
    { n: "07", t: "\u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629", d: "\u0623\u064A\u0646 \u062A\u0631\u064A\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u0629" },
    { n: "08", t: "\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u0641\u0636\u0644\u0629", d: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647\u2026" },
    { n: "09", t: "\u062A\u0641\u0636\u064A\u0644\u0627\u062A \u0627\u0644\u062A\u0645\u0648\u064A\u0644", d: "\u0643\u0644\u064A\u060C \u062C\u0632\u0626\u064A\u2026" },
    { n: "10", t: "\u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645\u0627\u062A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", d: "\u0645\u062C\u0627\u0644\u0627\u062A\u0643" }
  ];
  var TOTAL = STEPS.length;
  function onboardingShell(stepIndex, opts) {
    const step = STEPS[stepIndex];
    const pct = Math.round((stepIndex + 1) / TOTAL * 100);
    return col({ name: `Onboarding / ${step.n} ${step.t}`, w: W.desktop, h: "hug", bg: "bg" }, [
      // top bar
      row({ w: "fill", h: 72, bg: "surface", ps: 48, pe: 48, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        inst("LogoBlock"),
        row({ gap: 20, align: "center" }, [
          row({ gap: 8, align: "center", w: 280 }, [
            text(`\u0627\u0644\u062E\u0637\u0648\u0629 ${step.n} \u0645\u0646 ${TOTAL}`, { role: "label", color: "text-2", weight: 500, script: "ar" }),
            box({ w: 1, h: 1, growRatio: 1, bg: "border" }),
            box({ w: 1, h: 1, growRatio: pct, bg: "green/600" })
          ]),
          text(`${pct}%`, { role: "label", color: "navy/900", weight: 600, script: "en" })
        ]),
        row({ gap: 8, align: "center" }, [
          icon("circle-help", { size: 18, color: "text-muted" }),
          text("\u062A\u062D\u062A\u0627\u062C \u0645\u0633\u0627\u0639\u062F\u0629\u061F", { role: "label", color: "text-2", weight: 500 })
        ])
      ]),
      // main content
      row({ w: "fill", h: "hug", ps: 48, pe: 48, pt: 32, pb: 48, gap: 32, align: "start" }, [
        // step rail (start)
        col({ name: "Step rail", w: 280, h: "hug", p: 20, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 2 }, [
          text("\u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", { role: "overline", color: "text-muted", size: 11 }),
          ...STEPS.map((s, i) => railRow(s, i, stepIndex))
        ]),
        // form card
        col({ name: "Form card", w: "fill", grow: true, h: "hug", p: 32, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 24 }, [
          col({ gap: 6, w: "fill" }, [
            row({ gap: 8, align: "center" }, [
              inst("Badge", { Tone: opts.error ? "Rejected" : "Navy", Size: "SM", Label: `\u0627\u0644\u062E\u0637\u0648\u0629 ${step.n}`, Dot: "false" }),
              text(step.d, { role: "meta", color: "text-muted" })
            ]),
            text(opts.title, { role: "h2", color: "navy/900", w: "fill" }),
            text(opts.subtitle, { role: "body", color: "text-2", w: "fill" })
          ]),
          ...opts.body,
          // footer nav
          row({ w: "fill", gap: 12, align: "center", justify: "between", pt: 8, border: { color: "border", w: 1, side: "top" } }, [
            opts.secondary ? inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: opts.secondary, "Trailing icon": "false" }) : inst("Button", { Variant: "Ghost", Size: "MD", State: "Default", Label: "\u062D\u0641\u0638 \u0648\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0644\u0627\u062D\u0642\u064B\u0627", "Trailing icon": "false" }),
            row({ gap: 10, align: "center" }, [
              opts.hint ? text(opts.hint, { role: "meta", color: "text-muted" }) : frame({ hidden: true }),
              inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: opts.primary, "Trailing icon": "true" })
            ])
          ])
        ]),
        // guidance panel (end)
        col({ name: "Guidance", w: 260, h: "hug", gap: 16 }, [
          ...opts.side,
          inst("Tip", { Title: "\u0644\u0645\u0627\u0630\u0627 \u0646\u0633\u0623\u0644\u061F", Body: "\u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0647\u0630\u0647 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0641\u0642\u0637 \u0644\u0645\u0637\u0627\u0628\u0642\u0629 \u0645\u0644\u0641\u0643 \u0645\u0639 \u0634\u0631\u0648\u0637 \u0627\u0644\u0645\u0646\u062D\u060C \u0648\u064A\u0645\u0643\u0646\u0643 \u062A\u0639\u062F\u064A\u0644\u0647\u0627 \u0641\u064A \u0623\u064A \u0648\u0642\u062A \u0645\u0646 \u0635\u0641\u062D\u0629 \u0645\u0644\u0641\u0643." })
        ])
      ])
    ]);
  }
  function railRow(s, i, current) {
    const done = i < current, cur = i === current;
    return row({ w: "fill", h: 44, ps: 10, pe: 10, radius: "md", bg: cur ? "navy/50" : void 0, gap: 10, align: "center" }, [
      row({ w: 24, h: 24, radius: "full", bg: done ? "green/600" : cur ? "navy/900" : "bg-subtle", align: "center", justify: "center" }, [
        done ? icon("check", { size: 12, color: "text-on-navy", stroke: 2.5 }) : text(s.n, { role: "meta", color: cur ? "text-on-navy" : "text-muted", weight: 600, size: 11, line: 14, script: "en" })
      ]),
      col({ gap: 0, w: "fill", grow: true }, [
        text(s.t, { role: "label", color: cur ? "navy/900" : done ? "text-2" : "text-muted", weight: cur ? 600 : 500, size: 13, line: 18, truncate: true })
      ])
    ]);
  }
  var twoCol = (a, b) => row({ w: "fill", gap: 16, align: "start" }, [col({ w: "fill", grow: true, gap: 16 }, [a]), col({ w: "fill", grow: true, gap: 16 }, [b])]);
  function step1() {
    return onboardingShell(0, {
      title: "\u0623\u062E\u0628\u0631\u0646\u0627 \u0645\u0646 \u0623\u0646\u062A",
      subtitle: "\u0647\u0630\u0647 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0648\u0644\u0627 \u062A\u0638\u0647\u0631 \u0644\u0623\u064A \u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629.",
      body: [
        twoCol(field("\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644", "\u0633\u0627\u0631\u0629"), field("\u0627\u0633\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629", "\u0625\u0628\u0631\u0627\u0647\u064A\u0645")),
        twoCol(field("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", "sara.ibrahim@example.ps", { leading: true, icon: "mail" }), field("\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)", "+970 5X XXX XXXX", { leading: true, icon: "phone" })),
        twoCol(
          inst("SelectField", { State: "Default", Label: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629", Value: "\u0646\u0627\u0628\u0644\u0633" }),
          inst("SelectField", { State: "Default", Label: "\u0627\u0644\u062F\u0648\u0644\u0629", Helper: "", Value: "\u0641\u0644\u0633\u0637\u064A\u0646" })
        ),
        inst("Checkbox", { State: "On", Label: "\u0623\u0631\u063A\u0628 \u0641\u064A \u062A\u0644\u0642\u064A \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0645\u0644\u0641\u064A \u0639\u0628\u0631 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A" })
      ],
      side: [
        col({ w: "fill", gap: 10, p: 16, radius: "lg", bg: "navy/50", h: "hug" }, [
          row({ gap: 8, align: "center" }, [icon("lock", { size: 16, color: "navy/800" }), text("\u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0645\u062D\u0645\u064A\u0629", { role: "label", color: "navy/900", weight: 600 })]),
          text("\u0644\u0627 \u0646\u0634\u0627\u0631\u0643 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0645\u0639 \u0623\u064A \u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629. \u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u0637\u0627\u0628\u0642\u0629 \u062F\u0627\u062E\u0644\u064A\u064B\u0627 \u0641\u0642\u0637.", { role: "body-sm", color: "text-2" })
        ]),
        col({ w: "fill", gap: 10, p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, h: "hug" }, [
          text("\u064A\u0633\u062A\u063A\u0631\u0642 \u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641", { role: "meta", color: "text-muted" }),
          text("5 \u062F\u0642\u0627\u0626\u0642 \u062A\u0642\u0631\u064A\u0628\u064B\u0627", { role: "h3", color: "navy/900" }),
          text("\u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u062D\u0641\u0638 \u0648\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0641\u064A \u0623\u064A \u0648\u0642\u062A.", { role: "body-sm", color: "text-2" })
        ])
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"
    });
  }
  function step2() {
    const opt = (label, on) => row({ w: "fill", h: 64, ps: 16, pe: 16, radius: "md", bg: on ? "navy/50" : "surface", border: { color: on ? "navy/900" : "border-strong", w: on ? 2 : 1 }, gap: 12, align: "center" }, [
      row({ w: 20, h: 20, radius: "full", bg: "surface", border: { color: on ? "navy/900" : "border-navy", w: on ? 6 : 1.5 }, align: "center", justify: "center" }, []),
      col({ gap: 1, w: "fill", grow: true }, [
        text(label, { role: "label", color: "navy/900", weight: 600 }),
        text("\u0623\u0643\u0645\u0644\u062A \u0623\u0648 \u0639\u0644\u0649 \u0648\u0634\u0643 \u0625\u0643\u0645\u0627\u0644 \u0647\u0630\u0647 \u0627\u0644\u0645\u0631\u062D\u0644\u0629", { role: "meta", color: "text-muted", size: 12 })
      ])
    ]);
    return onboardingShell(1, {
      title: "\u0623\u064A\u0646 \u0623\u0646\u062A \u0641\u064A \u0645\u0633\u064A\u0631\u062A\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629\u061F",
      subtitle: "\u062D\u062F\u0651\u062F \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0648\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062A\u062E\u0631\u062C \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629.",
      body: [
        col({ gap: 8, w: "fill" }, [
          text("\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629", { role: "label", color: "text", weight: 500 }),
          row({ w: "fill", gap: 12 }, [opt("\u0637\u0627\u0644\u0628/\u0629 \u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633", true), opt("\u0645\u062A\u062E\u0631\u062C/\u0629 \u062D\u062F\u064A\u062B\u064B\u0627", false), opt("\u0637\u0627\u0644\u0628/\u0629 \u0645\u0627\u062C\u0633\u062A\u064A\u0631", false)])
        ]),
        twoCol(
          field("\u0633\u0646\u0629 \u0627\u0644\u062A\u062E\u0631\u062C \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629", "2026"),
          inst("SelectField", { State: "Default", Label: "\u0646\u0648\u0639 \u0627\u0644\u0645\u0624\u0633\u0633\u0629", Value: "\u062C\u0627\u0645\u0639\u0629 \u062D\u0643\u0648\u0645\u064A\u0629" })
        ),
        inst("Alert", { Tone: "Info", Title: "\u0644\u0645\u0627\u0630\u0627 \u0646\u0633\u0623\u0644 \u0639\u0646 \u0627\u0644\u0645\u0631\u062D\u0644\u0629\u061F", Message: "\u0628\u0639\u0636 \u0627\u0644\u0645\u0646\u062D \u0645\u062A\u0627\u062D\u0629 \u0641\u0642\u0637 \u0644\u062E\u0631\u064A\u062C\u064A \u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0627\u0644\u062C\u062F\u062F\u060C \u0648\u0623\u062E\u0631\u0649 \u062A\u062A\u0637\u0644\u0628 \u0633\u0646\u0648\u0627\u062A \u062E\u0628\u0631\u0629. \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u062A\u0633\u0627\u0639\u062F\u0646\u0627 \u0641\u064A \u062A\u0631\u0634\u064A\u062D \u0627\u0644\u0641\u0631\u0635 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629." })
      ],
      side: [
        col({ w: "fill", gap: 8, p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, h: "hug" }, [
          text("\u0627\u0644\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062A\u0627\u0644\u064A\u0629", { role: "label", color: "navy/900", weight: 600 }),
          ...["\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635", "\u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", "\u0627\u0644\u0644\u063A\u0627\u062A \u0648\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A"].map((t) => row({ gap: 8, align: "center" }, [icon("chevron-left", { size: 14, color: "text-muted" }), text(t, { role: "body-sm", color: "text-2" })]))
        ])
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step3() {
    return onboardingShell(2, {
      title: "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635",
      subtitle: "\u0623\u0636\u0641 \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0627\u0644\u062A\u064A \u062A\u062F\u0631\u0633 \u0623\u0648 \u062A\u062E\u0631\u062C\u062A \u0645\u0646\u0647\u0627 \u0648\u062A\u062E\u0635\u0635\u0643 \u0627\u0644\u0631\u0626\u064A\u0633\u064A.",
      body: [
        col({ gap: 10, w: "fill" }, [
          field("\u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629", "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0646\u062C\u0627\u062D \u0627\u0644\u0648\u0637\u0646\u064A\u0629", { leading: true, icon: "building", state: "Filled" }),
          row({ gap: 6, align: "center", w: "fill" }, [icon("info", { size: 14, color: "text-muted" }), text("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0643\u0645\u0627 \u0647\u0648 \u0641\u064A \u0627\u0644\u0634\u0647\u0627\u062F\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629.", { role: "meta", color: "text-muted" })])
        ]),
        twoCol(
          inst("SelectField", { State: "Default", Label: "\u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0631\u0626\u064A\u0633\u064A", Value: "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628" }),
          inst("SelectField", { State: "Default", Label: "\u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0641\u0631\u0639\u064A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)", Value: "\u0627\u062E\u062A\u0631 \u062A\u062E\u0635\u0635\u064B\u0627 \u0641\u0631\u0639\u064A\u064B\u0627" })
        ),
        inst("SelectField", { State: "Default", Label: "\u0627\u0644\u0643\u0644\u064A\u0629", Value: "\u0643\u0644\u064A\u0629 \u0627\u0644\u0647\u0646\u062F\u0633\u0629 \u0648\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A" }),
        inst("Alert", { Tone: "Warning", Title: "\u062A\u062E\u0635\u0635\u0643 \u063A\u064A\u0631 \u0645\u062F\u0631\u062C\u061F", Message: "\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0623\u0642\u0631\u0628\u060C \u062B\u0645 \u0623\u0636\u0641 \u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u062F\u0642\u064A\u0642 \u0641\u064A \u062E\u0637\u0648\u0629 \u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645\u0627\u062A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629." })
      ],
      side: [
        inst("Tip", { Title: "\u0644\u0645\u0627\u0630\u0627 \u0627\u0644\u062A\u062E\u0635\u0635 \u0645\u0647\u0645\u061F", Body: "\u0623\u063A\u0644\u0628 \u0627\u0644\u0645\u0646\u062D \u062A\u062D\u062F\u062F \u062A\u062E\u0635\u0635\u0627\u062A \u0645\u0642\u0628\u0648\u0644\u0629. \u0646\u0637\u0627\u0628\u0642 \u0627\u0633\u0645 \u062A\u062E\u0635\u0635\u0643 \u0645\u0639 \u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u0645\u0627\u0646\u062D\u0629 \u0628\u0645\u0627 \u0641\u064A \u0630\u0644\u0643 \u0627\u0644\u062A\u0633\u0645\u064A\u0627\u062A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629." })
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step4() {
    return onboardingShell(3, {
      title: "\u0645\u0639\u062F\u0644\u0643 \u0648\u0633\u0627\u0639\u0627\u062A\u0643 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629",
      subtitle: "\u0623\u062F\u062E\u0644 \u0627\u0644\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A \u0648\u0639\u062F\u062F \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0627\u0644\u062A\u064A \u0623\u0646\u062C\u0632\u062A\u0647\u0627.",
      body: [
        row({ w: "fill", gap: 16, align: "start" }, [
          col({ w: "fill", grow: true, gap: 16 }, [
            field("\u0627\u0644\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A (GPA)", "3.62", { state: "Success", trailing: "chevron-down" }),
            row({ w: "fill", gap: 8, align: "center" }, [icon("circle-check", { size: 14, color: "green/600" }), text("\u0645\u0639\u062F\u0644\u0643 \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0640 84% \u0645\u0646 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062A\u0627\u062D\u0629.", { role: "meta", color: "green/700" })])
          ]),
          col({ w: 160, gap: 16, h: "hug" }, [
            inst("SelectField", { State: "Default", Label: "\u0627\u0644\u0633\u0644\u0645", Value: "4.00" })
          ])
        ]),
        row({ w: "fill", gap: 16, align: "start" }, [
          col({ w: "fill", grow: true, gap: 16 }, [
            field("\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0627\u0644\u0645\u0646\u062C\u0632\u0629", "132", {}),
            row({ w: "fill", gap: 8, align: "center" }, [icon("info", { size: 14, color: "text-muted" }), text("\u0645\u0646 \u0623\u0635\u0644 132 \u0633\u0627\u0639\u0629 \u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633.", { role: "meta", color: "text-muted" })])
          ]),
          col({ w: 160, gap: 16, h: "hug" }, [
            inst("SelectField", { State: "Default", Label: "\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629", Value: "132" })
          ])
        ]),
        // error example block
        col({ gap: 10, w: "fill", p: 16, radius: "md", bg: "error/50", border: { color: "error/border", w: 1 } }, [
          row({ gap: 8, align: "center" }, [icon("circle-alert", { size: 16, color: "error/700" }), text("\u0645\u062B\u0627\u0644 \u0639\u0644\u0649 \u062D\u0627\u0644\u0629 \u062E\u0637\u0623 \u2014 \u0627\u0644\u0645\u0639\u062F\u0644 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0633\u0644\u0645", { role: "label", color: "error/700", weight: 600 })]),
          row({ w: 280 }, [field("\u0627\u0644\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A (GPA)", "4.50", { state: "Error", helper: "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0627\u0644\u0645\u0639\u062F\u0644 \u0628\u064A\u0646 0 \u0648 4.00" })])
        ])
      ],
      side: [
        col({ w: "fill", gap: 8, p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, h: "hug" }, [
          text("\u0623\u062B\u0631 \u0645\u0639\u062F\u0644\u0643 \u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0641\u0642", { role: "label", color: "navy/900", weight: 600 }),
          inst("MatchBreakdown", { Score: "High", Label: "\u0645\u0639\u062F\u0644 3.62 / 4.00", Value: "90", Note: "\u0623\u0639\u0644\u0649 \u0645\u0646 \u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0645\u062A\u0642\u062F\u0645\u064A\u0646" })
        ])
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0644\u063A\u0627\u062A",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step5() {
    return onboardingShell(4, {
      title: "\u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0644\u063A\u0627\u062A",
      subtitle: "\u0623\u0636\u0641 \u0627\u0644\u0644\u063A\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u062A\u0642\u0646\u0647\u0627 \u0648\u0645\u0633\u062A\u0648\u0627\u0643 \u0641\u064A \u0643\u0644 \u0645\u0646\u0647\u0627\u060C \u0648\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0625\u0646 \u0648\u062C\u062F\u062A.",
      body: [
        col({ w: "fill", gap: 12, p: 16, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 } }, [
          row({ w: "fill", gap: 12, align: "center" }, [
            row({ w: 40, h: 40, radius: "md", bg: "navy/50", align: "center", justify: "center" }, [icon("languages", { size: 20, color: "navy/800" })]),
            col({ gap: 0, w: "fill", grow: true }, [text("\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629", { role: "label", color: "navy/900", weight: 600 }), text("\u0627\u062E\u062A\u0628\u0627\u0631 IELTS \xB7 7.0", { role: "meta", color: "text-muted" })]),
            row({ w: "hug", h: 32, ps: 10, pe: 10, radius: "sm", bg: "green/50", gap: 4, align: "center" }, [icon("circle-check", { size: 14, color: "green/700" }), text("C1", { role: "label-sm", color: "green/700", weight: 600, script: "en" })]),
            icon("trash-2", { size: 16, color: "text-muted" })
          ]),
          box({ w: "fill", h: 1, bg: "border" }),
          row({ w: "fill", gap: 12, align: "center" }, [
            row({ w: 40, h: 40, radius: "md", bg: "bg", align: "center", justify: "center" }, [icon("globe", { size: 20, color: "text-2" })]),
            col({ gap: 0, w: "fill", grow: true }, [text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "label", color: "navy/900", weight: 600 }), text("\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0645", { role: "meta", color: "text-muted" })]),
            row({ w: "hug", h: 32, ps: 10, pe: 10, radius: "sm", bg: "bg-subtle", gap: 4, align: "center" }, [text("C2", { role: "label-sm", color: "text-2", weight: 600, script: "en" })]),
            icon("trash-2", { size: 16, color: "text-muted" })
          ])
        ]),
        row({ gap: 8, align: "center" }, [icon("plus", { size: 16, color: "navy/800" }), text("\u0625\u0636\u0627\u0641\u0629 \u0644\u063A\u0629 \u0623\u062E\u0631\u0649", { role: "label", color: "navy/800", weight: 600 })]),
        twoCol(
          inst("SelectField", { State: "Default", Label: "\u0623\u0636\u0641 \u0644\u063A\u0629", Value: "\u0627\u0644\u062A\u0631\u0643\u064A\u0629" }),
          inst("SelectField", { State: "Default", Label: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649", Value: "B1 \xB7 \u0645\u062A\u0648\u0633\u0637" })
        ),
        twoCol(field("\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)", "IELTS 7.0"), field("\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)", "\u0633\u0628\u062A\u0645\u0628\u0631 2026"))
      ],
      side: [
        inst("Tip", { Title: "\u0623\u064A \u0627\u062E\u062A\u0628\u0627\u0631 \u0623\u0642\u0628\u0644\u061F", Body: "\u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u0634\u0631\u0648\u0637: \u0628\u0639\u0636 \u0627\u0644\u0645\u0646\u062D \u062A\u0642\u0628\u0644 IELTS\u060C \u0648\u0623\u062E\u0631\u0649 TOEFL \u0623\u0648 Duolingo. \u0633\u0646\u0648\u0636\u062D \u0627\u0644\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0646\u0627\u0642\u0635\u0629 \u0644\u0643\u0644 \u0645\u0646\u062D\u0629." })
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0643\u0641\u0627\u0621\u0627\u062A",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step6() {
    const chip = (label, on = false) => inst("Chip", { State: on ? "Selected" : "Default", Label: label, Trailing: on ? "true" : "false" });
    return onboardingShell(5, {
      title: "\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0643\u0641\u0627\u0621\u0627\u062A",
      subtitle: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0645\u062A\u0644\u0643\u0647\u0627 \u2014 \u062A\u0633\u0627\u0639\u062F\u0646\u0627 \u0641\u064A \u0625\u0628\u0631\u0627\u0632 \u062A\u0648\u0627\u0641\u0642\u0643 \u0645\u0639 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0628\u062D\u062B\u064A\u0629 \u0648\u0627\u0644\u0645\u0647\u0646\u064A\u0629.",
      body: [
        col({ gap: 10, w: "fill" }, [
          text("\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0642\u0646\u064A\u0629", { role: "label", color: "text", weight: 500 }),
          row({ gap: 8, wrap: true, w: "fill" }, [chip("Python", true), chip("\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", true), chip("SQL"), chip("\u062A\u0639\u0644\u0651\u0645 \u0627\u0644\u0622\u0644\u0629", true), chip("Figma"), chip("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639"), chip("\u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u062A\u0642\u0646\u064A\u0629"), chip("\u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A")])
        ]),
        col({ gap: 10, w: "fill" }, [
          text("\u0623\u0636\u0641 \u0645\u0647\u0627\u0631\u0629 \u0623\u062E\u0631\u0649", { role: "label", color: "text", weight: 500 }),
          row({ w: "fill", gap: 10, align: "center" }, [inst("Input", { State: "Default", Size: "MD", Label: "", Placeholder: "\u0645\u062B\u0627\u0644: \u062A\u062D\u0644\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 R" }, void 0, { w: "fill", grow: true }), inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0625\u0636\u0627\u0641\u0629", "Leading icon": "true" })])
        ]),
        inst("Alert", { Tone: "Success", Title: "\u0645\u0647\u0627\u0631\u0627\u062A\u0643 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629 (3)", Message: "Python \xB7 \u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \xB7 \u062A\u0639\u0644\u0651\u0645 \u0627\u0644\u0622\u0644\u0629 \u2014 \u0633\u062A\u0638\u0647\u0631 \u0641\u064A \u0642\u0633\u0645 \u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0628\u0645\u0644\u0641\u0643." })
      ],
      side: [
        col({ w: "fill", gap: 8, p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, h: "hug" }, [
          text("\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0643\u062B\u0631 \u0637\u0644\u0628\u064B\u0627", { role: "label", color: "navy/900", weight: 600 }),
          ...["Python", "\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", "\u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"].map((s) => row({ w: "fill", gap: 8, align: "center" }, [icon("trending-up", { size: 14, color: "green/600" }), text(s, { role: "body-sm", color: "text-2" })]))
        ])
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step7() {
    const country = (c, on = false) => row({ w: 200, h: 48, ps: 12, pe: 12, radius: "md", bg: on ? "navy/50" : "surface", border: { color: on ? "navy/900" : "border-strong", w: on ? 2 : 1 }, gap: 10, align: "center" }, [
      row({ w: 28, h: 20, radius: "xs", bg: "bg-subtle", align: "center", justify: "center" }, [text(c.code, { role: "meta", color: "text-2", weight: 600, size: 10, line: 12, script: "en" })]),
      text(c.name, { role: "label", color: "navy/900", weight: on ? 600 : 500, w: "fill", grow: true }),
      on ? icon("check", { size: 16, color: "navy/900", stroke: 2.5 }) : frame({ hidden: true, w: 0, h: 0 })
    ]);
    const picked = ["TR", "DE", "NL", "FI", "GB"];
    return onboardingShell(6, {
      title: "\u0623\u064A\u0646 \u062A\u0631\u064A\u062F \u0623\u0646 \u062A\u062F\u0631\u0633\u061F",
      subtitle: "\u0627\u062E\u062A\u0631 \u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u062A\u064A \u062A\u0647\u0645\u0643 \u2014 \u064A\u0645\u0643\u0646\u0643 \u0627\u062E\u062A\u064A\u0627\u0631 \u0623\u0643\u062B\u0631 \u0645\u0646 \u062F\u0648\u0644\u0629 \u0648\u0633\u0646\u064F\u0638\u0647\u0631 \u062A\u0631\u062A\u064A\u0628\u0647\u0627 \u062D\u0633\u0628 \u0627\u0644\u062A\u0648\u0627\u0641\u0642.",
      body: [
        row({ w: "fill", gap: 10, align: "center" }, [
          inst("Input", { State: "Default", Size: "MD", Label: "", Placeholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u062F\u0648\u0644\u0629\u2026", "Leading icon": "true", Icon: "search" }, void 0, { w: "fill", grow: true }),
          inst("Badge", { Tone: "Navy", Size: "MD", Label: "5 \u0645\u062E\u062A\u0627\u0631\u0629", Dot: "false" })
        ]),
        row({ w: "fill", gap: 10, wrap: true }, COUNTRIES.slice(0, 12).map((c) => country(c, picked.includes(c.code)))),
        row({ w: "fill", gap: 10, align: "center", justify: "between", pt: 4 }, [
          text("\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u062F\u0648\u0644 (18)", { role: "label", color: "navy/800", weight: 600 }),
          text("\u062A\u0631\u0643\u064A\u0627 \xB7 \u0623\u0644\u0645\u0627\u0646\u064A\u0627 \xB7 \u0647\u0648\u0644\u0646\u062F\u0627 \xB7 \u0641\u0646\u0644\u0646\u062F\u0627 \xB7 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629", { role: "meta", color: "text-muted" })
        ])
      ],
      side: [
        inst("Tip", { Title: "\u0644\u0627 \u062A\u0642\u0644\u0642 \u0645\u0646 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631", Body: "\u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u062A\u0631\u0641\u0639 \u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u0644\u0627 \u062A\u0633\u062A\u0628\u0639\u062F \u0641\u0631\u0635\u064B\u0627 \u0623\u062E\u0631\u0649. \u0645\u0627 \u0632\u0644\u062A \u062A\u0631\u0649 \u0643\u0644 \u0627\u0644\u0645\u0646\u062D \u0641\u064A \u0627\u0644\u0645\u0633\u062A\u0643\u0634\u0641." })
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u0641\u0636\u0644\u0629",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step8() {
    const level = (name, desc, on = false) => col({ w: "fill", gap: 8, p: 16, radius: "md", bg: on ? "navy/50" : "surface", border: { color: on ? "navy/900" : "border-strong", w: on ? 2 : 1 }, h: "hug" }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        row({ w: 40, h: 40, radius: "md", bg: on ? "navy/900" : "bg-subtle", align: "center", justify: "center" }, [icon("graduation-cap", { size: 20, color: on ? "text-on-navy" : "text-2" })]),
        row({ w: 20, h: 20, radius: "full", bg: "surface", border: { color: on ? "navy/900" : "border-navy", w: on ? 6 : 1.5 }, align: "center", justify: "center" }, [])
      ]),
      text(name, { role: "h4", color: "navy/900" }),
      text(desc, { role: "body-sm", color: "text-2" })
    ]);
    return onboardingShell(7, {
      title: "\u0645\u0627 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0630\u064A \u062A\u0633\u062A\u0647\u062F\u0641\u0647\u061F",
      subtitle: "\u0627\u062E\u062A\u0631 \u0645\u0633\u062A\u0648\u0649 \u0648\u0627\u062D\u062F\u064B\u0627 \u0623\u0648 \u0623\u0643\u062B\u0631.",
      body: [
        row({ w: "fill", gap: 12, wrap: true }, [
          level("\u0645\u0627\u062C\u0633\u062A\u064A\u0631", "\u0628\u0631\u0627\u0645\u062C \u0645\u062F\u062A\u0647\u0627 \u0633\u0646\u0629 \u0625\u0644\u0649 \u0633\u0646\u062A\u064A\u0646", true),
          level("\u062F\u0643\u062A\u0648\u0631\u0627\u0647", "\u0628\u0631\u0627\u0645\u062C \u0628\u062D\u062B\u064A\u0629 \u0645\u062A\u0642\u062F\u0645\u0629", true),
          level("\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633", "\u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u062F\u062F \u0623\u0648 \u062E\u0631\u064A\u062C\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629", false),
          level("\u062F\u0628\u0644\u0648\u0645 / \u0632\u0645\u0627\u0644\u0629", "\u0628\u0631\u0627\u0645\u062C \u0642\u0635\u064A\u0631\u0629 \u0648\u0645\u062A\u062E\u0635\u0635\u0629", false)
        ]),
        inst("Alert", { Tone: "Info", Title: "\u0623\u063A\u0644\u0628 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u0645\u0644\u0641\u0643", Message: "68% \u0645\u0646 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0639\u062F\u0644\u0643 \u0648\u062A\u062E\u0635\u0635\u0643 \u0647\u064A \u0645\u0646\u062D \u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u0645\u0645\u0648\u0651\u0644\u0629 \u0643\u0644\u064A\u064B\u0627." })
      ],
      side: [],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u062A\u0641\u0636\u064A\u0644\u0627\u062A \u0627\u0644\u062A\u0645\u0648\u064A\u0644",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step9() {
    const opt = (title, desc, on = false) => row({ w: "fill", gap: 12, p: 16, radius: "md", bg: on ? "navy/50" : "surface", border: { color: on ? "navy/900" : "border-strong", w: on ? 2 : 1 }, align: "center" }, [
      row({ w: 20, h: 20, radius: "full", bg: "surface", border: { color: on ? "navy/900" : "border-navy", w: on ? 6 : 1.5 }, align: "center", justify: "center" }, []),
      col({ gap: 1, w: "fill", grow: true }, [text(title, { role: "label", color: "navy/900", weight: 600 }), text(desc, { role: "meta", color: "text-muted", size: 12, line: 18 })])
    ]);
    return onboardingShell(8, {
      title: "\u0645\u0627 \u0646\u0648\u0639 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0627\u0644\u0630\u064A \u062A\u0628\u062D\u062B \u0639\u0646\u0647\u061F",
      subtitle: "\u062D\u062F\u0651\u062F \u0645\u0627 \u064A\u0646\u0627\u0633\u0628 \u0648\u0636\u0639\u0643 \u0627\u0644\u0645\u0627\u0644\u064A \u0648\u062D\u0627\u062C\u062A\u0643 \u0625\u0644\u0649 \u0627\u0644\u062A\u063A\u0637\u064A\u0629.",
      body: [
        col({ gap: 10, w: "fill" }, [
          opt("\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", "\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 + \u0628\u062F\u0644 \u0645\u0639\u064A\u0634\u0629 + \u062A\u0623\u0645\u064A\u0646", true),
          opt("\u062A\u0645\u0648\u064A\u0644 \u062C\u0632\u0626\u064A", "\u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0623\u0648 \u0628\u062F\u0644 \u0645\u062D\u062F\u0648\u062F", false),
          opt("\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0641\u0642\u0637", "\u0625\u0639\u0641\u0627\u0621 \u0645\u0646 \u0627\u0644\u0631\u0633\u0648\u0645 \u062F\u0648\u0646 \u0628\u062F\u0644 \u0645\u0639\u064A\u0634\u0629", false),
          opt("\u0644\u0627 \u064A\u0647\u0645 \u2014 \u0627\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", "\u0627\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0645\u0648\u064A\u0644", false)
        ]),
        col({ gap: 10, w: "fill" }, [
          text("\u0647\u0644 \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0633\u0643\u0646\u061F", { role: "label", color: "text", weight: 500 }),
          row({ gap: 24, align: "center" }, [inst("Radio", { State: "On", Label: "\u0646\u0639\u0645\u060C \u0633\u0643\u0646 \u0637\u0644\u0627\u0628\u064A" }), inst("Radio", { State: "Off", Label: "\u0644\u0627 \u064A\u0647\u0645" })])
        ])
      ],
      side: [
        inst("Tip", { Title: "\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0627\u0644\u0643\u0644\u064A", Body: "\u064A\u063A\u0637\u064A \u0627\u0644\u0631\u0633\u0648\u0645 \u0648\u0628\u062F\u0644 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0648\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0648\u0631\u0628\u0645\u0627 \u0627\u0644\u0633\u0641\u0631. \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062C\u0632\u0626\u064A\u0629 \u062A\u062E\u062A\u0644\u0641 \u0643\u062B\u064A\u0631\u064B\u0627 \u2014 \u0627\u0642\u0631\u0623 \u0642\u0633\u0645 \u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0641\u064A \u0643\u0644 \u0635\u0641\u062D\u0629 \u0645\u0646\u062D\u0629." })
      ],
      primary: "\u0627\u0644\u062A\u0627\u0644\u064A: \u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645\u0627\u062A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",
      secondary: "\u0627\u0644\u0633\u0627\u0628\u0642"
    });
  }
  function step10() {
    const fieldChip = (label, on = false) => inst("Chip", { State: on ? "Selected" : "Default", Label: label, Trailing: on ? "true" : "false" });
    return onboardingShell(9, {
      title: "\u0645\u0627 \u0645\u062C\u0627\u0644\u0627\u062A\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629\u061F",
      subtitle: "\u0627\u062E\u062A\u0631 3\u20135 \u0645\u062C\u0627\u0644\u0627\u062A \u062A\u0631\u064A\u062F \u0645\u062A\u0627\u0628\u0639\u062A\u0647\u0627. \u0647\u0630\u0647 \u0622\u062E\u0631 \u062E\u0637\u0648\u0629 \u0642\u0628\u0644 \u0623\u0646 \u0646\u0628\u062F\u0623 \u0628\u062A\u0631\u0634\u064A\u062D \u0627\u0644\u0645\u0646\u062D \u0644\u0643.",
      body: [
        row({ w: "fill", gap: 8, wrap: true }, ["\u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628", "\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0639\u0644\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", "\u0627\u0644\u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0639\u0645\u0627\u0644", "\u0627\u0644\u0627\u0642\u062A\u0635\u0627\u062F", "\u0627\u0644\u0639\u0644\u0648\u0645 \u0627\u0644\u0628\u064A\u0626\u064A\u0629", "\u0627\u0644\u0639\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u062F\u0648\u0644\u064A\u0629", "\u0627\u0644\u0635\u062D\u0629 \u0627\u0644\u0639\u0627\u0645\u0629", "\u0627\u0644\u062A\u0635\u0645\u064A\u0645", "\u0627\u0644\u0642\u0627\u0646\u0648\u0646", "\u0627\u0644\u0635\u062D\u0627\u0641\u0629 \u0648\u0627\u0644\u0625\u0639\u0644\u0627\u0645"].map((f, i) => fieldChip(f, ["\u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628", "\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0639\u0644\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"].includes(f)))),
        row({ w: "fill", gap: 12, align: "center" }, [
          icon("sparkles", { size: 18, color: "green/600" }),
          text("\u0627\u062E\u062A\u0631\u062A 3 \u0645\u062C\u0627\u0644\u0627\u062A \xB7 \u064A\u0645\u0643\u0646\u0643 \u062A\u0639\u062F\u064A\u0644\u0647\u0627 \u0644\u0627\u062D\u0642\u064B\u0627 \u0641\u064A \u0623\u064A \u0648\u0642\u062A", { role: "body-sm", color: "text-2" })
        ]),
        col({ w: "fill", gap: 8, p: 16, radius: "md", bg: "green/50", border: { color: "green/200", w: 1 } }, [
          row({ gap: 8, align: "center" }, [icon("circle-check", { size: 18, color: "green/700" }), text("\u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u062C\u0627\u0647\u0632", { role: "h4", color: "green/800" })]),
          text("\u0628\u0639\u062F \u0627\u0644\u062D\u0641\u0638 \u0633\u0646\u062D\u0633\u0628 \u062A\u0648\u0627\u0641\u0642\u0643 \u0645\u0639 1,284 \u0645\u0646\u062D\u0629 \u0645\u0648\u062B\u0651\u0642\u0629 \u0648\u0646\u0639\u0631\u0636 \u0644\u0643 \u0627\u0644\u0623\u0642\u0631\u0628 \u0644\u0645\u0644\u0641\u0643 \u0623\u0648\u0644\u064B\u0627.", { role: "body-sm", color: "text-2" })
        ])
      ],
      side: [],
      primary: "\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641 \u0648\u0627\u0639\u0631\u0636 \u062A\u0648\u0635\u064A\u0627\u062A\u064A"
    });
  }
  function onboardingScreens() {
    const steps = [
      ["onb-01", "\u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0623\u0648\u0646\u0644\u0627\u064A\u0646 \u2014 \u0627\u0644\u062E\u0637\u0648\u0629 1: \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629", step1],
      ["onb-02", "\u0627\u0644\u062E\u0637\u0648\u0629 2: \u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", step2],
      ["onb-03", "\u0627\u0644\u062E\u0637\u0648\u0629 3: \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635", step3],
      ["onb-04", "\u0627\u0644\u062E\u0637\u0648\u0629 4: \u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", step4],
      ["onb-05", "\u0627\u0644\u062E\u0637\u0648\u0629 5: \u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0644\u063A\u0627\u062A", step5],
      ["onb-06", "\u0627\u0644\u062E\u0637\u0648\u0629 6: \u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0643\u0641\u0627\u0621\u0627\u062A", step6],
      ["onb-07", "\u0627\u0644\u062E\u0637\u0648\u0629 7: \u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629", step7],
      ["onb-08", "\u0627\u0644\u062E\u0637\u0648\u0629 8: \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", step8],
      ["onb-09", "\u0627\u0644\u062E\u0637\u0648\u0629 9: \u062A\u0641\u0636\u064A\u0644\u0627\u062A \u0627\u0644\u062A\u0645\u0648\u064A\u0644", step9],
      ["onb-10", "\u0627\u0644\u062E\u0637\u0648\u0629 10: \u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645\u0627\u062A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", step10]
    ];
    return steps.map(([key, title, fn]) => ({ key, page: "02", title: `Onboarding \u2014 ${title}`, width: W.desktop, build: fn }));
  }

  // src/screens/student-app.ts
  function studentSidebar(active) {
    const items = [
      { icon: "layout-dashboard", label: "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645" },
      { icon: "search", label: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D" },
      { icon: "sparkles", label: "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", badge: "4" },
      { icon: "bookmark", label: "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629", badge: "6" },
      { icon: "bell", label: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", badge: "2" },
      { icon: "user-round", label: "\u0645\u0644\u0641\u064A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" }
    ];
    return col({ name: "Sidebar", w: 256, h: "fill", bg: "surface", border: { color: "border", w: 1, side: "end" }, gap: 0 }, [
      row({ w: "fill", h: 72, ps: 20, pe: 20, align: "center", border: { color: "border", w: 1, side: "bottom" } }, [inst("LogoBlock")]),
      col({ w: "fill", gap: 4, pt: 16, pb: 16, ps: 12, pe: 12, h: "hug" }, [
        text("\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", { role: "overline", color: "text-muted", upper: false, size: 11, line: 16, weight: 600 }),
        ...items.map((it) => navItem(it, it.label === active))
      ]),
      col({ w: "fill", p: 12, h: "hug" }, [
        col({ w: "fill", gap: 8, p: 14, radius: "lg", bg: "green/50", border: { color: "green/200", w: 1 }, h: "hug" }, [
          row({ gap: 8, align: "center" }, [icon("sparkles", { size: 16, color: "green/700" }), text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0645\u0644\u0641\u0643 85%", { role: "label", color: "green/800", weight: 600 })]),
          text("\u0623\u0636\u0641 \u062E\u0637\u0627\u0628 \u0627\u0644\u062A\u0648\u0635\u064A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A \u0644\u0631\u0641\u0639 \u062F\u0642\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A.", { role: "meta", color: "text-2", size: 12, line: 18 }),
          inst("Button", { Variant: "Soft-green", Size: "SM", State: "Default", Label: "\u0623\u0643\u0645\u0644 \u0627\u0644\u0645\u0644\u0641", "Trailing icon": "false" }, void 0, { w: "fill" })
        ])
      ]),
      spacer(true),
      row({ w: "fill", gap: 10, p: 16, align: "center", border: { color: "border", w: 1, side: "top" } }, [
        inst("Avatar", { Size: "MD", Tone: "Navy", Initials: "\u0633\u0627" }),
        col({ gap: 1, w: "fill", grow: true }, [
          text("\u0633\u0627\u0631\u0629 \u0625\u0628\u0631\u0627\u0647\u064A\u0645", { role: "label", color: "text", weight: 600, truncate: true }),
          text("\u0637\u0627\u0644\u0628\u0629 \xB7 \u0645\u0627\u062C\u0633\u062A\u064A\u0631", { role: "meta", color: "text-muted", truncate: true })
        ]),
        icon("log-out", { size: 18, color: "text-muted" })
      ])
    ]);
  }
  function navItem(it, active) {
    return row({ name: "Nav/" + it.label, w: "fill", h: 40, gap: 10, ps: 12, pe: 12, radius: "md", bg: active ? "navy/900" : void 0, align: "center" }, [
      icon(it.icon, { size: 18, color: active ? "text-on-navy" : "text-2" }),
      text(it.label, { role: "label", color: active ? "text-on-navy" : "text-2", weight: active ? 600 : 500, w: "fill", grow: true, truncate: true }),
      it.badge ? row({ w: 22, h: 20, radius: "full", bg: active ? { token: "surface", a: 0.16 } : "bg-subtle", align: "center", justify: "center" }, [
        text(it.badge, { role: "meta", color: active ? "text-on-navy" : "text-2", weight: 600, size: 11, line: 14, script: "en" })
      ]) : frame({ hidden: true, w: 0, h: 0 })
    ]);
  }
  function studentTopbar(title, subtitle, opts = {}) {
    return row({ name: "Topbar", w: "fill", h: 72, bg: "surface", ps: 28, pe: 28, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
      col({ gap: 0, w: "hug", h: "hug" }, [
        text(title, { role: "h5", color: "navy/900", weight: 600, size: 17, line: 24 }),
        text(subtitle, { role: "meta", color: "text-muted" })
      ]),
      row({ gap: 10, align: "center" }, [
        opts.action ? inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: opts.action, "Leading icon": "false", "Trailing icon": "false" }) : frame({ hidden: true }),
        opts.search ? row({ dir: "row", gap: 8, w: 300, h: 38, ps: 12, pe: 12, radius: "md", bg: "bg", align: "center" }, [
          icon("search", { size: 16, color: "text-muted" }),
          text("\u0627\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u0645\u0646\u062D\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })
        ]) : frame({ hidden: true }),
        row({ w: 38, h: 38, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("bell", { size: 18, color: "text-2" })]),
        inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" })
      ])
    ]);
  }
  function shell(active, title, subtitle, main2, opts = {}) {
    var _a, _b;
    return row({ name: `Student / ${title}`, w: W.desktop, h: "hug", bg: "bg", align: "stretch" }, [
      studentSidebar(active),
      col({ name: "Main", w: "fill", grow: true, h: "hug", gap: 0 }, [
        studentTopbar(title, subtitle, { search: opts.search, action: opts.topAction }),
        col({ name: "Content", w: "fill", h: "hug", p: (_a = opts.mainPad) != null ? _a : 28, gap: (_b = opts.gap) != null ? _b : 20 }, main2)
      ])
    ]);
  }
  function welcomeBanner() {
    return row({ w: "fill", h: "hug", p: 24, radius: "lg", bg: "navy/900", gap: 24, align: "center", justify: "between" }, [
      col({ gap: 8, w: "fill", grow: true, h: "hug" }, [
        row({ gap: 8, align: "center" }, [
          box({ w: 6, h: 6, circle: true, bg: "green/200" }),
          text("\u062B\u0644\u0627\u062B\u0627\u0621\u060C 15 \u062F\u064A\u0633\u0645\u0628\u0631 2026", { role: "meta", color: "text-on-navy-3", size: 12, line: 18, script: "ar" })
        ]),
        text("\u0645\u0631\u062D\u0628\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643\u060C \u0633\u0627\u0631\u0629", { role: "h1", color: "text-on-navy" }),
        text("\u0644\u062F\u064A\u0643 4 \u062A\u0648\u0635\u064A\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u060C \u0648\u0645\u0646\u062D\u062A\u0627\u0646 \u062A\u0642\u062A\u0631\u0628 \u0645\u0648\u0627\u0639\u064A\u062F\u0647\u0645\u0627 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645\u064B\u0627.", { role: "body", color: "text-on-navy-2", w: "fill" })
      ]),
      row({ gap: 10, align: "center" }, [
        inst("Button", { Variant: "On-navy", Size: "MD", State: "Default", Label: "\u0639\u0631\u0636 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A", "Leading icon": "false" }, void 0, { name: "View recs" }),
        inst("Button", { Variant: "Outline-on-navy", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", "Trailing icon": "false" })
      ])
    ]);
  }
  function completionCard(opts = { value: 85 }) {
    const pct = opts.value;
    return card({ name: "Profile completion", pad: 20, gap: 14 }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", { role: "h5", color: "navy/900", weight: 600, size: 14 }),
        inst("Badge", { Tone: pct >= 80 ? "Verified" : "Pending", Size: "SM", Label: pct >= 80 ? "\u062C\u064A\u062F \u062C\u062F\u064B\u0627" : "\u064A\u062D\u062A\u0627\u062C \u0625\u0643\u0645\u0627\u0644", Dot: "false" })
      ]),
      row({ w: "fill", gap: 16, align: "center" }, [
        ring(72, pct / 100, { color: "green/600", thickness: 7, children: [text(`${pct}%`, { role: "label", color: "navy/900", weight: 700, size: 15, line: 20, script: "en" })] }),
        col({ gap: 6, w: "fill", grow: true }, [
          row({ gap: 8, align: "center" }, [icon("circle-check", { size: 14, color: "green/600" }), text("\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629", { role: "meta", color: "text-2", size: 12 })]),
          row({ gap: 8, align: "center" }, [icon("circle-check", { size: 14, color: "green/600" }), text("\u0627\u0644\u0645\u0624\u0647\u0644 \u0627\u0644\u0639\u0644\u0645\u064A \u0648\u0627\u0644\u0645\u0639\u062F\u0644", { role: "meta", color: "text-2", size: 12 })]),
          row({ gap: 8, align: "center" }, [icon("circle-check", { size: 14, color: "green/600" }), text("\u0627\u0644\u0644\u063A\u0627\u062A \u0648\u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629", { role: "meta", color: "text-2", size: 12 })]),
          row({ gap: 8, align: "center" }, [icon("circle", { size: 12, color: "text-disabled" }), text("\u062E\u0637\u0627\u0628 \u062A\u0648\u0635\u064A\u0629 \u062B\u0627\u0646\u064D", { role: "meta", color: "text-muted", size: 12 })])
        ])
      ]),
      inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641", "Trailing icon": "false" }, void 0, { w: "fill" })
    ]);
  }
  function deadlineRow(title, date, days, tone = "warn") {
    const c = tone === "danger" ? "error/700" : tone === "warn" ? "warning/700" : "green/700";
    const bg = tone === "danger" ? "error/50" : tone === "warn" ? "warning/50" : "green/50";
    return row({ w: "fill", gap: 12, align: "center", p: 12, radius: "md", bg: "surface", border: { color: "border", w: 1 } }, [
      col({ w: 44, h: 44, radius: "md", bg, align: "center", justify: "center", gap: 0 }, [
        text(String(days), { role: "label", color: c, weight: 700, size: 14, line: 18, script: "en" }),
        text("\u064A\u0648\u0645", { role: "meta", color: c, size: 10, line: 12 })
      ]),
      col({ gap: 2, w: "fill", grow: true }, [
        text(title, { role: "label", color: "navy/900", weight: 600, size: 13, line: 18, truncate: true }),
        text(date, { role: "meta", color: "text-muted", size: 12, line: 16 })
      ]),
      icon("chevron-left", { size: 16, color: "text-muted" })
    ]);
  }
  function studentDashboard() {
    const recs = VERIFIED.slice(0, 3);
    return shell("\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0639\u0644\u0649 \u0645\u0644\u0641\u0643 \u0648\u0641\u0631\u0635\u0643", [
      welcomeBanner(),
      // KPI strip
      row({ w: "fill", gap: 16, align: "stretch" }, [
        inst("KpiCard", { Tone: "Navy", Label: "\u062A\u0648\u0635\u064A\u0627\u062A \u0645\u0637\u0627\u0628\u0642\u0629", Value: "12", Delta: "\u200E+4", Note: "\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639" }),
        inst("KpiCard", { Tone: "Green", Label: "\u0645\u0646\u062D \u0645\u062D\u0641\u0648\u0638\u0629", Value: "6", Delta: "\u200E+2", Note: "\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631" }),
        inst("KpiCard", { Tone: "Warning", Label: "\u0645\u0648\u0627\u0639\u064A\u062F \u0642\u0631\u064A\u0628\u0629", Value: "2", Delta: "30 \u064A\u0648\u0645\u064B\u0627", Note: "\u0623\u0642\u0631\u0628\u0647\u0627 \u0647\u0644\u0633\u0646\u0643\u064A" }),
        inst("KpiCard", { Tone: "Neutral", Label: "\u0637\u0644\u0628\u0627\u062A \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631", Value: "1", Delta: "DAAD", Note: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0627\u0644\u0622\u0646" })
      ]),
      // Two-column body
      row({ w: "fill", gap: 20, align: "start" }, [
        // main column
        col({ w: "fill", grow: true, h: "hug", gap: 20 }, [
          // Recommended
          col({ w: "fill", gap: 12, h: "hug" }, [
            row({ w: "fill", align: "center", justify: "between" }, [
              row({ gap: 8, align: "center" }, [icon("sparkles", { size: 18, color: "green/600" }), text("\u0645\u0637\u0627\u0628\u0642\u0629 \u0645\u0639 \u0645\u0644\u0641\u0643", { role: "h4", color: "navy/900" })]),
              row({ gap: 6, align: "center" }, [text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600 }), icon("arrow-left", { size: 14, color: "navy/800" })])
            ]),
            ...recs.map((s, i) => {
              var _a, _b, _c;
              return inst("ScholarshipCard", { Layout: "Compact", State: "Default", Match: "With", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Funding: s.funding, Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, MatchScore: String((_c = (_b = (_a = RECOMMEND[i]) == null ? void 0 : _a.match) != null ? _b : s.match) != null ? _c : 80) });
            })
          ]),
          // Recently published
          col({ w: "fill", gap: 12, h: "hug" }, [
            row({ w: "fill", align: "center", justify: "between" }, [
              row({ gap: 8, align: "center" }, [icon("calendar-clock", { size: 18, color: "navy/800" }), text("\u0623\u064F\u0636\u064A\u0641\u062A \u062D\u062F\u064A\u062B\u064B\u0627", { role: "h4", color: "navy/900" })]),
              row({ gap: 6, align: "center" }, [text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600 }), icon("arrow-left", { size: 14, color: "navy/800" })])
            ]),
            row({ w: "fill", gap: 16, align: "stretch" }, [4, 5, 6].map((i) => {
              var _a;
              const s = SCHOLARSHIPS[i];
              return inst("ScholarshipCard", { Layout: "Default", State: "Default", Match: "With", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join("\u060C "), Funding: s.funding, Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, MatchScore: String((_a = s.match) != null ? _a : 78) }, void 0, { w: "fill", grow: true });
            }))
          ])
        ]),
        // side column
        col({ w: 320, h: "hug", gap: 16 }, [
          completionCard({ value: 85 }),
          // up coming deadlines
          card({ name: "Upcoming deadlines", pad: 16, gap: 10 }, [
            row({ w: "fill", align: "center", justify: "between" }, [
              text("\u0645\u0648\u0627\u0639\u064A\u062F \u0646\u0647\u0627\u0626\u064A\u0629 \u0642\u0631\u064A\u0628\u0629", { role: "h5", color: "navy/900", weight: 600, size: 14 }),
              inst("Badge", { Tone: "Pending", Size: "SM", Label: "2 \u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645", Dot: "false" })
            ]),
            deadlineRow("\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A \u2014 \u0645\u0646\u062D\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646", "4 \u064A\u0646\u0627\u064A\u0631 2027", 20, "warn"),
            deadlineRow("Government Hungary \u2014 Stipendium", "15 \u064A\u0646\u0627\u064A\u0631 2027", 31, "warn"),
            deadlineRow("T\xFCrkiye Burslar\u0131 \u2014 \u0645\u0627\u062C\u0633\u062A\u064A\u0631", "20 \u064A\u0646\u0627\u064A\u0631 2027", 36, "ok")
          ]),
          // Application tracker
          card({ name: "Application tracker", pad: 16, gap: 10 }, [
            text("\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062A\u0642\u062F\u064A\u0645", { role: "h5", color: "navy/900", weight: 600, size: 14 }),
            ...[
              { t: "DAAD \u2014 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", s: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631", tone: "Pending", d: "6 \u0645\u0646 8 \u0645\u0633\u062A\u0646\u062F\u0627\u062A" },
              { t: "T\xFCrkiye Burslar\u0131", s: "\u0644\u0645 \u064A\u0628\u062F\u0623", tone: "Neutral", d: "3 \u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0646\u0627\u0642\u0635\u0629" },
              { t: "\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", s: "\u0645\u064F\u0631\u0633\u0644", tone: "Verified", d: "14 \u062F\u064A\u0633\u0645\u0628\u0631 2026" }
            ].map((a) => row({ w: "fill", gap: 10, align: "center" }, [
              icon("file-text", { size: 16, color: "text-muted" }),
              col({ gap: 0, w: "fill", grow: true }, [text(a.t, { role: "label", color: "navy/900", weight: 500, size: 12, line: 18, truncate: true }), text(a.d, { role: "meta", color: "text-muted", size: 11, line: 16 })]),
              inst("Badge", { Tone: a.tone, Size: "SM", Label: a.s, Dot: "false" })
            ]))
          ]),
          // Notifications preview
          card({ name: "Notifications", pad: 16, gap: 10 }, [
            row({ w: "fill", align: "center", justify: "between" }, [
              text("\u0622\u062E\u0631 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", { role: "h5", color: "navy/900", weight: 600, size: 14 }),
              text("\u0627\u0644\u0643\u0644", { role: "meta", color: "navy/800", weight: 600 })
            ]),
            ...NOTIFICATIONS.slice(0, 3).map((n) => row({ w: "fill", gap: 10, align: "start" }, [
              box({ w: 6, h: 6, circle: true, bg: n.unread ? "green/600" : "border", abs: false }),
              col({ gap: 2, w: "fill", grow: true }, [
                text(n.title, { role: "body-sm", color: n.unread ? "text" : "text-2", weight: n.unread ? 500 : 400, size: 12, line: 18 }),
                text(n.time, { role: "meta", color: "text-muted", size: 11, line: 14 })
              ])
            ]))
          ])
        ])
      ])
    ], { mainPad: 28 });
  }
  function explorerFilterRail() {
    const fg = (title, items, extra) => col({ w: "fill", gap: 8, h: "hug", pt: 16, pb: 16, border: { color: "border", w: 1, side: "bottom" } }, [
      row({ w: "fill", align: "center", justify: "between" }, [text(title, { role: "label", color: "navy/900", weight: 600, size: 14 }), text("\u0645\u0633\u062D", { role: "meta", color: "text-muted" })]),
      ...items.map(([l, on]) => inst("Checkbox", { State: on ? "On" : "Off", Label: l })),
      extra != null ? extra : frame({ hidden: true })
    ]);
    return col({ name: "Filters", w: 268, h: "hug", radius: "lg", bg: "surface", border: { color: "border", w: 1 }, p: 16, gap: 0 }, [
      row({ w: "fill", align: "center", justify: "between", pb: 12 }, [
        row({ gap: 8, align: "center" }, [icon("sliders-horizontal", { size: 18, color: "navy/900" }), text("\u0627\u0644\u0641\u0644\u0627\u062A\u0631", { role: "h4", color: "navy/900" })]),
        inst("Badge", { Tone: "Navy", Size: "SM", Label: "3 \u0645\u0641\u0639\u0651\u0644\u0629", Dot: "false" })
      ]),
      fg("\u0627\u0644\u062F\u0648\u0644\u0629", [["\u062A\u0631\u0643\u064A\u0627 (24)", true], ["\u0623\u0644\u0645\u0627\u0646\u064A\u0627 (18)", true], ["\u0647\u0648\u0644\u0646\u062F\u0627 (11)", false], ["\u0641\u0646\u0644\u0646\u062F\u0627 (9)", false], ["\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629 (7)", false]], text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 (12)", { role: "label-sm", color: "navy/800", weight: 600 })),
      fg("\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062F\u0631\u0627\u0633\u064A", [["\u0645\u0627\u062C\u0633\u062A\u064A\u0631 (82)", true], ["\u062F\u0643\u062A\u0648\u0631\u0627\u0647 (34)", false], ["\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 (41)", false], ["\u062F\u0628\u0644\u0648\u0645 (12)", false]]),
      fg("\u0646\u0648\u0639 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", [["\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627 (96)", true], ["\u062C\u0632\u0626\u064A\u0629 (38)", false], ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0641\u0642\u0637 (19)", false]]),
      fg("\u0627\u0644\u0645\u062C\u0627\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", [["\u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628 (22)", false], ["\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A (16)", false], ["\u0627\u0644\u0647\u0646\u062F\u0633\u0629 (28)", false], ["\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 (14)", false]], text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 (15)", { role: "label-sm", color: "navy/800", weight: 600 })),
      fg("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", [["\u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645\u064B\u0627 (12)", false], ["\u062E\u0644\u0627\u0644 90 \u064A\u0648\u0645\u064B\u0627 (46)", false], ["\u0623\u064A \u0645\u0648\u0639\u062F (153)", true]]),
      fg("\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0644\u063A\u0629", [["\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0641\u0642\u0637 (88)", false], ["\u0644\u0627 \u064A\u0634\u062A\u0631\u0637 \u0627\u062E\u062A\u0628\u0627\u0631 (31)", false], ["\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 (9)", false]]),
      row({ w: "fill", gap: 8, pt: 14 }, [
        inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: "\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0641\u0644\u0627\u062A\u0631", "Trailing icon": "false" }, void 0, { w: "fill" }),
        inst("Button", { Variant: "Ghost", Size: "SM", State: "Default", Label: "\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646", "Trailing icon": "false" })
      ])
    ]);
  }
  function explorerResult(s, layout = "Horizontal") {
    var _a;
    return inst("ScholarshipCard", {
      Layout: layout,
      State: "Default",
      Match: "With",
      Title: s.title,
      Provider: s.provider,
      Country: s.country,
      University: s.university,
      Levels: s.levels.join("\u060C "),
      Funding: s.funding,
      Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`,
      Status: s.status === "verified" ? "Verified" : s.status === "pending" ? "Pending" : "Expired",
      MatchScore: String((_a = s.match) != null ? _a : 70)
    });
  }
  function studentExplorer() {
    const list = [SCHOLARSHIPS[0], SCHOLARSHIPS[1], SCHOLARSHIPS[2], SCHOLARSHIPS[3], SCHOLARSHIPS[4]];
    return shell("\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", "1,284 \u0645\u0646\u062D\u0629 \u0645\u0648\u062B\u0651\u0642\u0629 \xB7 12 \u062F\u0648\u0644\u0629", [
      // search row
      row({ w: "fill", gap: 12, align: "center" }, [
        inst("SearchBar", { Size: "MD", State: "Default" }, void 0, { w: "fill", grow: true })
      ]),
      // quick chips
      row({ w: "fill", gap: 8, align: "center", wrap: true }, [
        inst("Chip", { State: "Selected", Label: "\u062A\u0631\u0643\u064A\u0627", Trailing: "true" }),
        inst("Chip", { State: "Selected", Label: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", Trailing: "true" }),
        inst("Chip", { State: "Selected", Label: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", Trailing: "true" }),
        inst("Chip", { State: "Default", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Trailing: "false" }),
        inst("Chip", { State: "Default", Label: "\u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645\u064B\u0627", Trailing: "false" }),
        inst("Chip", { State: "Default", Label: "\u0644\u0627 \u064A\u0634\u062A\u0631\u0637 IELTS", Trailing: "false" })
      ]),
      // main: rail + results
      row({ w: "fill", gap: 20, align: "start" }, [
        explorerFilterRail(),
        col({ w: "fill", grow: true, h: "hug", gap: 12 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            col({ gap: 2, h: "hug" }, [
              text("66 \u0645\u0646\u062D\u0629 \u0645\u0637\u0627\u0628\u0642\u0629", { role: "h4", color: "navy/900" }),
              text("\u0645\u0641\u0644\u062A\u0631\u0629 \u062D\u0633\u0628: \u062A\u0631\u0643\u064A\u0627\u060C \u0623\u0644\u0645\u0627\u0646\u064A\u0627\u060C \u0645\u0627\u062C\u0633\u062A\u064A\u0631", { role: "meta", color: "text-muted" })
            ]),
            row({ gap: 10, align: "center" }, [
              row({ gap: 4, align: "center", h: 36, ps: 8, pe: 8, radius: "md", bg: "surface", border: { color: "border", w: 1 } }, [icon("layout-grid", { size: 16, color: "text-2" })]),
              row({ gap: 4, align: "center", h: 36, ps: 8, pe: 8, radius: "md", bg: "navy/50", border: { color: "navy/200", w: 1 } }, [icon("list", { size: 16, color: "navy/900" })]),
              inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", Label: "\u062A\u0631\u062A\u064A\u0628 \u062D\u0633\u0628" })
            ])
          ]),
          ...list.map((s) => explorerResult(s)),
          row({ w: "fill", gap: 12, align: "center", justify: "center", pt: 8 }, [
            icon("loader-circle", { size: 16, color: "text-muted" }),
            text("\u0639\u0631\u0636 5 \u0645\u0646 66 \u0645\u0646\u062D\u0629", { role: "meta", color: "text-muted" })
          ])
        ])
      ])
    ], { mainPad: 28, gap: 16 });
  }
  function recommendationCard(rec, idx) {
    var _a;
    const s = (_a = SCHOLARSHIPS.find((x) => x.id === rec.id)) != null ? _a : SCHOLARSHIPS[0];
    return col({ name: `Recommendation / ${s.title}`, w: "fill", h: "hug", p: 24, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 20 }, [
      // header row: ring + title + badges
      row({ w: "fill", gap: 20, align: "start" }, [
        ring(88, rec.match / 100, { color: "green/600", thickness: 8, children: [
          col({ gap: 0, align: "center" }, [
            text(`${rec.match}%`, { role: "kpi-sm", color: "navy/900", size: 20, line: 24, script: "en" }),
            text("\u062A\u0648\u0627\u0641\u0642", { role: "meta", color: "text-muted", size: 10, line: 12 })
          ])
        ] }),
        col({ gap: 8, w: "fill", grow: true }, [
          row({ w: "fill", gap: 8, align: "center", wrap: true }, [
            inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" }),
            inst("Badge", { Tone: "Navy", Size: "SM", Label: s.country, Dot: "false" }),
            inst("Badge", { Tone: "Featured", Size: "SM", Label: s.funding, Dot: "false" }),
            row({ gap: 4, align: "center" }, [icon("calendar-clock", { size: 14, color: "warning/600" }), text(`\u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, { role: "label-sm", color: "warning/700", size: 12 })])
          ]),
          text(s.title, { role: "h3", color: "navy/900", w: "fill" }),
          text(`${s.provider} \xB7 ${s.university}`, { role: "body-sm", color: "text-2", w: "fill" }),
          row({ gap: 8, align: "center", w: "fill", wrap: true }, [
            row({ gap: 4, align: "center" }, [icon("graduation-cap", { size: 14, color: "text-muted" }), text(s.levels.join("\u060C "), { role: "meta", color: "text-2", size: 12 })]),
            text("\xB7", { role: "meta", color: "text-disabled" }),
            row({ gap: 4, align: "center" }, [icon("languages", { size: 14, color: "text-muted" }), text(s.language, { role: "meta", color: "text-2", size: 12 })])
          ])
        ])
      ]),
      // breakdown + reasons
      row({ w: "fill", gap: 24, align: "start" }, [
        col({ w: "fill", grow: true, gap: 14, h: "hug" }, [
          text("\u062A\u0641\u0635\u064A\u0644 \u0627\u0644\u062A\u0648\u0627\u0641\u0642", { role: "overline", color: "text-muted", size: 11 }),
          ...rec.breakdown.map((b) => inst("MatchBreakdown", { Score: b.value >= 85 ? "High" : b.value >= 65 ? "Medium" : "Low", Label: b.label, Value: String(b.value), Note: b.note }))
        ]),
        col({ w: "fill", grow: true, gap: 10, h: "hug" }, [
          text("\u0623\u0633\u0628\u0627\u0628 \u0627\u0644\u062A\u0631\u0634\u064A\u062D", { role: "overline", color: "green/700", size: 11 }),
          ...rec.reasons.map((r) => row({ w: "fill", gap: 8, align: "start" }, [icon("check", { size: 15, color: "green/600", stroke: 2.2 }), text(r, { role: "body-sm", color: "text", w: "fill", grow: true, size: 13, line: 20 })])),
          rec.missing.length > 0 ? col({ w: "fill", gap: 8, p: 12, radius: "md", bg: "warning/50", border: { color: "warning/border", w: 1 }, h: "hug" }, [
            row({ gap: 6, align: "center" }, [icon("alert-triangle", { size: 15, color: "warning/700" }), text("\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0646\u0627\u0642\u0635\u0629", { role: "label", color: "warning/700", weight: 600, size: 12 })]),
            ...rec.missing.map((m) => row({ gap: 6, align: "center" }, [box({ w: 4, h: 4, circle: true, bg: "warning/600" }), text(m, { role: "meta", color: "warning/700", size: 12, line: 18 })]))
          ]) : row({ w: "fill", gap: 8, align: "center", p: 12, radius: "md", bg: "green/50" }, [icon("circle-check", { size: 15, color: "green/700" }), text("\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0646\u0627\u0642\u0635\u0629 \u2014 \u0645\u0644\u0641\u0643 \u064A\u0633\u062A\u0648\u0641\u064A \u0627\u0644\u0634\u0631\u0648\u0637 \u0627\u0644\u0645\u0639\u0644\u0646\u0629.", { role: "meta", color: "green/700", size: 12, line: 18, weight: 500 })])
        ])
      ]),
      // actions
      row({ w: "fill", gap: 10, align: "center", justify: "between", pt: 16, border: { color: "border", w: 1, side: "top" } }, [
        row({ gap: 6, align: "center" }, [icon("bookmark", { size: 16, color: "text-2" }), text("\u062D\u0641\u0638", { role: "label", color: "text-2", weight: 500 })]),
        row({ gap: 10, align: "center" }, [
          inst("Button", { Variant: "Ghost", Size: "MD", State: "Default", Label: "\u063A\u064A\u0631 \u0645\u0647\u062A\u0645", "Trailing icon": "false" }),
          inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", "Trailing icon": "false" }),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0645\u0647\u062A\u0645 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u062D\u0629", "Leading icon": "true" })
        ])
      ])
    ]);
  }
  function studentRecommendations() {
    const recs = RECOMMEND.slice(0, 2);
    return shell("\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", "\u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643", [
      // explainer strip
      row({ w: "fill", gap: 12, align: "center", p: 16, radius: "lg", bg: "navy/50", border: { color: "navy/100", w: 1 } }, [
        icon("sparkles", { size: 20, color: "navy/800" }),
        col({ gap: 2, w: "fill", grow: true }, [
          text("\u0643\u064A\u0641 \u0646\u062D\u0633\u0628 \u0627\u0644\u062A\u0648\u0627\u0641\u0642\u061F", { role: "label", color: "navy/900", weight: 600 }),
          text("\u0646\u0642\u0627\u0631\u0646 \u062A\u062E\u0635\u0635\u0643 \u0648\u0645\u0639\u062F\u0644\u0643 \u0648\u0633\u0627\u0639\u0627\u062A\u0643 \u0648\u0644\u063A\u062A\u0643 \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643 \u0628\u062F\u0648\u0644\u0629 \u0648\u0645\u0633\u062A\u0648\u0649 \u0648\u062A\u0645\u0648\u064A\u0644 \u0643\u0644 \u0645\u0646\u062D\u0629. \u0627\u0644\u0646\u0633\u0628\u0629 \u0645\u0624\u0634\u0631 \u0625\u0631\u0634\u0627\u062F\u064A \u0648\u0644\u064A\u0633\u062A \u0636\u0645\u0627\u0646\u064B\u0627 \u0644\u0644\u0642\u0628\u0648\u0644 \u2014 \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629.", { role: "meta", color: "text-2", size: 12, line: 18 })
        ]),
        inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u062D\u062F\u0651\u062B \u0645\u0644\u0641\u064A", "Trailing icon": "false" })
      ]),
      // tabs
      inst("Tabs", { Variant: "Underline", "Tab 1": "\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0648\u0627\u0641\u0642\u064B\u0627 (12)", "Tab 2": "\u062C\u062F\u064A\u062F\u0629 (4)", "Tab 3": "\u062A\u0648\u0635\u064A\u0627\u062A \u0645\u062D\u0641\u0648\u0638\u0629", "Tab 4": "\u062A\u0645 \u062A\u062C\u0627\u0647\u0644\u0647\u0627" }),
      ...recs.map((r, i) => recommendationCard(r, i))
    ], { mainPad: 28, gap: 16 });
  }
  function studentSaved() {
    const saved = [SCHOLARSHIPS[0], SCHOLARSHIPS[3], SCHOLARSHIPS[5], SCHOLARSHIPS[7]];
    return shell("\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629", "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629", "6 \u0645\u0646\u062D \u0645\u062D\u0641\u0648\u0638\u0629 \xB7 2 \u0645\u0648\u0627\u0639\u064A\u062F\u0647\u0627 \u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645\u064B\u0627", [
      row({ w: "fill", gap: 12, align: "center", justify: "between" }, [
        row({ gap: 8, align: "center" }, [
          inst("Chip", { State: "Selected", Label: "\u0627\u0644\u0643\u0644 (6)", Trailing: "false" }),
          inst("Chip", { State: "Default", Label: "\u0645\u0648\u0627\u0639\u064A\u062F \u0642\u0631\u064A\u0628\u0629 (2)", Trailing: "false" }),
          inst("Chip", { State: "Default", Label: "\u0645\u0641\u062A\u0648\u062D\u0629 (5)", Trailing: "false" }),
          inst("Chip", { State: "Default", Label: "\u0645\u0646\u062A\u0647\u064A\u0629 (1)", Trailing: "false" })
        ]),
        inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A (\u0627\u0644\u0623\u0642\u0631\u0628)", Label: "\u062A\u0631\u062A\u064A\u0628 \u062D\u0633\u0628" })
      ]),
      ...saved.map((s) => {
        var _a;
        return inst("ScholarshipCard", { Layout: "Horizontal", State: "Saved", Match: "With", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join("\u060C "), Funding: s.funding, Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: s.status === "verified" ? "Verified" : s.status === "pending" ? "Pending" : "Expired", MatchScore: String((_a = s.match) != null ? _a : 70) });
      })
    ], { mainPad: 28, gap: 14 });
  }
  function profileSection(title, desc, iconName, children, complete = true) {
    return card({ name: "Profile section", pad: 20, gap: 16 }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        row({ gap: 12, align: "center", w: "fill", grow: true }, [
          row({ w: 40, h: 40, radius: "md", bg: "navy/50", align: "center", justify: "center" }, [icon(iconName, { size: 20, color: "navy/800" })]),
          col({ gap: 1, w: "fill", grow: true }, [text(title, { role: "h4", color: "navy/900" }), text(desc, { role: "meta", color: "text-muted", size: 12, line: 18 })])
        ]),
        row({ gap: 8, align: "center" }, [
          inst("Badge", { Tone: complete ? "Verified" : "Pending", Size: "SM", Label: complete ? "\u0645\u0643\u062A\u0645\u0644" : "\u0646\u0627\u0642\u0635", Dot: "false" }),
          inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u062A\u0639\u062F\u064A\u0644", "Trailing icon": "false" })
        ])
      ]),
      box({ w: "fill", h: 1, bg: "border" }),
      ...children
    ]);
  }
  function studentProfile() {
    const kv = (l, v) => keyValue(l, v, { grow: true });
    return shell("\u0645\u0644\u0641\u064A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "\u0645\u0644\u0641\u064A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "\u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643 \u0627\u0644\u062A\u064A \u062A\u064F\u0628\u0646\u0649 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A", [
      // header card
      row({ w: "fill", gap: 20, align: "center", p: 24, radius: "lg", bg: "surface", border: { color: "border", w: 1 } }, [
        inst("Avatar", { Size: "XL", Tone: "Navy", Initials: "\u0633\u0627" }),
        col({ gap: 4, w: "fill", grow: true }, [
          row({ gap: 8, align: "center" }, [text(S.student.name, { role: "h2", color: "navy/900" }), inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u062D\u0633\u0627\u0628 \u0645\u0648\u062B\u0651\u0642", Dot: "false" })]),
          text(`${S.student.email} \xB7 ${S.student.city}`, { role: "body-sm", color: "text-2", script: "auto" }),
          row({ gap: 16, align: "center", pt: 4 }, [
            meta("school", S.student.university),
            meta("graduation-cap", S.student.degree),
            meta("calendar-days", `\u0645\u062A\u0648\u0642\u0639 \u0627\u0644\u062A\u062E\u0631\u062C ${S.student.gradYear}`)
          ])
        ]),
        col({ gap: 8, w: 240, h: "hug" }, [
          row({ w: "fill", justify: "between", align: "center" }, [text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641", { role: "label-sm", color: "text-2" }), text("85%", { role: "label", color: "navy/900", weight: 700, script: "en" })]),
          row({ w: "fill", h: 8, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [box({ w: 1, h: 8, radius: "full", bg: "green/600", growRatio: 85 }), box({ w: 1, h: 8, bg: "navy/100", growRatio: 15 })]),
          text("\u062E\u0637\u0648\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u062A\u0628\u0642\u064A\u0629: \u062E\u0637\u0627\u0628 \u062A\u0648\u0635\u064A\u0629 \u062B\u0627\u0646\u064D", { role: "meta", color: "text-muted", size: 12, line: 18 })
        ])
      ]),
      row({ w: "fill", gap: 20, align: "start" }, [
        // main column
        col({ w: "fill", grow: true, gap: 16, h: "hug" }, [
          profileSection("\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629", "\u0627\u0644\u0627\u0633\u0645 \u0648\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644", "user-round", [
            row({ w: "fill", gap: 16 }, [kv("\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644", S.student.name), kv("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", S.student.email)]),
            row({ w: "fill", gap: 16 }, [kv("\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641", "+970 59 000 0000"), kv("\u0627\u0644\u0645\u062F\u064A\u0646\u0629", "\u0646\u0627\u0628\u0644\u0633\u060C \u0641\u0644\u0633\u0637\u064A\u0646")])
          ]),
          profileSection("\u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635 \u0648\u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A", "graduation-cap", [
            row({ w: "fill", gap: 16 }, [kv("\u0627\u0644\u062C\u0627\u0645\u0639\u0629", S.student.university), kv("\u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629", S.student.degree)]),
            row({ w: "fill", gap: 16 }, [kv("\u0627\u0644\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A", `${S.student.gpa} / ${S.student.gpaScale}`), kv("\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", `${S.student.hours} / 132`)]),
            row({ w: "fill", gap: 16 }, [kv("\u0633\u0646\u0629 \u0627\u0644\u062A\u062E\u0631\u062C \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629", S.student.gradYear), kv("\u0627\u0644\u0643\u0644\u064A\u0629", "\u0643\u0644\u064A\u0629 \u0627\u0644\u0647\u0646\u062F\u0633\u0629 \u0648\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A")])
          ]),
          profileSection("\u0627\u0644\u0644\u063A\u0627\u062A", "\u0627\u0644\u0644\u063A\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u062A\u0642\u0646\u0647\u0627 \u0648\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A", "languages", [
            row({ w: "fill", gap: 12, align: "center" }, [
              row({ w: 40, h: 40, radius: "md", bg: "green/50", align: "center", justify: "center" }, [text("EN", { role: "meta", color: "green/700", weight: 700, size: 11, line: 14, script: "en" })]),
              col({ gap: 1, w: "fill", grow: true }, [text("\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629", { role: "label", color: "navy/900", weight: 600 }), text("IELTS 7.0 \xB7 \u0633\u0628\u062A\u0645\u0628\u0631 2026", { role: "meta", color: "text-muted" })]),
              inst("Badge", { Tone: "Verified", Size: "SM", Label: "C1", Dot: "false" })
            ]),
            row({ w: "fill", gap: 12, align: "center" }, [
              row({ w: 40, h: 40, radius: "md", bg: "bg-subtle", align: "center", justify: "center" }, [text("AR", { role: "meta", color: "text-2", weight: 700, size: 11, line: 14, script: "en" })]),
              col({ gap: 1, w: "fill", grow: true }, [text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "label", color: "navy/900", weight: 600 }), text("\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0645", { role: "meta", color: "text-muted" })]),
              inst("Badge", { Tone: "Navy", Size: "SM", Label: "C2", Dot: "false" })
            ])
          ]),
          profileSection("\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0643\u0641\u0627\u0621\u0627\u062A", "\u0645\u0627 \u062A\u062A\u0642\u0646\u0647 \u0645\u0646 \u0645\u0647\u0627\u0631\u0627\u062A \u062A\u0642\u0646\u064A\u0629 \u0648\u0628\u062D\u062B\u064A\u0629", "sparkles", [
            row({ w: "fill", gap: 8, wrap: true }, ["Python", "\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", "\u062A\u0639\u0644\u0651\u0645 \u0627\u0644\u0622\u0644\u0629", "SQL", "\u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u062A\u0642\u0646\u064A\u0629"].map((s) => inst("Chip", { State: "Selected", Label: s, Trailing: "true" })))
          ])
        ]),
        // side column
        col({ w: 320, gap: 16, h: "hug" }, [
          profileSection("\u062A\u0641\u0636\u064A\u0644\u0627\u062A \u0627\u0644\u062F\u0631\u0627\u0633\u0629", "\u0627\u0644\u062F\u0648\u0644 \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0648\u0627\u0644\u062A\u0645\u0648\u064A\u0644", "compass", [
            col({ gap: 10, w: "fill" }, [
              text("\u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629", { role: "meta", color: "text-muted", size: 11 }),
              row({ gap: 6, wrap: true }, ["\u062A\u0631\u0643\u064A\u0627", "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", "\u0647\u0648\u0644\u0646\u062F\u0627", "\u0641\u0646\u0644\u0646\u062F\u0627", "\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629"].map((c) => inst("Chip", { State: "Selected", Label: c, Trailing: "false" })))
            ]),
            col({ gap: 10, w: "fill" }, [
              text("\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u0641\u0636\u0644\u0629", { role: "meta", color: "text-muted", size: 11 }),
              row({ gap: 6, wrap: true }, ["\u0645\u0627\u062C\u0633\u062A\u064A\u0631", "\u062F\u0643\u062A\u0648\u0631\u0627\u0647"].map((c) => inst("Chip", { State: "Selected", Label: c, Trailing: "false" })))
            ]),
            col({ gap: 10, w: "fill" }, [
              text("\u062A\u0641\u0636\u064A\u0644\u0627\u062A \u0627\u0644\u062A\u0645\u0648\u064A\u0644", { role: "meta", color: "text-muted", size: 11 }),
              row({ gap: 6, wrap: true }, ["\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627"].map((c) => inst("Chip", { State: "Selected", Label: c, Trailing: "false" })))
            ])
          ], true),
          profileSection("\u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645\u0627\u062A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", "\u0627\u0644\u0645\u062C\u0627\u0644\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u062A\u0627\u0628\u0639\u0647\u0627", "book-open", [
            row({ gap: 6, wrap: true }, ["\u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628", "\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0639\u0644\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"].map((c) => inst("Chip", { State: "Selected", Label: c, Trailing: "false" })))
          ], true),
          card({ name: "Privacy note", pad: 16, gap: 10 }, [
            row({ gap: 8, align: "center" }, [icon("shield-check", { size: 18, color: "green/700" }), text("\u062E\u0635\u0648\u0635\u064A\u0629 \u0628\u064A\u0627\u0646\u0627\u062A\u0643", { role: "h4", color: "navy/900" })]),
            text("\u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0645\u062A\u0627\u062D \u0644\u0643 \u0641\u0642\u0637 \u0648\u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u0635\u0629 \u0644\u0623\u063A\u0631\u0627\u0636 \u0627\u0644\u062F\u0639\u0645. \u0644\u0627 \u064A\u064F\u0634\u0627\u0631\u0643 \u0645\u0639 \u0623\u064A \u062C\u0647\u0629 \u0645\u0627\u0646\u062D\u0629. \u064A\u0645\u0643\u0646\u0643 \u062A\u0646\u0632\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0623\u0648 \u062D\u0630\u0641 \u062D\u0633\u0627\u0628\u0643 \u0641\u064A \u0623\u064A \u0648\u0642\u062A.", { role: "body-sm", color: "text-2", size: 12, line: 20 })
          ])
        ])
      ])
    ], { mainPad: 28, gap: 20 });
  }
  function studentScreens() {
    return [
      { key: "stu-dashboard", page: "04", title: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628 \u2014 Student Dashboard", width: W.desktop, build: studentDashboard },
      { key: "stu-explorer", page: "02", title: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u2014 Scholarship Explorer", width: W.desktop, build: studentExplorer },
      { key: "stu-recommendations", page: "02", title: "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u2014 AI Recommendations", width: W.desktop, build: studentRecommendations },
      { key: "stu-saved", page: "02", title: "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629 \u2014 Saved Scholarships", width: W.desktop, build: studentSaved },
      { key: "stu-profile", page: "02", title: "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u2014 Student Profile", width: W.desktop, build: studentProfile }
    ];
  }

  // src/screens/scholarship-details.ts
  var S0 = SCHOLARSHIPS[0];
  function heroHeader() {
    return col({ name: "Detail header", w: "fill", h: "hug", bg: "surface", border: { color: "border", w: 1, side: "bottom" }, pt: 20, pb: 28, ps: W.pad, pe: W.pad, gap: 16 }, [
      inst("Breadcrumb", { "Item 1": "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Item 2": "\u0627\u0644\u0645\u0646\u062D", Current: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131" }),
      row({ w: "fill", gap: 24, align: "start", justify: "between" }, [
        col({ gap: 12, w: "fill", grow: true, h: "hug" }, [
          row({ gap: 8, align: "center", wrap: true }, [
            inst("Badge", { Tone: "Verified", Size: "MD", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }),
            inst("Badge", { Tone: "Featured", Size: "MD", Label: "\u0645\u0645\u064A\u0632\u0629", Dot: "false" }),
            inst("Badge", { Tone: "Navy", Size: "MD", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Dot: "false" }),
            inst("Badge", { Tone: "Neutral", Size: "MD", Label: "\u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0644\u062A\u0642\u062F\u064A\u0645", Dot: "false" })
          ]),
          text(S0.title, { role: "h1", color: "navy/900", w: "fill" }),
          text(S0.provider, { role: "body-lg", color: "text-2", w: "fill" }),
          row({ gap: 20, align: "center", wrap: true, pt: 4 }, [
            row({ gap: 6, align: "center" }, [icon("map-pin", { size: 16, color: "text-muted" }), text("\u062A\u0631\u0643\u064A\u0627", { role: "label", color: "text", weight: 500 })]),
            row({ gap: 6, align: "center" }, [icon("building", { size: 16, color: "text-muted" }), text("\u062C\u0627\u0645\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644", { role: "label", color: "text", weight: 500 })]),
            row({ gap: 6, align: "center" }, [icon("graduation-cap", { size: 16, color: "text-muted" }), text("\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647", { role: "label", color: "text", weight: 500 })]),
            row({ gap: 6, align: "center" }, [icon("languages", { size: 16, color: "text-muted" }), text("\u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629", { role: "label", color: "text", weight: 500 })])
          ])
        ]),
        // action panel
        col({ w: 300, h: "hug", p: 16, radius: "lg", bg: "bg", border: { color: "border", w: 1 }, gap: 10 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            col({ gap: 1 }, [text("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", { role: "meta", color: "text-muted" }), text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "h4", color: "navy/900" })]),
            row({ w: "hug", h: 32, ps: 10, pe: 10, radius: "md", bg: "warning/50", align: "center", justify: "center" }, [text("\u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627", { role: "label-sm", color: "warning/700", weight: 600 })])
          ]),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", "Trailing icon": "false", "Leading icon": "true" }, { "#Label": { text: "\u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A" } }, { w: "fill" }),
          row({ w: "fill", gap: 8 }, [
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u062D\u0641\u0638", "Trailing icon": "false" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0645\u0634\u0627\u0631\u0643\u0629", "Trailing icon": "false" }, void 0, { w: "fill" })
          ]),
          text("\u064A\u0646\u0642\u0644\u0643 \u0627\u0644\u0632\u0631 \u0625\u0644\u0649 \u0645\u0648\u0642\u0639 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629 \u0627\u0644\u0631\u0633\u0645\u064A \u0641\u064A \u0646\u0627\u0641\u0630\u0629 \u062C\u062F\u064A\u062F\u0629.", { role: "meta", color: "text-muted", size: 11, line: 16 })
        ])
      ])
    ]);
  }
  function stickySubnav() {
    return row({ name: "Section nav", w: "fill", h: 52, bg: "surface", ps: W.pad, pe: W.pad, border: { color: "border", w: 1, side: "bottom" }, align: "center", justify: "between" }, [
      row({ gap: 28, align: "center" }, [
        col({ gap: 0 }, [text("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", { role: "label", color: "navy/900", weight: 600 }), box({ w: "fill", h: 2, bg: "navy/900" })]),
        text("\u0627\u0644\u062A\u0645\u0648\u064A\u0644", { role: "label", color: "text-2", weight: 500 }),
        text("\u0627\u0644\u0623\u0647\u0644\u064A\u0629 \u0648\u0627\u0644\u0634\u0631\u0648\u0637", { role: "label", color: "text-2", weight: 500 }),
        text("\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A", { role: "label", color: "text-2", weight: 500 }),
        text("\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u062A\u0642\u062F\u064A\u0645", { role: "label", color: "text-2", weight: 500 }),
        text("\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F", { role: "label", color: "text-2", weight: 500 }),
        text("\u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0627\u0644\u062A\u062D\u0642\u0642", { role: "label", color: "text-2", weight: 500 })
      ]),
      row({ gap: 8, align: "center" }, [
        icon("shield-check", { size: 16, color: "green/700" }),
        text("\u0622\u062E\u0631 \u062A\u062D\u0642\u0642: 12 \u062F\u064A\u0633\u0645\u0628\u0631 2026", { role: "meta", color: "text-2", size: 12 })
      ])
    ]);
  }
  function inPageNav(active, items) {
    return col({ name: "In-page nav", w: 240, h: "hug", gap: 2, p: 12, radius: "lg", bg: "surface", border: { color: "border", w: 1 } }, [
      text("\u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629", { role: "overline", color: "text-muted", size: 11, upper: false }),
      ...items.map((it) => row({ w: "fill", h: 36, ps: 10, pe: 10, radius: "sm", bg: it === active ? "navy/50" : void 0, align: "center", gap: 8 }, [
        box({ w: 3, h: 16, radius: "full", bg: it === active ? "navy/900" : { token: "surface", a: 0 } }),
        text(it, { role: "label", color: it === active ? "navy/900" : "text-2", weight: it === active ? 600 : 500, size: 13 })
      ]))
    ]);
  }
  function overviewSection() {
    return col({ name: "Overview", w: "fill", h: "hug", gap: 16 }, [
      text("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", { role: "h2", color: "navy/900" }),
      text("\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 (T\xFCrkiye Burslar\u0131) \u0628\u0631\u0646\u0627\u0645\u062C \u062A\u0645\u0648\u064A\u0644 \u062D\u0643\u0648\u0645\u064A \u0634\u0627\u0645\u0644 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646 \u064A\u063A\u0637\u064A \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0628\u062F\u0644 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0648\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0635\u062D\u064A \u0648\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629. \u062A\u064F\u0642\u062F\u064E\u0651\u0645 \u0627\u0644\u0645\u0646\u062D\u0629 \u0644\u0644\u062F\u0631\u0627\u0633\u0629 \u0641\u064A \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u064A\u0629 \u0648\u0641\u0642 \u0642\u0627\u0626\u0645\u0629 \u062A\u062E\u0635\u0635\u0627\u062A \u0633\u0646\u0648\u064A\u0629 \u0645\u0639\u0644\u0646\u0629 \u0639\u0644\u0649 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629.", { role: "body-lg", color: "text", w: "fill" }),
      row({ w: "fill", gap: 16, wrap: true }, [
        keyValue("\u0646\u0648\u0639 \u0627\u0644\u0645\u0646\u062D\u0629", "\u062D\u0643\u0648\u0645\u064A\u0629 \xB7 \u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", { w: 220 }),
        keyValue("\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629", "\u0645\u0627\u062C\u0633\u062A\u064A\u0631 \xB7 \u062F\u0643\u062A\u0648\u0631\u0627\u0647", { w: 220 }),
        keyValue("\u0644\u063A\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u0629", "\u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629", { w: 220 }),
        keyValue("\u0645\u062F\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", "\u062D\u062A\u0649 4 \u0633\u0646\u0648\u0627\u062A", { w: 220 }),
        keyValue("\u0627\u0644\u062F\u0648\u0644\u0629", "\u062A\u0631\u0643\u064A\u0627", { w: 220 })
      ])
    ]);
  }
  function fundingSection() {
    const items = [
      { ico: "wallet", t: "\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", d: "\u062A\u063A\u0637\u064A\u0629 \u0643\u0627\u0645\u0644\u0629 \u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0641\u064A \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0645\u0642\u0628\u0648\u0644." },
      { ico: "hand-coins", t: "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", d: "\u0628\u062F\u0644 \u0645\u0639\u064A\u0634\u0629 \u064A\u064F\u0635\u0631\u0641 \u0634\u0647\u0631\u064A\u064B\u0627 \u062D\u0633\u0628 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0648\u0637\u0628\u064A\u0639\u0629 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C." },
      { ico: "heart-pulse", t: "\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0635\u062D\u064A", d: "\u062A\u0623\u0645\u064A\u0646 \u0635\u062D\u064A \u0634\u0627\u0645\u0644 \u062E\u0644\u0627\u0644 \u0641\u062A\u0631\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0641\u064A \u062A\u0631\u0643\u064A\u0627." },
      { ico: "plane", t: "\u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0633\u0641\u0631", d: "\u062A\u0630\u0643\u0631\u0629 \u0630\u0647\u0627\u0628 \u0648\u0639\u0648\u062F\u0629 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0648\u0646\u0647\u0627\u064A\u0629 \u0641\u062A\u0631\u0629 \u0627\u0644\u0645\u0646\u062D\u0629." },
      { ico: "languages", t: "\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629", d: "\u0633\u0646\u0629 \u062A\u062D\u0636\u064A\u0631\u064A\u0629 \u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0642\u0628\u0648\u0644\u064A\u0646 \u0641\u064A \u0627\u0644\u0628\u0631\u0627\u0645\u062C \u0627\u0644\u062A\u0631\u0643\u064A\u0629." },
      { ico: "house", t: "\u0627\u0644\u0633\u0643\u0646 \u0627\u0644\u062C\u0627\u0645\u0639\u064A", d: "\u0623\u0648\u0644\u0648\u064A\u0629 \u0641\u064A \u0627\u0644\u0625\u0642\u0627\u0645\u0629 \u0628\u0627\u0644\u0633\u0643\u0646 \u0627\u0644\u0637\u0644\u0627\u0628\u064A \u0627\u0644\u062A\u0627\u0628\u0639 \u0644\u0644\u062C\u0627\u0645\u0639\u0629." }
    ];
    return col({ name: "Funding", w: "fill", h: "hug", gap: 16 }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        col({ gap: 4 }, [text("\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629", { role: "h2", color: "navy/900" }), text("\u0645\u0627 \u062A\u0634\u0645\u0644\u0647 \u0627\u0644\u0645\u0646\u062D\u0629 \u0643\u0644\u064A\u064B\u0627 \u0648\u0645\u0627 \u064A\u0628\u0642\u0649 \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0644\u0628.", { role: "body", color: "text-2" })]),
        inst("Badge", { Tone: "Featured", Size: "MD", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Dot: "false" })
      ]),
      row({ w: "fill", gap: 16, wrap: true, cols: 3 }, items.map(
        (it) => card({ name: "Funding item", pad: 16, gap: 10 }, [
          row({ w: "fill", gap: 10, align: "center" }, [
            row({ w: 36, h: 36, radius: "md", bg: "green/50", align: "center", justify: "center" }, [icon(it.ico, { size: 18, color: "green/700" })]),
            text(it.t, { role: "h5", color: "navy/900", weight: 600, size: 14, line: 22 })
          ]),
          text(it.d, { role: "body-sm", color: "text-2", size: 13, line: 21 })
        ])
      )),
      inst("Alert", { Tone: "Info", Title: "\u0645\u0644\u0627\u062D\u0638\u0629 \u0639\u0646 \u0627\u0644\u062A\u063A\u0637\u064A\u0629", Message: "\u0644\u0627 \u062A\u062A\u0636\u0645\u0646 \u0627\u0644\u0645\u0646\u062D\u0629 \u0628\u0639\u0636 \u0627\u0644\u0646\u0641\u0642\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0645\u062B\u0644 \u0627\u0644\u0633\u0643\u0646 \u0627\u0644\u062E\u0627\u0635 \u062E\u0627\u0631\u062C \u0627\u0644\u062D\u0631\u0645. \u0631\u0627\u062C\u0639 \u0627\u0644\u062F\u0644\u064A\u0644 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0644\u0637\u0627\u0644\u0628 \u0644\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0643\u0627\u0645\u0644\u0629." })
    ]);
  }
  function eligibilityRow(label, value, state) {
    const t = {
      met: { ico: "circle-check", c: "green/700", bg: "green/50", b: "green/200", tag: "\u0645\u0633\u062A\u0648\u0641\u0649", tc: "Verified" },
      near: { ico: "circle-alert", c: "warning/700", bg: "warning/50", b: "warning/border", tag: "\u0642\u0631\u064A\u0628", tc: "Pending" },
      missing: { ico: "circle-x", c: "error/700", bg: "error/50", b: "error/border", tag: "\u063A\u064A\u0631 \u0645\u0633\u062A\u0648\u0641\u0649", tc: "Rejected" },
      info: { ico: "info", c: "info/700", bg: "info/50", b: "info/border", tag: "\u0645\u0639\u0644\u0648\u0645\u0629", tc: "Info" }
    }[state];
    return row({ w: "fill", gap: 12, p: 14, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center" }, [
      row({ w: 32, h: 32, radius: "sm", bg: t.bg, align: "center", justify: "center" }, [icon(t.ico, { size: 18, color: t.c })]),
      col({ gap: 1, w: "fill", grow: true }, [text(label, { role: "label", color: "navy/900", weight: 600, size: 14, line: 22 }), text(value, { role: "body-sm", color: "text-2", size: 13, line: 20 })]),
      inst("Badge", { Tone: t.tc, Size: "SM", Label: t.tag, Dot: "false" })
    ]);
  }
  function eligibilitySection() {
    return col({ name: "Eligibility", w: "fill", h: "hug", gap: 16 }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        col({ gap: 4 }, [text("\u0627\u0644\u0623\u0647\u0644\u064A\u0629 \u0648\u0627\u0644\u0634\u0631\u0648\u0637 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", { role: "h2", color: "navy/900" }), text("\u0645\u0642\u0627\u0631\u0646\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0644\u0645\u0644\u0641\u0643 \u0645\u0639 \u0627\u0644\u0634\u0631\u0648\u0637 \u0627\u0644\u0645\u0639\u0644\u0646\u0629 \u2014 \u0627\u0644\u062D\u0627\u0644\u0629 \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0625\u0631\u0634\u0627\u062F\u064A\u0629 \u0641\u0642\u0637.", { role: "body", color: "text-2" })]),
        inst("Badge", { Tone: "Verified", Size: "MD", Label: "3 \u0645\u0646 6 \u0645\u0633\u062A\u0648\u0641\u0627\u0629", Dot: "false" })
      ]),
      card({ name: "Eligibility card", pad: 16, gap: 10 }, [
        eligibilityRow("\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u0645\u0639\u062F\u0644", "3.00 \u0645\u0646 4.00 \u2014 \u0645\u0639\u062F\u0644\u0643 3.62", "met"),
        eligibilityRow("\u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0645\u0642\u0628\u0648\u0644", "\u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628 \u0648\u0627\u0644\u0647\u0646\u062F\u0633\u0629 \u0648\u062A\u0642\u0646\u064A\u0629 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u2014 \u062A\u062E\u0635\u0635\u0643: \u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628", "met"),
        eligibilityRow("\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629", "\u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 (\u0633\u0646\u0629 \u0623\u062E\u064A\u0631\u0629) \u0623\u0648 \u062E\u0631\u064A\u062C \u2014 \u0623\u0646\u062A \u0641\u064A \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629", "met"),
        eligibilityRow("\u0634\u0631\u0637 \u0627\u0644\u0639\u0645\u0631", "\u0623\u0644\u0627 \u064A\u0632\u064A\u062F \u0627\u0644\u0639\u0645\u0631 \u0639\u0644\u0649 30 \u0633\u0646\u0629 \u0644\u0644\u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u2014 \u062A\u0646\u0637\u0628\u0642 \u0639\u0644\u064A\u0643", "near"),
        eligibilityRow("\u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0644\u063A\u0629", "IELTS 6.5 \u0623\u0648 TOEFL 79 \u0623\u0648 \u0634\u0647\u0627\u062F\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 \u0644\u062F\u064A\u0643 IELTS 7.0", "met"),
        eligibilityRow("\u062E\u0637\u0627\u0628 \u0627\u0644\u062A\u0648\u0635\u064A\u0629", "\u062E\u0637\u0627\u0628\u0627 \u062A\u0648\u0635\u064A\u0629 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u2014 \u0644\u062F\u064A\u0643 \u062E\u0637\u0627\u0628 \u0648\u0627\u062D\u062F \u062C\u0627\u0647\u0632", "missing")
      ]),
      row({ w: "fill", gap: 8, align: "center" }, [
        icon("info", { size: 14, color: "text-muted" }),
        text("\u062A\u064F\u062D\u062F\u0651\u062B \u0647\u0630\u0647 \u0627\u0644\u0645\u0642\u0627\u0631\u0646\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0639\u0646\u062F \u062A\u0639\u062F\u064A\u0644 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A. \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u0623\u0647\u0644\u064A\u0629 \u064A\u0639\u0648\u062F \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629.", { role: "meta", color: "text-muted", size: 12, line: 18 })
      ])
    ]);
  }
  function languageSection() {
    const req = (lang, min, prov, ok) => row({ w: "fill", gap: 12, p: 14, radius: "md", bg: "bg", align: "center" }, [
      row({ w: 36, h: 36, radius: "sm", bg: ok ? "green/50" : "warning/50", align: "center", justify: "center" }, [text(lang, { role: "meta", color: ok ? "green/700" : "warning/700", weight: 700, size: 11, line: 14, script: "en" })]),
      col({ gap: 1, w: "fill", grow: true }, [text(`${lang === "EN" ? "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629" : "\u0627\u0644\u062A\u0631\u0643\u064A\u0629"} \u2014 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649`, { role: "label", color: "navy/900", weight: 600, size: 14 }), text(min, { role: "body-sm", color: "text-2" })]),
      col({ gap: 1, align: "end", w: "hug" }, [text("\u0625\u062B\u0628\u0627\u062A\u0643", { role: "meta", color: "text-muted", size: 11 }), text(prov, { role: "label", color: ok ? "green/700" : "warning/700", weight: 600, script: "en" })]),
      icon(ok ? "circle-check" : "circle-alert", { size: 18, color: ok ? "green/600" : "warning/600" })
    ]);
    return card({ name: "Language requirements", pad: 20, gap: 12 }, [
      row({ gap: 10, align: "center" }, [icon("languages", { size: 20, color: "navy/800" }), text("\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0644\u063A\u0629", { role: "h4", color: "navy/900" })]),
      req("EN", "IELTS 6.5 \xB7 TOEFL iBT 79", "IELTS 7.0 \u2713", true),
      req("TR", "T\xD6MER C1 \u0623\u0648 \u0633\u0646\u0629 \u062A\u062D\u0636\u064A\u0631\u064A\u0629", "\u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631", false),
      text("\u064A\u0643\u0641\u064A \u0625\u062B\u0628\u0627\u062A \u0625\u062D\u062F\u0649 \u0627\u0644\u0644\u063A\u062A\u064A\u0646\u060C \u0628\u062D\u0633\u0628 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u064A \u062A\u064F\u062F\u0631\u064E\u0651\u0633 \u0628\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635.", { role: "meta", color: "text-muted", size: 12, line: 18 })
    ]);
  }
  function documentsSection() {
    return col({ name: "Documents", w: "fill", h: "hug", gap: 16 }, [
      text("\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629", { role: "h2", color: "navy/900" }),
      text("\u062C\u0647\u0651\u0632 \u0645\u0633\u062A\u0646\u062F\u0627\u062A\u0643 \u0642\u0628\u0644 \u0628\u062F\u0621 \u0627\u0644\u0637\u0644\u0628. \u062A\u064F\u0631\u0641\u0639 \u0646\u0633\u062E \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0648\u0627\u0636\u062D\u0629 \u0639\u0628\u0631 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629\u060C \u0648\u0642\u062F \u064A\u064F\u0637\u0644\u0628 \u0623\u0635\u0644\u0647\u0627 \u0644\u0627\u062D\u0642\u064B\u0627.", { role: "body", color: "text-2" }),
      col({ w: "fill", gap: 8, h: "hug" }, DOCUMENTS.map(
        (d, i) => inst("DocRow", { State: i === 0 || i === 1 || i === 2 ? "Uploaded" : i === 4 ? "Missing" : d.required ? "Required" : "Optional", Name: d.name })
      ))
    ]);
  }
  function procedureSection() {
    const st = [
      { n: "1", t: "\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628 \u0639\u0644\u0649 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629", d: "\u0633\u062C\u0651\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0648\u0623\u0636\u0641 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0648\u062A\u0637\u0627\u0628\u0642 \u0645\u0639 \u0627\u0644\u0637\u0644\u0628." },
      { n: "2", t: "\u062A\u0639\u0628\u0626\u0629 \u0627\u0644\u0637\u0644\u0628 \u0648\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062A\u062E\u0635\u0635\u0627\u062A", d: "\u0627\u062E\u062A\u0631 \u062D\u062A\u0649 12 \u062A\u062E\u0635\u0635\u064B\u0627 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u062D\u0633\u0628 \u0627\u0644\u0623\u0641\u0636\u0644\u064A\u0629." },
      { n: "3", t: "\u0631\u0641\u0639 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A", d: "\u0627\u0631\u0641\u0639 \u0627\u0644\u0634\u0647\u0627\u062F\u0627\u062A \u0648\u062E\u0637\u0627\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0629 \u0648\u062E\u0637\u0627\u0628 \u0627\u0644\u062F\u0627\u0641\u0639 \u0648\u0627\u0644\u062C\u0648\u0627\u0632." },
      { n: "4", t: "\u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0642\u0628\u0644 \u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", d: "\u0627\u062D\u0631\u0635 \u0639\u0644\u0649 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0642\u0628\u0644 20 \u064A\u0646\u0627\u064A\u0631 2027." },
      { n: "5", t: "\u0627\u0644\u0645\u0642\u0627\u0628\u0644\u0629 \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629", d: "\u062A\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0644\u062C\u0646\u0629 \u0645\u0639 \u0627\u0644\u0645\u0631\u0634\u062D\u064A\u0646 \u062B\u0645 \u062A\u064F\u0639\u0644\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0639\u0644\u0649 \u0627\u0644\u062D\u0633\u0627\u0628." }
    ];
    return col({ name: "Procedure", w: "fill", h: "hug", gap: 16 }, [
      text("\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u062A\u0642\u062F\u064A\u0645", { role: "h2", color: "navy/900" }),
      col({ w: "fill", gap: 4, h: "hug" }, st.map(
        (s, i) => row({ w: "fill", gap: 14, align: "start" }, [
          col({ w: 32, h: "hug", align: "center", gap: 0 }, [
            row({ w: 32, h: 32, radius: "full", bg: i === 0 ? "navy/900" : "navy/50", align: "center", justify: "center" }, [text(s.n, { role: "label", color: i === 0 ? "text-on-navy" : "navy/800", weight: 700, script: "en" })]),
            i < st.length - 1 ? box({ w: 2, h: 44, bg: "border" }) : frame({ hidden: true })
          ]),
          col({ gap: 2, w: "fill", grow: true, pb: 12 }, [text(s.t, { role: "h5", color: "navy/900", weight: 600 }), text(s.d, { role: "body-sm", color: "text-2" })])
        ])
      ))
    ]);
  }
  function datesSection() {
    const items = [
      { state: "Done", t: "\u0641\u062A\u062D \u0628\u0627\u0628 \u0627\u0644\u062A\u0642\u062F\u064A\u0645", d: "1 \u064A\u0646\u0627\u064A\u0631 2027" },
      { state: "Current", t: "\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u062A\u0642\u062F\u064A\u0645", d: "20 \u064A\u0646\u0627\u064A\u0631 2027 \xB7 \u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627" },
      { state: "Upcoming", t: "\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0645\u0631\u0634\u062D\u064A\u0646 \u0644\u0644\u0645\u0642\u0627\u0628\u0644\u0629", d: "\u0645\u0627\u0631\u0633 2027" },
      { state: "Upcoming", t: "\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629", d: "\u0623\u0628\u0631\u064A\u0644 2027" }
    ];
    return card({ name: "Important dates", pad: 20, gap: 6 }, [
      row({ gap: 10, align: "center", pb: 8 }, [icon("calendar-days", { size: 20, color: "navy/800" }), text("\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u0647\u0645\u0629", { role: "h4", color: "navy/900" })]),
      ...items.map((i) => inst("TimelineItem", { State: i.state, Title: i.t, Date: i.d, Note: "" }))
    ]);
  }
  function sourceSection() {
    return card({ name: "Source & verification", pad: 20, gap: 14 }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        row({ gap: 10, align: "center" }, [icon("shield-check", { size: 20, color: "green/700" }), text("\u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0627\u0644\u062A\u062D\u0642\u0642", { role: "h4", color: "navy/900" })]),
        inst("Badge", { Tone: "Verified", Size: "MD", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" })
      ]),
      box({ w: "fill", h: 1, bg: "border" }),
      row({ w: "fill", gap: 16 }, [keyValue("\u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0635\u0644\u0629", { grow: true }), keyValue("\u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u062A\u062D\u0642\u0642", "12 \u062F\u064A\u0633\u0645\u0628\u0631 2026", { grow: true })]),
      row({ w: "fill", gap: 16 }, [keyValue("\u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", "turkiyeburslari.gov.tr", { grow: true }), keyValue("\u0627\u0644\u0645\u0633\u0624\u0648\u0644 \u0639\u0646 \u0627\u0644\u062A\u062D\u0642\u0642", "\u0641\u0631\u064A\u0642 \u062A\u062D\u0642\u0642 \u0645\u0633\u0627\u0631", { grow: true })]),
      row({ w: "fill", gap: 10, align: "center", p: 10, radius: "md", bg: "green/50" }, [
        icon("history", { size: 16, color: "green/700" }),
        text("\u0633\u062C\u0644 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A: \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A (9 \u062F\u064A\u0633\u0645\u0628\u0631 2026) \xB7 \u0625\u0636\u0627\u0641\u0629 \u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u063A\u0637\u064A\u0629 (28 \u0646\u0648\u0641\u0645\u0628\u0631 2026).", { role: "meta", color: "green/700", size: 12, line: 18, w: "fill", grow: true })
      ]),
      row({ w: "fill", gap: 8, align: "center" }, [icon("external-link", { size: 14, color: "navy/800" }), text("\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A \u2014 turkiyeburslari.gov.tr", { role: "label", color: "navy/800", weight: 600 })])
    ]);
  }
  function disclaimerBar() {
    return row({ w: "fill", gap: 10, align: "center", p: 14, radius: "md", bg: "bg", border: { color: "border", w: 1 } }, [
      icon("info", { size: 16, color: "text-muted" }),
      text("\u0645\u0633\u0627\u0631 \u0645\u0646\u0635\u0629 \u0645\u0639\u0644\u0648\u0645\u0627\u062A\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629 \u0648\u0644\u0627 \u064A\u0642\u062F\u0651\u0645 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0646\u064A\u0627\u0628\u0629 \u0639\u0646\u0643. \u062A\u064F\u0642\u062F\u064E\u0651\u0645 \u062C\u0645\u064A\u0639 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0639\u0628\u0631 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0631\u0633\u0645\u064A\u0629 \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629.", { role: "meta", color: "text-2", size: 12, line: 18, w: "fill", grow: true })
    ]);
  }
  function detailsScreens() {
    const page = (opts = {}) => col({ name: opts.signedIn ? "Scholarship details / signed-in" : "Scholarship details / public", w: W.desktop, h: "hug", bg: "bg" }, [
      opts.signedIn ? frame({ hidden: true }) : inst("PublicHeader", { State: "Default", Auth: "Guest" }, void 0, { name: "Header" }),
      opts.signedIn ? row({ w: "fill", h: 64, bg: "surface", ps: 48, pe: 48, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        row({ gap: 16, align: "center" }, [inst("LogoBlock"), inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0637\u0627\u0644\u0628", Dot: "false" })]),
        row({ gap: 12, align: "center" }, [icon("bell", { size: 18, color: "text-2" }), inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" }), text("\u0633\u0627\u0631\u0629 \u0625\u0628\u0631\u0627\u0647\u064A\u0645", { role: "label", color: "text", weight: 500 })])
      ]) : frame({ hidden: true }),
      heroHeader(),
      stickySubnav(),
      // body grid
      row({ w: "fill", h: "hug", ps: W.pad, pe: W.pad, pt: 32, pb: 48, gap: 32, align: "start" }, [
        // main col
        col({ w: "fill", grow: true, h: "hug", gap: 40 }, [
          overviewSection(),
          fundingSection(),
          eligibilitySection(),
          row({ w: "fill", gap: 24, align: "start" }, [col({ w: "fill", grow: true, gap: 0 }, [languageSection()]), col({ w: "fill", grow: true, gap: 0 }, [sourceSection()])]),
          documentsSection(),
          procedureSection()
        ]),
        // aside
        col({ w: 300, h: "hug", gap: 16 }, [
          inPageNav("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", ["\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", "\u0627\u0644\u062A\u0645\u0648\u064A\u0644", "\u0627\u0644\u0623\u0647\u0644\u064A\u0629 \u0648\u0627\u0644\u0634\u0631\u0648\u0637", "\u0627\u0644\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0644\u063A\u0648\u064A\u0629", "\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A", "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u062A\u0642\u062F\u064A\u0645", "\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u0647\u0645\u0629", "\u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0627\u0644\u062A\u062D\u0642\u0642"]),
          card({ name: "Key facts", pad: 16, gap: 12 }, [
            text("\u062D\u0642\u0627\u0626\u0642 \u0633\u0631\u064A\u0639\u0629", { role: "h5", color: "navy/900", weight: 600, size: 14 }),
            row({ w: "fill", justify: "between" }, [text("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", { role: "meta", color: "text-muted" }), text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "label", color: "navy/900", weight: 600, script: "ar" })]),
            row({ w: "fill", justify: "between" }, [text("\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A", { role: "meta", color: "text-muted" }), text("\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647", { role: "label", color: "navy/900", weight: 600 })]),
            row({ w: "fill", justify: "between" }, [text("\u0627\u0644\u0644\u063A\u0629", { role: "meta", color: "text-muted" }), text("TR / EN", { role: "label", color: "navy/900", weight: 600, script: "en" })]),
            row({ w: "fill", justify: "between" }, [text("\u0627\u0644\u062A\u063A\u0637\u064A\u0629", { role: "meta", color: "text-muted" }), text("\u0643\u0627\u0645\u0644\u0629", { role: "label", color: "navy/900", weight: 600 })]),
            row({ w: "fill", justify: "between" }, [text("\u0639\u062F\u062F \u0627\u0644\u0645\u0642\u0627\u0639\u062F", { role: "meta", color: "text-muted" }), text("\u0633\u0646\u0648\u064A \xB7 \u0645\u0641\u062A\u0648\u062D", { role: "label", color: "navy/900", weight: 600 })])
          ]),
          datesSection(),
          inst("Tip", { Title: "\u0647\u0644 \u062A\u0631\u064A\u062F \u062D\u0641\u0638 \u0627\u0644\u0645\u0646\u062D\u0629\u061F", Body: "\u0627\u062D\u0641\u0638\u0647\u0627 \u0644\u062A\u062A\u0627\u0628\u0639 \u0623\u064A \u062A\u063A\u064A\u064A\u0631 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0623\u0648 \u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u062A\u0638\u0647\u0631 \u0636\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0627\u062A." })
        ])
      ]),
      col({ w: "fill", h: "hug", ps: W.pad, pe: W.pad, pb: 32 }, [disclaimerBar()]),
      opts.signedIn ? frame({ hidden: true }) : inst("PublicFooter", {}, void 0, { name: "Footer" })
    ]);
    return [
      { key: "det-public", page: "03", title: "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062D\u0629 \u2014 Scholarship Details (Public, 1440)", width: W.desktop, build: () => page({ signedIn: false }) },
      { key: "det-student", page: "03", title: "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062D\u0629 \u2014 Scholarship Details (Signed-in student)", width: W.desktop, build: () => page({ signedIn: true }) }
    ];
  }

  // src/screens/admin.ts
  var ADMIN_NAV2 = [
    { icon: "layout-dashboard", label: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629" },
    { icon: "graduation-cap", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D", badge: "12" },
    { icon: "clipboard-check", label: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", badge: "3" },
    { icon: "link", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0635\u0627\u062F\u0631" },
    { icon: "users", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0627\u0628" },
    { icon: "sparkles", label: "\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A" },
    { icon: "bell", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A" },
    { icon: "history", label: "\u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637" }
  ];
  function adminSidebar(active) {
    return col({ name: "Admin sidebar", w: 248, h: "fill", bg: "surface", border: { color: "border", w: 1, side: "end" }, gap: 0 }, [
      row({ w: "fill", h: 72, ps: 20, pe: 20, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        inst("LogoBlock"),
        inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0627\u0644\u0625\u062F\u0627\u0631\u0629", Dot: "false" })
      ]),
      col({ w: "fill", gap: 4, pt: 16, pb: 16, ps: 12, pe: 12, h: "hug" }, [
        text("\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0639\u0645\u0644", { role: "overline", color: "text-muted", upper: false, size: 11, line: 16, weight: 600 }),
        ...ADMIN_NAV2.map((it) => {
          const on = it.label === active;
          return row({ w: "fill", h: 40, gap: 10, ps: 12, pe: 12, radius: "md", bg: on ? "navy/900" : void 0, align: "center" }, [
            icon(it.icon, { size: 18, color: on ? "text-on-navy" : "text-2" }),
            text(it.label, { role: "label", color: on ? "text-on-navy" : "text-2", weight: on ? 600 : 500, w: "fill", grow: true, truncate: true }),
            it.badge ? row({ w: 22, h: 20, radius: "full", bg: on ? { token: "surface", a: 0.16 } : "bg-subtle", align: "center", justify: "center" }, [
              text(it.badge, { role: "meta", color: on ? "text-on-navy" : "text-2", weight: 600, size: 11, line: 14, script: "en" })
            ]) : frame({ hidden: true, w: 0, h: 0 })
          ]);
        })
      ]),
      col({ w: "fill", p: 12, h: "hug" }, [
        col({ w: "fill", gap: 8, p: 14, radius: "lg", bg: "navy/50", h: "hug" }, [
          row({ gap: 8, align: "center" }, [icon("clipboard-check", { size: 16, color: "navy/800" }), text("\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", { role: "label", color: "navy/900", weight: 600 })]),
          text("3 \u0645\u0646\u062D \u062C\u062F\u064A\u062F\u0629 \u062A\u062D\u062A\u0627\u062C \u062A\u062D\u0642\u0642\u064B\u0627 \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631.", { role: "meta", color: "text-2", size: 12, line: 18 }),
          inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0641\u062A\u062D \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", "Trailing icon": "false" }, void 0, { w: "fill" })
        ])
      ]),
      spacer(true),
      row({ w: "fill", gap: 10, p: 16, align: "center", border: { color: "border", w: 1, side: "top" } }, [
        inst("Avatar", { Size: "MD", Tone: "Green", Initials: "\u0644\u062D" }),
        col({ gap: 1, w: "fill", grow: true }, [text("\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646", { role: "label", color: "text", weight: 600, truncate: true }), text("\u0645\u0634\u0631\u0641\u0629 \u0645\u0646\u062D", { role: "meta", color: "text-muted", truncate: true })]),
        icon("log-out", { size: 18, color: "text-muted" })
      ])
    ]);
  }
  function adminTopbar(title, subtitle, action) {
    return row({ name: "Admin topbar", w: "fill", h: 72, bg: "surface", ps: 32, pe: 32, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
      col({ gap: 0, w: "hug", h: "hug" }, [text(title, { role: "h5", color: "navy/900", weight: 600, size: 17, line: 24 }), text(subtitle, { role: "meta", color: "text-muted" })]),
      row({ gap: 10, align: "center" }, [
        row({ dir: "row", gap: 8, w: 280, h: 38, ps: 12, pe: 12, radius: "md", bg: "bg", align: "center" }, [icon("search", { size: 16, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u0645\u0646\u062D \u0648\u0627\u0644\u0637\u0644\u0627\u0628\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })]),
        row({ w: 38, h: 38, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("bell", { size: 18, color: "text-2" })]),
        action ? inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: action, "Leading icon": "true", "Trailing icon": "false" }) : frame({ hidden: true })
      ])
    ]);
  }
  function adminShell(active, title, subtitle, main2, action, gap = 20, pad = 28) {
    return row({ name: `Admin / ${title}`, w: W.desktop, h: "hug", bg: "bg", align: "stretch" }, [
      adminSidebar(active),
      col({ name: "Main", w: "fill", grow: true, h: "hug", gap: 0 }, [
        adminTopbar(title, subtitle, action),
        col({ name: "Content", w: "fill", h: "hug", p: pad, gap }, main2)
      ])
    ]);
  }
  function adminOverview() {
    return adminShell("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", "\u0645\u0644\u062E\u0635 \u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u0646\u0635\u0629 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", [
      // KPI row 1
      row({ w: "fill", gap: 16, align: "stretch" }, [
        inst("KpiCard", { Tone: "Navy", Label: "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0646\u062D", Value: "1,284", Delta: "+4.2%", Note: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064A" }),
        inst("KpiCard", { Tone: "Green", Label: "\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629", Value: "1,102", Delta: "+2.8%", Note: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064A" }),
        inst("KpiCard", { Tone: "Warning", Label: "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u062A\u062D\u0642\u0642", Value: "38", Delta: "\u200E-6", Note: "\u0645\u0646\u0630 \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639" }),
        inst("KpiCard", { Tone: "Neutral", Label: "\u0645\u0646\u062D \u0645\u0646\u062A\u0647\u064A\u0629", Value: "144", Delta: "+12", Note: "\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627" }),
        inst("KpiCard", { Tone: "Green", Label: "\u0637\u0644\u0627\u0628 \u0645\u0633\u062C\u0651\u0644\u0648\u0646", Value: "12,400", Delta: "+3.1%", Note: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064A" })
      ]),
      // chart + queue row
      row({ w: "fill", gap: 20, align: "start" }, [
        card({ name: "Growth chart", w: "fill", grow: true, pad: 20, gap: 16 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            col({ gap: 2 }, [text("\u0646\u0645\u0648 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629", { role: "h4", color: "navy/900" }), text("\u0639\u062F\u062F \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u0634\u0647\u0631\u064A\u064B\u0627 \u062E\u0644\u0627\u0644 12 \u0634\u0647\u0631\u064B\u0627", { role: "meta", color: "text-muted", size: 12 })]),
            row({ gap: 8, align: "center" }, [
              inst("Badge", { Tone: "Navy", Size: "SM", Label: "12 \u0634\u0647\u0631\u064B\u0627", Dot: "false" }),
              icon("chevron-down", { size: 16, color: "text-muted" })
            ])
          ]),
          // simple bar chart (12 bars) — pure shapes
          row({ w: "fill", h: 200, gap: 10, align: "end", justify: "between", pt: 8 }, [42, 55, 48, 62, 58, 70, 66, 78, 72, 86, 80, 94].map(
            (v, i) => col({ w: "fill", grow: true, h: "hug", align: "center", gap: 6 }, [
              row({ w: "fill", h: Math.round(v * 1.6), radius: "xs", bg: i === 11 ? "green/600" : "navy/200" }, []),
              text(["\u064A\u0646\u0627", "\u0641\u0628\u0631", "\u0645\u0627\u0631", "\u0623\u0628\u0631", "\u0645\u0627\u064A", "\u064A\u0648\u0646", "\u064A\u0648\u0644", "\u0623\u063A\u0633", "\u0633\u0628\u062A", "\u0623\u0643\u062A", "\u0646\u0648\u0641", "\u062F\u064A\u0633"][i], { role: "meta", color: "text-muted", size: 10, line: 14, align: "center" })
            ])
          ))
        ]),
        // verification queue
        card({ name: "Verification queue", w: 400, pad: 20, gap: 12 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            row({ gap: 8, align: "center" }, [icon("clipboard-check", { size: 18, color: "navy/900" }), text("\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", { role: "h4", color: "navy/900" })]),
            inst("Badge", { Tone: "Pending", Size: "SM", Label: "3 \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", Dot: "false" })
          ]),
          ...["\u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u0646\u0631\u0648\u064A\u062C\u064A\u0629 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646", "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0644\u0643 \u0641\u0647\u062F \u0644\u0644\u0647\u0646\u062F\u0633\u0629"].map(
            (t, i) => row({ w: "fill", gap: 10, p: 12, radius: "md", bg: "bg", align: "center" }, [
              col({ w: 32, h: 32, radius: "sm", bg: "warning/50", align: "center", justify: "center" }, [icon("hourglass", { size: 16, color: "warning/700" })]),
              col({ gap: 1, w: "fill", grow: true }, [text(t, { role: "label", color: "navy/900", weight: 600, size: 12, line: 18, truncate: true }), text(["\u0623\u064F\u0631\u0633\u0644\u062A \u0623\u0645\u0633 \xB7 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", "\u0623\u064F\u0631\u0633\u0644\u062A \u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646 \xB7 SIU", "\u0623\u064F\u0631\u0633\u0644\u062A \u0642\u0628\u0644 3 \u0623\u064A\u0627\u0645 \xB7 \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0644\u0643 \u0641\u0647\u062F"][i], { role: "meta", color: "text-muted", size: 11, line: 16, truncate: true })]),
              icon("chevron-left", { size: 16, color: "text-muted" })
            ])
          ),
          inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0641\u062A\u062D \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", "Trailing icon": "false" }, void 0, { w: "fill" })
        ])
      ]),
      // bottom: recent activity + sources health
      row({ w: "fill", gap: 20, align: "start" }, [
        card({ name: "Activity", w: "fill", grow: true, pad: 20, gap: 12 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            text("\u0622\u062E\u0631 \u0627\u0644\u0646\u0634\u0627\u0637\u0627\u062A", { role: "h4", color: "navy/900" }),
            text("\u0639\u0631\u0636 \u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u0643\u0627\u0645\u0644", { role: "label-sm", color: "navy/800", weight: 600 })
          ]),
          ...ACTIVITY.slice(0, 4).map((a) => row({ w: "fill", gap: 12, align: "center", pt: 8, pb: 8, border: { color: "border", w: 1, side: "bottom" } }, [
            inst("Avatar", { Size: "SM", Tone: a.actor === "\u0627\u0644\u0646\u0638\u0627\u0645" ? "Neutral" : "Navy", Initials: a.actor === "\u0627\u0644\u0646\u0638\u0627\u0645" ? "\u0646\u0638" : a.actor.slice(0, 2) }),
            col({ gap: 1, w: "fill", grow: true }, [text(`${a.actor} ${a.action}`, { role: "body-sm", color: "text", size: 13, line: 20, weight: 500 }), text(a.time, { role: "meta", color: "text-muted", size: 11, line: 16 })]),
            inst("Badge", { Tone: "Neutral", Size: "SM", Label: a.target, Dot: "false" })
          ]))
        ]),
        card({ name: "Source health", w: 420, pad: 20, gap: 12 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            row({ gap: 8, align: "center" }, [icon("link", { size: 18, color: "navy/900" }), text("\u0635\u062D\u0629 \u0627\u0644\u0645\u0635\u0627\u062F\u0631", { role: "h4", color: "navy/900" })]),
            inst("Badge", { Tone: "Verified", Size: "SM", Label: "4 \u0645\u0646 6 \u062A\u0639\u0645\u0644", Dot: "false" })
          ]),
          ...SOURCES.slice(0, 4).map((s) => row({ w: "fill", gap: 10, align: "center" }, [
            icon(s.status === "verified" ? "circle-check" : "circle-alert", { size: 16, color: s.status === "verified" ? "green/600" : "warning/600" }),
            col({ gap: 0, w: "fill", grow: true }, [text(s.name, { role: "label", color: "navy/900", weight: 500, size: 13, line: 18, truncate: true }), text(`${s.type} \xB7 ${s.scholarships} \u0645\u0646\u062D\u0629`, { role: "meta", color: "text-muted", size: 11, line: 16 })]),
            text(s.lastCheck, { role: "meta", color: "text-muted", size: 12 })
          ]))
        ])
      ])
    ]);
  }
  function tableHeader() {
    return row({ w: "fill", h: 44, ps: 16, pe: 16, gap: 12, bg: "bg-subtle", align: "center" }, [
      box({ w: 18, h: 18, radius: "xs", bg: "surface", border: { color: "border-navy", w: 1.5 } }),
      row({ gap: 4, align: "center", w: "fill", grow: true }, [text("\u0627\u0644\u0645\u0646\u062D\u0629", { role: "meta", color: "text-2", weight: 600, size: 12 }), icon("arrow-down-wide-narrow", { size: 13, color: "text-muted" })]),
      text("\u0627\u0644\u062F\u0648\u0644\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: 88 }),
      text("\u0627\u0644\u0645\u0633\u062A\u0648\u0649", { role: "meta", color: "text-2", weight: 600, size: 12, w: 110 }),
      text("\u0627\u0644\u062A\u0645\u0648\u064A\u0644", { role: "meta", color: "text-2", weight: 600, size: 12, w: 80 }),
      text("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", { role: "meta", color: "text-2", weight: 600, size: 12, w: 96 }),
      text("\u0627\u0644\u062D\u0627\u0644\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: 86 }),
      text("\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B", { role: "meta", color: "text-2", weight: 600, size: 12, w: 88 }),
      text("\u0625\u062C\u0631\u0627\u0621\u0627\u062A", { role: "meta", color: "text-2", weight: 600, size: 12, w: 64, align: "end" })
    ]);
  }
  function adminScholarships() {
    return adminShell("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D", "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D", "1,284 \u0645\u0646\u062D\u0629 \xB7 38 \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642", [
      // toolbar
      row({ w: "fill", gap: 12, align: "center" }, [
        row({ dir: "row", gap: 8, w: "fill", grow: true, h: 42, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center" }, [
          icon("search", { size: 16, color: "text-muted" }),
          text("\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062D\u0629\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })
        ]),
        inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0627\u0644\u0643\u0644", Label: "\u0627\u0644\u062D\u0627\u0644\u0629" }, void 0, { w: 180 }),
        inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u062F\u0648\u0644\u0629: \u0627\u0644\u0643\u0644", Label: "\u0627\u0644\u062F\u0648\u0644\u0629" }, void 0, { w: 180 }),
        inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649: \u0627\u0644\u0643\u0644", Label: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649" }, void 0, { w: 180 }),
        inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0641\u0644\u0627\u062A\u0631 \u0645\u062A\u0642\u062F\u0645\u0629", "Leading icon": "true" }, void 0, {})
      ]),
      // active filter chips
      row({ w: "fill", gap: 8, align: "center" }, [
        text("\u0645\u0641\u0639\u0651\u0644:", { role: "meta", color: "text-muted" }),
        inst("Chip", { State: "Selected", Label: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642", Trailing: "true" }),
        inst("Chip", { State: "Selected", Label: "\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627", Trailing: "true" }),
        text("\u0645\u0633\u062D \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600 })
      ]),
      // table
      col({ w: "fill", h: "hug", radius: "lg", bg: "surface", border: { color: "border", w: 1 }, clip: true, gap: 0 }, [
        tableHeader(),
        ...ADMIN_ROWS.map(
          (r, i) => inst("TableRow", {
            State: i === 2 ? "Selected" : "Default",
            Status: r.status === "verified" ? "Verified" : r.status === "pending" ? "Pending" : "Expired",
            ID: r.id,
            Title: r.title,
            Provider: r.provider,
            Country: r.country,
            Level: r.level,
            Funding: r.funding,
            Deadline: r.deadline,
            Updated: r.updated
          })
        ),
        inst("Pagination", { Size: "MD", Range: "\u0639\u0631\u0636 1\u201310 \u0645\u0646 1,284 \u0645\u0646\u062D\u0629" }, void 0, { name: "Pagination" })
      ])
    ], "\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062D\u0629 \u062C\u062F\u064A\u062F\u0629", 16);
  }
  function formField(label, value, opts = {}) {
    var _a, _b;
    return inst("Input", { State: (_a = opts.state) != null ? _a : "Filled", Size: "MD", Label: label, Placeholder: value, Helper: (_b = opts.helper) != null ? _b : "", "Leading icon": "false", "Trailing icon": opts.trailing ? "true" : "false", Icon: "search" }, void 0, { w: "fill" });
  }
  function adminAddScholarship() {
    return adminShell("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D", "\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062D\u0629 \u062C\u062F\u064A\u062F\u0629", "\u0627\u0645\u0644\u0623 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u062B\u0645 \u0627\u062D\u0641\u0638\u0647\u0627 \u0643\u0645\u0633\u0648\u062F\u0629 \u0623\u0648 \u0623\u0631\u0633\u0644\u0647\u0627 \u0644\u0644\u062A\u062D\u0642\u0642", [
      row({ w: "fill", gap: 20, align: "start" }, [
        // form
        col({ w: "fill", grow: true, gap: 20, h: "hug" }, [
          card({ name: "Basic info", pad: 24, gap: 16 }, [
            row({ w: "fill", align: "center", justify: "between" }, [
              row({ gap: 10, align: "center" }, [row({ w: 32, h: 32, radius: "sm", bg: "navy/50", align: "center", justify: "center" }, [text("1", { role: "label", color: "navy/800", weight: 700, script: "en" })]), text("\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629", { role: "h4", color: "navy/900" })]),
              inst("Badge", { Tone: "Neutral", Size: "SM", Label: "\u0645\u0633\u0648\u062F\u0629 \u0645\u062D\u0641\u0648\u0638\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627", Dot: "false" })
            ]),
            formField("\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u0646\u062D\u0629 *", "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131"),
            row({ w: "fill", gap: 16 }, [formField("\u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629 *", "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0635\u0644\u0629"), inst("SelectField", { State: "Default", Label: "\u0627\u0644\u062F\u0648\u0644\u0629 *", Value: "\u062A\u0631\u0643\u064A\u0627" })]),
            row({ w: "fill", gap: 16 }, [inst("SelectField", { State: "Default", Label: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062F\u0631\u0627\u0633\u064A *", Value: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647" }), inst("SelectField", { State: "Default", Label: "\u0646\u0648\u0639 \u0627\u0644\u062A\u0645\u0648\u064A\u0644 *", Value: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627" })]),
            row({ w: "fill", gap: 16 }, [formField("\u0627\u0644\u062C\u0627\u0645\u0639\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)", "\u062C\u0627\u0645\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644"), formField("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A *", "2027-01-20", { trailing: "chevron-down" })]),
            formField("\u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0644\u062A\u0642\u062F\u064A\u0645 *", "https://www.turkiyeburslari.gov.tr", { helper: "\u0633\u064A\u064F\u0633\u062A\u062E\u062F\u0645 \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0644\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0627\u0644\u0628 \u0625\u0644\u0649 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629." })
          ]),
          card({ name: "Requirements", pad: 24, gap: 16 }, [
            row({ gap: 10, align: "center" }, [row({ w: 32, h: 32, radius: "sm", bg: "navy/50", align: "center", justify: "center" }, [text("2", { role: "label", color: "navy/800", weight: 700, script: "en" })]), text("\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u0645\u062A\u0637\u0644\u0628\u0627\u062A", { role: "h4", color: "navy/900" })]),
            row({ w: "fill", gap: 16 }, [formField("\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u0645\u0639\u062F\u0644", "3.00 / 4.00"), inst("SelectField", { State: "Default", Label: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u063A\u0629", Value: "IELTS 6.5" })]),
            inst("Textarea", { State: "Filled", Label: "\u0634\u0631\u0648\u0637 \u0627\u0644\u0623\u0647\u0644\u064A\u0629", Placeholder: "\u0623\u062F\u062E\u0644 \u0634\u0631\u0648\u0637 \u0627\u0644\u0623\u0647\u0644\u064A\u0629 \u0643\u0645\u0627 \u0648\u0631\u062F\u062A \u0641\u064A \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A\u2026", Counter: "212 / 500" }, void 0, { w: "fill" }),
            inst("Textarea", { State: "Filled", Label: "\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629", Placeholder: "\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629\u060C \u0628\u062F\u0644 \u0634\u0647\u0631\u064A\u060C \u062A\u0623\u0645\u064A\u0646 \u0635\u062D\u064A\u060C \u062A\u0630\u0627\u0643\u0631 \u0633\u0641\u0631\u060C \u062F\u0648\u0631\u0629 \u0644\u063A\u0629 \u062A\u0631\u0643\u064A\u0629\u2026", Counter: "148 / 500" }, void 0, { w: "fill" })
          ]),
          inst("Alert", { Tone: "Error", Title: "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062D\u0642\u0648\u0644 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629", Message: "\u0644\u0645 \u064A\u062A\u0645 \u0625\u062F\u062E\u0627\u0644 \u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B \u0644\u0644\u0645\u0635\u062F\u0631. \u0623\u0636\u0641 \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u062A\u062D\u0642\u0642 \u0642\u0628\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629." })
        ]),
        // side: save panel
        col({ w: 320, gap: 16, h: "hug" }, [
          card({ name: "Publish panel", pad: 20, gap: 14 }, [
            text("\u062D\u0641\u0638 \u0648\u0646\u0634\u0631", { role: "h4", color: "navy/900" }),
            box({ w: "fill", h: 1, bg: "border" }),
            row({ w: "fill", justify: "between" }, [text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", { role: "meta", color: "text-muted" }), text("80%", { role: "label", color: "navy/900", weight: 700, script: "en" })]),
            row({ w: "fill", h: 8, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [box({ w: 1, h: 8, radius: "full", bg: "navy/900", growRatio: 80 }), box({ w: 1, h: 8, bg: "navy/100", growRatio: 20 })]),
            inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0625\u0631\u0633\u0627\u0644 \u0644\u0644\u062A\u062D\u0642\u0642", "Trailing icon": "false" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u062D\u0641\u0638 \u0643\u0645\u0633\u0648\u062F\u0629", "Trailing icon": "false" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Ghost", Size: "MD", State: "Default", Label: "\u0625\u0644\u063A\u0627\u0621", "Trailing icon": "false" }, void 0, { w: "fill" })
          ]),
          card({ name: "Guidelines", pad: 20, gap: 10 }, [
            row({ gap: 8, align: "center" }, [icon("shield-check", { size: 18, color: "green/700" }), text("\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0646\u0634\u0631", { role: "h4", color: "navy/900" })]),
            ...["\u0623\u0636\u0641 \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A \u062F\u0627\u0626\u0645\u064B\u0627", "\u0644\u0627 \u062A\u0646\u0634\u0631 \u0645\u0646\u062D\u0629 \u0628\u062F\u0648\u0646 \u062A\u0627\u0631\u064A\u062E \u0622\u062E\u0631 \u062A\u062D\u0642\u0642", "\u0627\u0643\u062A\u0628 \u0627\u0644\u0634\u0631\u0648\u0637 \u0643\u0645\u0627 \u0648\u0631\u062F\u062A \u062D\u0631\u0641\u064A\u064B\u0627", "\u0623\u0631\u0641\u0642 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629"].map((t) => row({ gap: 8, align: "start" }, [icon("check", { size: 14, color: "green/600" }), text(t, { role: "body-sm", color: "text-2", size: 12, line: 20, w: "fill", grow: true })]))
          ])
        ])
      ])
    ]);
  }
  function adminVerifyScholarship() {
    const check = (t, d, ok) => row({ w: "fill", gap: 12, p: 14, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center" }, [
      row({ w: 24, h: 24, radius: "full", bg: ok ? "green/600" : "surface", border: ok ? void 0 : { color: "border-navy", w: 2 }, align: "center", justify: "center" }, ok ? [icon("check", { size: 13, color: "text-on-navy", stroke: 2.5 })] : []),
      col({ gap: 1, w: "fill", grow: true }, [text(t, { role: "label", color: "navy/900", weight: 600, size: 14, line: 22 }), text(d, { role: "meta", color: "text-muted", size: 12, line: 18 })]),
      ok ? inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u062A\u0645", Dot: "false" }) : frame({ hidden: true })
    ]);
    return adminShell("\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", "\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0645\u0646\u062D\u0629", "MAS-1040 \xB7 \u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", [
      row({ w: "fill", gap: 20, align: "start" }, [
        col({ w: "fill", grow: true, gap: 20, h: "hug" }, [
          card({ name: "Submission summary", pad: 24, gap: 16 }, [
            row({ w: "fill", gap: 16, align: "start" }, [
              col({ gap: 6, w: "fill", grow: true }, [
                row({ gap: 8, align: "center" }, [inst("Badge", { Tone: "Pending", Size: "SM", Label: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642", Dot: "true" }), text("\u0623\u064F\u0631\u0633\u0644\u062A \u0623\u0645\u0633\u060C 09:41 \u0628\u0648\u0627\u0633\u0637\u0629 \u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0627\u0644\u0645\u064A", { role: "meta", color: "text-muted", size: 12 })]),
                text("\u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", { role: "h2", color: "navy/900" }),
                text("\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \xB7 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", { role: "body", color: "text-2" })
              ])
            ]),
            box({ w: "fill", h: 1, bg: "border" }),
            row({ w: "fill", gap: 16 }, [keyValue("\u0627\u0644\u0645\u0633\u062A\u0648\u0649", "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633\u060C \u0645\u0627\u062C\u0633\u062A\u064A\u0631", { grow: true }), keyValue("\u0627\u0644\u062A\u0645\u0648\u064A\u0644", "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", { grow: true }), keyValue("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", "10 \u0623\u0628\u0631\u064A\u0644 2027", { grow: true }), keyValue("\u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0631\u0633\u0645\u064A", "moe.gov.sa", { grow: true })])
          ]),
          card({ name: "Verification checklist", pad: 24, gap: 12 }, [
            row({ gap: 10, align: "center" }, [icon("clipboard-check", { size: 20, color: "navy/800" }), text("\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642", { role: "h4", color: "navy/900" })]),
            text("\u0623\u0643\u0645\u0644 \u0643\u0644 \u0628\u0646\u062F \u0642\u0628\u0644 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0639\u0644\u0649 \u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u062D\u0629.", { role: "meta", color: "text-muted" }),
            check("\u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", "\u062A\u0645 \u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0631\u0633\u0645\u064A \u0648\u0627\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0648\u062C\u0648\u062F \u0627\u0644\u0625\u0639\u0644\u0627\u0646", true),
            check("\u0635\u062D\u0629 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0627\u0644\u062C\u0647\u0629 \u062D\u0643\u0648\u0645\u064A\u0629 \u0645\u0639\u0631\u0648\u0641\u0629 \u2014 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", true),
            check("\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u0645\u062A\u0637\u0644\u0628\u0627\u062A", "\u062A\u0645\u062A \u0645\u0637\u0627\u0628\u0642\u0629 \u0627\u0644\u0634\u0631\u0648\u0637 \u0645\u0639 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A", true),
            check("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", "10 \u0623\u0628\u0631\u064A\u0644 2027 \u2014 \u0645\u062A\u0648\u0627\u0641\u0642 \u0645\u0639 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A", true),
            check("\u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629", "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629 \u2014 \u062A\u062D\u062A\u0627\u062C \u0625\u0636\u0627\u0641\u0629", false)
          ]),
          col({ w: "fill", gap: 10, p: 16, radius: "lg", bg: "bg", h: "hug" }, [
            text("\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u0631\u0627\u062C\u0639", { role: "label", color: "navy/900", weight: 600 }),
            inst("Textarea", { State: "Default", Label: "", Placeholder: "\u0623\u0636\u0641 \u0645\u0644\u0627\u062D\u0638\u0627\u062A\u0643 \u0644\u0644\u0641\u0631\u064A\u0642 \u0623\u0648 \u0644\u0645\u062D\u0631\u0631 \u0627\u0644\u0645\u0646\u062D\u0629\u2026", Counter: "0 / 300" }, void 0, { w: "fill" })
          ])
        ]),
        // decision panel
        col({ w: 340, gap: 16, h: "hug" }, [
          card({ name: "Decision", pad: 20, gap: 12 }, [
            text("\u0627\u0644\u0642\u0631\u0627\u0631", { role: "h4", color: "navy/900" }),
            box({ w: "fill", h: 1, bg: "border" }),
            row({ w: "fill", justify: "between" }, [text("\u0628\u0646\u0648\u062F \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0643\u062A\u0645\u0644\u0629", { role: "meta", color: "text-muted" }), text("4 / 5", { role: "label", color: "navy/900", weight: 700, script: "en" })]),
            row({ w: "fill", gap: 8, align: "center", p: 10, radius: "md", bg: "warning/50" }, [icon("alert-triangle", { size: 15, color: "warning/700" }), text("\u0623\u0643\u0645\u0644 \u0627\u0644\u0628\u0646\u062F \u0627\u0644\u0646\u0627\u0642\u0635 \u0644\u062A\u062A\u0645\u0643\u0646 \u0645\u0646 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629", { role: "meta", color: "warning/700", size: 12, line: 18 })]),
            inst("Button", { Variant: "Accent", Size: "MD", State: "Default", Label: "\u0645\u0648\u0627\u0641\u0642\u0629 \u0648\u0646\u0634\u0631", "Leading icon": "true" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0625\u0639\u0627\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062D\u0631\u0631", "Trailing icon": "false" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Danger-soft", Size: "MD", State: "Default", Label: "\u0631\u0641\u0636 \u0627\u0644\u0645\u0646\u062D\u0629", "Trailing icon": "false" }, void 0, { w: "fill" })
          ]),
          card({ name: "History", pad: 20, gap: 6 }, [
            row({ gap: 8, align: "center", pb: 6 }, [icon("history", { size: 18, color: "navy/800" }), text("\u0633\u062C\u0644 \u0627\u0644\u0645\u0646\u062D\u0629", { role: "h4", color: "navy/900" })]),
            inst("TimelineItem", { State: "Done", Title: "\u0623\u0631\u0633\u0644\u062A \u0644\u0644\u062A\u062D\u0642\u0642", Date: "\u0623\u0645\u0633\u060C 09:41 \xB7 \u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0627\u0644\u0645\u064A", Note: "" }),
            inst("TimelineItem", { State: "Current", Title: "\u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0622\u0646", Date: "\u0627\u0644\u064A\u0648\u0645\u060C 10:02 \xB7 \u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646", Note: "" }),
            inst("TimelineItem", { State: "Upcoming", Title: "\u0627\u0644\u0646\u0634\u0631 \u0644\u0644\u0637\u0644\u0627\u0628", Date: "\u0639\u0646\u062F \u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u062A\u062D\u0642\u0642", Note: "" })
          ])
        ])
      ])
    ]);
  }
  function adminSources() {
    return adminShell("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0635\u0627\u062F\u0631", "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0635\u0627\u062F\u0631", "6 \u0645\u0635\u0627\u062F\u0631 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0640 10 \u0645\u0646\u062D \xB7 2 \u062A\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629", [
      row({ w: "fill", gap: 12, align: "center", justify: "between" }, [
        row({ gap: 8, align: "center" }, [inst("Chip", { State: "Selected", Label: "\u0627\u0644\u0643\u0644 (6)", Trailing: "false" }), inst("Chip", { State: "Default", Label: "\u062C\u0647\u0627\u062A \u0645\u0627\u0646\u062D\u0629 (3)", Trailing: "false" }), inst("Chip", { State: "Default", Label: "\u0628\u0648\u0627\u0628\u0627\u062A \u062A\u0639\u0644\u064A\u0645\u064A\u0629 (2)", Trailing: "false" }), inst("Chip", { State: "Default", Label: "\u062C\u0647\u0627\u062A \u062D\u0643\u0648\u0645\u064A\u0629 (1)", Trailing: "false" })]),
        inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0635\u062F\u0631", "Leading icon": "true", "Trailing icon": "false" })
      ]),
      row({ w: "fill", gap: 16, wrap: true, cols: 3 }, SOURCES.map(
        (s) => card({ name: "Source card", pad: 20, gap: 12 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            row({ w: 40, h: 40, radius: "md", bg: s.status === "verified" ? "green/50" : "warning/50", align: "center", justify: "center" }, [icon("link", { size: 20, color: s.status === "verified" ? "green/700" : "warning/700" })]),
            inst("Badge", { Tone: s.status === "verified" ? "Verified" : s.status === "pending" ? "Pending" : "Info", Size: "SM", Label: s.status === "verified" ? "\u0645\u0648\u062B\u0651\u0642" : s.status === "pending" ? "\u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629" : "\u064A\u062D\u062A\u0627\u062C \u062A\u062D\u062F\u064A\u062B", Dot: "false" })
          ]),
          col({ gap: 2, w: "fill" }, [text(s.name, { role: "h5", color: "navy/900", weight: 600, size: 14, line: 22, w: "fill" }), text(s.url, { role: "meta", color: "text-muted", script: "en", size: 12, line: 18 })]),
          box({ w: "fill", h: 1, bg: "border" }),
          row({ w: "fill", justify: "between", align: "center" }, [
            col({ gap: 0 }, [text("\u0627\u0644\u0646\u0648\u0639", { role: "meta", color: "text-muted", size: 11 }), text(s.type, { role: "label", color: "navy/900", weight: 500, size: 12 })]),
            col({ gap: 0 }, [text("\u0645\u0646\u062D \u0645\u0631\u062A\u0628\u0637\u0629", { role: "meta", color: "text-muted", size: 11 }), text(String(s.scholarships), { role: "label", color: "navy/900", weight: 500, size: 12, script: "en" })]),
            col({ gap: 0 }, [text("\u0622\u062E\u0631 \u0641\u062D\u0635", { role: "meta", color: "text-muted", size: 11 }), text(s.lastCheck, { role: "label", color: "navy/900", weight: 500, size: 12 })])
          ]),
          row({ w: "fill", gap: 8 }, [
            inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0641\u062A\u062D \u0627\u0644\u0645\u0635\u062F\u0631", "Trailing icon": "false" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Ghost", Size: "SM", State: "Default", Label: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0641\u062D\u0635", "Trailing icon": "false" })
          ])
        ])
      ))
    ], void 0, 16);
  }
  function adminStudents() {
    const rowS = (st, i) => row({ w: "fill", h: 64, ps: 16, pe: 16, gap: 12, align: "center", bg: "surface", border: { color: "border", w: 1, side: "bottom" } }, [
      inst("Avatar", { Size: "MD", Tone: i % 3 === 0 ? "Navy" : i % 3 === 1 ? "Green" : "Neutral", Initials: st.name.slice(0, 2) }),
      col({ gap: 1, w: "fill", grow: true }, [text(st.name, { role: "label", color: "navy/900", weight: 600, size: 13, line: 18 }), text(st.email, { role: "meta", color: "text-muted", script: "en", size: 11, line: 16 })]),
      col({ gap: 1, w: 180 }, [text(st.university, { role: "body-sm", color: "text", size: 12, line: 18, truncate: true }), text(`\u0627\u0646\u0636\u0645 ${st.joined}`, { role: "meta", color: "text-muted", size: 11, line: 16 })]),
      row({ w: 120, gap: 6, align: "center" }, [
        row({ w: 48, h: 6, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: "full", bg: st.completeness >= 80 ? "green/600" : st.completeness >= 60 ? "warning/600" : "error/600", growRatio: st.completeness }), box({ w: 1, h: 6, bg: "navy/100", growRatio: 100 - st.completeness })]),
        text(`${st.completeness}%`, { role: "num", color: "text-2", size: 12, line: 18, script: "en" })
      ]),
      col({ gap: 1, w: 70, align: "center" }, [text(String(st.saved), { role: "label", color: "navy/900", weight: 600, script: "en" }), text("\u0645\u062D\u0641\u0648\u0638\u0629", { role: "meta", color: "text-muted", size: 11 })]),
      inst("Badge", { Tone: st.status === "\u0646\u0634\u0637" ? "Verified" : "Neutral", Size: "SM", Label: st.status, Dot: "false" }),
      row({ w: 60, gap: 2, align: "center", justify: "end" }, [row({ w: 28, h: 28, radius: "sm", align: "center", justify: "center" }, [icon("eye", { size: 15, color: "text-2" })]), row({ w: 28, h: 28, radius: "sm", align: "center", justify: "center" }, [icon("ellipsis-vertical", { size: 15, color: "text-2" })])])
    ]);
    return adminShell("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0627\u0628", "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0627\u0628", "12,400 \u0637\u0627\u0644\u0628 \u0645\u0633\u062C\u0651\u0644 \xB7 8,912 \u0645\u0644\u0641 \u0645\u0643\u062A\u0645\u0644", [
      row({ w: "fill", gap: 12, align: "center" }, [
        row({ dir: "row", gap: 8, w: "fill", grow: true, h: 42, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center" }, [icon("search", { size: 16, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0623\u0648 \u0627\u0644\u062C\u0627\u0645\u0639\u0629\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })]),
        inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0627\u0644\u0643\u0644", Label: "\u0627\u0644\u062D\u0627\u0644\u0629" }, void 0, { w: 180 }),
        inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u0623\u062D\u062F\u062B \u0627\u0646\u0636\u0645\u0627\u0645\u064B\u0627", Label: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628" }, void 0, { w: 200 }),
        inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u062A\u0635\u062F\u064A\u0631 CSV", "Leading icon": "true" })
      ]),
      col({ w: "fill", h: "hug", radius: "lg", bg: "surface", border: { color: "border", w: 1 }, clip: true, gap: 0 }, [
        row({ w: "fill", h: 44, ps: 16, pe: 16, gap: 12, bg: "bg-subtle", align: "center" }, [
          inst("Checkbox", { State: "Off", Label: "" }),
          text("\u0627\u0644\u0637\u0627\u0644\u0628", { role: "meta", color: "text-2", weight: 600, size: 12, w: "fill", grow: true }),
          text("\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645", { role: "meta", color: "text-2", weight: 600, size: 12, w: 180 }),
          text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641", { role: "meta", color: "text-2", weight: 600, size: 12, w: 120 }),
          text("\u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: 70, align: "center" }),
          text("\u0627\u0644\u062D\u0627\u0644\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: 90 }),
          text("\u0625\u062C\u0631\u0627\u0621\u0627\u062A", { role: "meta", color: "text-2", weight: 600, size: 12, w: 60, align: "end" })
        ]),
        ...STUDENTS_ADMIN.map(rowS),
        inst("Pagination", { Size: "MD", Range: "\u0639\u0631\u0636 1\u20136 \u0645\u0646 12,400 \u0637\u0627\u0644\u0628" })
      ])
    ], void 0, 16);
  }
  function adminRecommendations() {
    const stat = (label, value, iconName, tone) => row({ w: "fill", gap: 12, p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, align: "center" }, [
      row({ w: 40, h: 40, radius: "md", bg: tone === "green" ? "green/50" : tone === "warn" ? "warning/50" : "navy/50", align: "center", justify: "center" }, [icon(iconName, { size: 20, color: tone === "green" ? "green/700" : tone === "warn" ? "warning/700" : "navy/800" })]),
      col({ gap: 0, w: "fill", grow: true }, [text(value, { role: "kpi-sm", color: "navy/900", size: 22, line: 28, script: "en" }), text(label, { role: "meta", color: "text-muted", size: 12, line: 18 })])
    ]);
    const sample = [
      { s: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131", n: 842, avg: 91, ok: 96, flag: null },
      { s: "\u0645\u0646\u062D\u0629 DAAD \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627 \u0641\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", n: 610, avg: 86, ok: 92, flag: null },
      { s: "\u0645\u0646\u062D\u0629 \u0623\u0648\u0631\u0627\u0646\u062C \u0646\u0648\u0644\u064A\u062F\u062C \u2014 Orange Knowledge", n: 388, avg: 81, ok: 88, flag: null },
      { s: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646", n: 274, avg: 79, ok: 90, flag: null },
      { s: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u0646\u0631\u0648\u064A\u062C\u064A\u0629 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646", n: 96, avg: 58, ok: 41, flag: "\u0634\u0631\u0648\u0637 \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629" }
    ];
    return adminShell("\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A", "\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A", "\u062C\u0648\u062F\u0629 \u0627\u0644\u0645\u0637\u0627\u0628\u0642\u0629 \u0628\u064A\u0646 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0634\u0631\u0648\u0637 \u0627\u0644\u0645\u0646\u062D", [
      row({ w: "fill", gap: 16 }, [
        stat("\u062A\u0648\u0635\u064A\u0629 \u0623\u064F\u0631\u0633\u0644\u062A \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639", "2,140", "sparkles", "navy"),
        stat("\u0645\u062A\u0648\u0633\u0637 \u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642", "84%", "target", "green"),
        stat("\u0646\u0633\u0628\u0629 \u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645 (\u0645\u0647\u062A\u0645)", "31%", "thumbs-up", "green"),
        stat("\u062A\u0648\u0635\u064A\u0627\u062A \u0628\u062C\u0648\u062F\u0629 \u0645\u0646\u062E\u0641\u0636\u0629", "96", "alert-triangle", "warn")
      ]),
      row({ w: "fill", gap: 20, align: "start" }, [
        card({ name: "Match quality table", w: "fill", grow: true, pad: 0, gap: 0 }, [
          row({ w: "fill", p: 20, align: "center", justify: "between" }, [
            col({ gap: 2 }, [text("\u062C\u0648\u062F\u0629 \u0627\u0644\u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0643\u0644 \u0645\u0646\u062D\u0629", { role: "h4", color: "navy/900" }), text("\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u0645\u0639\u062F\u0644 \u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645 \u0644\u0643\u0644 \u0645\u0646\u062D\u0629 \u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645\u064B\u0627", { role: "meta", color: "text-muted", size: 12 })]),
            inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627", Dot: "false" })
          ]),
          row({ w: "fill", h: 40, ps: 20, pe: 20, gap: 12, bg: "bg-subtle", align: "center" }, [
            text("\u0627\u0644\u0645\u0646\u062D\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: "fill", grow: true }),
            text("\u062A\u0648\u0635\u064A\u0627\u062A", { role: "meta", color: "text-2", weight: 600, size: 12, w: 70 }),
            text("\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u0648\u0627\u0641\u0642", { role: "meta", color: "text-2", weight: 600, size: 12, w: 100 }),
            text("\u0627\u0647\u062A\u0645\u0627\u0645", { role: "meta", color: "text-2", weight: 600, size: 12, w: 90 }),
            text("\u0645\u0644\u0627\u062D\u0638\u0629", { role: "meta", color: "text-2", weight: 600, size: 12, w: 110 })
          ]),
          ...sample.map(
            (r) => row({ w: "fill", h: 56, ps: 20, pe: 20, gap: 12, align: "center", border: { color: "border", w: 1, side: "bottom" } }, [
              text(r.s, { role: "label", color: "navy/900", weight: 500, size: 13, line: 18, w: "fill", grow: true, truncate: true }),
              text(String(r.n), { role: "num", color: "text", size: 13, line: 18, w: 70, script: "en" }),
              row({ w: 100, gap: 6, align: "center" }, [
                row({ w: 44, h: 6, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: "full", bg: r.avg >= 80 ? "green/600" : r.avg >= 65 ? "navy/900" : "warning/600", growRatio: r.avg }), box({ w: 1, h: 6, bg: "navy/100", growRatio: 100 - r.avg })]),
                text(`${r.avg}%`, { role: "num", color: "text-2", size: 12, line: 18, script: "en" })
              ]),
              text(`${r.ok}%`, { role: "num", color: r.ok >= 80 ? "green/700" : "warning/700", size: 13, line: 18, w: 90, weight: 600, script: "en" }),
              r.flag ? inst("Badge", { Tone: "Pending", Size: "SM", Label: r.flag, Dot: "false" }) : inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0637\u0628\u064A\u0639\u064A", Dot: "false" })
            ])
          )
        ]),
        col({ w: 320, gap: 16, h: "hug" }, [
          card({ name: "Quality signals", pad: 20, gap: 14 }, [
            text("\u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u062C\u0648\u062F\u0629", { role: "h4", color: "navy/900" }),
            inst("MatchBreakdown", { Score: "High", Label: "\u062F\u0642\u0629 \u0627\u0644\u0623\u0647\u0644\u064A\u0629", Value: "94", Note: "\u0645\u0637\u0627\u0628\u0642\u0629 \u0627\u0644\u0634\u0631\u0648\u0637 \u0645\u0639 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0631\u0633\u0645\u064A" }),
            inst("MatchBreakdown", { Score: "High", Label: "\u062D\u062F\u0627\u062B\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", Value: "88", Note: "\u0645\u062A\u0648\u0633\u0637 6 \u0623\u064A\u0627\u0645 \u0645\u0646\u0630 \u0622\u062E\u0631 \u062A\u062D\u0642\u0642" }),
            inst("MatchBreakdown", { Score: "Medium", Label: "\u0627\u0643\u062A\u0645\u0627\u0644 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628", Value: "71", Note: "8,912 \u0645\u0646 12,400 \u0645\u0644\u0641 \u0645\u0643\u062A\u0645\u0644" }),
            inst("MatchBreakdown", { Score: "Medium", Label: "\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u062A\u0641\u0636\u064A\u0644\u0627\u062A", Value: "76", Note: "\u0627\u0644\u062F\u0648\u0644 \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u0641\u0636\u0644\u0629" })
          ]),
          inst("Alert", { Tone: "Warning", Title: "\u0645\u0646\u062D\u0629 \u062A\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629", Message: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u0646\u0631\u0648\u064A\u062C\u064A\u0629 \u062A\u0639\u0637\u064A \u0645\u0639\u062F\u0644 \u0627\u0647\u062A\u0645\u0627\u0645 41% \u2014 \u0631\u0627\u062C\u0639 \u0634\u0631\u0648\u0637\u0647\u0627 \u0648\u0645\u0635\u062F\u0631\u0647\u0627." })
        ])
      ])
    ], void 0, 20);
  }
  function adminNotifications() {
    const nRow = (title, target, when, status, tone) => row({ w: "fill", h: 60, ps: 16, pe: 16, gap: 12, align: "center", bg: "surface", border: { color: "border", w: 1, side: "bottom" } }, [
      row({ w: 32, h: 32, radius: "md", bg: tone === "green" ? "green/50" : "navy/50", align: "center", justify: "center" }, [icon("bell", { size: 16, color: tone === "green" ? "green/700" : "navy/800" })]),
      col({ gap: 1, w: "fill", grow: true }, [text(title, { role: "label", color: "navy/900", weight: 600, size: 13, line: 18 }), text(target, { role: "meta", color: "text-muted", size: 12, line: 18 })]),
      text(when, { role: "meta", color: "text-muted", size: 12 }),
      inst("Badge", { Tone: status === "\u0645\u064F\u0631\u0633\u0644" ? "Verified" : status === "\u0645\u062C\u062F\u0648\u0644" ? "Pending" : "Neutral", Size: "SM", Label: status, Dot: "false" }),
      icon("ellipsis-vertical", { size: 16, color: "text-muted" })
    ]);
    return adminShell("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", "\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0646\u0638\u0627\u0645 \u0648\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0644\u0644\u0637\u0644\u0627\u0628", [
      row({ w: "fill", gap: 20, align: "start" }, [
        col({ w: "fill", grow: true, gap: 16, h: "hug" }, [
          col({ w: "fill", h: "hug", radius: "lg", bg: "surface", border: { color: "border", w: 1 }, clip: true, gap: 0 }, [
            row({ w: "fill", p: 20, align: "center", justify: "between" }, [
              col({ gap: 2 }, [text("\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u062E\u064A\u0631\u0629", { role: "h4", color: "navy/900" }), text("\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627 \xB7 12 \u062D\u0645\u0644\u0629 \u0625\u0634\u0639\u0627\u0631\u0627\u062A", { role: "meta", color: "text-muted", size: 12 })]),
              inst("Badge", { Tone: "Navy", Size: "SM", Label: "12 \u062D\u0645\u0644\u0629", Dot: "false" })
            ]),
            nRow("\u0645\u0646\u062D \u062C\u062F\u064A\u062F\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0645\u0644\u0641\u0643", "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 8,420 \u0637\u0627\u0644\u0628\u064B\u0627 \xB7 \u0645\u0637\u0627\u0628\u0642\u0629 \u0645\u062E\u0635\u0635\u0629", "\u0627\u0644\u064A\u0648\u0645\u060C 09:00", "\u0645\u064F\u0631\u0633\u0644", "green"),
            nRow("\u0628\u0642\u064A 20 \u064A\u0648\u0645\u064B\u0627 \u0639\u0644\u0649 \u0645\u0648\u0639\u062F \u0645\u0646\u062D\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 214 \u0637\u0627\u0644\u0628\u064B\u0627 \u062D\u0641\u0638\u0648\u0627 \u0627\u0644\u0645\u0646\u062D\u0629", "\u0623\u0645\u0633\u060C 08:00", "\u0645\u064F\u0631\u0633\u0644", "navy"),
            nRow("\u062A\u062D\u062F\u064A\u062B \u0634\u0631\u0648\u0637 \u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629", "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 1,502 \u0637\u0627\u0644\u0628\u064B\u0627 \u0645\u0637\u0627\u0628\u0642\u064A\u0646", "\u0642\u0628\u0644 \u064A\u0648\u0645\u064A\u0646\u060C 12:30", "\u0645\u064F\u0631\u0633\u0644", "navy"),
            nRow("\u062A\u0630\u0643\u064A\u0631 \u0628\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "\u0645\u062C\u062F\u0648\u0644 \u0625\u0644\u0649 3,488 \u0637\u0627\u0644\u0628\u064B\u0627", "\u063A\u062F\u064B\u0627\u060C 10:00", "\u0645\u062C\u062F\u0648\u0644", "navy"),
            nRow("\u0645\u0646\u062D\u0629 DAAD \u2014 \u062A\u0630\u0643\u064A\u0631 \u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", "\u0645\u062C\u062F\u0648\u0644 \u0625\u0644\u0649 96 \u0637\u0627\u0644\u0628\u064B\u0627", "\u0642\u0628\u0644 7 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0627\u0644\u0645\u0648\u0639\u062F", "\u0645\u062C\u062F\u0648\u0644", "navy"),
            nRow("\u0625\u0634\u0639\u0627\u0631 \u0635\u064A\u0627\u0646\u0629 \u0645\u062C\u062F\u0648\u0644\u0629 \u0644\u0644\u0646\u0638\u0627\u0645", "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646", "\u0642\u0628\u0644 5 \u0623\u064A\u0627\u0645", "\u0645\u064F\u0631\u0633\u0644", "navy")
          ])
        ]),
        col({ w: 360, gap: 16, h: "hug" }, [
          card({ name: "Compose", pad: 20, gap: 12 }, [
            row({ gap: 8, align: "center" }, [icon("send", { size: 18, color: "navy/800" }), text("\u0625\u0646\u0634\u0627\u0621 \u0625\u0634\u0639\u0627\u0631", { role: "h4", color: "navy/900" })]),
            inst("SelectField", { State: "Default", Label: "\u0627\u0644\u062C\u0645\u0647\u0648\u0631 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641", Value: "\u0637\u0644\u0627\u0628 \u062D\u0641\u0638\u0648\u0627 \u0645\u0646\u062D\u0629" }),
            inst("Input", { State: "Default", Size: "MD", Label: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646", Placeholder: "\u0627\u0643\u062A\u0628 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u2026" }, void 0, { w: "fill" }),
            inst("Textarea", { State: "Default", Label: "\u0646\u0635 \u0627\u0644\u0625\u0634\u0639\u0627\u0631", Placeholder: "\u0627\u0643\u062A\u0628 \u0646\u0635 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u2026", Counter: "0 / 240" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u062C\u062F\u0648\u0644\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631", "Trailing icon": "false" }, void 0, { w: "fill" }),
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0625\u0631\u0633\u0627\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u0644\u0646\u0641\u0633\u064A", "Trailing icon": "false" }, void 0, { w: "fill" })
          ]),
          card({ name: "Rules", pad: 20, gap: 10 }, [
            row({ gap: 8, align: "center" }, [icon("shield-check", { size: 18, color: "green/700" }), text("\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", { role: "h4", color: "navy/900" })]),
            ...["\u062D\u062F \u0623\u0642\u0635\u0649 \u0625\u0634\u0639\u0627\u0631\u0627\u0646 \u0623\u0633\u0628\u0648\u0639\u064A\u064B\u0627 \u0644\u0643\u0644 \u0637\u0627\u0644\u0628", "\u0644\u0627 \u062A\u064F\u0631\u0633\u0644 \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0628\u0639\u062F 10 \u0645\u0633\u0627\u0621\u064B", "\u0623\u0636\u0641 \u0633\u0628\u0628 \u0627\u0644\u0625\u0634\u0639\u0627\u0631 \u0641\u064A \u0623\u0648\u0644 \u0633\u0637\u0631", "\u062A\u064F\u0633\u062C\u064E\u0651\u0644 \u0643\u0644 \u062D\u0645\u0644\u0629 \u0641\u064A \u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637"].map((t) => row({ gap: 8, align: "start" }, [icon("check", { size: 14, color: "green/600" }), text(t, { role: "body-sm", color: "text-2", size: 12, line: 20, w: "fill", grow: true })]))
          ])
        ])
      ])
    ], void 0, 20);
  }
  function adminActivity() {
    const tone = (type) => type === "verify" ? "green" : type === "expire" ? "error" : type === "submit" ? "warning" : "navy";
    return adminShell("\u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637", "\u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637", "\u0643\u0644 \u0625\u062C\u0631\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629 \u0645\u0635\u062D\u0648\u0628 \u0628\u0633\u062C\u0644 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062F\u0642\u064A\u0642", [
      row({ w: "fill", gap: 12, align: "center" }, [
        row({ dir: "row", gap: 8, w: "fill", grow: true, h: 42, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center" }, [icon("search", { size: 16, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0641\u0627\u0639\u0644 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0645\u0646\u062D\u0629 \u0623\u0648 \u0627\u0644\u0625\u062C\u0631\u0627\u0621\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })]),
        inst("Chip", { State: "Selected", Label: "\u0627\u0644\u0643\u0644", Trailing: "false" }),
        inst("Chip", { State: "Default", Label: "\u062A\u062D\u0642\u0642", Trailing: "false" }),
        inst("Chip", { State: "Default", Label: "\u0625\u0631\u0633\u0627\u0644", Trailing: "false" }),
        inst("Chip", { State: "Default", Label: "\u062A\u0639\u062F\u064A\u0644", Trailing: "false" }),
        inst("Dropdown", { State: "Closed", Value: "\u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645", Label: "\u0627\u0644\u0641\u062A\u0631\u0629" }, void 0, { w: 160 })
      ]),
      col({ w: "fill", h: "hug", radius: "lg", bg: "surface", border: { color: "border", w: 1 }, clip: true, gap: 0 }, [
        row({ w: "fill", h: 44, ps: 16, pe: 16, gap: 12, bg: "bg-subtle", align: "center" }, [
          text("\u0627\u0644\u0641\u0627\u0639\u0644 \u0648\u0627\u0644\u0646\u0648\u0639", { role: "meta", color: "text-2", weight: 600, size: 12, w: 160 }),
          text("\u0627\u0644\u0625\u062C\u0631\u0627\u0621", { role: "meta", color: "text-2", weight: 600, size: 12, w: "fill", grow: true }),
          text("\u0627\u0644\u0645\u0631\u062C\u0639", { role: "meta", color: "text-2", weight: 600, size: 12, w: 100 }),
          text("\u0627\u0644\u0648\u0642\u062A", { role: "meta", color: "text-2", weight: 600, size: 12, w: 140 }),
          text("\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", { role: "meta", color: "text-2", weight: 600, size: 12, w: 60, align: "end" })
        ]),
        ...ACTIVITY.map(
          (a) => row({ w: "fill", h: 56, ps: 16, pe: 16, gap: 12, align: "center", border: { color: "border", w: 1, side: "bottom" } }, [
            row({ w: 160, gap: 8, align: "center" }, [
              icon(a.type === "verify" ? "shield-check" : a.type === "expire" ? "hourglass" : a.type === "submit" ? "send" : a.type === "notify" ? "bell" : a.type === "source" ? "link" : "pencil", { size: 16, color: `${tone(a.type)}/700` }),
              text(a.actor, { role: "label", color: "navy/900", weight: 600, size: 13, line: 18, truncate: true, w: "fill", grow: true })
            ]),
            text(a.action, { role: "body-sm", color: "text", size: 13, line: 20, w: "fill", grow: true, truncate: true }),
            inst("Badge", { Tone: "Neutral", Size: "SM", Label: a.target, Dot: "false" }),
            text(a.time, { role: "meta", color: "text-muted", size: 12 }),
            row({ w: 60, justify: "end" }, [icon("eye", { size: 16, color: "text-muted" })])
          ])
        ),
        inst("Pagination", { Size: "MD", Range: "\u0639\u0631\u0636 1\u20136 \u0645\u0646 2,841 \u0633\u062C\u0644" })
      ])
    ], void 0, 16);
  }
  function adminScreens() {
    return [
      { key: "adm-overview", page: "05", title: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u2014 Platform Overview", width: W.desktop, build: adminOverview },
      { key: "adm-scholarships", page: "05", title: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D \u2014 Scholarship Management (table)", width: W.desktop, build: adminScholarships },
      { key: "adm-add-scholarship", page: "05", title: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062D\u0629 \u062C\u062F\u064A\u062F\u0629 \u2014 Add New Scholarship", width: W.desktop, build: adminAddScholarship },
      { key: "adm-verify", page: "05", title: "\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0645\u0646\u062D\u0629 \u2014 Verify Scholarship", width: W.desktop, build: adminVerifyScholarship },
      { key: "adm-sources", page: "05", title: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0635\u0627\u062F\u0631 \u2014 Source Management", width: W.desktop, build: adminSources },
      { key: "adm-students", page: "05", title: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u2014 Student Management", width: W.desktop, build: adminStudents },
      { key: "adm-recommendations", page: "05", title: "\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u2014 Recommendation Monitoring", width: W.desktop, build: adminRecommendations },
      { key: "adm-notifications", page: "05", title: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u2014 Notifications Management", width: W.desktop, build: adminNotifications },
      { key: "adm-activity", page: "05", title: "\u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637 \u2014 Activity Log", width: W.desktop, build: adminActivity }
    ];
  }

  // src/screens/responsive.ts
  function bpCard(name, w, cols, gutter, margin, note, roles) {
    const inner = w - margin * 2;
    return col({ w: "fill", h: "hug", p: 20, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 12 }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        text(name, { role: "h3", color: "navy/900" }),
        inst("Badge", { Tone: "Navy", Size: "SM", Label: `${w}px`, Dot: "false" })
      ]),
      // schematic
      row({ w: "fill", h: 64, radius: "sm", bg: "bg", border: { color: "border", w: 1 }, ps: margin, pe: margin, pt: 10, pb: 10, gap: gutter, align: "stretch" }, Array.from({ length: cols }, () => box({ w: 1, growRatio: 1, h: "fill", radius: "xs", bg: "navy/100" }))),
      row({ w: "fill", gap: 16, wrap: true }, [
        keyValue("\u0627\u0644\u062D\u0627\u0648\u064A\u0629", `${inner}px`, { grow: true }),
        keyValue("\u0627\u0644\u0623\u0639\u0645\u062F\u0629", String(cols), { grow: true }),
        keyValue("\u0627\u0644\u0641\u062C\u0648\u0629", `${gutter}px`, { grow: true }),
        keyValue("\u0627\u0644\u0647\u0648\u0627\u0645\u0634", `${margin}px`, { grow: true })
      ]),
      text(note, { role: "body-sm", color: "text-2", size: 13, line: 20 }),
      row({ gap: 6, wrap: true }, roles.map((r) => inst("Badge", { Tone: "Neutral", Size: "SM", Label: r, Dot: "false" })))
    ]);
  }
  function responsiveBoard() {
    return col({ name: "06 \u2014 Responsive \xB7 Breakpoints & rules", w: W.desktop, h: "hug", bg: "bg", p: 80, gap: 32 }, [
      col({ gap: 8 }, [
        text("\u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0628 \u2014 \u0646\u0642\u0627\u0637 \u0627\u0644\u062A\u0648\u0642\u0641 \u0648\u0627\u0644\u0642\u0648\u0627\u0639\u062F", { role: "h1", color: "navy/900" }),
        text("\u0623\u0631\u0628\u0639\u0629 \u062A\u062E\u0637\u064A\u0637\u0627\u062A \u0645\u064F\u0639\u0627\u062F \u062A\u0635\u0645\u064A\u0645\u0647\u0627 \u0644\u0643\u0644 \u0645\u0642\u0627\u0633: 1440 \u0633\u0637\u062D \u0627\u0644\u0645\u0643\u062A\u0628\u060C 1280 \u0627\u0644\u0644\u0627\u0628\u062A\u0648\u0628\u060C 768 \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u0644\u0648\u062D\u064A\u060C 390 \u0627\u0644\u062C\u0648\u0627\u0644. \u0644\u0627 \u0646\u0643\u062A\u0641\u064A \u0628\u062A\u0635\u063A\u064A\u0631 \u0627\u0644\u062A\u062E\u0637\u064A\u0637 \u2014 \u0646\u063A\u064A\u0651\u0631 \u0627\u0644\u0628\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0646\u0642\u0644 \u0648\u0627\u0644\u0623\u0648\u0644\u0648\u064A\u0629 \u0644\u0643\u0644 \u0633\u064A\u0627\u0642.", { role: "body-lg", color: "text-2", w: 900 })
      ]),
      row({ w: "fill", gap: 16, align: "stretch", cols: 4 }, [
        bpCard("Desktop", 1440, 12, 24, 80, "\u0627\u0644\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0645\u0631\u062C\u0639\u064A: \u0634\u0631\u064A\u0637 \u062C\u0627\u0646\u0628\u064A \u062B\u0627\u0628\u062A 264px \u0644\u0644\u0637\u0627\u0644\u0628\u060C \u0623\u0639\u0645\u062F\u0629 \u0645\u062D\u062A\u0648\u0649 12\u060C \u062C\u062F\u0648\u0644 \u0625\u062F\u0627\u0631\u064A \u0643\u0627\u0645\u0644.", ["\u0634\u0631\u064A\u0637 \u062C\u0627\u0646\u0628\u064A \u062F\u0627\u0626\u0645", "\u0628\u0637\u0627\u0642\u0627\u062A 3 \u0623\u0639\u0645\u062F\u0629", "\u062C\u062F\u0648\u0644 \u0643\u0627\u0645\u0644"]),
        bpCard("Laptop", 1280, 12, 20, 56, "\u0647\u0648\u0627\u0645\u0634 \u0623\u0642\u0644 \u0648\u0634\u0631\u064A\u0637 \u062C\u0627\u0646\u0628\u064A 232px\u060C \u0634\u0628\u0643\u0629 \u0645\u0646\u062D \u0639\u0645\u0648\u062F\u0627\u0646 + \u0644\u0648\u062D\u0629 \u0641\u0644\u0627\u062A\u0631 \u0645\u0636\u063A\u0648\u0637\u0629.", ["\u0634\u0631\u064A\u0637 \u062C\u0627\u0646\u0628\u064A 232px", "\u0628\u0637\u0627\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u0627\u0646", "\u0641\u0644\u0627\u062A\u0631 \u062C\u0627\u0646\u0628\u064A\u0629"]),
        bpCard("Tablet", 768, 8, 16, 32, "\u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u062C\u0627\u0646\u0628\u064A \u064A\u062A\u062D\u0648\u0644 \u0625\u0644\u0649 \u0634\u0631\u064A\u0637 \u0639\u0644\u0648\u064A + \u062F\u0631\u062C\u060C \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u0627\u0646\u060C \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u062A\u062A\u062D\u0648\u0644 \u0625\u0644\u0649 \u0628\u0637\u0627\u0642\u0627\u062A \u0635\u0641\u064A\u0629.", ["\u0634\u0631\u064A\u0637 \u062C\u0627\u0646\u0628\u064A \u2192 \u062F\u0631\u062C", "\u0628\u0637\u0627\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u0627\u0646", "\u062C\u062F\u0648\u0644 \u2192 \u0628\u0637\u0627\u0642\u0627\u062A"]),
        bpCard("Mobile", 390, 4, 12, 16, "\u062A\u0646\u0642\u0644 \u0633\u0641\u0644\u064A \u0628\u0623\u0631\u0628\u0639\u0629 \u062A\u0628\u0648\u064A\u0628\u0627\u062A\u060C \u0641\u0644\u0627\u062A\u0631 \u0641\u064A \u0644\u0648\u062D\u0629 \u0633\u0641\u0644\u064A\u0629\u060C \u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0639\u0645\u0648\u062F\u064A\u0629\u060C \u0628\u0637\u0627\u0642\u0627\u062A \u0628\u0645\u0644\u0621 \u0627\u0644\u0639\u0631\u0636.", ["\u062A\u0646\u0642\u0644 \u0633\u0641\u0644\u064A", "\u0644\u0648\u062D\u0629 \u0641\u0644\u0627\u062A\u0631 \u0633\u0641\u0644\u064A\u0629", "\u062E\u0637\u0648\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u0643\u0644 \u0634\u0627\u0634\u0629"])
      ]),
      row({ w: "fill", gap: 16, align: "start" }, [
        col({ w: "fill", grow: true, p: 20, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10 }, [
          row({ gap: 8, align: "center" }, [icon("book-open", { size: 18, color: "navy/800" }), text("\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0637\u0628\u0627\u0639\u0629 \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0628\u0629", { role: "h4", color: "navy/900" })]),
          ...["1440: Display 48 \xB7 H1 28 \xB7 Body 16", "1280: Display 40 \xB7 H1 26 \xB7 Body 15", "768: Display 32 \xB7 H1 24 \xB7 Body 15", "390: Display 26 \xB7 H1 22 \xB7 Body 15", "\u0644\u0627 \u064A\u0642\u0644 \u062D\u062C\u0645 \u0646\u0635 \u0627\u0644\u0645\u062A\u0646 \u0639\u0646 15px \u0639\u0644\u0649 \u0627\u0644\u062C\u0648\u0627\u0644"].map((t) => row({ gap: 8 }, [icon("check", { size: 14, color: "green/600" }), text(t, { role: "body-sm", color: "text-2", size: 13, line: 20, script: "en", align: "start" })]))
        ]),
        col({ w: "fill", grow: true, p: 20, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10 }, [
          row({ gap: 8, align: "center" }, [icon("mouse-pointer-click", { size: 18, color: "navy/800" }), text("\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0644\u0645\u0633 \u0648\u0627\u0644\u0648\u0635\u0648\u0644", { role: "h4", color: "navy/900" })]),
          ...["\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u0644\u0645\u0633 \u0644\u0627 \u062A\u0642\u0644 \u0639\u0646 44\xD744px \u0639\u0644\u0649 \u0627\u0644\u062C\u0648\u0627\u0644", "\u062A\u0628\u0627\u0639\u062F 8px \u0628\u064A\u0646 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0646\u0642\u0631", "\u062A\u0631\u0643\u064A\u0632 \u0644\u0648\u062D\u0629 \u0645\u0641\u0627\u062A\u064A\u062D \u0645\u0631\u0626\u064A \u0639\u0644\u0649 \u0643\u0644 \u0645\u0642\u0627\u0633", "\u0627\u062A\u062C\u0627\u0647 RTL \u062B\u0627\u0628\u062A \u0641\u064A \u0643\u0644 \u0627\u0644\u062A\u062E\u0637\u064A\u0637\u0627\u062A \u2014 \u0644\u0627 \u0627\u0646\u0639\u0643\u0627\u0633 \u064A\u062F\u0648\u064A"].map((t) => row({ gap: 8 }, [icon("check", { size: 14, color: "green/600" }), text(t, { role: "body-sm", color: "text-2", size: 13, line: 20 })]))
        ])
      ])
    ]);
  }
  function tabBar(active) {
    const tabs = [
      { ico: "house", l: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" },
      { ico: "compass", l: "\u0627\u0633\u062A\u0643\u0634\u0641" },
      { ico: "bookmark", l: "\u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629" },
      { ico: "user-round", l: "\u0645\u0644\u0641\u064A" }
    ];
    return row({ w: "fill", h: 68, bg: "surface", border: { color: "border", w: 1, side: "top" }, align: "center", justify: "between", ps: 8, pe: 8, pt: 6, pb: 10 }, tabs.map((t) => {
      const on = t.l === active;
      return col({ w: 1, growRatio: 1, h: "hug", align: "center", gap: 3 }, [
        row({ w: 52, h: 30, radius: "full", bg: on ? "navy/50" : void 0, align: "center", justify: "center" }, [icon(t.ico, { size: 20, color: on ? "navy/900" : "text-muted" })]),
        text(t.l, { role: "meta", color: on ? "navy/900" : "text-muted", weight: on ? 600 : 400, size: 11, line: 14 })
      ]);
    }));
  }
  function mobileTopBar(title, opts = {}) {
    return row({ w: "fill", h: 56, bg: "surface", ps: 16, pe: 16, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
      row({ gap: 10, align: "center" }, [
        opts.back ? row({ w: 36, h: 36, radius: "md", align: "center", justify: "center" }, [icon("chevron-right", { size: 20, color: "navy/900" })]) : frame({ hidden: true }),
        opts.logo ? inst("LogoBlock") : text(title, { role: "h5", color: "navy/900", weight: 600, size: 17, line: 24 })
      ]),
      row({ gap: 4, align: "center" }, [
        opts.action ? text(opts.action, { role: "label", color: "navy/800", weight: 600, size: 13 }) : frame({ hidden: true }),
        row({ w: 36, h: 36, radius: "md", align: "center", justify: "center" }, [icon(opts.logo ? "menu" : "bell", { size: 20, color: "navy/900" })])
      ])
    ]);
  }
  function mobileChipRow(items, selected = 0) {
    return row({ w: "fill", h: "hug", gap: 8, align: "center", ps: 16, pe: 16, pt: 8, pb: 8 }, items.map(
      (it, i) => row({ w: "hug", h: 34, ps: 12, pe: 12, radius: "full", bg: i === selected ? "navy/900" : "surface", border: i === selected ? void 0 : { color: "border", w: 1 }, align: "center" }, [
        text(it, { role: "label-sm", color: i === selected ? "text-on-navy" : "text-2", weight: 500, size: 13 })
      ])
    ));
  }
  function phoneFrame(name, children) {
    return col({ name, w: 390, h: "hug", bg: "bg", gap: 0 }, children);
  }
  function mobileHome() {
    const card2 = (s) => col({ w: "fill", h: "hug", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10 }, [
      row({ w: "fill", align: "center", justify: "between" }, [
        inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" }),
        row({ gap: 4, align: "center" }, [icon("map-pin", { size: 13, color: "text-muted" }), text(s.country, { role: "meta", color: "text-muted", size: 12 })])
      ]),
      text(s.title, { role: "h5", color: "navy/900", weight: 600, size: 15, line: 24 }),
      text(s.provider, { role: "body-sm", color: "text-2", size: 12, line: 18, truncate: true }),
      row({ w: "fill", align: "center", justify: "between", pt: 2 }, [
        row({ gap: 5, align: "center" }, [icon("calendar-clock", { size: 14, color: "warning/600" }), text(`${s.deadline} \xB7 ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, { role: "meta", color: "text-2", size: 12 })]),
        row({ gap: 4, align: "center", h: 24, ps: 8, pe: 8, radius: "full", bg: "green/50" }, [text(`${s.match}%`, { role: "label-sm", color: "green/700", weight: 700, size: 12, script: "en" })])
      ])
    ]);
    return phoneFrame("Mobile 390 \xB7 Homepage", [
      row({ w: "fill", h: 30, bg: "navy/900", ps: 16, pe: 16, align: "center", justify: "between" }, [
        text("\u0645\u0646\u0635\u0629 \u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629", { role: "meta", color: "text-on-navy-2", size: 11, line: 14 }),
        text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "meta", color: "text-on-navy", weight: 600, size: 11, line: 14 })
      ]),
      mobileTopBar("", { logo: true }),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 20, pb: 8, gap: 14 }, [
        row({ gap: 6, align: "center" }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0646\u0635\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" })]),
        text("\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", { role: "display-xl", color: "navy/900", size: 30, line: 44 }),
        text("\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0624\u0647\u0644\u0627\u062A\u0643\u060C \u0648\u062A\u0627\u0628\u0639 \u0641\u0631\u0635\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0646 \u0645\u0646\u0635\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0648\u062B\u0648\u0642\u0629.", { role: "body", color: "text-2", size: 14, line: 24 })
      ]),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, gap: 10, pt: 4 }, [
        row({ w: "fill", h: 48, ps: 14, pe: 14, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", gap: 8 }, [
          icon("search", { size: 18, color: "text-muted" }),
          text("\u0627\u0628\u062D\u062B \u0639\u0646 \u0645\u0646\u062D\u0629 \u0623\u0648 \u062A\u062E\u0635\u0635 \u0623\u0648 \u062F\u0648\u0644\u0629\u2026", { role: "body-sm", color: "text-muted", size: 14, line: 20 })
        ]),
        inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "Leading icon": "true", "Trailing icon": "false" }, void 0, { w: "fill" }),
        inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" }, void 0, { w: "fill" })
      ]),
      // stats strip (2×2)
      row({ w: "fill", gap: 10, ps: 16, pe: 16, pt: 20, pb: 4, wrap: true }, [
        ...[{ v: "1,284", l: "\u0645\u0646\u062D\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", i: "badge-check" }, { v: "18", l: "\u062F\u0648\u0644\u0629", i: "globe" }, { v: "4", l: "\u0645\u0633\u062A\u0648\u064A\u0627\u062A", i: "graduation-cap" }, { v: "100%", l: "\u0645\u0631\u0627\u062C\u0639\u0629 \u064A\u062F\u0648\u064A\u0629", i: "shield-check" }].map(
          (st) => col({ w: 1, h: "hug", growRatio: 1, p: 12, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 2 }, [
            icon(st.i, { size: 16, color: "green/700" }),
            text(st.v, { role: "label", color: "navy/900", weight: 700, size: 18, line: 24, script: "en" }),
            text(st.l, { role: "meta", color: "text-muted", size: 11, line: 15 })
          ])
        )
      ]),
      col({ w: "fill", h: "hug", pt: 20, pb: 8, gap: 12 }, [
        row({ w: "fill", ps: 16, pe: 16, align: "center", justify: "between" }, [
          text("\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0639\u0646\u0627\u064A\u0629", { role: "h4", color: "navy/900" }),
          text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600 })
        ]),
        col({ w: "fill", gap: 12, ps: 16, pe: 16, h: "hug" }, FEATURED.slice(0, 2).map(card2))
      ]),
      col({ w: "fill", h: "hug", pt: 16, pb: 20, ps: 16, pe: 16, gap: 12 }, [
        text("\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0646\u0635\u0629", { role: "h4", color: "navy/900" }),
        ...HOW_IT_WORKS.slice(0, 3).map((s, i) => row({ w: "fill", gap: 12, align: "start" }, [
          row({ w: 32, h: 32, radius: "full", bg: i === 0 ? "navy/900" : "navy/50", align: "center", justify: "center" }, [text(String(i + 1), { role: "label", color: i === 0 ? "text-on-navy" : "navy/800", weight: 700, script: "en" })]),
          col({ gap: 2, w: "fill", grow: true }, [text(s.title, { role: "label", color: "navy/900", weight: 600, size: 14, line: 22 }), text(s.desc, { role: "body-sm", color: "text-2", size: 12, line: 20 })])
        ]))
      ]),
      col({ w: "fill", h: "hug", bg: "navy/900", p: 20, gap: 12, align: "center" }, [
        text("\u0627\u0628\u062F\u0623 \u0628\u062E\u0637\u0648\u0629 \u0648\u0627\u062D\u062F\u0629", { role: "h3", color: "text-on-navy", align: "center" }),
        text("\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0627\u0644\u0645\u062C\u0627\u0646\u064A \u0648\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u062A\u0648\u0635\u064A\u0627\u062A \u0645\u062E\u0635\u0635\u0629.", { role: "body-sm", color: "text-on-navy-2", size: 13, line: 20, align: "center" }),
        inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" }, void 0, { w: "fill" })
      ]),
      col({ w: "fill", h: "hug", p: 16, gap: 6, bg: "surface", border: { color: "border", w: 1, side: "top" } }, [
        row({ gap: 8, align: "center" }, [inst("LogoBlock")]),
        text("\xA9 2026 \u0645\u0633\u0627\u0631 \u2014 \u0645\u0646\u0635\u0629 \u0645\u0639\u0644\u0648\u0645\u0627\u062A\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629. \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0646\u062D \u062A\u064F\u0642\u062F\u064E\u0651\u0645 \u0639\u0628\u0631 \u0645\u0635\u0627\u062F\u0631\u0647\u0627 \u0627\u0644\u0631\u0633\u0645\u064A\u0629.", { role: "meta", color: "text-muted", size: 11, line: 18 })
      ])
    ]);
  }
  function mobileExplorer() {
    const card2 = (s, i) => {
      var _a;
      return col({ w: "fill", h: "hug", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10 }, [
        row({ w: "fill", gap: 10, align: "start", justify: "between" }, [
          row({ w: 48, h: 48, radius: "md", bg: "green/50", align: "center", justify: "center", gap: 0 }, [
            text(String((_a = s.match) != null ? _a : 90), { role: "kpi-sm", color: "green/700", size: 17, line: 20, script: "en" }),
            text("%", { role: "meta", color: "green/700", size: 9, line: 10, script: "en" })
          ]),
          col({ gap: 4, w: "fill", grow: true }, [
            text(s.title, { role: "h5", color: "navy/900", weight: 600, size: 14, line: 22 }),
            text(`${s.country} \xB7 ${s.university}`, { role: "meta", color: "text-muted", size: 12, line: 18, truncate: true })
          ]),
          row({ w: 32, h: 32, radius: "full", bg: "bg", align: "center", justify: "center" }, [icon(i === 0 ? "bookmark-check" : "bookmark", { size: 16, color: i === 0 ? "green/700" : "text-2" })])
        ]),
        row({ w: "fill", gap: 6, wrap: true }, [
          inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" }),
          inst("Badge", { Tone: "Navy", Size: "SM", Label: s.levels[0], Dot: "false" }),
          inst("Badge", { Tone: "Neutral", Size: "SM", Label: s.funding, Dot: "false" })
        ]),
        row({ w: "fill", align: "center", justify: "between", pt: 4, border: { color: "border", w: 1, side: "top" } }, [
          row({ gap: 5, align: "center", pt: 8 }, [icon("calendar-clock", { size: 14, color: "warning/600" }), text(`${s.deadline} \xB7 ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, { role: "label-sm", color: "text-2", size: 12 })]),
          row({ pt: 8 }, [text("\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", { role: "label-sm", color: "navy/800", weight: 600 })])
        ])
      ]);
    };
    return phoneFrame("Mobile 390 \xB7 Scholarship Explorer", [
      mobileTopBar("\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D"),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 12, pb: 8, gap: 10 }, [
        row({ w: "fill", h: 44, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", gap: 8 }, [
          icon("search", { size: 17, color: "text-muted" }),
          text("\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u062F\u0648\u0644\u0629 \u0623\u0648 \u0627\u0644\u062A\u062E\u0635\u0635\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })
        ]),
        row({ w: "fill", gap: 8, align: "center" }, [
          row({ w: "fill", grow: true, h: 38, ps: 10, pe: 10, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "between" }, [row({ gap: 6, align: "center" }, [icon("sliders-horizontal", { size: 15, color: "navy/800" }), text("\u0627\u0644\u0641\u0644\u0627\u062A\u0631", { role: "label-sm", color: "navy/900", weight: 600, size: 13 })]), row({ w: 18, h: 18, radius: "full", bg: "navy/900", align: "center", justify: "center" }, [text("3", { role: "meta", color: "text-on-navy", size: 10, line: 12, weight: 700, script: "en" })])]),
          row({ w: "fill", grow: true, h: 38, ps: 10, pe: 10, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "between" }, [text("\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", { role: "label-sm", color: "text", size: 13 }), icon("chevron-down", { size: 15, color: "text-muted" })])
        ])
      ]),
      mobileChipRow(["\u0627\u0644\u0643\u0644", "\u062A\u0631\u0643\u064A\u0627", "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", "\u0645\u0627\u062C\u0633\u062A\u064A\u0631"], 1),
      row({ w: "fill", ps: 16, pe: 16, pt: 8, pb: 8, align: "center", justify: "between" }, [
        text("66 \u0645\u0646\u062D\u0629 \u0645\u0637\u0627\u0628\u0642\u0629", { role: "label", color: "navy/900", weight: 600, size: 14 }),
        row({ gap: 4, align: "center" }, [icon("arrow-down-wide-narrow", { size: 14, color: "text-muted" }), text("\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", { role: "meta", color: "text-muted", size: 12 })])
      ]),
      col({ w: "fill", gap: 12, ps: 16, pe: 16, pb: 16, h: "hug" }, [SCHOLARSHIPS[0], SCHOLARSHIPS[1], SCHOLARSHIPS[3]].map(card2)),
      tabBar("\u0627\u0633\u062A\u0643\u0634\u0641")
    ]);
  }
  function mobileDetails() {
    return phoneFrame("Mobile 390 \xB7 Scholarship Details", [
      mobileTopBar("", { back: true }),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 14, pb: 16, gap: 10 }, [
        row({ gap: 6, wrap: true }, [
          inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }),
          inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Dot: "false" })
        ]),
        text(SCHOLARSHIPS[0].title, { role: "h2", color: "navy/900" }),
        text(SCHOLARSHIPS[0].provider, { role: "body-sm", color: "text-2", size: 13, line: 22 }),
        row({ gap: 12, wrap: true, pt: 2 }, [
          row({ gap: 5, align: "center" }, [icon("map-pin", { size: 14, color: "text-muted" }), text("\u062A\u0631\u0643\u064A\u0627", { role: "meta", color: "text", size: 12, weight: 500 })]),
          row({ gap: 5, align: "center" }, [icon("graduation-cap", { size: 14, color: "text-muted" }), text("\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647", { role: "meta", color: "text", size: 12, weight: 500 })]),
          row({ gap: 5, align: "center" }, [icon("languages", { size: 14, color: "text-muted" }), text("TR / EN", { role: "meta", color: "text", size: 12, weight: 500, script: "en" })])
        ])
      ]),
      // deadline block
      col({ w: "fill", h: "hug", ps: 16, pe: 16, gap: 10 }, [
        row({ w: "fill", p: 14, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "between" }, [
          col({ gap: 1 }, [text("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", { role: "meta", color: "text-muted", size: 11 }), text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "h5", color: "navy/900", weight: 600, size: 15 })]),
          row({ h: 28, ps: 10, pe: 10, radius: "full", bg: "warning/50", align: "center", justify: "center" }, [text("\u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627", { role: "label-sm", color: "warning/700", weight: 600, size: 12 })])
        ])
      ]),
      // segmented tabs
      row({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 10, pb: 10, gap: 8, align: "center", border: { color: "border", w: 1, side: "bottom" } }, [
        ...["\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", "\u0627\u0644\u062A\u0645\u0648\u064A\u0644", "\u0627\u0644\u0623\u0647\u0644\u064A\u0629", "\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A"].map((t, i) => row({ w: "hug", h: 32, ps: 12, pe: 12, radius: "full", bg: i === 0 ? "navy/900" : "surface", border: i === 0 ? void 0 : { color: "border", w: 1 }, align: "center", justify: "center" }, [text(t, { role: "label-sm", color: i === 0 ? "text-on-navy" : "text-2", weight: 600, size: 12 })]))
      ]),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 14, gap: 12 }, [
        text("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", { role: "h5", color: "navy/900", weight: 600, size: 16, line: 24 }),
        text("\u0628\u0631\u0646\u0627\u0645\u062C \u062A\u0645\u0648\u064A\u0644 \u062D\u0643\u0648\u0645\u064A \u0634\u0627\u0645\u0644 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646 \u064A\u063A\u0637\u064A \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0628\u062F\u0644 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0648\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0635\u062D\u064A \u0648\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629.", { role: "body-sm", color: "text", size: 13, line: 24 }),
        row({ w: "fill", gap: 10 }, [
          col({ w: "fill", grow: true, p: 12, radius: "md", bg: "bg", gap: 2 }, [text("\u0645\u062F\u0629 \u0627\u0644\u062A\u0645\u0648\u064A\u0644", { role: "meta", color: "text-muted", size: 11 }), text("\u062D\u062A\u0649 4 \u0633\u0646\u0648\u0627\u062A", { role: "label", color: "navy/900", weight: 600, size: 13 })]),
          col({ w: "fill", grow: true, p: 12, radius: "md", bg: "bg", gap: 2 }, [text("\u0627\u0644\u0644\u063A\u0629", { role: "meta", color: "text-muted", size: 11 }), text("\u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629", { role: "label", color: "navy/900", weight: 600, size: 13 })])
        ]),
        text("\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629", { role: "h5", color: "navy/900", weight: 600, size: 16, line: 24 }),
        ...["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0643\u0627\u0645\u0644\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u062A\u0623\u0645\u064A\u0646 \u0635\u062D\u064A \u0634\u0627\u0645\u0644", "\u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0633\u0641\u0631", "\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629"].map((c) => row({ w: "fill", gap: 8, align: "center" }, [
          icon("circle-check", { size: 16, color: "green/600" }),
          text(c, { role: "body-sm", color: "text", size: 13, line: 22, w: "fill", grow: true })
        ]))
      ]),
      spacer(true),
      // sticky bottom action bar
      row({ w: "fill", h: 72, bg: "surface", ps: 16, pe: 16, gap: 10, align: "center", border: { color: "border", w: 1, side: "top" } }, [
        row({ w: 48, h: 48, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("bookmark", { size: 20, color: "navy/800" })]),
        inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", "Trailing icon": "false" }, void 0, { w: "fill", grow: true, h: 48 })
      ])
    ]);
  }
  function mobileDashboard() {
    return phoneFrame("Mobile 390 \xB7 Student Dashboard", [
      mobileTopBar("", { logo: true }),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 16, pb: 12, gap: 4 }, [
        text("\u0645\u0631\u062D\u0628\u064B\u0627 \u0633\u0627\u0631\u0629", { role: "h2", color: "navy/900" }),
        text("\u0644\u062F\u064A\u0643 4 \u062A\u0648\u0635\u064A\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0648\u0645\u0648\u0639\u062F\u0627\u0646 \u0642\u0631\u064A\u0628\u0627\u0646", { role: "meta", color: "text-2", size: 13, line: 20 })
      ]),
      // completion card
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pb: 12 }, [
        row({ w: "fill", p: 14, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 12, align: "center" }, [
          ring(56, 85, { color: "green/600", track: "green/100", thickness: 5 }),
          col({ gap: 4, w: "fill", grow: true }, [
            row({ w: "fill", align: "center", justify: "between" }, [text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", { role: "label", color: "navy/900", weight: 600, size: 14 }), text("85%", { role: "label", color: "green/700", weight: 700, size: 13, script: "en" })]),
            row({ w: "fill", h: 6, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: "full", bg: "green/600", growRatio: 85 }), box({ w: 1, h: 6, bg: "navy/100", growRatio: 15 })]),
            row({ w: "fill", pt: 4, align: "center", justify: "between" }, [text("\u0623\u0636\u0641 \u062E\u0637\u0627\u0628 \u0627\u0644\u062A\u0648\u0635\u064A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A", { role: "meta", color: "text-2", size: 11 }), text("\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0641", { role: "label-sm", color: "navy/800", weight: 600, size: 12 })])
          ])
        ])
      ]),
      // 2×2 KPIs — compact
      row({ w: "fill", gap: 10, ps: 16, pe: 16, pb: 12, wrap: true }, [
        ...[{ v: "12", l: "\u062A\u0648\u0635\u064A\u0627\u062A \u0645\u0637\u0627\u0628\u0642\u0629", i: "sparkles" }, { v: "6", l: "\u0645\u0646\u062D \u0645\u062D\u0641\u0648\u0638\u0629", i: "bookmark" }, { v: "2", l: "\u0645\u0648\u0627\u0639\u064A\u062F \u0642\u0631\u064A\u0628\u0629", i: "calendar-clock" }, { v: "1", l: "\u0637\u0644\u0628 \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631", i: "file-text" }].map(
          (k) => col({ w: 1, h: "hug", growRatio: 1, p: 12, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 6 }, [
            icon(k.i, { size: 18, color: "navy/800" }),
            text(k.v, { role: "kpi-sm", color: "navy/900", size: 22, line: 26, script: "en" }),
            text(k.l, { role: "meta", color: "text-muted", size: 11, line: 16 })
          ])
        )
      ]),
      // recommendations horizontal scroll hint
      col({ w: "fill", h: "hug", pb: 12, gap: 10 }, [
        row({ w: "fill", ps: 16, pe: 16, align: "center", justify: "between" }, [
          text("\u0645\u0637\u0627\u0628\u0642\u0629 \u0645\u0639 \u0645\u0644\u0641\u0643", { role: "h5", color: "navy/900", weight: 600, size: 15, line: 22 }),
          text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600, size: 12 })
        ]),
        row({ w: "fill", ps: 16, pe: 16, gap: 12, align: "stretch" }, RECOMMEND.slice(0, 2).map((r) => {
          const s = SCHOLARSHIPS.find((x) => x.id === r.id);
          return col({ w: 1, h: "hug", growRatio: 1, p: 14, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 8 }, [
            row({ w: "fill", align: "center", justify: "between" }, [
              row({ w: 38, h: 38, radius: "md", bg: "green/50", align: "center", justify: "center" }, [text(String(r.match), { role: "kpi-sm", color: "green/700", size: 15, line: 18, script: "en" })]),
              inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" })
            ]),
            text(s.title, { role: "label", color: "navy/900", weight: 600, size: 12, line: 20 }),
            text(s.provider, { role: "meta", color: "text-muted", size: 10, line: 15, truncate: true }),
            row({ gap: 4, align: "center" }, [icon("calendar-clock", { size: 12, color: "warning/600" }), text(s.deadline, { role: "meta", color: "text-2", size: 11 })])
          ]);
        }))
      ]),
      // deadline list
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pb: 12, gap: 8 }, [
        text("\u0645\u0648\u0627\u0639\u064A\u062F \u0646\u0647\u0627\u0626\u064A\u0629 \u0642\u0631\u064A\u0628\u0629", { role: "h5", color: "navy/900", weight: 600, size: 15, line: 22 }),
        ...[{ d: "20", m: "\u064A\u0648\u0645", t: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", u: "28 \u0646\u0648\u0641\u0645\u0628\u0631 2026" }, { d: "31", m: "\u064A\u0648\u0645", t: "Stipendium Hungaricum", u: "15 \u064A\u0646\u0627\u064A\u0631 2027" }].map(
          (it) => row({ w: "fill", p: 12, radius: "md", bg: "surface", border: { color: "border", w: 1 }, gap: 10, align: "center" }, [
            col({ w: 44, h: 44, radius: "md", bg: "warning/50", align: "center", justify: "center", gap: 0 }, [text(it.d, { role: "label", color: "warning/700", weight: 700, size: 15, line: 18, script: "en" }), text(it.m, { role: "meta", color: "warning/700", size: 10, line: 12 })]),
            col({ gap: 1, w: "fill", grow: true }, [text(it.t, { role: "label", color: "navy/900", weight: 600, size: 13, line: 20, truncate: true }), text(`\u0627\u0644\u0645\u0648\u0639\u062F: ${it.u}`, { role: "meta", color: "text-muted", size: 11, line: 16 })]),
            icon("chevron-left", { size: 16, color: "text-muted" })
          ])
        )
      ]),
      spacer(true),
      tabBar("\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")
    ]);
  }
  function mobileOnboarding() {
    return phoneFrame("Mobile 390 \xB7 Onboarding step", [
      row({ w: "fill", h: 56, bg: "surface", ps: 16, pe: 16, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        inst("LogoBlock"),
        row({ gap: 8, align: "center" }, [text("4 \u0645\u0646 10", { role: "meta", color: "text-2", size: 12, script: "ar" }), row({ w: 28, h: 28, radius: "md", align: "center", justify: "center" }, [icon("x", { size: 18, color: "text-2" })])])
      ]),
      row({ w: "fill", h: 4, bg: "navy/100", gap: 0 }, [box({ w: 1, h: 4, bg: "navy/900", growRatio: 40 }), box({ w: 1, h: 4, bg: "navy/100", growRatio: 60 })]),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 20, gap: 6 }, [
        text("\u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", { role: "h2", color: "navy/900" }),
        text("\u0623\u062F\u062E\u0644 \u0645\u0639\u062F\u0644\u0643 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A \u0648\u0639\u062F\u062F \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646.", { role: "body-sm", color: "text-2", size: 13, line: 22 })
      ]),
      col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 16, gap: 14 }, [
        inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0644\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A", Placeholder: "3.62", Helper: "\u0645\u0646 4.00", "Leading icon": "false", "Trailing icon": "false" }, void 0, { w: "fill" }),
        inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", Placeholder: "132", Helper: "\u0633\u0627\u0639\u0629", "Leading icon": "false", "Trailing icon": "false" }, void 0, { w: "fill" }),
        inst("Input", { State: "Default", Size: "MD", Label: "\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0644\u0644\u062A\u062E\u0631\u062C", Placeholder: "2026", Helper: "", "Leading icon": "false", "Trailing icon": "true" }, void 0, { w: "fill" }),
        inst("Tip", { Title: "\u0644\u0645\u0627\u0630\u0627 \u0646\u062D\u062A\u0627\u062C \u0645\u0639\u062F\u0644\u0643\u061F", Body: "\u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629 \u0645\u0639 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0641\u064A \u0643\u0644 \u0645\u0646\u062D\u0629\u060C \u0648\u0644\u0627 \u062A\u064F\u0634\u0627\u0631\u0643 \u0645\u0639 \u0623\u064A \u062C\u0647\u0629." }, void 0, { w: "fill" })
      ]),
      spacer(true),
      row({ w: "fill", h: 76, bg: "surface", ps: 16, pe: 16, gap: 10, align: "center", border: { color: "border", w: 1, side: "top" } }, [
        inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0627\u0644\u0633\u0627\u0628\u0642", "Trailing icon": "false" }, void 0, { w: 110 }),
        inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0644\u062A\u0627\u0644\u064A", "Trailing icon": "false" }, void 0, { w: "fill", grow: true, h: 48 })
      ])
    ]);
  }
  function tabletHeader() {
    return col({ w: 768, h: "hug", bg: "surface", border: { color: "border", w: 1, side: "bottom" } }, [
      row({ w: "fill", h: 32, bg: "navy/900", ps: 32, pe: 32, align: "center", justify: "between" }, [
        text("\u0645\u0646\u0635\u0629 \u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629 \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629", { role: "meta", color: "text-on-navy-2", size: 11, line: 14 }),
        text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "meta", color: "text-on-navy", weight: 600, size: 11, line: 14 })
      ]),
      row({ w: "fill", h: 68, bg: "surface", ps: 32, pe: 32, align: "center", justify: "between" }, [
        inst("LogoBlock"),
        row({ gap: 16, align: "center" }, [
          icon("search", { size: 20, color: "text-2" }),
          row({ w: 40, h: 40, radius: "md", align: "center", justify: "center", bg: "bg" }, [icon("menu", { size: 20, color: "navy/900" })])
        ])
      ])
    ]);
  }
  function tabletHome() {
    return col({ name: "Tablet 768 \xB7 Homepage", w: 768, h: "hug", bg: "bg" }, [
      tabletHeader(),
      row({ w: "fill", h: "hug", pt: 40, pb: 40, ps: 32, pe: 32, gap: 32, align: "center" }, [
        col({ w: "fill", grow: true, gap: 18, h: "hug" }, [
          row({ gap: 6, align: "center" }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0646\u0635\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" })]),
          text("\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", { role: "display-xl", color: "navy/900", size: 36, line: 52 }),
          text("\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0624\u0647\u0644\u0627\u062A\u0643\u060C \u0648\u062A\u0627\u0628\u0639 \u0641\u0631\u0635\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0646 \u0645\u0646\u0635\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0648\u062B\u0648\u0642\u0629.", { role: "body", color: "text-2", size: 15, line: 26 }),
          inst("SearchBar", { Size: "LG", State: "Default" }),
          row({ gap: 10, align: "center", wrap: true }, [
            inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "Leading icon": "true" }),
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" })
          ])
        ])
      ]),
      // featured 2-col
      col({ w: "fill", h: "hug", ps: 32, pe: 32, pb: 32, gap: 16 }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          col({ gap: 2 }, [text("\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0639\u0646\u0627\u064A\u0629", { role: "h3", color: "navy/900" }), text("\u0645\u0646\u062D \u0645\u0648\u062B\u0651\u0642\u0629 \u0645\u0646 \u062C\u0647\u0627\u062A \u0645\u0627\u0646\u0639\u0629 \u062F\u0648\u0644\u064A\u0629", { role: "meta", color: "text-muted", size: 12 })]),
          text("\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0646\u062D", { role: "label-sm", color: "navy/800", weight: 600 })
        ]),
        row({ w: "fill", gap: 16, align: "stretch", cols: 2, wrap: true }, FEATURED.slice(0, 2).map(
          (s) => inst("ScholarshipCard", { Layout: "Default", State: "Default", Match: "Without", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join("\u060C "), Funding: s.funding, Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified" })
        ))
      ]),
      // how it works 2×2
      col({ w: "fill", h: "hug", ps: 32, pe: 32, pb: 32, pt: 28, gap: 16, bg: "surface", border: { color: "border", w: 1, side: "top" } }, [
        text("\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0646\u0635\u0629", { role: "h3", color: "navy/900" }),
        row({ w: "fill", gap: 16, cols: 2, wrap: true, align: "start" }, HOW_IT_WORKS.map(
          (s, i) => col({ w: "fill", h: "hug", gap: 8 }, [
            row({ w: 36, h: 36, radius: "md", bg: i === 0 ? "navy/900" : "navy/50", align: "center", justify: "center" }, [text(s.step, { role: "label", color: i === 0 ? "text-on-navy" : "navy/800", weight: 700, script: "en", size: 13 })]),
            text(s.title, { role: "h5", color: "navy/900", weight: 600, size: 15 }),
            text(s.desc, { role: "body-sm", color: "text-2", size: 13, line: 22 })
          ])
        ))
      ]),
      inst("PublicFooter")
    ]);
  }
  function tabletExplorer() {
    const card2 = (s, i) => inst("ScholarshipCard", { Layout: "Default", State: i === 0 ? "Saved" : "Default", Match: "With", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join("\u060C "), Funding: s.funding, Deadline: `${s.deadline} \xB7 ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified", MatchScore: String(s.match) });
    return col({ name: "Tablet 768 \xB7 Scholarship Explorer", w: 768, h: "hug", bg: "bg" }, [
      // app top bar
      row({ w: "fill", h: 64, bg: "surface", ps: 32, pe: 32, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        row({ gap: 14, align: "center" }, [
          row({ w: 40, h: 40, radius: "md", bg: "bg", align: "center", justify: "center" }, [icon("menu", { size: 20, color: "navy/900" })]),
          inst("LogoBlock")
        ]),
        row({ gap: 14, align: "center" }, [
          inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0637\u0627\u0644\u0628", Dot: "false" }),
          inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" })
        ])
      ]),
      col({ w: "fill", h: "hug", ps: 32, pe: 32, pt: 20, gap: 14 }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          col({ gap: 2 }, [text("\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", { role: "h2", color: "navy/900" }), text("1,284 \u0645\u0646\u062D\u0629 \u0645\u0648\u062B\u0651\u0642\u0629 \xB7 12 \u062F\u0648\u0644\u0629 \xB7 4 \u0645\u0633\u062A\u0648\u064A\u0627\u062A", { role: "meta", color: "text-muted", size: 12 })]),
          inst("Avatar", { Size: "MD", Tone: "Navy", Initials: "\u0633\u0627" })
        ]),
        // filter bar — horizontal row of dropdowns (instead of rail)
        row({ w: "fill", gap: 10, align: "center" }, [
          row({ w: "fill", grow: true, h: 42, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", gap: 8 }, [icon("search", { size: 16, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645\u060C \u0627\u0644\u062C\u0627\u0645\u0639\u0629\u060C \u0623\u0648 \u0627\u0644\u062F\u0648\u0644\u0629", { role: "body-sm", color: "text-muted", size: 13, line: 18 })]),
          inst("Dropdown", { State: "Closed", Value: "\u062A\u0631\u0643\u064A\u0627", Label: "\u0627\u0644\u062F\u0648\u0644\u0629" }, void 0, { w: 150 }),
          inst("Dropdown", { State: "Closed", Value: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", Label: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649" }, void 0, { w: 150 }),
          inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", Label: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628" }, void 0, { w: 150 })
        ]),
        row({ w: "fill", gap: 8, align: "center" }, [
          inst("Chip", { State: "Selected", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Trailing: "true" }),
          inst("Chip", { State: "Selected", Label: "\u062E\u0644\u0627\u0644 90 \u064A\u0648\u0645\u064B\u0627", Trailing: "true" }),
          inst("Chip", { State: "Default", Label: "\u0644\u0627 \u064A\u0634\u062A\u0631\u0637 IELTS", Trailing: "false" }),
          text("\u0645\u0633\u062D \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600 })
        ]),
        // 2-col results
        row({ w: "fill", gap: 16, cols: 2, wrap: true, align: "stretch" }, SCHOLARSHIPS.slice(0, 4).map(card2)),
        row({ w: "fill", align: "center", justify: "between", pt: 6 }, [
          text("\u0639\u0631\u0636 1\u20134 \u0645\u0646 66 \u0645\u0646\u062D\u0629", { role: "meta", color: "text-2", size: 12 }),
          row({ gap: 6 }, [inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0632\u064A\u062F", "Trailing icon": "false" })])
        ])
      ]),
      row({ w: "fill", h: 32 }, [])
    ]);
  }
  function tabletAdmin() {
    const cardRow = (r) => col({ w: "fill", h: "hug", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10 }, [
      row({ w: "fill", gap: 10, align: "center" }, [
        inst("Badge", { Tone: r.status === "verified" ? "Verified" : r.status === "pending" ? "Pending" : "Expired", Size: "SM", Label: r.status === "verified" ? "\u0645\u0648\u062B\u0651\u0642\u0629" : r.status === "pending" ? "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642" : "\u0645\u0646\u062A\u0647\u064A\u0629", Dot: "false" }),
        text(r.id, { role: "meta", color: "text-muted", size: 11, line: 16, script: "en" }),
        spacer(true),
        icon("ellipsis-vertical", { size: 18, color: "text-2" })
      ]),
      text(r.title, { role: "h5", color: "navy/900", weight: 600, size: 14, line: 22 }),
      row({ w: "fill", gap: 14, wrap: true }, [
        keyValue("\u0627\u0644\u062F\u0648\u0644\u0629", r.country),
        keyValue("\u0627\u0644\u0645\u0633\u062A\u0648\u0649", r.level),
        keyValue("\u0627\u0644\u0645\u0648\u0639\u062F", r.deadline),
        keyValue("\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B", r.updated)
      ])
    ]);
    const rows = [
      { id: "MAS-1042", title: "\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131", country: "\u062A\u0631\u0643\u064A\u0627", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647", deadline: "20 \u064A\u0646\u0627\u064A\u0631 2027", status: "verified", updated: "\u0627\u0644\u064A\u0648\u0645\u060C 10:24" },
      { id: "MAS-1041", title: "\u0645\u0646\u062D\u0629 DAAD \u0644\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0639\u0644\u064A\u0627 \u0641\u064A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", country: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", level: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631", deadline: "15 \u0641\u0628\u0631\u0627\u064A\u0631 2027", status: "verified", updated: "\u0623\u0645\u0633\u060C 16:02" },
      { id: "MAS-1040", title: "\u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", level: "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633\u060C \u0645\u0627\u062C\u0633\u062A\u064A\u0631", deadline: "10 \u0623\u0628\u0631\u064A\u0644 2027", status: "pending", updated: "\u0623\u0645\u0633\u060C 09:41" }
    ];
    return col({ name: "Tablet 768 \xB7 Admin \u2014 Scholarship management", w: 768, h: "hug", bg: "bg" }, [
      row({ w: "fill", h: 64, bg: "surface", ps: 32, pe: 32, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        row({ gap: 14, align: "center" }, [
          row({ w: 40, h: 40, radius: "md", bg: "bg", align: "center", justify: "center" }, [icon("menu", { size: 20, color: "navy/900" })]),
          inst("LogoBlock"),
          inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0627\u0644\u0625\u062F\u0627\u0631\u0629", Dot: "false" })
        ]),
        row({ gap: 12, align: "center" }, [icon("bell", { size: 18, color: "text-2" }), inst("Avatar", { Size: "SM", Tone: "Green", Initials: "\u0644\u062D" })])
      ]),
      col({ w: "fill", h: "hug", ps: 32, pe: 32, pt: 20, pb: 24, gap: 14 }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          col({ gap: 2 }, [text("\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D", { role: "h2", color: "navy/900" }), text("1,284 \u0645\u0646\u062D\u0629 \xB7 38 \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642", { role: "meta", color: "text-muted", size: 12 })]),
          inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062D\u0629", "Leading icon": "true", "Trailing icon": "false" })
        ]),
        row({ w: "fill", gap: 10, align: "center" }, [
          row({ w: "fill", grow: true, h: 42, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", gap: 8 }, [icon("search", { size: 16, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u062C\u0647\u0629\u2026", { role: "body-sm", color: "text-muted", size: 13, line: 18 })]),
          row({ w: 42, h: 42, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("sliders-horizontal", { size: 18, color: "navy/800" })])
        ]),
        row({ w: "fill", gap: 8, align: "center" }, [
          inst("Chip", { State: "Selected", Label: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642 (38)", Trailing: "false" }),
          inst("Chip", { State: "Default", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Trailing: "false" }),
          inst("Chip", { State: "Default", Label: "\u0645\u0646\u062A\u0647\u064A\u0629", Trailing: "false" })
        ]),
        col({ w: "fill", h: "hug", gap: 12 }, rows.map((r) => cardRow(r)))
      ])
    ]);
  }
  function laptopHome() {
    return col({ name: "Laptop 1280 \xB7 Homepage", w: 1280, h: "hug", bg: "bg" }, [
      row({ w: "fill", h: 34, bg: "navy/900", ps: 56, pe: 56, align: "center", justify: "between" }, [
        row({ gap: 8, align: "center" }, [icon("shield-check", { size: 14, color: "text-on-navy-2" }), text("\u0645\u0646\u0635\u0629 \u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629 \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629", { role: "meta", color: "text-on-navy-2", size: 12, line: 16 })]),
        row({ gap: 14, align: "center" }, [text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "meta", color: "text-on-navy", weight: 600, size: 12, line: 16 }), text("EN", { role: "meta", color: "text-on-navy-3", weight: 500, size: 12, line: 16, script: "en" })])
      ]),
      row({ w: "fill", h: 68, bg: "surface", ps: 56, pe: 56, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
        inst("LogoBlock"),
        row({ gap: 26, align: "center" }, ["\u0627\u0644\u0645\u0646\u062D", "\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0646\u0635\u0629", "\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629"].map((l, i) => col({ gap: 0, align: "center" }, [text(l, { role: "label", color: i === 0 ? "navy/900" : "text-2", weight: i === 0 ? 600 : 500, size: 14, line: 20 }), i === 0 ? box({ w: "fill", h: 2, bg: "green/600" }) : frame({ hidden: true })])).map((c) => c)),
        row({ gap: 10, align: "center" }, [
          inst("Button", { Variant: "Ghost", Size: "MD", State: "Default", Label: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "Trailing icon": "false" }),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" })
        ])
      ]),
      row({ w: "fill", h: "hug", pt: 44, pb: 48, ps: 56, pe: 56, gap: 40, align: "center" }, [
        col({ w: "fill", grow: true, gap: 20, h: "hug" }, [
          row({ gap: 8, align: "center" }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0646\u0635\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }), text("\u0645\u0646\u062D \u062F\u0648\u0644\u064A\u0629 \u0645\u0631\u0627\u062C\u064E\u0639\u0629 \u064A\u062F\u0648\u064A\u064B\u0627 \u0645\u0646 \u0645\u0635\u0627\u062F\u0631\u0647\u0627 \u0627\u0644\u0631\u0633\u0645\u064A\u0629", { role: "meta", color: "text-2", size: 12, line: 20 })]),
          text("\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", { role: "display-xl", color: "navy/900", size: 42, line: 64 }),
          text("\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0624\u0647\u0644\u0627\u062A\u0643\u060C \u0648\u062A\u0627\u0628\u0639 \u0641\u0631\u0635\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0646 \u0645\u0646\u0635\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0648\u062B\u0648\u0642\u0629.", { role: "body-lg", color: "text-2", size: 16, line: 28, w: 520 }),
          inst("SearchBar", { Size: "LG", State: "Default" }, void 0, { w: 560 }),
          row({ gap: 10, align: "center" }, [
            inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "Leading icon": "true" }),
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" })
          ])
        ]),
        col({ w: 380, h: "hug", radius: "xl", bg: "navy/900", p: 20, gap: 14, shadow: "lg" }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            text("\u0645\u0642\u062A\u0637\u0641 \u0645\u0646 \u0627\u0644\u0645\u0646\u0635\u0629", { role: "overline", color: "text-on-navy-3", size: 11, ls: 0.08 }),
            inst("Badge", { Tone: "Solid", Size: "SM", Label: "\u0645\u0628\u0627\u0634\u0631", Dot: "true" })
          ]),
          col({ w: "fill", h: "hug", p: 14, radius: "lg", bg: "surface", gap: 8 }, [
            row({ w: "fill", justify: "between", align: "center" }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" }), text("\u062A\u0631\u0643\u064A\u0627", { role: "meta", color: "text-muted" })]),
            text("\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131", { role: "h5", color: "navy/900", weight: 600 }),
            text("\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647 \xB7 \u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", { role: "body-sm", color: "text-2", size: 12 }),
            row({ w: "fill", justify: "between", align: "center", pt: 2 }, [
              row({ gap: 5, align: "center" }, [icon("calendar-clock", { size: 14, color: "warning/600" }), text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "label-sm", color: "text-2", size: 12 })]),
              row({ gap: 4, align: "center", h: 22, ps: 8, pe: 8, radius: "full", bg: "green/50" }, [text("94% \u062A\u0648\u0627\u0641\u0642", { role: "label-sm", color: "green/700", weight: 600, size: 11 })])
            ])
          ]),
          ...["DAAD \u2014 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0623\u0648\u0631\u0627\u0646\u062C \u0646\u0648\u0644\u064A\u062F\u062C \u2014 \u0647\u0648\u0644\u0646\u062F\u0627", "\u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A \u2014 \u0641\u0646\u0644\u0646\u062F\u0627"].map((t) => row({ w: "fill", gap: 8, align: "center" }, [
            icon("circle-check", { size: 14, color: "green/200" }),
            text(t, { role: "meta", color: "text-on-navy-2", size: 12, line: 18, w: "fill", grow: true, truncate: true }),
            text("\u0645\u0648\u062B\u0651\u0642\u0629", { role: "meta", color: "text-on-navy-3", size: 11, line: 16 })
          ]))
        ])
      ]),
      // featured: 3 cards, tighter
      col({ w: "fill", h: "hug", ps: 56, pe: 56, pb: 40, gap: 20 }, [
        row({ w: "fill", align: "center", justify: "between" }, [
          col({ gap: 4 }, [text("\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0645\u064A\u0632\u0629", { role: "overline", color: "green/700", size: 11, weight: 600 }), text("\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0639\u0646\u0627\u064A\u0629", { role: "h2", color: "navy/900", size: 24, line: 34 })]),
          text("\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0646\u062D", { role: "label-sm", color: "navy/800", weight: 600 })
        ]),
        row({ w: "fill", gap: 20, cols: 3, wrap: true, align: "stretch" }, FEATURED.slice(0, 3).map(
          (s) => inst("ScholarshipCard", { Layout: "Default", State: "Default", Match: "Without", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join("\u060C "), Funding: s.funding, Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified" })
        ))
      ]),
      inst("PublicFooter")
    ]);
  }
  function laptopDashboard() {
    const side = col({ w: 232, h: "fill", bg: "surface", border: { color: "border", w: 1, side: "end" }, gap: 0 }, [
      row({ w: "fill", h: 64, ps: 16, pe: 16, align: "center", border: { color: "border", w: 1, side: "bottom" } }, [inst("LogoBlock")]),
      col({ w: "fill", gap: 2, p: 12, h: "hug" }, [
        ...["\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629", "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", "\u0645\u0644\u0641\u064A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A"].map((l, i) => {
          const icons = ["layout-dashboard", "search", "sparkles", "bookmark", "bell", "user-round"];
          const on = i === 0;
          return row({ w: "fill", h: 38, gap: 10, ps: 10, pe: 10, radius: "md", bg: on ? "navy/900" : void 0, align: "center" }, [
            icon(icons[i], { size: 17, color: on ? "text-on-navy" : "text-2" }),
            text(l, { role: "label", color: on ? "text-on-navy" : "text-2", weight: on ? 600 : 500, size: 13, w: "fill", grow: true })
          ]);
        })
      ]),
      spacer(true),
      row({ w: "fill", gap: 10, p: 12, align: "center", border: { color: "border", w: 1, side: "top" } }, [
        inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" }),
        col({ gap: 0, w: "fill", grow: true }, [text("\u0633\u0627\u0631\u0629 \u0625\u0628\u0631\u0627\u0647\u064A\u0645", { role: "label", color: "text", weight: 600, size: 12, line: 18 }), text("\u0637\u0627\u0644\u0628\u0629 \xB7 \u0645\u0627\u062C\u0633\u062A\u064A\u0631", { role: "meta", color: "text-muted", size: 11, line: 14 })]),
        icon("log-out", { size: 16, color: "text-muted" })
      ])
    ]);
    return row({ name: "Laptop 1280 \xB7 Student Dashboard", w: 1280, h: "hug", bg: "bg", align: "stretch" }, [
      side,
      col({ w: "fill", grow: true, h: "hug", gap: 0 }, [
        row({ w: "fill", h: 64, bg: "surface", ps: 24, pe: 24, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
          col({ gap: 0 }, [text("\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", { role: "h5", color: "navy/900", weight: 600, size: 16, line: 22 }), text("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0639\u0644\u0649 \u0645\u0644\u0641\u0643 \u0648\u0641\u0631\u0635\u0643", { role: "meta", color: "text-muted", size: 11, line: 16 })]),
          row({ gap: 10, align: "center" }, [
            row({ w: 220, h: 36, ps: 10, pe: 10, radius: "md", bg: "bg", align: "center", gap: 8 }, [icon("search", { size: 15, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0639\u0646 \u0645\u0646\u062D\u0629\u2026", { role: "meta", color: "text-muted", size: 12 })]),
            row({ w: 36, h: 36, radius: "md", bg: "bg", align: "center", justify: "center" }, [icon("bell", { size: 17, color: "text-2" })])
          ])
        ]),
        col({ w: "fill", h: "hug", p: 24, gap: 18 }, [
          row({ w: "fill", p: 20, radius: "lg", bg: "navy/900", align: "center", justify: "between" }, [
            col({ gap: 4 }, [text("\u0645\u0631\u062D\u0628\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643\u060C \u0633\u0627\u0631\u0629", { role: "h3", color: "text-on-navy", size: 22, line: 32 }), text("\u0644\u062F\u064A\u0643 4 \u062A\u0648\u0635\u064A\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u060C \u0648\u0645\u0648\u0639\u062F\u0627\u0646 \u0646\u0647\u0627\u0626\u064A\u0627\u0646 \u062A\u0642\u0631\u0628 \u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645\u064B\u0627.", { role: "body-sm", color: "text-on-navy-2", size: 13, line: 20 })]),
            row({ gap: 8 }, [
              inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", "Trailing icon": "false" }),
              inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: "\u0639\u0631\u0636 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A", "Trailing icon": "false" })
            ])
          ]),
          row({ w: "fill", gap: 14, cols: 4, wrap: true }, [
            inst("KpiCard", { Tone: "Navy", Label: "\u062A\u0648\u0635\u064A\u0627\u062A \u0645\u0637\u0627\u0628\u0642\u0629", Value: "12", Delta: "\u200E+4", Note: "\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639" }),
            inst("KpiCard", { Tone: "Green", Label: "\u0645\u0646\u062D \u0645\u062D\u0641\u0648\u0638\u0629", Value: "6", Delta: "\u200E+2", Note: "\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631" }),
            inst("KpiCard", { Tone: "Warning", Label: "\u0645\u0648\u0627\u0639\u064A\u062F \u0642\u0631\u064A\u0628\u0629", Value: "2", Delta: "30 \u064A\u0648\u0645\u064B\u0627", Note: "\u0623\u0642\u0631\u0628\u0647\u0627 \u0647\u0644\u0633\u0646\u0643\u064A" }),
            inst("KpiCard", { Tone: "Neutral", Label: "\u0637\u0644\u0628\u0627\u062A \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631", Value: "1", Delta: "DAAD", Note: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631" })
          ]),
          row({ w: "fill", gap: 18, align: "start" }, [
            col({ w: "fill", grow: true, gap: 12, h: "hug" }, [
              row({ w: "fill", align: "center", justify: "between" }, [text("\u0645\u0637\u0627\u0628\u0642\u0629 \u0645\u0639 \u0645\u0644\u0641\u0643", { role: "h5", color: "navy/900", weight: 600 }), text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600, size: 12 })]),
              ...RECOMMEND.slice(0, 3).map((r) => {
                const s = SCHOLARSHIPS.find((x) => x.id === r.id);
                return row({ w: "fill", p: 14, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 12, align: "center" }, [
                  col({ w: 44, h: 44, radius: "md", bg: "green/50", align: "center", justify: "center", gap: 0 }, [text(String(r.match), { role: "kpi-sm", color: "green/700", size: 16, line: 20, script: "en" }), text("%", { role: "meta", color: "green/700", size: 9, line: 10, script: "en" })]),
                  col({ gap: 1, w: "fill", grow: true }, [text(s.title, { role: "label", color: "navy/900", weight: 600, size: 13, line: 22 }), text(`${s.country} \xB7 ${s.university} \xB7 ${s.funding}`, { role: "meta", color: "text-muted", size: 12, line: 18, truncate: true })]),
                  col({ gap: 4, align: "end" }, [text(`\u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, { role: "meta", color: "warning/700", size: 12 }), inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" })])
                ]);
              })
            ]),
            col({ w: 300, gap: 14, h: "hug" }, [
              row({ w: "fill", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 12, align: "center" }, [
                ring(64, 85, { color: "green/600", track: "green/100", thickness: 5 }),
                col({ gap: 2 }, [text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0645\u0644\u0641\u0643", { role: "label", color: "navy/900", weight: 600, size: 14 }), text("85% \u2014 \u0628\u0642\u064A \u062E\u0637\u0627\u0628 \u0627\u0644\u062A\u0648\u0635\u064A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A", { role: "meta", color: "text-2", size: 11, line: 16 })])
              ]),
              col({ w: "fill", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10, h: "hug" }, [
                row({ w: "fill", align: "center", justify: "between" }, [text("\u0645\u0648\u0627\u0639\u064A\u062F \u0646\u0647\u0627\u0626\u064A\u0629 \u0642\u0631\u064A\u0628\u0629", { role: "label", color: "navy/900", weight: 600, size: 14 }), icon("chevron-left", { size: 15, color: "text-muted" })]),
                ...[{ d: "20", t: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", u: "28 \u0646\u0648\u0641\u0645\u0628\u0631 2026" }, { d: "31", t: "Stipendium Hungaricum", u: "15 \u064A\u0646\u0627\u064A\u0631 2027" }].map(
                  (it) => row({ w: "fill", gap: 10, align: "center" }, [
                    col({ w: 40, h: "hug", p: 4, radius: "sm", bg: "warning/50", align: "center", gap: 0 }, [text(it.d, { role: "label", color: "warning/700", weight: 700, size: 13, line: 16, script: "en" }), text("\u064A\u0648\u0645", { role: "meta", color: "warning/700", size: 9, line: 12 })]),
                    col({ gap: 0, w: "fill", grow: true }, [text(it.t, { role: "label", color: "navy/900", weight: 500, size: 12, line: 18, truncate: true }), text(it.u, { role: "meta", color: "text-muted", size: 11 })])
                  ])
                )
              ])
            ])
          ])
        ])
      ])
    ]);
  }
  function responsiveScreens() {
    return [
      { key: "rsp-board", page: "06", title: "\u0646\u0642\u0627\u0637 \u0627\u0644\u062A\u0648\u0642\u0641 \u0648\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0628 \u2014 Breakpoints & rules", width: W.desktop, build: responsiveBoard },
      { key: "rsp-1280-home", page: "06", title: "1280 \u2014 Laptop \xB7 Public Homepage", width: 1280, build: laptopHome },
      { key: "rsp-1280-dashboard", page: "06", title: "1280 \u2014 Laptop \xB7 Student Dashboard", width: 1280, build: laptopDashboard },
      { key: "rsp-768-home", page: "06", title: "768 \u2014 Tablet \xB7 Public Homepage", width: 768, build: tabletHome },
      { key: "rsp-768-explorer", page: "06", title: "768 \u2014 Tablet \xB7 Scholarship Explorer", width: 768, build: tabletExplorer },
      { key: "rsp-768-admin", page: "06", title: "768 \u2014 Tablet \xB7 Admin Scholarship Management (cards)", width: 768, build: tabletAdmin },
      { key: "rsp-390-home", page: "06", title: "390 \u2014 Mobile \xB7 Public Homepage", width: 390, build: mobileHome },
      { key: "rsp-390-explorer", page: "06", title: "390 \u2014 Mobile \xB7 Scholarship Explorer", width: 390, build: mobileExplorer },
      { key: "rsp-390-details", page: "06", title: "390 \u2014 Mobile \xB7 Scholarship Details", width: 390, build: mobileDetails },
      { key: "rsp-390-dashboard", page: "06", title: "390 \u2014 Mobile \xB7 Student Dashboard", width: 390, build: mobileDashboard },
      { key: "rsp-390-onboarding", page: "06", title: "390 \u2014 Mobile \xB7 Onboarding Step", width: 390, build: mobileOnboarding }
    ];
  }

  // src/screens/prototype.ts
  function pHeader(active = 0) {
    return col({ w: "fill", h: "hug", bg: "surface", border: { color: "border", w: 1, side: "bottom" } }, [
      row({ w: "fill", h: 32, bg: "navy/900", ps: 64, pe: 64, align: "center", justify: "between" }, [
        row({ gap: 8, align: "center" }, [icon("shield-check", { size: 13, color: "text-on-navy-2" }), text("\u0645\u0646\u0635\u0629 \u0641\u0644\u0633\u0637\u064A\u0646\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629 \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629", { role: "meta", color: "text-on-navy-2", size: 11, line: 14 })]),
        text("\u0627\u0644\u0639\u0631\u0628\u064A\u0629", { role: "meta", color: "text-on-navy", weight: 600, size: 11, line: 14 })
      ]),
      row({ w: "fill", h: 68, bg: "surface", ps: 64, pe: 64, align: "center", justify: "between" }, [
        inst("LogoBlock"),
        row({ gap: 28, align: "center" }, ["\u0627\u0644\u0645\u0646\u062D", "\u0643\u064A\u0641 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0646\u0635\u0629", "\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629"].map((l, i) => col({ gap: 0, align: "center" }, [text(l, { role: "label", color: i === active ? "navy/900" : "text-2", weight: i === active ? 600 : 500, size: 14, line: 20 }), i === active ? box({ w: "fill", h: 2, bg: "green/600" }) : frame({ hidden: true })])).map((c) => c)),
        row({ gap: 8, align: "center" }, [
          inst("Button", { Variant: "Ghost", Size: "MD", State: "Default", Label: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "Trailing icon": "false" }, void 0, { name: "\u2192 login", on: { click: { to: "P-login" } } }),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" }, void 0, { name: "\u2192 register", on: { click: { to: "P-register" } } })
        ])
      ])
    ]);
  }
  function pFooter() {
    return row({ w: "fill", h: 72, bg: "navy/900", ps: 64, pe: 64, align: "center", justify: "between" }, [
      inst("LogoBlock"),
      text("\xA9 2026 \u0645\u0633\u0627\u0631 \u2014 \u0645\u0646\u0635\u0629 \u0645\u0639\u0644\u0648\u0645\u0627\u062A\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629. \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0646\u062D \u062A\u064F\u0642\u062F\u064E\u0651\u0645 \u0639\u0628\u0631 \u0645\u0635\u0627\u062F\u0631\u0647\u0627 \u0627\u0644\u0631\u0633\u0645\u064A\u0629.", { role: "meta", color: "text-on-navy-3", size: 11, line: 16 }),
      row({ gap: 14, align: "center" }, [text("\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629", { role: "meta", color: "text-on-navy-2", size: 11 }), text("\u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645", { role: "meta", color: "text-on-navy-2", size: 11 })])
    ]);
  }
  function protoFrame(o) {
    var _a, _b, _c;
    return col({ name: `P / ${o.name}`, w: (_a = o.width) != null ? _a : 1440, h: (_b = o.height) != null ? _b : 900, bg: (_c = o.bg) != null ? _c : "bg", clip: true, gap: 0, scroll: true }, o.children);
  }
  function pPublicHome() {
    return protoFrame({
      key: "P-home",
      name: "Homepage",
      height: 900,
      children: [
        pHeader(0),
        row({ w: "fill", h: "hug", pt: 44, pb: 44, ps: 64, pe: 64, gap: 48, align: "center" }, [
          col({ w: "fill", grow: true, gap: 20, h: "hug" }, [
            row({ gap: 8, align: "center" }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0646\u0635\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" })]),
            text("\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", { role: "display-xl", color: "navy/900", size: 44, line: 66 }),
            text("\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0624\u0647\u0644\u0627\u062A\u0643\u060C \u0648\u062A\u0627\u0628\u0639 \u0641\u0631\u0635\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0646 \u0645\u0646\u0635\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0648\u062B\u0648\u0642\u0629.", { role: "body-lg", color: "text-2", w: 540 }),
            // search bar is clickable → explorer
            inst("SearchBar", { Size: "LG", State: "Default" }, void 0, { w: 600, name: "\u2192 explorer", on: { click: { to: "P-explorer" } } }),
            row({ gap: 10, align: "center" }, [
              inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "Leading icon": "true" }, void 0, { name: "\u2192 explorer", on: { click: { to: "P-explorer" } } }),
              inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" }, void 0, { name: "\u2192 register", on: { click: { to: "P-register" } } })
            ])
          ]),
          col({ w: 420, h: "hug", radius: "xl", bg: "navy/900", p: 22, gap: 14, shadow: "lg" }, [
            row({ w: "fill", align: "center", justify: "between" }, [
              text("\u0645\u0642\u062A\u0637\u0641 \u0645\u0646 \u0627\u0644\u0645\u0646\u0635\u0629", { role: "overline", color: "text-on-navy-3", size: 11, ls: 0.08 }),
              inst("Badge", { Tone: "Solid", Size: "SM", Label: "\u0645\u0628\u0627\u0634\u0631", Dot: "true" })
            ]),
            col({ w: "fill", h: "hug", p: 14, radius: "lg", bg: "surface", gap: 8 }, [
              row({ w: "fill", justify: "between", align: "center" }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" }), text("\u062A\u0631\u0643\u064A\u0627", { role: "meta", color: "text-muted" })]),
              text("\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131", { role: "h5", color: "navy/900", weight: 600 }),
              text("\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647 \xB7 \u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", { role: "body-sm", color: "text-2", size: 12 }),
              row({ w: "fill", justify: "between", align: "center", pt: 2 }, [
                row({ gap: 5, align: "center" }, [icon("calendar-clock", { size: 14, color: "warning/600" }), text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "label-sm", color: "text-2", size: 12 })]),
                row({ gap: 4, align: "center", h: 22, ps: 8, pe: 8, radius: "full", bg: "green/50" }, [text("94% \u062A\u0648\u0627\u0641\u0642", { role: "label-sm", color: "green/700", weight: 600, size: 11 })])
              ])
            ]),
            row({ w: "fill", gap: 8, align: "center", pt: 4 }, [icon("arrow-down", { size: 14, color: "text-on-navy-3" }), text("\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \xAB\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D\xBB \u0623\u0648 \u0634\u0631\u064A\u0637 \u0627\u0644\u0628\u062D\u062B \u0644\u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644", { role: "meta", color: "text-on-navy-3", size: 11, line: 16, w: "fill", grow: true })])
          ])
        ]),
        col({ w: "fill", h: "hug", ps: 64, pe: 64, pb: 36, gap: 16 }, [
          row({ w: "fill", align: "center", justify: "between" }, [
            col({ gap: 4 }, [text("\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0645\u064A\u0632\u0629", { role: "overline", color: "green/700", size: 11, weight: 600 }), text("\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0639\u0646\u0627\u064A\u0629", { role: "h2", color: "navy/900", size: 24, line: 34 })]),
            text("\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0646\u062D", { role: "label-sm", color: "navy/800", weight: 600 })
          ]),
          row({ w: "fill", gap: 20, cols: 3, wrap: true, align: "stretch" }, SCHOLARSHIPS.slice(0, 3).map(
            (s) => inst("ScholarshipCard", { Layout: "Default", State: "Default", Match: "Without", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join("\u060C "), Funding: s.funding, Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified" }, void 0, { name: "\u2192 details", on: { click: { to: "P-details" } } })
          ))
        ]),
        pFooter()
      ]
    });
  }
  function pExplorer() {
    const card2 = (s, i) => inst("ScholarshipCard", { Layout: "Horizontal", State: i === 0 ? "Saved" : "Default", Match: "With", Title: s.title, Provider: s.provider, Country: s.country, University: s.university, Levels: s.levels.join("\u060C "), Funding: s.funding, Deadline: `${s.deadline} \xB7 \u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified", MatchScore: String(s.match) }, void 0, { name: "\u2192 details", on: { click: { to: "P-details" } } });
    return protoFrame({
      key: "P-explorer",
      name: "Explorer",
      height: 900,
      children: [
        pHeader(0),
        row({ w: "fill", h: "hug", ps: 64, pe: 64, pt: 28, pb: 36, gap: 28, align: "start" }, [
          col({ w: 280, h: "hug", p: 18, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 14 }, [
            row({ w: "fill", align: "center", justify: "between" }, [row({ gap: 8, align: "center" }, [icon("sliders-horizontal", { size: 17, color: "navy/800" }), text("\u0627\u0644\u0641\u0644\u0627\u062A\u0631", { role: "label", color: "navy/900", weight: 600 })]), inst("Badge", { Tone: "Navy", Size: "SM", Label: "3 \u0645\u0641\u0639\u0651\u0644\u0629", Dot: "false" })]),
            inst("Checkbox", { State: "On", Label: "\u062A\u0631\u0643\u064A\u0627 (24)" }),
            inst("Checkbox", { State: "On", Label: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627 (18)" }),
            inst("Checkbox", { State: "Off", Label: "\u0647\u0648\u0644\u0646\u062F\u0627 (11)" }),
            inst("Checkbox", { State: "Off", Label: "\u0641\u0646\u0644\u0646\u062F\u0627 (9)" }),
            box({ w: "fill", h: 1, bg: "border" }),
            inst("Checkbox", { State: "On", Label: "\u0645\u0627\u062C\u0633\u062A\u064A\u0631 (82)" }),
            inst("Checkbox", { State: "Off", Label: "\u062F\u0643\u062A\u0648\u0631\u0627\u0647 (34)" }),
            inst("Checkbox", { State: "Off", Label: "\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 (41)" }),
            box({ w: "fill", h: 1, bg: "border" }),
            inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: "\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0641\u0644\u0627\u062A\u0631", "Trailing icon": "false" }, void 0, { w: "fill" })
          ]),
          col({ w: "fill", grow: true, gap: 12, h: "hug" }, [
            row({ w: "fill", gap: 12, align: "center" }, [
              row({ w: "fill", grow: true, h: 44, ps: 14, pe: 14, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", gap: 8 }, [icon("search", { size: 17, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062D\u0629\u060C \u0627\u0644\u062C\u0627\u0645\u0639\u0629\u060C \u0623\u0648 \u0627\u0644\u062F\u0648\u0644\u0629", { role: "body-sm", color: "text-muted", size: 14 })]),
              inst("Dropdown", { State: "Closed", Value: "\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", Label: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628" }, void 0, { w: 200 })
            ]),
            row({ w: "fill", gap: 8, align: "center", wrap: true }, [
              inst("Chip", { State: "Selected", Label: "\u062A\u0631\u0643\u064A\u0627", Trailing: "true" }),
              inst("Chip", { State: "Selected", Label: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", Trailing: "true" }),
              inst("Chip", { State: "Selected", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Trailing: "true" }),
              inst("Chip", { State: "Default", Label: "\u062E\u0644\u0627\u0644 90 \u064A\u0648\u0645\u064B\u0627", Trailing: "false" }),
              inst("Chip", { State: "Default", Label: "\u0644\u0627 \u064A\u0634\u062A\u0631\u0637 IELTS", Trailing: "false" })
            ]),
            row({ w: "fill", align: "center", justify: "between", pt: 4 }, [
              text("66 \u0645\u0646\u062D\u0629 \u0645\u0637\u0627\u0628\u0642\u0629", { role: "h5", color: "navy/900", weight: 600 }),
              text("\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0628\u0637\u0627\u0642\u0629 \u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", { role: "meta", color: "text-muted", size: 12 })
            ]),
            col({ w: "fill", gap: 12, h: "hug" }, SCHOLARSHIPS.slice(0, 4).map(card2))
          ])
        ]),
        pFooter()
      ]
    });
  }
  function pDetails() {
    return protoFrame({
      key: "P-details",
      name: "Details",
      height: 900,
      children: [
        pHeader(0),
        col({ w: "fill", h: "hug", ps: 64, pe: 64, pt: 24, pb: 28, gap: 16, bg: "surface", border: { color: "border", w: 1, side: "bottom" } }, [
          row({ w: "fill", gap: 8, align: "center" }, [icon("chevron-right", { size: 14, color: "text-muted" }), text("\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", { role: "meta", color: "text-muted", size: 12 }), icon("chevron-left", { size: 14, color: "text-muted" }), text("\u0627\u0644\u0645\u0646\u062D", { role: "meta", color: "text-muted", size: 12 }), icon("chevron-left", { size: 14, color: "text-muted" }), text("\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629", { role: "meta", color: "text-2", size: 12 })]),
          row({ w: "fill", gap: 24, align: "start" }, [
            col({ gap: 10, w: "fill", grow: true }, [
              row({ gap: 8 }, [inst("Badge", { Tone: "Verified", Size: "MD", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }), inst("Badge", { Tone: "Navy", Size: "MD", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Dot: "false" }), inst("Badge", { Tone: "Neutral", Size: "MD", Label: "\u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0644\u062A\u0642\u062F\u064A\u0645", Dot: "false" })]),
              text("\u0645\u0646\u062D\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u2014 T\xFCrkiye Burslar\u0131", { role: "h1", color: "navy/900" }),
              text("\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0623\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639\u0627\u062A \u0630\u0627\u062A \u0627\u0644\u0635\u0644\u0629 \xB7 \u062A\u0631\u0643\u064A\u0627 \xB7 \u062C\u0627\u0645\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644", { role: "body-lg", color: "text-2" })
            ]),
            col({ w: 280, h: "hug", p: 14, radius: "lg", bg: "bg", border: { color: "border", w: 1 }, gap: 10 }, [
              row({ w: "fill", justify: "between", align: "center" }, [col({ gap: 1 }, [text("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", { role: "meta", color: "text-muted", size: 11 }), text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "h5", color: "navy/900", weight: 600 })]), row({ h: 28, ps: 10, pe: 10, radius: "full", bg: "warning/50", align: "center" }, [text("\u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627", { role: "label-sm", color: "warning/700", weight: 600, size: 12 })])]),
              inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", "Trailing icon": "false" }, void 0, { w: "fill", name: "\u2192 official url", on: { click: { url: "https://www.turkiyeburslari.gov.tr" } } })
            ])
          ])
        ]),
        row({ w: "fill", h: "hug", ps: 64, pe: 64, pt: 28, pb: 36, gap: 28, align: "start" }, [
          col({ w: "fill", grow: true, gap: 24, h: "hug" }, [
            col({ gap: 8 }, [
              text("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", { role: "h2", color: "navy/900" }),
              text("\u0628\u0631\u0646\u0627\u0645\u062C \u062A\u0645\u0648\u064A\u0644 \u062D\u0643\u0648\u0645\u064A \u0634\u0627\u0645\u0644 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062F\u0648\u0644\u064A\u064A\u0646 \u064A\u063A\u0637\u064A \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0628\u062F\u0644 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0648\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0635\u062D\u064A \u0648\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629. \u062A\u064F\u0642\u062F\u064E\u0651\u0645 \u0627\u0644\u0645\u0646\u062D\u0629 \u0644\u0644\u062F\u0631\u0627\u0633\u0629 \u0641\u064A \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A \u0627\u0644\u062A\u0631\u0643\u064A\u0629 \u0627\u0644\u062D\u0643\u0648\u0645\u064A\u0629 \u0648\u0641\u0642 \u0642\u0627\u0626\u0645\u0629 \u062A\u062E\u0635\u0635\u0627\u062A \u0633\u0646\u0648\u064A\u0629 \u0645\u0639\u0644\u0646\u0629 \u0639\u0644\u0649 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629.", { role: "body", color: "text" })
            ]),
            col({ gap: 10 }, [
              text("\u0627\u0644\u062A\u0645\u0648\u064A\u0644 \u0648\u0627\u0644\u062A\u063A\u0637\u064A\u0629", { role: "h3", color: "navy/900" }),
              row({ w: "fill", gap: 10, wrap: true }, ["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0643\u0627\u0645\u0644\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0635\u062D\u064A", "\u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0633\u0641\u0631", "\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629"].map((c) => row({ h: 32, ps: 10, pe: 10, radius: "full", bg: "green/50", gap: 6, align: "center" }, [icon("circle-check", { size: 14, color: "green/700" }), text(c, { role: "label-sm", color: "green/700", weight: 500, size: 12 })])))
            ]),
            col({ gap: 10 }, [
              text("\u0627\u0644\u0623\u0647\u0644\u064A\u0629 \u0648\u0627\u0644\u0634\u0631\u0648\u0637", { role: "h3", color: "navy/900" }),
              ...["\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u0645\u0639\u062F\u0644 3.00 \u0645\u0646 4.00 \u2014 \u0645\u0639\u062F\u0644\u0643 3.62", "\u0627\u0644\u062A\u062E\u0635\u0635 \u0636\u0645\u0646 \u0627\u0644\u0645\u062C\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u0642\u0628\u0648\u0644\u0629 \u2014 \u0639\u0644\u0645 \u0627\u0644\u062D\u0627\u0633\u0648\u0628", "\u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0623\u0648 \u0627\u0644\u062A\u0631\u0643\u064A\u0629"].map((t) => row({ w: "fill", gap: 8, align: "center" }, [icon("circle-check", { size: 16, color: "green/600" }), text(t, { role: "body-sm", color: "text", size: 13, line: 22 })]))
            ])
          ]),
          col({ w: 300, gap: 14, h: "hug" }, [
            col({ w: "fill", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10, h: "hug" }, [
              row({ gap: 8, align: "center" }, [icon("shield-check", { size: 16, color: "green/700" }), text("\u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u0627\u0644\u062A\u062D\u0642\u0642", { role: "label", color: "navy/900", weight: 600 })]),
              row({ w: "fill", justify: "between" }, [text("\u0622\u062E\u0631 \u062A\u062D\u0642\u0642", { role: "meta", color: "text-muted", size: 12 }), text("12 \u062F\u064A\u0633\u0645\u0628\u0631 2026", { role: "meta", color: "text-2", size: 12 })]),
              row({ w: "fill", justify: "between" }, [text("\u0627\u0644\u0645\u0635\u062F\u0631", { role: "meta", color: "text-muted", size: 12 }), text("turkiyeburslari.gov.tr", { role: "meta", color: "text-2", size: 12, script: "en" })]),
              inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u062A\u0627\u0626\u062C", "Trailing icon": "false" }, void 0, { w: "fill", name: "\u2190 back", on: { click: { back: true } } })
            ]),
            inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u062D\u0641\u0638 \u0627\u0644\u0645\u0646\u062D\u0629", "Trailing icon": "false" }, void 0, { w: "fill", name: "\u2192 login", on: { click: { to: "P-login" } } })
          ])
        ]),
        pFooter()
      ]
    });
  }
  function pAuthFrame(name, children) {
    return protoFrame({ key: name, name, height: 900, children });
  }
  function pLogin() {
    return pAuthFrame("Login", [
      row({ w: "fill", h: "fill", gap: 0, align: "stretch" }, [
        col({ w: "fill", grow: true, h: "fill", bg: "surface", ps: 120, pe: 120, pt: 64, pb: 64, gap: 22, justify: "center" }, [
          inst("LogoBlock"),
          col({ gap: 4 }, [text("\u0645\u0631\u062D\u0628\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643", { role: "h1", color: "navy/900" }), text("\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0648\u062A\u0648\u0635\u064A\u0627\u062A\u0643 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629.", { role: "body", color: "text-2" })]),
          inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", Placeholder: "sara.ibrahim@example.ps", "Leading icon": "true", "Trailing icon": "false", Icon: "mail" }, void 0, { w: "fill" }),
          inst("Input", { State: "Filled", Size: "MD", Label: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", Placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "Leading icon": "true", "Trailing icon": "true", Icon: "lock" }, void 0, { w: "fill" }),
          row({ w: "fill", align: "center", justify: "between" }, [
            inst("Checkbox", { State: "On", Label: "\u062A\u0630\u0643\u0651\u0631\u0646\u064A" }),
            text("\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F", { role: "label-sm", color: "navy/800", weight: 600 })
          ]),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "Trailing icon": "false" }, void 0, { w: "fill", h: 48, name: "\u2192 dashboard", on: { click: { to: "P-dashboard" } } }),
          row({ w: "fill", gap: 6, justify: "center" }, [text("\u0644\u064A\u0633 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628\u061F", { role: "body-sm", color: "text-2", size: 13 }), text("\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", { role: "label-sm", color: "navy/800", weight: 600, size: 13 })]),
          inst("Button", { Variant: "Ghost", Size: "SM", State: "Default", Label: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Trailing icon": "false" }, void 0, { on: { click: { to: "P-home" } } })
        ]),
        col({ w: 520, h: "fill", bg: "navy/900", p: 48, gap: 18, justify: "center" }, [
          inst("Badge", { Tone: "Solid", Size: "SM", Label: "\u0645\u0646\u0635\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }),
          text("\u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F", { role: "h2", color: "text-on-navy" }),
          text("\u062A\u0627\u0628\u0639 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0624\u0647\u0644\u0627\u062A\u0643\u060C \u0648\u0627\u062D\u0641\u0638 \u0627\u0644\u0641\u0631\u0635\u060C \u0648\u0644\u0627 \u062A\u0641\u0648\u0651\u062A \u0623\u064A \u0645\u0648\u0639\u062F \u062A\u0642\u062F\u064A\u0645.", { role: "body", color: "text-on-navy-2" }),
          ...["\u062A\u0648\u0635\u064A\u0627\u062A \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u062A\u062E\u0635\u0635\u0643 \u0648\u0645\u0639\u062F\u0644\u0643 \u0648\u0644\u063A\u062A\u0643", "\u062A\u0630\u0643\u064A\u0631\u0627\u062A \u0628\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0627\u0644\u0642\u0631\u064A\u0628\u0629", "\u0645\u0631\u0627\u062C\u0639\u0629 \u064A\u062F\u0648\u064A\u0629 \u0644\u0634\u0631\u0648\u0637 \u0643\u0644 \u0645\u0646\u062D\u0629"].map((t) => row({ gap: 10, align: "center" }, [icon("circle-check", { size: 16, color: "green/200" }), text(t, { role: "body-sm", color: "text-on-navy-2", size: 13, line: 20 })]))
        ])
      ])
    ]);
  }
  function pRegister() {
    return pAuthFrame("Register", [
      row({ w: "fill", h: "fill", gap: 0, align: "stretch" }, [
        col({ w: "fill", grow: true, h: "fill", bg: "surface", ps: 120, pe: 120, pt: 56, pb: 56, gap: 18, justify: "center" }, [
          inst("LogoBlock"),
          col({ gap: 4 }, [text("\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", { role: "h1", color: "navy/900" }), text("\u062E\u0637\u0648\u0627\u062A \u0642\u0635\u064A\u0631\u0629 \u062A\u0641\u0635\u0651\u0644 \u0645\u0624\u0647\u0644\u0627\u062A\u0643 \u0644\u0646\u0642\u062A\u0631\u062D \u0639\u0644\u064A\u0643 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0623\u0646\u0633\u0628.", { role: "body", color: "text-2" })]),
          row({ w: "fill", gap: 14 }, [
            inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644", Placeholder: "\u0633\u0627\u0631\u0629", "Leading icon": "false", "Trailing icon": "false" }, void 0, { w: "fill", grow: true }),
            inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0633\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629", Placeholder: "\u0625\u0628\u0631\u0627\u0647\u064A\u0645", "Leading icon": "false", "Trailing icon": "false" }, void 0, { w: "fill", grow: true })
          ]),
          inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", Placeholder: "sara.ibrahim@example.ps", "Leading icon": "true", Icon: "mail", "Trailing icon": "false" }, void 0, { w: "fill" }),
          inst("Input", { State: "Filled", Size: "MD", Label: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631", Placeholder: "8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644", "Leading icon": "true", Icon: "lock", "Trailing icon": "false", Helper: "8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0639 \u0631\u0642\u0645 \u0648\u0631\u0645\u0632" }, void 0, { w: "fill" }),
          inst("Checkbox", { State: "On", Label: "\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 \u0648\u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645" }),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628 \u0648\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629", "Trailing icon": "false" }, void 0, { w: "fill", h: 48, name: "\u2192 onboarding", on: { click: { to: "P-onboarding" } } }),
          row({ w: "fill", gap: 6, justify: "center" }, [text("\u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628 \u0628\u0627\u0644\u0641\u0639\u0644\u061F", { role: "body-sm", color: "text-2", size: 13 }), text("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", { role: "label-sm", color: "navy/800", weight: 600, size: 13 })])
        ]),
        col({ w: 520, h: "fill", bg: "navy/900", p: 48, gap: 18, justify: "center" }, [
          text("10 \u062E\u0637\u0648\u0627\u062A \u0641\u0642\u0637", { role: "overline", color: "text-on-navy-3", size: 11, ls: 0.08 }),
          text("\u0645\u0646 \u0645\u0644\u0641\u0643 \u0625\u0644\u0649 \u0623\u0648\u0644 \u062A\u0648\u0635\u064A\u0629", { role: "h2", color: "text-on-navy" }),
          ...["\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629", "\u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635", "\u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", "\u0627\u0644\u0644\u063A\u0627\u062A \u0648\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A", "\u0627\u0644\u062F\u0648\u0644 \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u0641\u0636\u0644\u0629"].map((t, i) => row({ gap: 10, align: "center" }, [
            row({ w: 22, h: 22, radius: "full", bg: { token: "surface", a: 0.14 }, align: "center", justify: "center" }, [text(String(i + 1), { role: "meta", color: "text-on-navy", size: 10, line: 12, weight: 700, script: "en" })]),
            text(t, { role: "body-sm", color: "text-on-navy-2", size: 13, line: 20 })
          ])),
          text("\u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0639\u0648\u062F\u0629 \u0648\u062A\u0639\u062F\u064A\u0644 \u0623\u064A \u062E\u0637\u0648\u0629 \u0644\u0627\u062D\u0642\u064B\u0627 \u0645\u0646 \u0645\u0644\u0641\u0643.", { role: "meta", color: "text-on-navy-3", size: 11, line: 18 })
        ])
      ])
    ]);
  }
  function pOnboarding() {
    return protoFrame({
      key: "P-onboarding",
      name: "Onboarding",
      height: 900,
      children: [
        row({ w: "fill", h: 72, bg: "surface", ps: 56, pe: 56, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
          inst("LogoBlock"),
          row({ gap: 14, align: "center" }, [text("\u0627\u0644\u062E\u0637\u0648\u0629 4 \u0645\u0646 10", { role: "meta", color: "text-2", size: 13 }), row({ w: 28, h: 28, radius: "md", align: "center", justify: "center" }, [icon("x", { size: 18, color: "text-2" })])])
        ]),
        col({ w: "fill", h: "hug", gap: 0 }, [
          row({ w: "fill", h: 4, bg: "navy/100", gap: 0 }, [box({ w: 1, h: 4, bg: "navy/900", growRatio: 40 }), box({ w: 1, h: 4, bg: "navy/100", growRatio: 60 })])
        ]),
        row({ w: "fill", h: "hug", ps: 56, pe: 56, pt: 32, pb: 32, gap: 32, align: "start" }, [
          col({ w: 280, h: "hug", gap: 4 }, [
            ...[1, 2, 3, 4, 5, 6].map((n) => row({ w: "fill", h: 44, gap: 10, ps: 10, pe: 10, radius: "md", bg: n === 4 ? "navy/50" : void 0, align: "center" }, [
              row({ w: 26, h: 26, radius: "full", bg: n <= 4 ? "navy/900" : "navy/100", align: "center", justify: "center" }, n < 4 ? [icon("check", { size: 12, color: "text-on-navy", stroke: 2.5 })] : [text(String(n), { role: "meta", color: n === 4 ? "text-on-navy" : "text-2", size: 11, line: 12, weight: 600, script: "en" })]),
              text(["\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629", "\u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629", "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u062A\u062E\u0635\u0635", "\u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", "\u0627\u0644\u0644\u063A\u0627\u062A", "\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A"][n - 1], { role: "label", color: n <= 4 ? "navy/900" : "text-2", weight: n === 4 ? 600 : 500, size: 13 })
            ]))
          ]),
          col({ w: "fill", grow: true, p: 28, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 16, h: "hug" }, [
            col({ gap: 4 }, [text("\u0627\u0644\u0645\u0639\u062F\u0644 \u0648\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", { role: "h2", color: "navy/900" }), text("\u0623\u062F\u062E\u0644 \u0645\u0639\u062F\u0644\u0643 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A \u0648\u0639\u062F\u062F \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646\u060C \u0648\u0633\u0646\u0637\u0627\u0628\u0642\u0647\u0627 \u0645\u0639 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0641\u064A \u0643\u0644 \u0645\u0646\u062D\u0629.", { role: "body", color: "text-2" })]),
            row({ w: "fill", gap: 16 }, [
              inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0644\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A", Placeholder: "3.62", Helper: "\u0645\u0646 4.00", "Leading icon": "false", "Trailing icon": "false" }, void 0, { w: "fill", grow: true }),
              inst("Input", { State: "Filled", Size: "MD", Label: "\u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629", Placeholder: "132", Helper: "\u0633\u0627\u0639\u0629 \u0645\u0639\u062A\u0645\u062F\u0629", "Leading icon": "false", "Trailing icon": "false" }, void 0, { w: "fill", grow: true })
            ]),
            inst("Input", { State: "Default", Size: "MD", Label: "\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0644\u0644\u062A\u062E\u0631\u062C", Placeholder: "2026", "Leading icon": "false", "Trailing icon": "true" }, void 0, { w: "fill" }),
            inst("Tip", { Title: "\u0644\u0645\u0627\u0630\u0627 \u0646\u062D\u062A\u0627\u062C \u0645\u0639\u062F\u0644\u0643\u061F", Body: "\u064A\u064F\u0633\u062A\u062E\u062F\u0645 \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629 \u0645\u0639 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0641\u064A \u0643\u0644 \u0645\u0646\u062D\u0629\u060C \u0648\u0644\u0627 \u064A\u064F\u0634\u0627\u0631\u0643 \u0645\u0639 \u0623\u064A \u062C\u0647\u0629 \u062E\u0627\u0631\u062C\u064A\u0629." }),
            row({ w: "fill", gap: 10, justify: "between", pt: 8 }, [
              inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0627\u0644\u0633\u0627\u0628\u0642", "Trailing icon": "false" }, void 0, { name: "\u2190 back", on: { click: { back: true } } }),
              inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0644\u062A\u0627\u0644\u064A", "Trailing icon": "false" }, void 0, { name: "\u2192 dashboard", on: { click: { to: "P-dashboard" } } })
            ])
          ]),
          col({ w: 260, h: "hug", p: 20, radius: "lg", bg: "navy/50", gap: 10 }, [
            icon("lightbulb", { size: 20, color: "navy/800" }),
            text("\u0646\u0635\u064A\u062D\u0629", { role: "h5", color: "navy/900", weight: 600 }),
            text("\u0623\u062F\u062E\u0644 \u0645\u0639\u062F\u0644\u0643 \u0643\u0645\u0627 \u064A\u0638\u0647\u0631 \u0641\u064A \u0643\u0634\u0641 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0631\u0633\u0645\u064A. \u064A\u0645\u0643\u0646\u0643 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u0642\u064A\u0627\u0633 \u0645\u0646 4.00 \u0623\u0648 \u0645\u0646 100 \u0648\u0633\u0646\u062D\u0648\u0651\u0644\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627.", { role: "body-sm", color: "text-2", size: 13, line: 22 })
          ])
        ])
      ]
    });
  }
  function pStudentShell(active, title, subtitle, main2) {
    const items = [
      { icon: "layout-dashboard", label: "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645" },
      { icon: "search", label: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", to: "P-explorer" },
      { icon: "sparkles", label: "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", to: "P-recommendations" },
      { icon: "bookmark", label: "\u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629" },
      { icon: "bell", label: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A" },
      { icon: "user-round", label: "\u0645\u0644\u0641\u064A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A" }
    ];
    return row({ w: "fill", h: "fill", bg: "bg", align: "stretch" }, [
      col({ w: 248, h: "fill", bg: "surface", border: { color: "border", w: 1, side: "end" }, gap: 0 }, [
        row({ w: "fill", h: 64, ps: 18, pe: 18, align: "center", border: { color: "border", w: 1, side: "bottom" } }, [inst("LogoBlock")]),
        col({ w: "fill", gap: 2, p: 12, h: "hug" }, items.map((it) => {
          const on = it.label === active;
          return row({ w: "fill", h: 40, gap: 10, ps: 12, pe: 12, radius: "md", bg: on ? "navy/900" : void 0, align: "center", on: it.to && !on ? { click: { to: it.to } } : void 0 }, [
            icon(it.icon, { size: 17, color: on ? "text-on-navy" : "text-2" }),
            text(it.label, { role: "label", color: on ? "text-on-navy" : "text-2", weight: on ? 600 : 500, size: 13, w: "fill", grow: true })
          ]);
        })),
        spacer(true),
        row({ w: "fill", gap: 10, p: 14, align: "center", border: { color: "border", w: 1, side: "top" } }, [
          inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" }),
          col({ gap: 0, w: "fill", grow: true }, [text("\u0633\u0627\u0631\u0629 \u0625\u0628\u0631\u0627\u0647\u064A\u0645", { role: "label", color: "text", weight: 600, size: 12, line: 18 }), text("\u0637\u0627\u0644\u0628\u0629 \xB7 \u0645\u0627\u062C\u0633\u062A\u064A\u0631", { role: "meta", color: "text-muted", size: 11, line: 14 })]),
          icon("log-out", { size: 16, color: "text-muted" })
        ])
      ]),
      col({ w: "fill", grow: true, h: "fill", gap: 0 }, [
        row({ w: "fill", h: 64, bg: "surface", ps: 28, pe: 28, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
          col({ gap: 0 }, [text(title, { role: "h5", color: "navy/900", weight: 600, size: 16, line: 22 }), text(subtitle, { role: "meta", color: "text-muted", size: 12, line: 16 })]),
          row({ gap: 10, align: "center" }, [
            row({ w: 260, h: 36, ps: 12, pe: 12, radius: "md", bg: "bg", align: "center", gap: 8 }, [icon("search", { size: 15, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0639\u0646 \u0645\u0646\u062D\u0629\u2026", { role: "meta", color: "text-muted", size: 12 })]),
            row({ w: 36, h: 36, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("bell", { size: 17, color: "text-2" })]),
            inst("Avatar", { Size: "SM", Tone: "Navy", Initials: "\u0633\u0627" })
          ])
        ]),
        col({ w: "fill", h: "hug", p: 28, gap: 18 }, main2)
      ])
    ]);
  }
  function pDashboard() {
    return protoFrame({
      key: "P-dashboard",
      name: "Dashboard",
      height: 900,
      children: [pStudentShell("\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0639\u0644\u0649 \u0645\u0644\u0641\u0643 \u0648\u0641\u0631\u0635\u0643", [
        row({ w: "fill", p: 22, radius: "lg", bg: "navy/900", align: "center", justify: "between" }, [
          col({ gap: 6 }, [text("\u0645\u0631\u062D\u0628\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643\u060C \u0633\u0627\u0631\u0629", { role: "h1", color: "text-on-navy", size: 26, line: 38 }), text("\u0644\u062F\u064A\u0643 4 \u062A\u0648\u0635\u064A\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u060C \u0648\u0645\u0646\u062D\u062A\u0627\u0646 \u062A\u0642\u062A\u0631\u0628 \u0645\u0648\u0627\u0639\u064A\u062F\u0647\u0645\u0627 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u062E\u0644\u0627\u0644 30 \u064A\u0648\u0645\u064B\u0627.", { role: "body-sm", color: "text-on-navy-2", size: 13, line: 20 })]),
          row({ gap: 10 }, [
            inst("Button", { Variant: "On-navy", Size: "MD", State: "Default", Label: "\u0639\u0631\u0636 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A", "Trailing icon": "false" }, void 0, { name: "\u2192 recommendations", on: { click: { to: "P-recommendations" } } }),
            inst("Button", { Variant: "Outline-on-navy", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", "Trailing icon": "false" }, void 0, { name: "\u2192 explorer", on: { click: { to: "P-explorer" } } })
          ])
        ]),
        row({ w: "fill", gap: 14, cols: 4, wrap: true }, [
          inst("KpiCard", { Tone: "Navy", Label: "\u062A\u0648\u0635\u064A\u0627\u062A \u0645\u0637\u0627\u0628\u0642\u0629", Value: "12", Delta: "\u200E+4", Note: "\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639" }),
          inst("KpiCard", { Tone: "Green", Label: "\u0645\u0646\u062D \u0645\u062D\u0641\u0648\u0638\u0629", Value: "6", Delta: "\u200E+2", Note: "\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631" }),
          inst("KpiCard", { Tone: "Warning", Label: "\u0645\u0648\u0627\u0639\u064A\u062F \u0642\u0631\u064A\u0628\u0629", Value: "2", Delta: "30 \u064A\u0648\u0645\u064B\u0627", Note: "\u0623\u0642\u0631\u0628\u0647\u0627 \u0647\u0644\u0633\u0646\u0643\u064A" }),
          inst("KpiCard", { Tone: "Neutral", Label: "\u0637\u0644\u0628\u0627\u062A \u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631", Value: "1", Delta: "DAAD", Note: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631" })
        ]),
        row({ w: "fill", gap: 18, align: "start" }, [
          col({ w: "fill", grow: true, gap: 12, h: "hug" }, [
            row({ w: "fill", align: "center", justify: "between" }, [text("\u0645\u0637\u0627\u0628\u0642\u0629 \u0645\u0639 \u0645\u0644\u0641\u0643", { role: "h5", color: "navy/900", weight: 600 }), text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600, size: 12 })]),
            ...RECOMMEND.slice(0, 3).map((r) => {
              const s = SCHOLARSHIPS.find((x) => x.id === r.id);
              return row({ w: "fill", p: 14, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 12, align: "center", name: "\u2192 details", on: { click: { to: "P-details" } } }, [
                col({ w: 44, h: 44, radius: "md", bg: "green/50", align: "center", justify: "center", gap: 0 }, [text(String(r.match), { role: "kpi-sm", color: "green/700", size: 16, line: 20, script: "en" }), text("%", { role: "meta", color: "green/700", size: 9, line: 10, script: "en" })]),
                col({ gap: 1, w: "fill", grow: true }, [text(s.title, { role: "label", color: "navy/900", weight: 600, size: 13, line: 22 }), text(`${s.country} \xB7 ${s.university} \xB7 ${s.funding}`, { role: "meta", color: "text-muted", size: 12, line: 18, truncate: true })]),
                col({ gap: 4, align: "end" }, [text(`\u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, { role: "meta", color: "warning/700", size: 12 }), inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" })])
              ]);
            })
          ]),
          col({ w: 280, gap: 14, h: "hug" }, [
            row({ w: "fill", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 12, align: "center" }, [
              col({ w: 52, h: 52, radius: "full", bg: "green/50", align: "center", justify: "center" }, [text("85%", { role: "label", color: "green/700", weight: 700, size: 13, line: 16, script: "en" })]),
              col({ gap: 2 }, [text("\u0627\u0643\u062A\u0645\u0627\u0644 \u0645\u0644\u0641\u0643", { role: "label", color: "navy/900", weight: 600, size: 13 }), text("\u0628\u0642\u064A \u062E\u0637\u0627\u0628 \u0627\u0644\u062A\u0648\u0635\u064A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A", { role: "meta", color: "text-muted", size: 11, line: 16 })])
            ]),
            col({ w: "fill", p: 16, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10, h: "hug" }, [
              row({ w: "fill", align: "center", justify: "between" }, [text("\u0645\u0648\u0627\u0639\u064A\u062F \u0646\u0647\u0627\u0626\u064A\u0629 \u0642\u0631\u064A\u0628\u0629", { role: "label", color: "navy/900", weight: 600, size: 13 }), icon("chevron-left", { size: 15, color: "text-muted" })]),
              ...[{ d: "20", t: "\u0645\u0646\u062D\u0629 \u062C\u0627\u0645\u0639\u0629 \u0647\u0644\u0633\u0646\u0643\u064A", u: "28 \u0646\u0648\u0641\u0645\u0628\u0631 2026" }, { d: "31", t: "Stipendium Hungaricum", u: "15 \u064A\u0646\u0627\u064A\u0631 2027" }].map(
                (it) => row({ w: "fill", gap: 10, align: "center" }, [
                  col({ w: 40, h: "hug", p: 4, radius: "sm", bg: "warning/50", align: "center", gap: 0 }, [text(it.d, { role: "label", color: "warning/700", weight: 700, size: 13, line: 16, script: "en" }), text("\u064A\u0648\u0645", { role: "meta", color: "warning/700", size: 9, line: 12 })]),
                  col({ gap: 0, w: "fill", grow: true }, [text(it.t, { role: "label", color: "navy/900", weight: 500, size: 12, line: 18, truncate: true }), text(it.u, { role: "meta", color: "text-muted", size: 11 })])
                ])
              )
            ])
          ])
        ])
      ])]
    });
  }
  function pRecommendations() {
    return protoFrame({
      key: "P-recommendations",
      name: "Recommendations",
      height: 900,
      children: [pStudentShell("\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", "\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", "\u0645\u0637\u0627\u0628\u0642\u0629 \u0645\u0644\u0641\u0643 \u0645\u0639 \u0634\u0631\u0648\u0637 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u0645\u0648\u062B\u0651\u0642\u0629", [
        inst("Alert", { Tone: "Info", Title: "\u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0645\u0624\u0634\u0631 \u0625\u0631\u0634\u0627\u062F\u064A", Message: "\u062A\u064F\u062D\u0633\u0628 \u0627\u0644\u0646\u0633\u0628\u0629 \u0645\u0646 \u062A\u062E\u0635\u0635\u0643 \u0648\u0645\u0639\u062F\u0644\u0643 \u0648\u0644\u063A\u062A\u0643 \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u0643\u060C \u0648\u0644\u0627 \u062A\u0639\u0646\u064A \u0642\u0628\u0648\u0644\u064B\u0627 \u0645\u0636\u0645\u0648\u0646\u064B\u0627 \u2014 \u0627\u0644\u0642\u0631\u0627\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0644\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629." }),
        ...RECOMMEND.slice(0, 3).map((r) => {
          const s = SCHOLARSHIPS.find((x) => x.id === r.id);
          return col({ w: "fill", p: 18, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 14, h: "hug" }, [
            row({ w: "fill", gap: 14, align: "center" }, [
              col({ w: 56, h: 56, radius: "md", bg: "green/50", align: "center", justify: "center", gap: 0 }, [text(String(r.match), { role: "kpi-sm", color: "green/700", size: 20, line: 24, script: "en" }), text("%", { role: "meta", color: "green/700", size: 9, line: 10, script: "en" })]),
              col({ gap: 2, w: "fill", grow: true }, [
                row({ gap: 8, align: "center" }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "false" }), text(`\u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, { role: "meta", color: "warning/700", size: 12 })]),
                text(s.title, { role: "h4", color: "navy/900" }),
                text(`${s.provider} \xB7 ${s.country} \xB7 ${s.university}`, { role: "body-sm", color: "text-2", size: 12 })
              ]),
              row({ gap: 8 }, [
                inst("Button", { Variant: "Primary", Size: "SM", State: "Default", Label: "\u0645\u0647\u062A\u0645 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u062D\u0629", "Trailing icon": "false" }),
                inst("Button", { Variant: "Ghost", Size: "SM", State: "Default", Label: "\u063A\u064A\u0631 \u0645\u0647\u062A\u0645", "Trailing icon": "false" }),
                inst("Button", { Variant: "Secondary", Size: "SM", State: "Default", Label: "\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", "Trailing icon": "false" }, void 0, { name: "\u2192 details", on: { click: { to: "P-details" } } })
              ])
            ]),
            row({ w: "fill", gap: 12, align: "start" }, [
              ...r.breakdown.slice(0, 4).map((b) => col({ w: "fill", grow: true, h: "hug", p: 12, radius: "md", bg: "bg", gap: 6 }, [
                row({ w: "fill", align: "center", justify: "between" }, [text(b.label, { role: "meta", color: "text-muted", size: 11, line: 16 }), text(`${b.value}%`, { role: "label", color: b.value >= 85 ? "green/700" : "navy/900", weight: 700, size: 12, line: 16, script: "en" })]),
                row({ w: "fill", h: 6, radius: "full", bg: "navy/100", clip: true, gap: 0 }, [box({ w: 1, h: 6, radius: "full", bg: b.value >= 85 ? "green/600" : "navy/900", growRatio: b.value }), box({ w: 1, h: 6, bg: "navy/100", growRatio: 100 - b.value })])
              ]))
            ])
          ]);
        })
      ])]
    });
  }
  function pAdmin() {
    return row({ w: "fill", h: "fill", bg: "bg", align: "stretch" }, [
      col({ w: 240, h: "fill", bg: "surface", border: { color: "border", w: 1, side: "end" }, gap: 0 }, [
        row({ w: "fill", h: 64, ps: 18, pe: 18, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [inst("LogoBlock"), inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0627\u0644\u0625\u062F\u0627\u0631\u0629", Dot: "false" })]),
        col({ w: "fill", gap: 2, p: 12, h: "hug" }, [{ icon: "layout-dashboard", label: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629" }, { icon: "graduation-cap", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u062D" }, { icon: "clipboard-check", label: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642" }, { icon: "link", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0635\u0627\u062F\u0631" }, { icon: "users", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0627\u0628" }, { icon: "sparkles", label: "\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A" }, { icon: "bell", label: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A" }, { icon: "history", label: "\u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637" }].map((it) => {
          const on = it.label === "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642";
          return row({ w: "fill", h: 38, gap: 10, ps: 12, pe: 12, radius: "md", bg: on ? "navy/900" : void 0, align: "center" }, [
            icon(it.icon, { size: 17, color: on ? "text-on-navy" : "text-2" }),
            text(it.label, { role: "label", color: on ? "text-on-navy" : "text-2", weight: on ? 600 : 500, size: 13, w: "fill", grow: true })
          ]);
        })),
        spacer(true),
        row({ w: "fill", gap: 10, p: 14, align: "center", border: { color: "border", w: 1, side: "top" } }, [
          inst("Avatar", { Size: "SM", Tone: "Green", Initials: "\u0644\u062D" }),
          col({ gap: 0, w: "fill", grow: true }, [text("\u0644\u064A\u0644\u0649 \u062D\u0645\u062F\u0627\u0646", { role: "label", color: "text", weight: 600, size: 12, line: 18 }), text("\u0645\u0634\u0631\u0641\u0629 \u0645\u0646\u062D", { role: "meta", color: "text-muted", size: 11, line: 14 })]),
          icon("log-out", { size: 16, color: "text-muted" })
        ])
      ]),
      col({ w: "fill", grow: true, h: "fill", gap: 0 }, [
        row({ w: "fill", h: 64, bg: "surface", ps: 28, pe: 28, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
          col({ gap: 0 }, [text("\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0645\u0646\u062D\u0629", { role: "h5", color: "navy/900", weight: 600, size: 16, line: 22 }), text("MAS-1040 \xB7 \u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", { role: "meta", color: "text-muted", size: 12, line: 16 })]),
          row({ gap: 10, align: "center" }, [inst("Badge", { Tone: "Pending", Size: "SM", Label: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0642\u0642", Dot: "true" }), inst("Avatar", { Size: "SM", Tone: "Green", Initials: "\u0644\u062D" })])
        ]),
        row({ w: "fill", h: "hug", p: 28, gap: 20, align: "start" }, [
          col({ w: "fill", grow: true, gap: 16, h: "hug" }, [
            col({ w: "fill", p: 20, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 12, h: "hug" }, [
              text("\u0628\u0631\u0646\u0627\u0645\u062C \u062E\u0627\u062F\u0645 \u0627\u0644\u062D\u0631\u0645\u064A\u0646 \u0627\u0644\u0634\u0631\u064A\u0641\u064A\u0646 \u0644\u0644\u0627\u0628\u062A\u0639\u0627\u062B \u0627\u0644\u062E\u0627\u0631\u062C\u064A", { role: "h3", color: "navy/900" }),
              text("\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \xB7 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \xB7 \u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633\u060C \u0645\u0627\u062C\u0633\u062A\u064A\u0631 \xB7 \u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", { role: "body-sm", color: "text-2", size: 13 }),
              box({ w: "fill", h: 1, bg: "border" }),
              row({ w: "fill", gap: 12, wrap: true }, ["\u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A \u0645\u0648\u062B\u0651\u0642", "\u0635\u062D\u0629 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0627\u0646\u062D\u0629", "\u0645\u0637\u0627\u0628\u0642\u0629 \u0627\u0644\u0634\u0631\u0648\u0637", "\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0645\u062A\u0648\u0627\u0641\u0642"].map((t) => row({ h: 30, ps: 10, pe: 10, radius: "full", bg: "green/50", gap: 6, align: "center" }, [icon("check", { size: 13, color: "green/700", stroke: 2.5 }), text(t, { role: "label-sm", color: "green/700", weight: 500, size: 12 })]))),
              row({ w: "fill", gap: 8, align: "center", p: 10, radius: "md", bg: "warning/50" }, [icon("alert-triangle", { size: 15, color: "warning/700" }), text("\u0628\u0646\u062F \u0646\u0627\u0642\u0635: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u062A\u062D\u062A\u0627\u062C \u0625\u0636\u0627\u0641\u0629.", { role: "meta", color: "warning/700", size: 12 })])
            ])
          ]),
          col({ w: 300, gap: 12, h: "hug" }, [
            col({ w: "fill", p: 18, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10, h: "hug" }, [
              text("\u0627\u0644\u0642\u0631\u0627\u0631", { role: "h5", color: "navy/900", weight: 600, size: 15 }),
              inst("Button", { Variant: "Accent", Size: "MD", State: "Default", Label: "\u0645\u0648\u0627\u0641\u0642\u0629 \u0648\u0646\u0634\u0631", "Leading icon": "true" }, void 0, { w: "fill" }),
              inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0625\u0639\u0627\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062D\u0631\u0631", "Trailing icon": "false" }, void 0, { w: "fill" }),
              inst("Button", { Variant: "Danger-soft", Size: "MD", State: "Default", Label: "\u0631\u0641\u0636 \u0627\u0644\u0645\u0646\u062D\u0629", "Trailing icon": "false" }, void 0, { w: "fill" })
            ]),
            inst("Button", { Variant: "Ghost", Size: "SM", State: "Default", Label: "\u0639\u0631\u0636 \u0627\u0644\u062C\u062F\u0648\u0644 \u0627\u0644\u0643\u0627\u0645\u0644 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629", "Trailing icon": "false" }, void 0, { w: "fill" })
          ])
        ])
      ])
    ]);
  }
  function pMobileHome() {
    return protoFrame({
      key: "P-m-home",
      name: "Mobile Home",
      width: 390,
      height: 844,
      children: [
        row({ w: "fill", h: 54, bg: "surface", ps: 16, pe: 16, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [icon("menu", { size: 20, color: "navy/900" }), inst("LogoBlock"), row({ w: 32, h: 32, align: "center", justify: "center" }, [icon("bell", { size: 19, color: "text-2" })])]),
        col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 20, pb: 12, gap: 14 }, [
          inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0646\u0635\u0629 \u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }),
          text("\u0641\u0631\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", { role: "display-xl", color: "navy/900", size: 30, line: 44 }),
          text("\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0646\u062D \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0624\u0647\u0644\u0627\u062A\u0643\u060C \u0648\u062A\u0627\u0628\u0639 \u0641\u0631\u0635\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0646 \u0645\u0646\u0635\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0648\u062B\u0648\u0642\u0629.", { role: "body-sm", color: "text-2", size: 14, line: 24 })
        ]),
        col({ w: "fill", h: "hug", ps: 16, pe: 16, gap: 10 }, [
          inst("SearchBar", { Size: "MD", State: "Default" }, void 0, { w: "fill", name: "\u2192 explorer", on: { click: { to: "P-m-explorer" } } }),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062D", "Leading icon": "true", "Trailing icon": "false" }, void 0, { w: "fill", h: 46, name: "\u2192 explorer", on: { click: { to: "P-m-explorer" } } }),
          inst("Button", { Variant: "Secondary", Size: "MD", State: "Default", Label: "\u0623\u0646\u0634\u0626 \u0645\u0644\u0641\u0643 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A", "Trailing icon": "false" }, void 0, { w: "fill", h: 46 })
        ]),
        col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 18, gap: 10 }, [
          row({ w: "fill", align: "center", justify: "between" }, [text("\u0641\u0631\u0635 \u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0639\u0646\u0627\u064A\u0629", { role: "h5", color: "navy/900", weight: 600, size: 15 }), text("\u0639\u0631\u0636 \u0627\u0644\u0643\u0644", { role: "label-sm", color: "navy/800", weight: 600, size: 12 })]),
          inst("ScholarshipCard", { Layout: "Compact", State: "Default", Match: "With", Title: SCHOLARSHIPS[0].title, Country: SCHOLARSHIPS[0].country, University: SCHOLARSHIPS[0].university, Funding: SCHOLARSHIPS[0].funding, Deadline: `\u0628\u0627\u0642\u064A ${SCHOLARSHIPS[0].daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified", MatchScore: "94" }, void 0, { w: "fill", name: "\u2192 details", on: { click: { to: "P-m-details" } } }),
          inst("ScholarshipCard", { Layout: "Compact", State: "Default", Match: "With", Title: SCHOLARSHIPS[1].title, Country: SCHOLARSHIPS[1].country, University: SCHOLARSHIPS[1].university, Funding: SCHOLARSHIPS[1].funding, Deadline: `\u0628\u0627\u0642\u064A ${SCHOLARSHIPS[1].daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified", MatchScore: "89" }, void 0, { w: "fill", name: "\u2192 details", on: { click: { to: "P-m-details" } } })
        ]),
        spacer(true),
        row({ w: "fill", h: 66, bg: "surface", border: { color: "border", w: 1, side: "top" }, align: "center", justify: "between", ps: 8, pe: 8, pt: 6, pb: 10 }, [{ ico: "house", l: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" }, { ico: "compass", l: "\u0627\u0633\u062A\u0643\u0634\u0641" }, { ico: "bookmark", l: "\u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629" }, { ico: "user-round", l: "\u0645\u0644\u0641\u064A" }].map((t) => col({ w: 1, growRatio: 1, h: "hug", align: "center", gap: 3 }, [icon(t.ico, { size: 20, color: t.l === "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" ? "navy/900" : "text-muted" }), text(t.l, { role: "meta", color: t.l === "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" ? "navy/900" : "text-muted", weight: t.l === "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" ? 600 : 400, size: 11, line: 14 })])))
      ]
    });
  }
  function pMobileExplorer() {
    const card2 = (s, i) => inst("ScholarshipCard", { Layout: "Compact", State: i === 0 ? "Saved" : "Default", Match: "With", Title: s.title, Country: s.country, University: s.university, Funding: s.funding, Deadline: `\u0628\u0627\u0642\u064A ${s.daysLeft} \u064A\u0648\u0645\u064B\u0627`, Status: "Verified", MatchScore: String(s.match) }, void 0, { w: "fill", name: "\u2192 details", on: { click: { to: "P-m-details" } } });
    return protoFrame({
      key: "P-m-explorer",
      name: "Mobile Explorer",
      width: 390,
      height: 844,
      children: [
        row({ w: "fill", h: 54, bg: "surface", ps: 12, pe: 16, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
          row({ gap: 8, align: "center" }, [row({ w: 36, h: 36, radius: "md", align: "center", justify: "center", on: { click: { back: true } } }, [icon("chevron-right", { size: 20, color: "navy/900" })]), text("\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", { role: "h5", color: "navy/900", weight: 600, size: 16 })]),
          icon("sliders-horizontal", { size: 19, color: "navy/800" })
        ]),
        col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 12, pb: 8, gap: 10 }, [
          row({ w: "fill", h: 42, ps: 12, pe: 12, radius: "md", bg: "surface", border: { color: "border-strong", w: 1 }, align: "center", gap: 8 }, [icon("search", { size: 16, color: "text-muted" }), text("\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u062F\u0648\u0644\u0629 \u0623\u0648 \u0627\u0644\u062A\u062E\u0635\u0635\u2026", { role: "body-sm", color: "text-muted", size: 13 })]),
          row({ w: "fill", gap: 8, align: "center" }, [
            row({ w: "fill", grow: true, h: 36, ps: 10, pe: 10, radius: "md", bg: "navy/900", align: "center", justify: "center", gap: 6 }, [icon("sliders-horizontal", { size: 14, color: "text-on-navy" }), text("\u0627\u0644\u0641\u0644\u0627\u062A\u0631 (3)", { role: "label-sm", color: "text-on-navy", weight: 600, size: 12 })]),
            row({ w: "fill", grow: true, h: 36, ps: 10, pe: 10, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "between" }, [text("\u0627\u0644\u0623\u0643\u062B\u0631 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", { role: "label-sm", color: "text", size: 12 }), icon("chevron-down", { size: 14, color: "text-muted" })])
          ])
        ]),
        row({ w: "fill", ps: 16, pe: 16, pt: 6, pb: 6, align: "center", justify: "between" }, [text("66 \u0645\u0646\u062D\u0629 \u0645\u0637\u0627\u0628\u0642\u0629", { role: "label", color: "navy/900", weight: 600, size: 13 }), text("\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0648\u0627\u0641\u0642\u064B\u0627", { role: "meta", color: "text-muted", size: 11 })]),
        col({ w: "fill", gap: 10, ps: 16, pe: 16, h: "hug" }, [SCHOLARSHIPS[0], SCHOLARSHIPS[1], SCHOLARSHIPS[3]].map(card2)),
        spacer(true),
        row({ w: "fill", h: 66, bg: "surface", border: { color: "border", w: 1, side: "top" }, align: "center", justify: "between", ps: 8, pe: 8, pt: 6, pb: 10 }, [{ ico: "house", l: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", to: "P-m-home" }, { ico: "compass", l: "\u0627\u0633\u062A\u0643\u0634\u0641" }, { ico: "bookmark", l: "\u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629" }, { ico: "user-round", l: "\u0645\u0644\u0641\u064A" }].map((t) => col({ w: 1, growRatio: 1, h: "hug", align: "center", gap: 3, on: t.to ? { click: { to: t.to } } : void 0 }, [icon(t.ico, { size: 20, color: t.l === "\u0627\u0633\u062A\u0643\u0634\u0641" ? "navy/900" : "text-muted" }), text(t.l, { role: "meta", color: t.l === "\u0627\u0633\u062A\u0643\u0634\u0641" ? "navy/900" : "text-muted", weight: t.l === "\u0627\u0633\u062A\u0643\u0634\u0641" ? 600 : 400, size: 11, line: 14 })])))
      ]
    });
  }
  function pMobileDetails() {
    return protoFrame({
      key: "P-m-details",
      name: "Mobile Details",
      width: 390,
      height: 844,
      children: [
        row({ w: "fill", h: 54, bg: "surface", ps: 12, pe: 16, align: "center", justify: "between", border: { color: "border", w: 1, side: "bottom" } }, [
          row({ w: 36, h: 36, radius: "md", align: "center", justify: "center", on: { click: { back: true } } }, [icon("chevron-right", { size: 20, color: "navy/900" })]),
          text("\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062D\u0629", { role: "label", color: "navy/900", weight: 600, size: 14 }),
          row({ w: 36, h: 36, radius: "md", align: "center", justify: "center" }, [icon("bookmark", { size: 19, color: "navy/800" })])
        ]),
        col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 16, gap: 10 }, [
          row({ gap: 6, wrap: true }, [inst("Badge", { Tone: "Verified", Size: "SM", Label: "\u0645\u0648\u062B\u0651\u0642\u0629", Dot: "true" }), inst("Badge", { Tone: "Navy", Size: "SM", Label: "\u0645\u0645\u0648\u0644\u0629 \u0643\u0644\u064A\u064B\u0627", Dot: "false" })]),
          text(SCHOLARSHIPS[0].title, { role: "h2", color: "navy/900", size: 22, line: 34 }),
          text(SCHOLARSHIPS[0].provider, { role: "body-sm", color: "text-2", size: 12, line: 20 }),
          row({ gap: 12, wrap: true }, [row({ gap: 5, align: "center" }, [icon("map-pin", { size: 13, color: "text-muted" }), text("\u062A\u0631\u0643\u064A\u0627", { role: "meta", color: "text", size: 12 })]), row({ gap: 5, align: "center" }, [icon("graduation-cap", { size: 13, color: "text-muted" }), text("\u0645\u0627\u062C\u0633\u062A\u064A\u0631\u060C \u062F\u0643\u062A\u0648\u0631\u0627\u0647", { role: "meta", color: "text", size: 12 })]), row({ gap: 5, align: "center" }, [icon("languages", { size: 13, color: "text-muted" }), text("TR / EN", { role: "meta", color: "text", size: 12, script: "en" })])])
        ]),
        col({ w: "fill", h: "hug", ps: 16, pe: 16, pt: 4, gap: 12 }, [
          row({ w: "fill", p: 12, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "between" }, [
            col({ gap: 1 }, [text("\u0627\u0644\u0645\u0648\u0639\u062F \u0627\u0644\u0646\u0647\u0627\u0626\u064A", { role: "meta", color: "text-muted", size: 11 }), text("20 \u064A\u0646\u0627\u064A\u0631 2027", { role: "h5", color: "navy/900", weight: 600 })]),
            row({ h: 26, ps: 10, pe: 10, radius: "full", bg: "warning/50", align: "center" }, [text("\u0628\u0627\u0642\u064A 36 \u064A\u0648\u0645\u064B\u0627", { role: "label-sm", color: "warning/700", weight: 600, size: 11 })])
          ]),
          text("\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", { role: "h5", color: "navy/900", weight: 600, size: 15 }),
          text("\u0628\u0631\u0646\u0627\u0645\u062C \u062A\u0645\u0648\u064A\u0644 \u062D\u0643\u0648\u0645\u064A \u0634\u0627\u0645\u0644 \u064A\u063A\u0637\u064A \u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0628\u062F\u0644 \u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0648\u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0635\u062D\u064A \u0648\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629.", { role: "body-sm", color: "text", size: 13, line: 24 }),
          text("\u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629", { role: "h5", color: "navy/900", weight: 600, size: 15 }),
          ...["\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0643\u0627\u0645\u0644\u0629", "\u0628\u062F\u0644 \u0634\u0647\u0631\u064A", "\u062A\u0623\u0645\u064A\u0646 \u0635\u062D\u064A \u0634\u0627\u0645\u0644", "\u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0633\u0641\u0631", "\u062F\u0648\u0631\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629"].map((c) => row({ w: "fill", gap: 8, align: "center" }, [icon("circle-check", { size: 15, color: "green/600" }), text(c, { role: "body-sm", color: "text", size: 13, line: 22, w: "fill", grow: true })]))
        ]),
        spacer(true),
        row({ w: "fill", h: 70, bg: "surface", ps: 16, pe: 16, gap: 10, align: "center", border: { color: "border", w: 1, side: "top" } }, [
          row({ w: 46, h: 46, radius: "md", bg: "surface", border: { color: "border", w: 1 }, align: "center", justify: "center" }, [icon("bookmark", { size: 19, color: "navy/800" })]),
          inst("Button", { Variant: "Primary", Size: "MD", State: "Default", Label: "\u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0639\u0628\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", "Trailing icon": "false" }, void 0, { w: "fill", grow: true, h: 46, name: "\u2192 official url", on: { click: { url: "https://www.turkiyeburslari.gov.tr" } } })
        ])
      ]
    });
  }
  function protoMap() {
    const node = (t, s, tone, onClickTo) => col({ w: 200, h: "hug", p: 14, radius: "lg", bg: "surface", border: { color: tone === "navy" ? "navy/900" : "border", w: tone === "navy" ? 1.5 : 1 }, gap: 4, on: onClickTo ? { click: { to: onClickTo } } : void 0 }, [
      row({ gap: 6, align: "center" }, [box({ w: 8, h: 8, circle: true, bg: tone === "navy" ? "navy/900" : tone === "green" ? "green/600" : "warning/600" }), text(t, { role: "label", color: "navy/900", weight: 600, size: 13, line: 20 })]),
      text(s, { role: "meta", color: "text-muted", size: 11, line: 16 })
    ]);
    return col({ name: "07 \u2014 Prototype \xB7 connection map", w: 1440, h: "hug", bg: "bg", p: 64, gap: 24 }, [
      col({ gap: 6 }, [
        text("\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u2014 Interactive Prototype Map", { role: "h1", color: "navy/900" }),
        text("\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0634\u0627\u0634\u0629 \u0623\u062F\u0646\u0627\u0647 \u0644\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u064A\u0647\u0627 \u062F\u0627\u062E\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C. \u0643\u0644 \u0627\u0644\u0634\u0627\u0634\u0627\u062A \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0631\u0648\u0627\u0628\u0637 \u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0641\u064A Figma (Smart Animate).", { role: "body", color: "text-2", w: 880 })
      ]),
      row({ w: "fill", gap: 16, align: "start", wrap: true }, [
        node("\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "\u0646\u0642\u0637\u0629 \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u2014 \u0627\u0644\u0628\u062D\u062B \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631", "navy", "P-home"),
        node("\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D", "\u0646\u062A\u0627\u0626\u062C \u0648\u0641\u0644\u0627\u062A\u0631 \u0648\u062A\u0631\u062A\u064A\u0628", "green", "P-explorer"),
        node("\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062D\u0629", "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \xB7 \u062A\u0645\u0648\u064A\u0644 \xB7 \u0623\u0647\u0644\u064A\u0629", "green", "P-details"),
        node("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "\u0627\u0644\u062F\u062E\u0648\u0644 \u0625\u0644\u0649 \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0637\u0627\u0644\u0628", "green", "P-login"),
        node("\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628", "\u0627\u0644\u0628\u062F\u0621 \u0628\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u0645\u0644\u0641", "green", "P-register"),
        node("\u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0645\u0644\u0641", "\u062E\u0637\u0648\u0629 4 \u0645\u0646 10", "green", "P-onboarding"),
        node("\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0644\u0644\u0637\u0627\u0644\u0628", "green", "P-dashboard"),
        node("\u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629", "\u0646\u0633\u0628\u0629 \u0627\u0644\u062A\u0648\u0627\u0641\u0642 \u0648\u0627\u0644\u062A\u0641\u0635\u064A\u0644", "green", "P-recommendations"),
        node("\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u0646\u062D", "\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u2014 \u0627\u0644\u062A\u062D\u0642\u0642", "warning", "P-admin"),
        node("\u062C\u0648\u0627\u0644 \u2014 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "390px", "green", "P-m-home"),
        node("\u062C\u0648\u0627\u0644 \u2014 \u0627\u0644\u0627\u0633\u062A\u0643\u0634\u0627\u0641", "390px", "green", "P-m-explorer"),
        node("\u062C\u0648\u0627\u0644 \u2014 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", "390px", "green", "P-m-details")
      ]),
      col({ w: "fill", h: "hug", p: 20, radius: "lg", bg: "surface", border: { color: "border", w: 1 }, gap: 10 }, [
        row({ gap: 8, align: "center" }, [icon("workflow", { size: 18, color: "navy/800" }), text("\u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", { role: "h4", color: "navy/900" })]),
        ...["\u0627\u0644\u0645\u0633\u0627\u0631 1 \u2014 \u0627\u0644\u0632\u0627\u0626\u0631: \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u2192 \u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0646\u062D \u2192 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062D\u0629 \u2192 \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0631\u0633\u0645\u064A", "\u0627\u0644\u0645\u0633\u0627\u0631 2 \u2014 \u0627\u0644\u0637\u0627\u0644\u0628 \u0627\u0644\u062C\u062F\u064A\u062F: \u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u2192 \u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0645\u0644\u0641 (10 \u062E\u0637\u0648\u0627\u062A) \u2192 \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", "\u0627\u0644\u0645\u0633\u0627\u0631 3 \u2014 \u0627\u0644\u0637\u0627\u0644\u0628 \u0627\u0644\u0639\u0627\u0626\u062F: \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u2192 \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645 \u2192 \u0627\u0644\u062A\u0648\u0635\u064A\u0627\u062A \u2192 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0646\u062D\u0629", "\u0627\u0644\u0645\u0633\u0627\u0631 4 \u2014 \u0627\u0644\u0625\u062F\u0627\u0631\u0629: \u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u2192 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062D\u0642\u0642 \u2192 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0648\u0627\u0644\u0646\u0634\u0631", "\u0627\u0644\u0645\u0633\u0627\u0631 5 \u2014 \u0627\u0644\u062C\u0648\u0627\u0644: \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u2192 \u0627\u0644\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u2192 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u2192 \u0632\u0631 \u0627\u0644\u062A\u0642\u062F\u064A\u0645"].map((t) => row({ gap: 8, align: "center" }, [icon("corner-down-left", { size: 14, color: "green/600" }), text(t, { role: "body-sm", color: "text-2", size: 13, line: 20 })]))
      ])
    ]);
  }
  function prototypeScreens() {
    return [
      { key: "p-map", page: "07", title: "\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u2014 Prototype Map", width: 1440, build: protoMap },
      { key: "p-home", page: "07", title: "P / Homepage", width: 1440, build: pPublicHome },
      { key: "p-explorer", page: "07", title: "P / Explorer", width: 1440, build: pExplorer },
      { key: "p-details", page: "07", title: "P / Details", width: 1440, build: pDetails },
      { key: "p-login", page: "07", title: "P / Login", width: 1440, build: pLogin },
      { key: "p-register", page: "07", title: "P / Register", width: 1440, build: pRegister },
      { key: "p-onboarding", page: "07", title: "P / Onboarding", width: 1440, build: pOnboarding },
      { key: "p-dashboard", page: "07", title: "P / Dashboard", width: 1440, build: pDashboard },
      { key: "p-recommendations", page: "07", title: "P / Recommendations", width: 1440, build: pRecommendations },
      { key: "p-admin", page: "07", title: "P / Admin Verify", width: 1440, build: pAdmin },
      { key: "p-m-home", page: "07", title: "P / Mobile Home (390)", width: 390, build: pMobileHome },
      { key: "p-m-explorer", page: "07", title: "P / Mobile Explorer (390)", width: 390, build: pMobileExplorer },
      { key: "p-m-details", page: "07", title: "P / Mobile Details (390)", width: 390, build: pMobileDetails }
    ];
  }

  // src/screens/index.ts
  var screenRegistry = [
    ...designSystemScreens(),
    ...publicHome(),
    ...authScreens(),
    ...onboardingScreens(),
    ...studentScreens(),
    ...detailsScreens(),
    ...adminScreens(),
    ...responsiveScreens(),
    ...prototypeScreens()
  ];

  // src/main.ts
  var PAGES = [
    { id: "00", name: "00 \u2014 Design System" },
    { id: "01", name: "01 \u2014 Public Website" },
    { id: "02", name: "02 \u2014 Student Application" },
    { id: "03", name: "03 \u2014 Scholarship Details" },
    { id: "04", name: "04 \u2014 Student Dashboard" },
    { id: "05", name: "05 \u2014 Admin Dashboard" },
    { id: "06", name: "06 \u2014 Responsive Designs" },
    { id: "07", name: "07 \u2014 Interactive Prototype" }
  ];
  var GAP = 120;
  async function main() {
    var _a, _b;
    await figma.loadAllPagesAsync();
    const fonts = await resolveFonts();
    const tokens = await buildTokens(fonts);
    const existing = /* @__PURE__ */ new Map();
    for (const p of figma.root.children) existing.set(p.name, p);
    const pages = /* @__PURE__ */ new Map();
    for (const p of PAGES) {
      let page = existing.get(p.name);
      if (!page) {
        page = figma.createPage();
        page.name = p.name;
        try {
          page.backgrounds = [{ type: "SOLID", color: { r: 0.94, g: 0.95, b: 0.96 } }];
        } catch (e) {
        }
      }
      pages.set(p.id, page);
    }
    for (const pg of [...figma.root.children]) {
      if (pg.type !== "PAGE") continue;
      if ([...pages.values()].some((x) => x.id === pg.id)) continue;
      if (pg.name !== "Page 1") continue;
      try {
        await figma.setCurrentPageAsync(pg);
        if (pg.children.length === 0) pg.remove();
      } catch (e) {
      }
    }
    const p00 = pages.get("00");
    await figma.setCurrentPageAsync(p00);
    let iconLib = p00.findOne((n) => n.name === "Icon library");
    if (!iconLib) {
      iconLib = figma.createFrame();
      iconLib.name = "Icon library";
      iconLib.fills = [];
      iconLib.clipsContent = false;
      iconLib.x = 0;
      iconLib.y = -4e3;
      iconLib.resize(1600, 600);
      p00.appendChild(iconLib);
    }
    const registry = makeRegistry();
    registerAllComponents(registry);
    const ctx = {
      page: p00,
      fonts,
      tokens,
      components: registry,
      iconLibrary: iconLib,
      rtl: true,
      prototype: false,
      links: [],
      pending: [],
      warnings: []
    };
    const renderer = new FigmaRenderer(ctx);
    for (const n of [...p00.children]) {
      if (n.type === "COMPONENT_SET") {
        try {
          n.remove();
        } catch (e) {
        }
      }
    }
    for (const def of registry.defs.values()) {
      try {
        buildComponentSet(renderer, def);
      } catch (e) {
        ctx.warnings.push(`component ${def.name}: ${String(e)}`);
      }
    }
    {
      const sets = p00.children.filter((n) => n.type === "COMPONENT_SET");
      let cx = 0, cy = 0, rowH = 0;
      const MAXW = 5200;
      for (const cs of sets) {
        if (cx > 0 && cx + cs.width > MAXW) {
          cx = 0;
          cy += rowH + 160;
          rowH = 0;
        }
        cs.x = cx;
        cs.y = cy;
        cx += cs.width + 160;
        rowH = Math.max(rowH, cs.height);
      }
      const boards = p00.children.filter((n) => n.type === "FRAME" && n.name.startsWith("ds-"));
      const boardBottom = boards.reduce((m, b) => Math.max(m, b.y + b.height), 0);
      for (const cs of sets) cs.y += boardBottom + 600;
    }
    await renderer.flush();
    const byPage = /* @__PURE__ */ new Map();
    for (const s of screenRegistry) {
      if (!byPage.has(s.page)) byPage.set(s.page, []);
      byPage.get(s.page).push(s);
    }
    const prototypeTargets = /* @__PURE__ */ new Map();
    const prototypeLinks = [];
    let placed = 0;
    for (const p of PAGES) {
      const page = pages.get(p.id);
      await figma.setCurrentPageAsync(page);
      const screens = (_a = byPage.get(p.id)) != null ? _a : [];
      let x = 0, y = 0, rowH = 0, count = 0;
      const perRow = p.id === "00" ? 1 : 2;
      const isProto = p.id === "07";
      for (const s of screens) {
        const nodeName = `${s.key} \xB7 ${s.title}`;
        const stale = page.children.filter((n) => n.type === "FRAME" && n.name === nodeName);
        for (const n of stale) {
          try {
            n.remove();
          } catch (e) {
          }
        }
        const pctx = {
          page,
          fonts,
          tokens,
          components: registry,
          iconLibrary: iconLib,
          rtl: ((_b = s.dir) != null ? _b : "rtl") === "rtl",
          prototype: isProto,
          links: isProto ? prototypeLinks : [],
          pending: [],
          warnings: ctx.warnings
        };
        const r = new FigmaRenderer(pctx);
        let node;
        try {
          node = r.renderScreen(s.build(registry));
        } catch (e) {
          ctx.warnings.push(`screen ${s.key}: ${String(e)}`);
          continue;
        }
        node.name = nodeName;
        node.x = x;
        node.y = y;
        if (isProto) {
          prototypeTargets.set(pKeyFromScreen(s.title, s.key), node);
        }
        rowH = Math.max(rowH, node.height);
        count++;
        if (count % perRow === 0) {
          x = 0;
          y += rowH + GAP;
          rowH = 0;
        } else {
          x += node.width + GAP;
        }
        placed++;
      }
      if (isProto) {
        await wirePrototype(prototypeLinks, prototypeTargets);
        const starts = [];
        const home = prototypeTargets.get("P-home");
        if (home) starts.push({ nodeId: home.id, name: "01 \xB7 Public journey" });
        const login = prototypeTargets.get("P-login");
        if (login) starts.push({ nodeId: login.id, name: "02 \xB7 Student journey" });
        const admin = prototypeTargets.get("P-admin");
        if (admin) starts.push({ nodeId: admin.id, name: "03 \xB7 Admin review" });
        const mhome = prototypeTargets.get("P-m-home");
        if (mhome) starts.push({ nodeId: mhome.id, name: "04 \xB7 Mobile journey (390)" });
        if (starts.length) {
          try {
            const anyPage = page;
            if (typeof anyPage.setFlowStartingPointsAsync === "function") {
              await anyPage.setFlowStartingPointsAsync(starts);
            } else {
              anyPage.flowStartingPoints = starts;
            }
          } catch (e) {
            ctx.warnings.push("flowStartingPoints: " + String(e));
          }
        }
      }
    }
    await figma.setCurrentPageAsync(pages.get("00"));
    const summary = `MASAR built \xB7 ${registry.defs.size} component sets \xB7 ${placed} screens` + (ctx.warnings.length ? ` \xB7 ${ctx.warnings.length} warnings` : "");
    console.log(summary, ctx.warnings.slice(0, 20));
    figma.notify(summary);
    figma.closePlugin();
  }
  function pKeyFromScreen(title, key) {
    var _a;
    const map = {
      "p-home": "P-home",
      "p-explorer": "P-explorer",
      "p-details": "P-details",
      "p-login": "P-login",
      "p-register": "P-register",
      "p-onboarding": "P-onboarding",
      "p-dashboard": "P-dashboard",
      "p-recommendations": "P-recommendations",
      "p-admin": "P-admin",
      "p-m-home": "P-m-home",
      "p-m-explorer": "P-m-explorer",
      "p-m-details": "P-m-details"
    };
    return (_a = map[key]) != null ? _a : title;
  }
  main().catch((e) => {
    console.error(e);
    figma.notify("MASAR build failed: " + String(e), { error: true, timeout: 1e4 });
    figma.closePlugin();
  });
})();
