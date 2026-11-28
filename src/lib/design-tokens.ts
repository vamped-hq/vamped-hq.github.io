/**
 * The website's design system as tokens: one small file (`src/content/settings/design.yml`) with the
 * colours of both themes, the typefaces, corner radii and page width. The stylesheet
 * (src/styles/global.css) only reads them as CSS custom properties (`var(--brand)`, …), so changing
 * a token re-themes every page. Editors change them in the CMS (Site settings → Website design),
 * with the real site as the preview (`siteTools.design` of @vamped/editor).
 *
 * `DESIGN_TOKENS` is the single list: the schema, the generated CSS and the editor all come from it.
 * To add a token, add it here, give it the same default in global.css, and use `var(--its-name)`.
 *
 * Browser-safe. The CSS is built from validated values only (hex colours, whole numbers in a range,
 * names from fixed lists), so token data can never inject CSS.
 */
import { z } from 'zod';

export const DESIGN_FILE = 'src/content/settings/design.yml';
/** The saved tokens as JSON, deployed with the site (src/pages/admin/design.json.ts). */
export const DESIGN_URL = '/admin/design.json';

export const DESIGN_FONTS = {
  fraunces: { label: 'Fraunces (soft display serif)', stack: "'Fraunces', 'Iowan Old Style', Georgia, serif" },
  dmSans: { label: 'DM Sans (friendly sans)', stack: "'DM Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif" },
  system: { label: 'System sans', stack: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" },
  serif: { label: 'Book serif', stack: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif" },
  mono: { label: 'Monospace', stack: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace" },
} as const;
export type DesignFont = keyof typeof DESIGN_FONTS;

export const DESIGN_GROUPS = {
  brand: 'Brand colours',
  night: 'Night theme (the default)',
  day: 'Day theme',
  code: 'Code blocks',
  type: 'Typefaces',
  shape: 'Corners and width',
} as const;
export type DesignGroup = keyof typeof DESIGN_GROUPS;

interface TokenBase {
  /** Key in design.yml. */
  key: string;
  /** The CSS custom property the stylesheet reads. */
  css: `--${string}`;
  label: string;
  help: string;
  group: DesignGroup;
}
export type DesignToken =
  | (TokenBase & { type: 'color'; default: string })
  | (TokenBase & { type: 'font'; default: DesignFont })
  | (TokenBase & { type: 'length'; default: number; min: number; max: number });

export const DESIGN_TOKENS = [
  { key: 'brand', css: '--brand', type: 'color', group: 'brand', default: '#ff4d5e', label: 'Brand', help: 'Buttons, focus rings and small highlights, in both themes.' },
  { key: 'onBrand', css: '--on-brand', type: 'color', group: 'brand', default: '#24121e', label: 'Text on brand', help: 'Button text on the brand colour. Keep it dark on a bright brand.' },
  { key: 'nightBg', css: '--night-bg', type: 'color', group: 'night', default: '#1a1025', label: 'Background', help: 'The page background at night.' },
  { key: 'nightSurface', css: '--night-surface', type: 'color', group: 'night', default: '#251733', label: 'Surface', help: 'Cards, bands and the castle skyline.' },
  { key: 'nightInk', css: '--night-ink', type: 'color', group: 'night', default: '#f6f1ff', label: 'Text', help: 'Headings and body text.' },
  { key: 'nightMuted', css: '--night-muted', type: 'color', group: 'night', default: '#bfb0cf', label: 'Text, muted', help: 'Descriptions, captions and the footer.' },
  { key: 'nightLine', css: '--night-line', type: 'color', group: 'night', default: '#42304f', label: 'Lines', help: 'Borders and dividers.' },
  { key: 'nightAccent', css: '--night-accent', type: 'color', group: 'night', default: '#c9b8ff', label: 'Moonlight', help: 'Eyebrows, icons, the mascot and highlighted words.' },
  { key: 'nightGold', css: '--night-gold', type: 'color', group: 'night', default: '#f5c451', label: 'Starlight', help: 'Stars and badges.' },
  { key: 'dayBg', css: '--day-bg', type: 'color', group: 'day', default: '#f5f0fc', label: 'Background', help: 'The page background by day.' },
  { key: 'daySurface', css: '--day-surface', type: 'color', group: 'day', default: '#eae0f4', label: 'Surface', help: 'Cards, bands and the castle skyline.' },
  { key: 'dayInk', css: '--day-ink', type: 'color', group: 'day', default: '#2c1b3a', label: 'Text', help: 'Headings and body text.' },
  { key: 'dayMuted', css: '--day-muted', type: 'color', group: 'day', default: '#60506f', label: 'Text, muted', help: 'Descriptions, captions and the footer.' },
  { key: 'dayLine', css: '--day-line', type: 'color', group: 'day', default: '#d2c2e0', label: 'Lines', help: 'Borders and dividers.' },
  { key: 'dayAccent', css: '--day-accent', type: 'color', group: 'day', default: '#6c459d', label: 'Moonlight', help: 'Eyebrows, icons, the mascot and highlighted words.' },
  { key: 'dayGold', css: '--day-gold', type: 'color', group: 'day', default: '#806012', label: 'Starlight', help: 'Stars and badges.' },
  { key: 'codeBg', css: '--code-bg', type: 'color', group: 'code', default: '#19121f', label: 'Background', help: 'Code blocks and the product preview, in both themes.' },
  { key: 'codeInk', css: '--code-ink', type: 'color', group: 'code', default: '#eee5fa', label: 'Text', help: 'Code and the product preview’s labels.' },
  { key: 'fontBody', css: '--font-body', type: 'font', group: 'type', default: 'dmSans', label: 'Body typeface', help: 'Text, navigation and buttons.' },
  { key: 'fontDisplay', css: '--font-display', type: 'font', group: 'type', default: 'fraunces', label: 'Heading typeface', help: 'Headings and step numbers.' },
  { key: 'radiusSm', css: '--radius-sm', type: 'length', group: 'shape', default: 10, min: 0, max: 24, label: 'Corners, small', help: 'Inputs, icons and code, in pixels.' },
  { key: 'radius', css: '--radius', type: 'length', group: 'shape', default: 16, min: 0, max: 32, label: 'Corners, medium', help: 'Cards and code blocks, in pixels.' },
  { key: 'radiusLg', css: '--radius-lg', type: 'length', group: 'shape', default: 24, min: 0, max: 48, label: 'Corners, large', help: 'Large panels, in pixels.' },
  { key: 'container', css: '--container', type: 'length', group: 'shape', default: 1160, min: 880, max: 1440, label: 'Page width', help: 'The widest the content gets, in pixels.' },
] as const satisfies readonly DesignToken[];

export type DesignKey = (typeof DESIGN_TOKENS)[number]['key'];
type ValueOf<T> = T extends { type: 'color' } ? string : T extends { type: 'font' } ? DesignFont : number;
export type Design = { [T in (typeof DESIGN_TOKENS)[number] as T['key']]: ValueOf<T> };

const hexColor = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^#[0-9a-f]{6}$/, 'Use a hex colour like #4f46e5');
const fontKeys = Object.keys(DESIGN_FONTS) as [DesignFont, ...DesignFont[]];

const tokenSchema = (token: DesignToken): z.ZodType => {
  const about = `${token.label}: ${token.help}`;
  if (token.type === 'color') return hexColor.default(token.default).describe(about);
  if (token.type === 'font') return z.enum(fontKeys).default(token.default).describe(about);
  return z.number({ error: 'Enter a number' }).int('Use a whole number').min(token.min, `At least ${token.min}`).max(token.max, `At most ${token.max}`).default(token.default).describe(about);
};

/** Every token is optional in the file; a missing one keeps the site's default. */
export const designSchema = z.object(Object.fromEntries(DESIGN_TOKENS.map((token) => [token.key, tokenSchema(token)]))) as unknown as z.ZodType<Design, Partial<Design>>;

export const DEFAULT_DESIGN = Object.fromEntries(DESIGN_TOKENS.map((token) => [token.key, token.default])) as Design;

/** Read the tokens from the file's data (`{ tokens: { … } }`), falling back to the defaults. */
export const parseDesignFile = (data: unknown): Design => {
  const parsed = designSchema.safeParse((data as { tokens?: unknown } | null)?.tokens ?? {});
  return parsed.success ? parsed.data : DEFAULT_DESIGN;
};

/** A token's value as it is written in CSS. */
export const tokenCssValue = (token: DesignToken, design: Design): string => {
  const value = design[token.key as DesignKey];
  return token.type === 'font' ? DESIGN_FONTS[value as DesignFont].stack : token.type === 'length' ? `${value}px` : String(value);
};

/** The custom property declarations, one per token: `--brand: #4f46e5;` … */
export const designDeclarations = (input: Design | Partial<Design>): string[] => {
  const design = designSchema.parse(input);
  return DESIGN_TOKENS.map((token) => `${token.css}: ${tokenCssValue(token, design)};`);
};

/**
 * The stylesheet rule that sets the site's tokens. `html:root` outranks the defaults that
 * global.css declares on `:root`, wherever the two end up in the page.
 */
export const designCss = (input: Design | Partial<Design>): string => `html:root { ${designDeclarations(input).join(' ')} }`;

/* ------------------------------------------------------------------------------ colour */

const channels = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};

/** WCAG relative luminance, 0 (black) to 1 (white). */
export const luminance = (hex: string) => {
  const [r, g, b] = channels(hex).map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG contrast ratio of two colours, 1 to 21. */
export const contrast = (a: string, b: string) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y) as [number, number];
  return (light + 0.05) / (dark + 0.05);
};

/**
 * Pairs of tokens that are read as text on a background, with the contrast they need (WCAG AA).
 * The editor warns when a pair falls below it; it doesn't block the save.
 */
export const DESIGN_CONTRAST: { text: DesignKey | '#ffffff'; on: DesignKey; min: number; label: string }[] = [
  { text: 'nightInk', on: 'nightBg', min: 4.5, label: 'Night: text on the background' },
  { text: 'nightMuted', on: 'nightBg', min: 4.5, label: 'Night: muted text on the background' },
  { text: 'nightMuted', on: 'nightSurface', min: 4.5, label: 'Night: muted text on a surface' },
  { text: 'nightAccent', on: 'nightSurface', min: 4.5, label: 'Night: moonlight text on a surface' },
  { text: 'dayInk', on: 'dayBg', min: 4.5, label: 'Day: text on the background' },
  { text: 'dayMuted', on: 'dayBg', min: 4.5, label: 'Day: muted text on the background' },
  { text: 'dayMuted', on: 'daySurface', min: 4.5, label: 'Day: muted text on a surface' },
  { text: 'dayAccent', on: 'daySurface', min: 4.5, label: 'Day: moonlight text on a surface' },
  { text: 'onBrand', on: 'brand', min: 4.5, label: 'Button text on the brand colour' },
  { text: 'codeInk', on: 'codeBg', min: 4.5, label: 'Code on the code background' },
];

export const contrastIssues = (design: Design) =>
  DESIGN_CONTRAST.flatMap((pair) => {
    const ratio = contrast(pair.text === '#ffffff' ? pair.text : (design[pair.text] as string), design[pair.on] as string);
    return ratio < pair.min ? [{ ...pair, ratio }] : [];
  });
