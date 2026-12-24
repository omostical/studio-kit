#!/usr/bin/env node
/**
 * Token build — `npm run tokens:build` (check only: `npm run tokens:check`)
 *
 * Figma (StudioKIT 2.0) ──figma_export_tokens──▶ tokens/figma/*.tokens.json  (W3C DTCG, one file per collection × mode)
 *                       ──this script────────────▶ src/styles/generated/tokens.css   CSS custom properties (light/dark, desktop/mobile)
 *                                                  src/styles/generated/theme.css    Tailwind v4 @theme inline mapping
 *                                                  src/tokens/generated.ts           resolved values for TypeScript
 *
 * Generated files are committed but never edited by hand: change Figma, re-export, rebuild.
 * `--check` rebuilds in memory and fails if the committed files are out of date (use in CI).
 *
 * Naming: the Figma path, lower-cased, "/" and spaces → "-", "%" → "pct", "," → "-".
 *   bg/fill/brand → --bg-fill-brand → Tailwind bg-fill-brand
 *   Corner Radius/Control/lg     → --corner-radius-control-lg     → Tailwind rounded-control-lg
 *   Duration/Fast → --duration-fast → Tailwind duration-fast;  Easing/Enter → --easing-enter → Tailwind ease-enter
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const CHECK = process.argv.includes("--check");
const cfg = JSON.parse(readFileSync(join(ROOT, "tokens/build.config.json"), "utf8"));
const load = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));

// ─── Read DTCG ───────────────────────────────────────────────────────────────
/** Flatten a DTCG document to [{ path: ["Dynamic","Fill",…], type, value }] (collection root dropped). */
function flatten(doc) {
  const out = [];
  const walk = (node, path) => {
    if (node && typeof node === "object") {
      if ("$value" in node) return out.push({ path, type: node.$type, value: node.$value });
      for (const [k, v] of Object.entries(node)) if (!k.startsWith("$")) walk(v, [...path, k]);
    }
  };
  for (const [k, v] of Object.entries(doc)) if (!k.startsWith("$")) walk(v, []);
  return out.filter((t) => t.type !== "string"); // the "Color: Light" mode-name marker
}

const slug = (path) =>
  path.join("-").toLowerCase().replace(/%/g, "pct").replace(/[ ,.]+/g, "-").replace(/[()]/g, "").replace(/-+/g, "-");
const name = (path) => path.join("/");

const prim = flatten(load(cfg.sources.primitives));
const primByRef = new Map(prim.map((t) => [`primitives.${t.path.join(".")}`, t]));

const sets = {
  colorLight: flatten(load(cfg.sources.color.light)),
  colorDark: flatten(load(cfg.sources.color.dark)),
  measDesktop: flatten(load(cfg.sources.measurements.desktop)),
  measMobile: flatten(load(cfg.sources.measurements.mobile)),
  typoDesktop: flatten(load(cfg.sources.typography.desktop)),
  typoMobile: flatten(load(cfg.sources.typography.mobile)),
};

// Motion (one mode): durations are numbers in ms, easings are strings (cubic-bezier), so they're read without
// flatten()'s string filter. Duration/Fast and Easing/Standard are also every transition's default.
const motion = (() => {
  if (!cfg.sources.motion) return [];
  const out = [];
  const walk = (node, path) => {
    if (!node || typeof node !== "object") return;
    if ("$value" in node) return out.push({ path, type: node.$type, value: node.$value });
    for (const [k, v] of Object.entries(node)) if (!k.startsWith("$")) walk(v, [...path, k]);
  };
  for (const [k, v] of Object.entries(load(cfg.sources.motion))) if (!k.startsWith("$")) walk(v, []);
  for (const t of out) {
    const ok = t.path[0] === "Duration" ? typeof t.value === "number" : t.path[0] === "Easing" && /^cubic-bezier\(/.test(t.value);
    if (!ok) throw new Error(`motion token ${t.path.join("/")}: expected Duration/* in ms or Easing/* as cubic-bezier(), got ${JSON.stringify(t.value)}`);
  }
  return out;
})();
const motionValue = (t) => (t.path[0] === "Duration" ? `${t.value}ms` : String(t.value));
const motionDecl = motion.map((t) => `  --${slug(t.path)}: ${motionValue(t)};`).join("\n");

// Values Figma's Starter plan can't hold (it edits one mode per collection). Each replaces the exported value
// of one token in one mode; drop it once the value is set in Figma.
const planSets = { dark: sets.colorDark, mobile: [...sets.measMobile, ...sets.typoMobile], desktop: [...sets.measDesktop, ...sets.typoDesktop] };
const overrides = ["planOverrides", "pendingFigma"].flatMap((key) => Object.entries(cfg[key] ?? {}).map(([mode, values]) => [key, mode, values]));
for (const [key, mode, values] of overrides) {
  for (const [tokenName, value] of Object.entries(values)) {
    if (tokenName.startsWith("_")) continue;
    const t = planSets[mode]?.find((x) => x.path.join("/") === tokenName);
    if (!t) throw new Error(`build.config.json ${key}.${mode}: no token ${tokenName}`);
    t.value = value;
  }
}

// ─── Resolve references ──────────────────────────────────────────────────────
const problems = [];
function refTarget(value, where) {
  if (typeof value !== "string" || !value.startsWith("{")) return null;
  let ref = value.slice(1, -1);
  const lib = ref.match(/^__library:(.+)$/);
  if (lib) {
    ref = cfg.libraryFallbacks[lib[1]];
    if (!ref) { problems.push(`${where}: points at deleted variable ${lib[1]} with no fallback in build.config.json`); return null; }
  }
  const t = primByRef.get(ref);
  if (!t) problems.push(`${where}: unknown reference ${value}`);
  return t ?? null;
}
const px = (n) => (n === 0 ? "0" : `${+n.toFixed(4)}px`);
function literal(t) {
  switch (t.type) {
    case "color": return String(t.value).toUpperCase();
    case "dimension": return px(t.value);
    case "fontWeight": return String(t.value);
    case "fontFamily": return `"${t.value}"`;
    default: return String(t.value);
  }
}
/** CSS value: primitives are literals; everything else points at the primitive's custom property. */
function cssValue(t, where) {
  const target = refTarget(t.value, where);
  if (target) return `var(--${slug(target.path)})`;
  if (typeof t.value === "string" && t.value.startsWith("{")) return "unset";
  return literal(t);
}
function resolved(t, where) {
  const target = refTarget(t.value, where);
  return target ? literal(target) : literal(t);
}

// ─── Mobile overrides ────────────────────────────────────────────────────────
const ignored = (path) =>
  cfg.ignoreMobile.some((pat) => (pat.endsWith("/*") ? name(path).startsWith(pat.slice(0, -1)) : name(path) === pat));
function mobileDiffs(desktop, mobile, label) {
  const byName = new Map(desktop.map((t) => [name(t.path), t]));
  return mobile.filter((t) => {
    const d = byName.get(name(t.path));
    return d && !ignored(t.path) && cssValue(d, label) !== cssValue(t, label);
  });
}

// ─── tokens.css ──────────────────────────────────────────────────────────────
const decl = (list, where) => list.map((t) => `  --${slug(t.path)}: ${cssValue(t, `${where} ${name(t.path)}`)};`).join("\n");
const header = (what) =>
  `/* ${what}\n * GENERATED by scripts/build-tokens.mjs from tokens/figma/ (Figma: StudioKIT 2.0). Do not edit by hand. */\n`;

const measMobile = mobileDiffs(sets.measDesktop, sets.measMobile, "mobile");
const typoMobile = mobileDiffs(sets.typoDesktop, sets.typoMobile, "mobile");

const css = `${header("Design tokens — CSS custom properties")}
/* Primitives (Primitives) */
:root {
${decl(prim, "primitives")}
}

/* Measurements + typography (Desktop) */
:root {
${decl(sets.measDesktop, "measurements")}
${decl(sets.typoDesktop, "typography")}
}

/* Motion (one mode) */
:root {
${motionDecl}
}

/* Colour tokens — Light */
${cfg.themeSelectors.light} {
${decl(sets.colorLight, "light")}
}

/* Colour tokens — Dark */
${cfg.themeSelectors.dark} {
${decl(sets.colorDark, "dark")}
}

/* Mobile (≤ ${cfg.mobileMaxWidth}px): only values that differ from Desktop */
@media (max-width: ${cfg.mobileMaxWidth}px) {
  :root {
${decl([...measMobile, ...typoMobile], "mobile").replace(/^/gm, "  ")}
  }
}
`;

// ─── theme.css (Tailwind v4) ─────────────────────────────────────────────────
// Colour tokens follow StudioKIT v1's naming: <property>/<role>, e.g. bg/canvas, text/primary, border/default.
// Each gets its own v1-style utility (bg-canvas, text-primary, border-default, bg-fill-brand-hover). The full name also
// goes in the colour namespace for every other colour utility: outline-border-brand, from-bg-status-info-subtle.
const twColor = sets.colorLight.map((t) => `  --color-${slug(t.path)}: var(--${slug(t.path)});`);
const COLOR_UTILITY = { bg: "background-color", text: "color", border: "border-color" };
const colorUtilities = sets.colorLight
  .filter((t) => COLOR_UTILITY[t.path[0]])
  .map((t) => `@utility ${slug(t.path)} {\n  ${COLOR_UTILITY[t.path[0]]}: var(--${slug(t.path)});\n}`);
const twRadius = sets.measDesktop
  .filter((t) => t.path[0] === "Corner Radius")
  .map((t) => `  --radius-${slug(t.path.slice(1))}: var(--${slug(t.path)});`);
const twSpacing = sets.measDesktop
  .filter((t) => t.path[0] === "Gap" || t.path[0] === "Size" || t.path[0] === "Components")
  .map((t) => `  --spacing-${slug(t.path[0] === "Components" ? t.path.slice(1) : t.path)}: var(--${slug(t.path)});`);
const fam = (k) => sets.typoDesktop.find((t) => name(t.path) === `Font/Family/${k}`);
const twFont = [
  ["body", "Body"], ["display", "Display"], ["code", "Monospace"],
].filter(([, k]) => fam(k)).map(([tw, k]) => `  --font-${tw}: var(--font-family-${k.toLowerCase()}), ui-sans-serif, system-ui, sans-serif;`);
// Size and line height are separate scales in Figma (text styles pair them), so they stay separate:
// text-350 = 14px size, leading-500 = 20px line height.
const twText = sets.typoDesktop.filter((t) => t.path[1] === "Size").map((t) => `  --text-${t.path[2]}: var(--${slug(t.path)});`);
const twLeading = sets.typoDesktop
  .filter((t) => t.path[1] === "Lineheight")
  .map((t) => `  --leading-${t.path[2]}: var(--${slug(t.path)});`);
// Font weights need no mapping: the token --font-weight-medium has the same name as Tailwind's theme
// variable, so it already drives font-medium (500) etc.
const twTracking = sets.typoDesktop
  .filter((t) => t.path[1] === "Spacing")
  .map((t) => `  --tracking-${slug([t.path[2]])}: var(--${slug(t.path)});`);

// ─── Figma styles (text + effect) ────────────────────────────────────────────
const styles = cfg.sources.styles ? load(cfg.sources.styles) : { text: [], effects: [] };
const allTokens = new Map(
  [...prim, ...sets.colorLight, ...sets.measDesktop, ...sets.typoDesktop].map((t) => [name(t.path), t])
);
const tokenVar = (figmaPath, where) => {
  if (!allTokens.has(figmaPath)) { problems.push(`${where}: unknown variable ${figmaPath}`); return "unset"; }
  return `var(--${slug(figmaPath.split("/"))})`;
};
const shadowValue = (s) =>
  s.effects
    .map(([x, y, blur, spread, color]) =>
      `${px(x)} ${px(y)} ${px(blur)} ${px(spread)} ${color.startsWith("#") ? color : tokenVar(color, `effect ${s.name}`)}`)
    .join(", ");
const shadowName = (n) => slug(n.replace(/^Shadow\//, "").split("/"));
const twShadow = styles.effects.map((s) => `  --shadow-${shadowName(s.name)}: ${shadowValue(s)};`);
const typeUtility = (className, s, tabular, uppercase) => {
  const v = (k) => tokenVar(s[k], `text style ${s.name}`);
  return `@utility type-${className} {
  font-family: ${v("fontFamily")}, ui-sans-serif, system-ui, sans-serif;
  font-weight: ${v("fontWeight")};
  font-size: ${v("fontSize")};
  line-height: ${v("lineHeight")};
  letter-spacing: ${v("letterSpacing")};${tabular ? "\n  font-variant-numeric: tabular-nums;" : ""}${uppercase ? "\n  text-transform: uppercase;" : ""}
}`;
};
const styleSlug = (s) => slug(s.name.split("/"));

// Type names (docs/TYPE-NAMES.md). Figma names its styles group/size-weight (text/sm-medium), so the slug is the class
// name. A name that Figma doesn't have yet takes its values from the first old style it replaces (a client file that
// still uses the old names). An old style still in Figma must match its new one, or replacing it would change how text looks.
const TYPE_KEYS = ["fontFamily", "fontWeight", "fontSize", "lineHeight", "letterSpacing"];
const typeNames = cfg.sources.typeNames ? load(cfg.sources.typeNames) : { styles: {}, roles: {} };
const styleByName = new Map(styles.text.map((s) => [s.name, s]));
const roleStyles = new Map(styles.text.filter((s) => s.name.startsWith("role/")).map((s) => [s.name.slice(5), s]));
const styleBySlug = new Map(styles.text.filter((s) => !s.name.startsWith("role/")).map((s) => [styleSlug(s), s]));
const sameType = (s, like, where) => {
  for (const k of TYPE_KEYS) if (s[k] !== like[k]) problems.push(`${where}: ${s.name} and ${like.name} differ in ${k} (${s[k]}, ${like[k]})`);
};
const typeSource = new Map();
const typeRenames = new Map();
for (const [n, from] of Object.entries(typeNames.styles)) {
  const source = styleBySlug.get(n) ?? styleByName.get(from[0]);
  if (!source) { problems.push(`type name ${n}: no Figma text style ${n} or ${from[0]}`); continue; }
  typeSource.set(n, source);
  for (const f of from) {
    const old = styleByName.get(f);
    if (old && old !== source) sameType(old, source, `type name ${n}`);
    if (typeRenames.has(f)) problems.push(`type name ${n}: ${f} is already replaced by ${typeRenames.get(f)}`);
    typeRenames.set(f, n);
  }
}
if (typeSource.size)
  for (const s of styleBySlug.values())
    if (!typeRenames.has(s.name) && !typeSource.has(styleSlug(s))) problems.push(`text style ${s.name} has no new name in ${cfg.sources.typeNames}`);

// The old names keep their classes until they are removed in a major release, whether or not Figma still has the style.
const oldTypeStyles = typeSource.size
  ? [...typeRenames].filter(([, n]) => typeSource.has(n)).map(([f, n]) => ({ name: f, style: typeSource.get(n) }))
  : styles.text.map((s) => ({ name: s.name, style: s }));
const typeUtilities = oldTypeStyles.map(({ name: f, style }) => typeUtility(slug(f.split("/")), style, f.startsWith("Number/")));

// A Figma text style can't point at another one, so each role/ style repeats its target's values: check they still match.
for (const [r, s] of roleStyles) {
  const target = typeSource.get(typeNames.roles[r]);
  if (!target) { problems.push(`text style role/${r} has no role in ${cfg.sources.typeNames}`); continue; }
  sameType(s, target, `type role ${r}`);
  if ((s.textCase === "UPPER") !== Boolean(typeNames.uppercase?.includes(r))) problems.push(`type role ${r}: capitals differ between Figma and "uppercase" in ${cfg.sources.typeNames}`);
}
if (roleStyles.size) for (const r of Object.keys(typeNames.roles)) if (!roleStyles.has(r)) problems.push(`type role ${r}: no Figma text style role/${r}`);
for (const [role, target] of Object.entries(typeNames.roles)) {
  if (!typeSource.has(target)) { problems.push(`type role ${role}: no type name ${target}`); continue; }
  if (typeSource.has(role)) problems.push(`type role ${role} is also a type name`);
}
for (const r of typeNames.uppercase ?? []) if (!typeNames.roles[r]) problems.push(`uppercase: no type role ${r}`);
const typeNameUtilities = [...typeSource].map(([n, s]) => typeUtility(n, s));
const typeRoleUtilities = Object.entries(typeNames.roles).filter(([, t]) => typeSource.has(t)).map(([r, t]) => typeUtility(r, typeSource.get(t), false, typeNames.uppercase?.includes(r)));

// Motion: ease-standard / ease-enter / ease-move go in Tailwind's ease namespace; durations get their own utilities
// (Tailwind's duration-* is numeric). Duration/Fast and Easing/Standard become the default for every transition-*.
const has = (p) => motion.some((t) => name(t.path) === p);
const twEase = motion.filter((t) => t.path[0] === "Easing").map((t) => `  --ease-${slug(t.path.slice(1))}: var(--${slug(t.path)});`);
const twMotionDefaults = [
  ...(has("Duration/Fast") ? ["  --default-transition-duration: var(--duration-fast);"] : []),
  ...(has("Easing/Standard") ? ["  --default-transition-timing-function: var(--easing-standard);"] : []),
];
const durationUtilities = motion
  .filter((t) => t.path[0] === "Duration")
  .map((t) => `@utility ${slug(t.path)} {\n  --tw-duration: var(--${slug(t.path)});\n  transition-duration: var(--${slug(t.path)});\n}`);

const theme = `${header("Tailwind v4 theme — maps design tokens to utility classes")}
@theme inline {
  /* Colour, full names for any colour utility: outline-border-brand, fill-bg-surface-overlay, from-bg-status-info-subtle.
     For background, text and border use the v1 utilities below: bg-canvas, text-primary, border-default. */
${twColor.join("\n")}

  /* Corner radius: rounded-control-lg, rounded-container-md */
${twRadius.join("\n")}

  /* Spacing: p-gap-9 / gap-gap-5 (Gap scale), h-forms-medium / h-control-large (component heights) */
${twSpacing.join("\n")}

  /* Type: font-body / font-display / font-code; text-350 (size), leading-500 (line height), tracking-tight-25.
     Weights come straight from the tokens: font-normal = 400, font-medium = 500, font-semibold = 600 */
${twFont.join("\n")}
${twText.join("\n")}
${twLeading.join("\n")}
${twTracking.join("\n")}

  /* Effect styles: shadow-focus-base, shadow-forms-active, shadow-elevation-low, shadow-default … */
${twShadow.join("\n")}

  /* Motion: ease-standard (hover, colour), ease-enter (appear and leave), ease-move (move on screen); a bare
     transition-* uses Duration/Fast and Easing/Standard */
${twEase.join("\n")}
${twMotionDefaults.join("\n")}
}

/* Motion durations: duration-fast, duration-base, duration-slow */
${durationUtilities.join("\n\n")}

/* Colour utilities in StudioKIT v1 style: one per colour token, e.g. bg-canvas, bg-fill-brand-hover, text-secondary,
   border-default. Variants work as usual: hover:bg-fill-brand-hover, placeholder:text-secondary. */
${colorUtilities.join("\n\n")}

/* Text roles, named for what the text is for: type-page-title, type-card-title, type-helper */
${typeRoleUtilities.join("\n\n")}

/* Text styles, named group-size-weight: type-heading-2xl, type-text-sm-medium, type-paragraph-md */
${typeNameUtilities.join("\n\n")}

/* Old text style names, one per Figma text style, kept while the code moves to the names above (docs/TYPE-NAMES.md) */
${typeUtilities.join("\n\n")}
`;

// ─── generated.ts ────────────────────────────────────────────────────────────
const obj = (list, where) =>
  Object.fromEntries(list.map((t) => [name(t.path), resolved(t, `${where} ${name(t.path)}`)]));
const ts = `/* Design tokens — resolved values
 * GENERATED by scripts/build-tokens.mjs from tokens/figma/ (Figma: StudioKIT 2.0). Do not edit by hand.
 * At runtime use the CSS custom properties (var(--bg-fill-brand)); this module is for
 * TypeScript consumers: documentation, tests, code generation, agents. */

export const color = ${JSON.stringify({ light: obj(sets.colorLight, "light"), dark: obj(sets.colorDark, "dark") }, null, 2)} as const;

export const measurements = ${JSON.stringify({ desktop: obj(sets.measDesktop, "measurements"), mobile: { ...obj(sets.measDesktop, "measurements"), ...obj(measMobile, "mobile") } }, null, 2)} as const;

export const typography = ${JSON.stringify({ desktop: obj(sets.typoDesktop, "typography"), mobile: { ...obj(sets.typoDesktop, "typography"), ...obj(typoMobile, "mobile") } }, null, 2)} as const;

/** Figma text styles → the Tailwind utility that applies them. */
export const textStyles = ${JSON.stringify(Object.fromEntries(styles.text.map((s) => [s.name, `type-${slug(s.name.replace(/^role\//, "").split("/"))}`])), null, 2)} as const;

/** Text styles by their new name (group-size-weight) → the Tailwind utility. */
export const typeStyles = ${JSON.stringify(Object.fromEntries([...typeSource.keys()].map((n) => [n, `type-${n}`])), null, 2)} as const;

/** Text roles (what the text is for) → the Tailwind utility and the text style the role points at. */
export const typeRoles = ${JSON.stringify(Object.fromEntries(Object.entries(typeNames.roles).map(([r, t]) => [r, { className: `type-${r}`, style: t }])), null, 2)} as const;

/** Old text style name → new name. Number styles also need tabular digits (tabular-nums). */
export const typeRenames = ${JSON.stringify(Object.fromEntries([...typeRenames].map(([f, n]) => [slug(f.split("/")), n])), null, 2)} as const;

/** Figma effect styles → the Tailwind shadow utility. */
export const effectStyles = ${JSON.stringify(Object.fromEntries(styles.effects.map((s) => [s.name, `shadow-${shadowName(s.name)}`])), null, 2)} as const;

/** Motion: durations (ms) and easings (cubic-bezier). */
export const motion = ${JSON.stringify(Object.fromEntries(motion.map((t) => [name(t.path), motionValue(t)])), null, 2)} as const;

export const primitives =${JSON.stringify(obj(prim, "primitives"), null, 2)} as const;

/** CSS custom property name for a Figma token path, e.g. cssVar("bg/fill/brand"). */
export const cssVar = (figmaPath: string) =>
  \`var(--\${figmaPath.split("/").join("-").toLowerCase().replace(/%/g, "pct").replace(/[ ,.]+/g, "-").replace(/[()]/g, "").replace(/-+/g, "-")})\`;
`;

// ─── Write / check ───────────────────────────────────────────────────────────
// Unique names across everything we emit in :root (a clash would silently override).
const seen = new Map();
for (const t of [...prim, ...sets.measDesktop, ...sets.typoDesktop, ...sets.colorLight, ...motion]) {
  const s = slug(t.path);
  if (seen.has(s) && seen.get(s) !== name(t.path)) problems.push(`name clash: --${s} (${seen.get(s)} vs ${name(t.path)})`);
  seen.set(s, name(t.path));
}
if (problems.length) {
  console.error(`✗ ${problems.length} token problem(s):\n  ` + [...new Set(problems)].join("\n  "));
  process.exit(1);
}

const outputs = [[cfg.outputs.css, css], [cfg.outputs.theme, theme], [cfg.outputs.ts, ts]];
let stale = 0;
for (const [rel, content] of outputs) {
  const file = join(ROOT, rel);
  let current = null;
  try { current = readFileSync(file, "utf8"); } catch {}
  if (current === content) continue;
  if (CHECK) { console.error(`✗ ${rel} is out of date — run npm run tokens:build`); stale++; continue; }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log(`✓ wrote ${rel}`);
}
if (CHECK && stale) process.exit(1);
console.log(
  `${CHECK ? "✓ generated token files are up to date" : "done"} — ${prim.length} primitives, ${sets.colorLight.length} colour tokens (light/dark), ` +
    `${sets.measDesktop.length} measurements, ${sets.typoDesktop.length} typography, ${motion.length} motion; mobile overrides: ${measMobile.length + typoMobile.length}`
);
