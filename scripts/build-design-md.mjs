#!/usr/bin/env node
/**
 * DESIGN.md generator — `npm run design:build` writes DESIGN.md, `npm run design:check` fails when it is stale.
 *
 * Values come from the generated token CSS (src/styles/generated/tokens.css + theme.css, built from Figma), resolved
 * through every var() to a final value per theme. Usage text comes from tokens/usage.json (hand-written; the
 * only place to edit it). Every token must have a usage: a token without one fails --check.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const CHECK = process.argv.includes("--check");

// ─── Parse the CSS into variable maps ────────────────────────────────────────
const tokensCss = read("src/styles/generated/tokens.css").replace(/@media[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, "");
const themeCss = read("src/styles/generated/theme.css");

function blocks(css) {
  const out = [];
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const vars = {};
    for (const d of m[2].matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) vars[d[1]] = d[2].trim();
    out.push({ selector: m[1].replace(/\/\*[\s\S]*?\*\//g, "").trim(), vars });
  }
  return out;
}
const tokenBlocks = blocks(tokensCss);
const themeBlock = blocks(themeCss.match(/@theme[^{]*\{[\s\S]*?\n\}/)?.[0].replace(/^@theme[^{]*/, "x") ?? "")[0]?.vars ?? {};

const base = Object.assign({}, ...tokenBlocks.filter((b) => b.selector === ":root").map((b) => b.vars), themeBlock);
const theme = (sel) => ({ ...base, ...(tokenBlocks.find((b) => b.selector === sel)?.vars ?? {}) });
const THEMES = { Light: theme(':root, [data-theme="light"]'), Dark: theme('[data-theme="dark"]') };

function resolve(value, map, depth = 0) {
  if (depth > 20) return value;
  return value.replace(/var\(--([a-z0-9-]+)(?:,\s*([^)]+))?\)/g, (_, name, fallback) =>
    name in map ? resolve(map[name], map, depth + 1) : fallback ?? `var(--${name})`
  );
}
const valueOf = (name, map = THEMES.Light) => resolve(`var(--${name})`, map);

// ─── Usage rules ─────────────────────────────────────────────────────────────
const usageFile = JSON.parse(read("tokens/usage.json"));
const missing = [];
const ruleHits = new Map();
function usageFor(section, name) {
  for (const [i, rule] of (usageFile[section] ?? []).entries()) {
    const m = new RegExp(rule.match).exec(name);
    if (!m) continue;
    ruleHits.set(`${section}#${i}`, true);
    const text = rule.usage
      .replace(/\{(\w+):(\d)\}/g, (_, map, g) => usageFile.labels?.[map]?.[m[Number(g)]] ?? m[Number(g)])
      .replace(/\$(\d)/g, (_, g) => m[Number(g)] ?? "");
    return rule.source === "name" ? `${text} _(draft from the name — not yet used in code; team to confirm)_` : text;
  }
  missing.push(`${section}: ${name}`);
  return "**MISSING — add a rule to tokens/usage.json**";
}

const esc = (s) => s.replace(/\|/g, "\\|");
const table = (head, rows) =>
  [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${r.map(esc).join(" | ")} |`)].join("\n");
const byNumber = (a, b) => Number(a.match(/\d+$/)?.[0] ?? 0) - Number(b.match(/\d+$/)?.[0] ?? 0);
const themeNames = (prefix) => Object.keys(themeBlock).filter((k) => k.startsWith(prefix)).map((k) => k.slice(prefix.length));

// ─── Colour ──────────────────────────────────────────────────────────────────
const colourNames = themeNames("color-").filter((n) => /^(bg|text|border|shadow)-/.test(n)).sort();
// StudioKIT v1 naming: the token name is the class (bg-canvas, text-primary, border-default).
const FAMILY_TITLES = {
  "bg": "Surfaces — bg-*", "text": "Text — text-*", "border": "Borders and dividers — border-*",
  "bg-fill": "Buttons and controls — bg-fill-*", "text-control": "Control text — bordered and ghost buttons, links",
  "text-on": "Text on filled controls — text-on-*", "border-control": "Control borders — bordered buttons and fields",
  "bg-status": "Status fills — Alert, Toast, Badge", "text-status": "Status text", "border-status": "Status borders",
  "bg-category": "Category fills — Tag and Avatar colours", "text-category": "Category text", "border-category": "Category borders",
  "shadow": "Effect colours — used inside shadows only",
};
const CONTROL = /^(brand|control|danger|success|inverse-control)(-|$)/;
const familyOf = (n) => {
  const [prop, ...rest] = n.split("-");
  const r = rest.join("-");
  if (prop === "shadow") return "shadow";
  if (/^(status|on-status)-/.test(r)) return `${prop}-status`;
  if (r.startsWith("category-")) return `${prop}-category`;
  if (prop === "bg" && r.startsWith("fill-")) return "bg-fill";
  if (prop === "text" && r.startsWith("on-")) return "text-on";
  if ((prop === "text" || prop === "border") && CONTROL.test(r)) return `${prop}-control`;
  return prop;
};
const families = new Map();
for (const n of colourNames) {
  const fam = familyOf(n);
  if (!families.has(fam)) families.set(fam, []);
  families.get(fam).push(n);
}
const ORDER = Object.keys(FAMILY_TITLES);
const rank = (fam) => (ORDER.indexOf(fam) === -1 ? ORDER.length : ORDER.indexOf(fam));
const colourSections = [...families].sort(([a], [b]) => rank(a) - rank(b)).map(([fam, names]) =>
  [`### ${FAMILY_TITLES[fam] ?? fam}`, "",
   table(["Token", "Light", "Dark", "Usage"], names.map((n) => [`\`${n}\``, `\`${valueOf(n, THEMES.Light)}\``, `\`${valueOf(n, THEMES.Dark)}\``, usageFor("color", n)]))].join("\n")
);

// ─── Scales ──────────────────────────────────────────────────────────────────
const gapRows = themeNames("spacing-").filter((n) => n.startsWith("gap-")).sort(byNumber)
  .map((n) => [`\`${n}\``, `\`p-${n}\`, \`gap-${n}\``, `\`${valueOf("spacing-" + n)}\``, usageFor("spacing", n)]);
const sizeRows = themeNames("spacing-").filter((n) => n.startsWith("size-")).sort(byNumber)
  .map((n) => [`\`${n}\``, `\`size-${n}\`, \`w-${n}\``, `\`${valueOf("spacing-" + n)}\``, usageFor("size", n)]);
const formRows = themeNames("spacing-").filter((n) => /^(forms|control)-/.test(n)).sort()
  .map((n) => [`\`${n}\``, `\`h-${n}\``, `\`${valueOf("spacing-" + n)}\``, usageFor("forms", n)]);
const radiusRows = themeNames("radius-").filter((n) => /^(control|container)-/.test(n)).sort()
  .map((n) => [`\`${n}\``, `\`rounded-${n}\``, `\`${valueOf("radius-" + n)}\``, usageFor("radius", n)]);
const shadowRows = themeNames("shadow-").sort().map((n) => [`\`${n}\``, `\`shadow-${n}\``, usageFor("shadow", n)]);
const durationRows = [...themeCss.matchAll(/@utility duration-([a-z]+)\s*\{/g)].map(([, n]) =>
  [`\`${n}\``, `\`duration-${n}\``, `\`${valueOf("duration-" + n)}\``, usageFor("motion", `duration-${n}`)]);
const easeRows = themeNames("ease-").sort().map((n) =>
  [`\`${n}\``, `\`ease-${n}\``, `\`${valueOf("ease-" + n)}\``, usageFor("motion", `ease-${n}`)]);
const typeUtils = [...themeCss.matchAll(/@utility type-([a-z0-9-]+)\s*\{([^}]*)\}/g)].map(([, n, body]) => {
  const prop = (p) => resolve(body.match(new RegExp(`${p}:\\s*([^;]+);`))?.[1] ?? "—", base).replace(/,.*$/, "");
  return { n, look: `${prop("font-size")} / ${prop("line-height")}, weight ${prop("font-weight")}` };
});
const typeNames = JSON.parse(read("tokens/type-names.json"));
const looks = new Map(typeUtils.map((t) => [t.n, t.look]));
const roleRows = Object.entries(typeNames.roles).map(([n, style]) => [`\`type-${n}\``, `\`${style}\``, looks.get(n) ?? "—", usageFor("type", n)]);
const typeRows = Object.keys(typeNames.styles).map((n) => [`\`type-${n}\``, looks.get(n) ?? "—", usageFor("type", n)]);
const kebabStyle = (s) => s.toLowerCase().replace(/\//g, "-");
const oldTypeRows = Object.entries(typeNames.styles).flatMap(([n, from]) =>
  from.map((f) => [`\`type-${kebabStyle(f)}\``, `\`type-${n}\`${f.startsWith("Number/") ? " + `tabular-nums`" : ""}`]));

// ─── Rules that matched nothing ──────────────────────────────────────────────
const unused = [];
for (const section of ["color", "spacing", "size", "forms", "radius", "shadow", "motion", "type"])
  (usageFile[section] ?? []).forEach((r, i) => ruleHits.has(`${section}#${i}`) || unused.push(`${section}: ${r.match}`));

const drafts = (s) => (s.match(/_\(draft from the name/g) ?? []).length;

// ─── Document ────────────────────────────────────────────────────────────────
// Rendered before the body is assembled, so count drafts from the rows themselves.
const draftRows = [...colourSections, ...[gapRows, sizeRows, formRows, radiusRows, shadowRows, durationRows, easeRows, roleRows, typeRows].flat(2)].join(" ");
const DRAFT_NOTE = drafts(draftRows)
  ? "- Rows marked _draft from the name_ describe tokens no component uses yet. Prefer a token with a confirmed usage.\n"
  : "";
const body = `<!-- GENERATED by scripts/build-design-md.mjs from src/styles/generated/*.css and tokens/usage.json. Do not edit by hand:
     change usage text in tokens/usage.json, token values in Figma, then run \`npm run design:build\`. -->

# DESIGN.md

**Agents: read this file before writing any UI code.** It lists every design token of Studio Kit with its value in
each theme and when to use it. A value without a usage is a palette; a value with a usage is a decision.

## Quick rules

- Never write hex, \`rgb()\`, \`hsl()\` or \`oklch()\` in UI code, and never a Tailwind palette class (\`bg-blue-500\`).
  Use a token from the tables below. \`npm run lint:tokens\` fails on both.
- **Match on usage, never on the nearest value.** A design colour of \`#F5F5F5\` maps to the token whose usage fits,
  even when another token has that exact value.
- Colour names follow StudioKIT v1: the token name is the class. \`bg-*\` tokens are backgrounds (\`bg-canvas\`,
  \`bg-fill-brand-hover\`), \`text-*\` are text and icons (\`text-primary\`, \`text-on-brand\`), \`border-*\` are borders
  (\`border-default\`). Any other colour utility takes the full name: \`outline-border-brand\`, \`fill-bg-surface-overlay\`.
- \`Typography\` \`tone="strong" | "base" | "subtle"\` applies \`text-primary\` / \`text-body\` / \`text-secondary\`;
  prefer the component over the raw text class.
- Status uses \`*-status-*\` tokens; categories use \`*-category-*\` (Tag colours). Never use a category colour for a
  status, or the reverse. Buttons and controls use \`bg-fill-*\`, \`text-on-*\` and the control text and borders.
- When no token fits the usage, don't write a literal and don't fall back to the nearest value: stop and name the
  usage that has no token in your output.
${DRAFT_NOTE}
Themes: Light (\`:root\`, \`[data-theme="light"]\`) and Dark (\`[data-theme="dark"]\`). Spacing, size, radius and type
values are the Desktop values; below 768px some control sizes are smaller (\`src/styles/generated/tokens.css\`).

## Colour

${colourSections.join("\n\n")}

## Spacing — gap scale

${table(["Token", "Class example", "Value", "Usage"], gapRows)}

## Size scale

${table(["Token", "Class example", "Value", "Usage"], sizeRows)}

## Control heights

${table(["Token", "Class example", "Value", "Usage"], formRows)}

## Radius

${table(["Token", "Class example", "Value", "Usage"], radiusRows)}

## Shadows

${table(["Token", "Class", "Usage"], shadowRows)}

## Motion

A bare \`transition-*\` already uses \`duration-fast\` and \`ease-standard\`. Movement also needs
\`motion-reduce:transition-none\`; see \`.agents/rules/motion.md\`.

${table(["Token", "Class", "Value", "Usage"], durationRows)}

${table(["Token", "Class", "Value", "Usage"], easeRows)}

## Typography

Prefer the \`Typography\` component (\`variant="<name>"\`, without \`type-\`) over the raw class.

**Use the role if there is one, the style if there isn't.** A role says what the text is for and points at one style.

### Roles

${table(["Class", "Style", "Size / line height, weight", "Usage"], roleRows)}

### Styles

Named group, size, weight. A size word is the same size in every group: \`sm\` is always 13px, and is the default.
For figures that line up in columns, add \`numeric\` on \`Typography\` or the \`tabular-nums\` class.

${table(["Class", "Size / line height, weight", "Usage"], typeRows)}

### Old names

These still work and look the same as the new name beside them. Existing screens and components move over in batches
(\`docs/TYPE-NAMES.md\`); use the new names in new code.

${table(["Old class", "New class"], oldTypeRows)}
`;

const tokenCount = colourNames.length + gapRows.length + sizeRows.length + formRows.length + radiusRows.length + shadowRows.length + durationRows.length + easeRows.length + roleRows.length + typeRows.length;
const summary = `${tokenCount} tokens, ${drafts(body)} usage drafts from names, ${missing.length} without usage`;
const target = join(ROOT, "DESIGN.md");

if (CHECK) {
  const problems = [];
  if (!existsSync(target)) problems.push("DESIGN.md does not exist. Run `npm run design:build`.");
  else if (readFileSync(target, "utf8") !== body) problems.push("DESIGN.md is out of date with the tokens or tokens/usage.json. Run `npm run design:build` and commit it.");
  for (const m of missing) problems.push(`No usage for ${m}. Add a rule to tokens/usage.json.`);
  if (problems.length) {
    console.log(problems.join("\n"));
    console.log(`\n✗ design:check failed (${summary}).`);
    process.exit(1);
  }
  console.log(`✓ DESIGN.md is current: ${summary}.`);
} else {
  writeFileSync(target, body);
  console.log(`Wrote DESIGN.md: ${summary}.`);
  if (missing.length) console.log("Tokens without usage:\n  " + missing.join("\n  "));
}
if (unused.length) console.log("Usage rules that match no token (remove or fix):\n  " + unused.join("\n  "));
