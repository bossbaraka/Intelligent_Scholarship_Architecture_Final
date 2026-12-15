// ─────────────────────────────────────────────────────────────────────────────
// Font resolution — IBM Plex Sans Arabic (AR) + Inter (EN) with graceful
// fallbacks, resolved against what the current Figma user actually has.
// ─────────────────────────────────────────────────────────────────────────────

export interface FontFace {
  family: string;
  styles: Record<number, string>; // weight → Figma style name
}

export interface FontRegistry {
  ar: FontFace;
  en: FontFace;
  fontFor(script: 'ar' | 'en', weight: number): FontName;
}

const AR_PREFERRED = ['IBM Plex Sans Arabic', 'Noto Sans Arabic', 'Noto Kufi Arabic', 'Cairo', 'Tajawal', 'Almarai', 'Inter'];
const EN_PREFERRED = ['Inter', 'IBM Plex Sans', 'Roboto', 'Arial'];

const WEIGHT_ALIASES: Record<number, string[]> = {
  300: ['light', 'regular'],
  400: ['regular', 'normal', 'book', 'roman', 'medium'],
  500: ['medium', 'semibold', 'semibold', 'regular'],
  600: ['semibold', 'semibold', 'semi bold', 'demibold', 'demi bold', 'bold', 'medium'],
  700: ['bold', 'semibold', 'black'],
};

const norm = (s: string) => s.toLowerCase().replace(/[\s_-]/g, '');

export async function resolveFonts(): Promise<FontRegistry> {
  const available = await figma.listAvailableFontsAsync();
  const byFamily = new Map<string, Set<string>>();
  for (const f of available) {
    if (!byFamily.has(f.fontName.family)) byFamily.set(f.fontName.family, new Set());
    byFamily.get(f.fontName.family)!.add(f.fontName.style);
  }

  const pick = (preferred: string[]): FontFace => {
    for (const family of preferred) {
      const stylesSet = byFamily.get(family);
      if (!stylesSet) continue;
      const styles: Record<number, string> = {};
      const list = [...stylesSet];
      for (const w of [300, 400, 500, 600, 700]) {
        const aliases = WEIGHT_ALIASES[w];
        let found: string | undefined;
        for (const a of aliases) {
          found = list.find((s) => norm(s) === a);
          if (found) break;
        }
        if (found) styles[w] = found;
      }
      if (styles[400]) {
        // fill gaps by nearest available weight
        for (const w of [300, 400, 500, 600, 700]) {
          if (styles[w]) continue;
          const keys = Object.keys(styles).map(Number).sort((a, b) => Math.abs(a - w) - Math.abs(b - w));
          styles[w] = styles[keys[0]];
        }
        return { family, styles };
      }
    }
    throw new Error('No usable font family found. Tried: ' + preferred.join(', '));
  };

  const ar = pick(AR_PREFERRED);
  const en = pick(EN_PREFERRED);

  const loaded = new Set<string>();
  const load = async (f: FontFace) => {
    const styles = new Set(Object.values(f.styles));
    for (const style of styles) {
      const key = f.family + '::' + style;
      if (loaded.has(key)) continue;
      await figma.loadFontAsync({ family: f.family, style });
      loaded.add(key);
    }
  };
  await load(ar);
  if (en.family !== ar.family) await load(en); else en.styles = ar.styles;

  const fontFor = (script: 'ar' | 'en', weight: number): FontName => {
    const face = script === 'ar' ? ar : en;
    const w = [700, 600, 500, 400, 300].find((x) => x <= weight) ?? 400;
    return { family: face.family, style: face.styles[w] ?? face.styles[400] };
  };

  return { ar, en, fontFor };
}
