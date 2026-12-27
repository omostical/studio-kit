#!/usr/bin/env node
/**
 * Token guardrail — `npm run lint:tokens`
 *
 * Rule: design-system code may only use colours through semantic tokens
 * (bg-surface-section, text-primary, border-brand, var(--bg-fill-danger) …).
 * Raw palette classes (bg-blue-500, text-neutral-700) and hex codes (#4763CF)
 * are "detached fills": they ignore the theme, so they break dark mode and
 * won't change when the kit is re-skinned for a new brand.
 *
 * Same idea as Shopify's stylelint-polaris and GitHub Primer's lint rules.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;

// Folders held to the rule: the components, the screens built from them, and the docs site (home page,
// /docs, /foundations, /library, /components, /patterns, /templates, /playground, /lab and the src/site chrome), which uses the same tokens as everything it documents.
const SCOPES = [
  "src/components",
  "src/app/patterns",
  "src/app/playground",
  "src/app/lab",
  "src/app/prototypes",
  "src/app/showcase",
  "src/app/page.tsx",
  "src/app/components",
  "src/app/library",
  "src/app/docs",
  "src/app/foundations",
  "src/app/changelog",
  "src/app/templates",
  "src/site",
  // The workbench (/workbench) and its UI.
  "src/app/workbench",
  "src/workbench",
];

// No arbitrary values either (`max-w-[400px]`) in screens and components. A component that needs a value the
// token scale doesn't cover records it as an exception with a reason (see "Exceptions" below). Stories are
// demo layout and stay out of this rule.
const STRICT_SCOPES = ["src/app/prototypes", "src/app/showcase", "src/components"];
const STRICT_SKIP = /\.stories\.tsx$/;
const ARBITRARY = new RegExp(
  "(?<![\\w-])(?:[a-z0-9-]+:)*-?(?:p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|space-[xy]|w|h|size|min-[hw]|max-[hw]|top|bottom|left|right|inset(?:-[xy])?|translate-[xy]|rounded(?:-[trbl]{1,2})?|text|bg|border(?:-[trblxy])?|fill|stroke|leading|tracking|shadow|z)-\\[[^\\]]+\\]",
  "g"
);

const PALETTE =
  "neutral|gray|slate|zinc|stone|indigo|blue|sky|cyan|teal|emerald|green|lime|yellow|amber|orange|red|rose|pink|fuchsia|purple|violet|white|black";
const RAW_CLASS = new RegExp(
  `(?<![\\w-])(?:[a-z-]+:)*(bg|text|border|ring|outline|divide|fill|stroke|from|via|to|shadow|accent|caret|decoration)-(${PALETTE})(?:-\\d{2,4})?(?:\\/\\d+)?(?![\\w-])`,
  "g"
);
const HEX = /(?<![\w&-])#[0-9A-Fa-f]{3,8}\b/g;

const HINTS = {
  bg: "bg-{canvas|surface|surface-section} · bg-fill-{brand|neutral|danger|success}[-hover|-pressed] · bg-status-{danger|success|warning|info|neutral}[-subtle]",
  text: "text-{primary|body|secondary} · text-on-{brand|neutral|danger|success} · text-on-status-{danger|success|warning|info|neutral}[-subtle]",
  border: "border-{default|subtle|strong} · border-{brand|control|danger}[-hover] · border-status-{danger|success|warning|info}",
  ring: "use shadow-focus-base / shadow-focus-danger (the Figma Focus/* effect styles)",
};

function* walk(dir) {
  if (!statSync(dir).isDirectory()) return yield dir; // a scope can be a single file
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(tsx?|css)$/.test(name)) yield p;
  }
}

// ─── Unknown token classes ─────────────────────────────────────────────────
// Tailwind silently drops classes it doesn't know, so a misspelt token renders nothing. Every class that
// names a design token must match something in src/styles/generated/theme.css.
const theme = readFileSync(join(ROOT, "src/styles/generated/theme.css"), "utf8");
const themeVars = new Set([...theme.matchAll(/--([a-z0-9-]+):/g)].map((m) => m[1]));
const typeUtils = new Set([...theme.matchAll(/@utility (type-[a-z0-9-]+)/g)].map((m) => m[1]));
const ownUtils = new Set(
  [...theme.matchAll(/@utility ((?:bg|text|border)-[a-z0-9-]+)/g)].map((m) => m[1])
);
// First word after bg-/text-/border- of every colour token, so a misspelt one is caught (bg-fil-brand) while
// Tailwind's own utilities (bg-transparent, text-sm, border-2) are left alone.
const OWN_FAMILIES = [...new Set([...ownUtils].map((u) => u.split("-")[1]))].join("|");
const TOKEN_CLASS = new RegExp(
  "(?<![\\w-])(?:[a-z0-9-]+:|\\[[^\\]]+\\]:)*" +
    // bg-/text-/border- colour tokens are @utility classes named after the token (bg-canvas, text-on-brand,
    // border-control); every other colour utility takes the full token name (outline-border-brand).
    "(?:(?<own>(?:bg|text|border)-(?:" + OWN_FAMILIES + ")(?:-[a-z0-9-]+)?)" +
    "|(?<color>(?:border-[trblxy]|fill|stroke|outline|ring|divide|placeholder|decoration|caret|accent|from|via|to)-(?:bg|text|border|shadow)-[a-z0-9-]+)" +
    "|(?<radius>rounded(?:-[trbl]{1,2})?-(?:control|container)-[a-z]+)" +
    "|(?<space>-?(?:p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|space-[xy]|h|w|size|min-[hw]|max-[hw]|top|bottom|left|right|inset(?:-[xy])?|translate-[xy])-(?:gap|size|forms|control)-[a-z0-9]+)" +
    "|(?<type>type-[a-z0-9-]+)" +
    "|(?<shadow>shadow-(?:elevation|focus|forms|controls)-[a-z0-9-]+))(?:\\/\\d+)?(?![\\w-])",
  "g"
);
function unknownToken(m) {
  const g = m.groups;
  if (g.own) return !ownUtils.has(g.own);
  if (g.color) return !themeVars.has("color-" + g.color.replace(/^(?:border-[trblxy]|fill|stroke|outline|ring|divide|placeholder|decoration|caret|accent|from|via|to)-/, ""));
  if (g.radius) return !themeVars.has("radius-" + g.radius.replace(/^rounded(?:-[trbl]{1,2})?-/, ""));
  if (g.space) return !themeVars.has("spacing-" + g.space.replace(/^-?(?:p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|space-[xy]|h|w|size|min-[hw]|max-[hw]|top|bottom|left|right|inset(?:-[xy])?|translate-[xy])-/, ""));
  if (g.type) return !typeUtils.has(g.type);
  if (g.shadow) return !themeVars.has(g.shadow);
  return false;
}

// Colour names from before the v1 rename (Dynamic/Fill/Primary/Default → bg/fill/brand) no longer exist.
const OLD_COLOR = /(?<![\w-])(?:[a-z0-9-]+:)*(?:bg|text|border(?:-[trblxy])?|fill|stroke|outline|ring|divide|from|via|to)-(?:static|dynamic|semantic|non-semantic)-[a-z0-9-]+/g;
let unknownProblems = 0;
// src/app covers the playground and prototypes, so only add the folders outside it.
for (const scope of ["src/components", "src/app", "src/site"]) {
  for (const file of walk(join(ROOT, scope))) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      for (const m of line.matchAll(OLD_COLOR)) {
        unknownProblems++;
        console.log(`${relative(ROOT, file)}:${i + 1}  old colour name "${m[0]}" — renamed to the v1 names (bg-canvas, text-primary, border-default…); see DESIGN.md`);
      }
      for (const m of line.matchAll(TOKEN_CLASS)) {
        if (/(?:id=["']|#)$/.test(line.slice(0, m.index))) continue; // anchor ids, not classes
        if (!unknownToken(m)) continue;
        unknownProblems++;
        console.log(`${relative(ROOT, file)}:${i + 1}  unknown token class "${m[0]}" — no matching token in src/styles/generated/theme.css`);
      }
    });
  }
}

// ─── Exceptions ──────────────────────────────────────────────────────────────
// A deliberate literal carries `token-lint-ignore: <reason>` on the same line or the line above. The reason says
// why no token fits (20+ characters). A marker that excuses nothing fails as stale, so exceptions can't outlive
// their literal.
const MARKER = /token-lint-ignore(?::\s*(.*?))?\s*(?:\*\/\s*\}?)?$/;
const MIN_REASON = 20;
const fileHits = new Map(); // file → [{ line, text }]
const hit = (file, i, text) => {
  if (!fileHits.has(file)) fileHits.set(file, []);
  fileHits.get(file).push({ line: i, text });
};
const tryWalk = (dir) => {
  try {
    return [...walk(join(ROOT, dir))];
  } catch {
    return []; // folder doesn't exist yet
  }
};

for (const scope of SCOPES) {
  for (const file of tryWalk(scope)) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      // CSS custom-property definitions are where token values live — allowed.
      if (file.endsWith(".css") && /^\s*--[\w-]+\s*:/.test(line)) return;
      for (const m of line.matchAll(RAW_CLASS)) {
        const hint = HINTS[m[1]] ?? "a semantic token";
        hit(file, i, `raw colour "${m[0]}"  →  use ${hint} (DESIGN.md lists every token and its usage)`);
      }
      for (const m of line.matchAll(HEX)) hit(file, i, `hex "${m[0]}"  →  use var(--<token>); pick the token by its usage in DESIGN.md`);
    });
  }
}

for (const scope of STRICT_SCOPES) {
  for (const file of tryWalk(scope).filter((f) => !STRICT_SKIP.test(f))) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      for (const m of line.matchAll(ARBITRARY))
        hit(file, i, `arbitrary value "${m[0]}"  →  use a token class (gap-*, size-*, control-*, forms-*, rounded-*, type-*) from DESIGN.md`);
    });
  }
}

let problems = unknownProblems;
const report = (file, i, text) => {
  problems++;
  console.log(`${relative(ROOT, file)}:${i + 1}  ${text}`);
};
const markerFiles = new Set([...fileHits.keys()]);
for (const scope of new Set([...SCOPES, ...STRICT_SCOPES])) for (const f of tryWalk(scope)) markerFiles.add(f);
for (const file of markerFiles) {
  const lines = readFileSync(file, "utf8").split("\n");
  const markers = new Map(); // line → { reason, used }
  lines.forEach((l, i) => {
    const m = MARKER.exec(l);
    if (m && /token-lint-ignore/.test(l)) markers.set(i, { reason: (m[1] ?? "").trim(), used: false });
  });
  for (const { line, text } of fileHits.get(file) ?? []) {
    const at = markers.has(line) ? line : markers.has(line - 1) ? line - 1 : null;
    if (at === null) {
      report(file, line, `${text}. No token fits? Keep the value and put \`token-lint-ignore: <why no token fits>\` on this line or the line above, and add the missing token to GAPS.md under Tokens.`);
      continue;
    }
    markers.get(at).used = true;
  }
  for (const [i, { reason, used }] of markers) {
    if (!used) report(file, i, "stale exception: token-lint-ignore excuses nothing on this line or the next. Remove the marker.");
    else if (reason.length < MIN_REASON)
      report(file, i, `exception without a reason: write \`token-lint-ignore: <why no token fits>\` (${MIN_REASON}+ characters).`);
  }
}

// ─── Motion limit ────────────────────────────────────────────────────────────
// No transition or one-shot animation takes longer than 150ms (.agents/rules/motion.md, rule 3). There is no
// exception marker. Loops (Spinner, Skeleton) aren't timed by it: they run until the work ends.
const MAX_MS = 150;
const toMs = (n, unit) => Number(n) * (unit === "s" ? 1000 : 1);
const tokensCss = readFileSync(join(ROOT, "src/styles/generated/tokens.css"), "utf8");
// Tokens over the limit can't be used, whatever they are called.
const slowTokens = [...tokensCss.matchAll(/--(duration-[\w-]+):\s*([\d.]+)(ms|s)\b/g)]
  .filter(([, , n, unit]) => toMs(n, unit) > MAX_MS)
  .map((m) => m[1]);
const SLOW_TOKEN = slowTokens.length ? new RegExp(`(?<![\\w])(?:--)?(?:${slowTokens.join("|")})(?![\\w-])`, "g") : null;
const NUMERIC_DURATION = /(?<![\w-])duration-(\d+)(?![\w-])/g;
const TIMED = /(?<![\w-])(?:duration-\[|animate-\[|transition(?:-duration)?:|animation(?:-duration)?:|(?:transition|animation)(?:Duration)?:|--motion-(?:in|out):)[^;\]}]*/g;
const LOOP = /\binfinite\b|animate-(?:spin|pulse|ping|bounce)\b/;
for (const scope of ["src/components", "src/app", "src/site", "src/workbench", "src/styles"]) {
  for (const file of tryWalk(scope)) {
    if (file.includes("/styles/generated/")) continue;
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      const slow = (text) => report(file, i, `"${text}" is longer than ${MAX_MS}ms  →  use duration-base (150ms) to open or move, duration-fast (110ms) for the rest (.agents/rules/motion.md, rule 3)`);
      if (SLOW_TOKEN) for (const m of line.matchAll(SLOW_TOKEN)) slow(m[0]);
      for (const m of line.matchAll(NUMERIC_DURATION)) if (Number(m[1]) > MAX_MS) slow(m[0]);
      if (LOOP.test(line)) return;
      for (const m of line.matchAll(TIMED))
        for (const t of m[0].matchAll(/(?<![a-zA-Z0-9.-])([\d.]+)(ms|s)(?![a-zA-Z0-9])/g)) if (toMs(t[1], t[2]) > MAX_MS) slow(t[0]);
    });
  }
}

// ─── Intent words ────────────────────────────────────────────────────────────
// The canonical intent words are `danger` and `success` (AGENTS.md "Intent words"). Only these components still
// define the older values, until the Figma rename. No other component may introduce them as a prop value.
// Badge.meta.tsx (workbench metadata) has to name Badge's current status values, so it follows Badge.tsx.
const OLD_INTENT_ALLOWED = [
  "src/components/Alert/Alert.tsx",
  "src/components/Toast/Toast.tsx",
  "src/components/Badge/Badge.tsx",
  "src/components/Badge/Badge.meta.tsx",
];
const OLD_INTENT = /["'](error|negative|positive)["']/g;
for (const file of tryWalk("src/components").filter((f) => !/\.stories\.tsx$/.test(f))) {
  if (OLD_INTENT_ALLOWED.includes(relative(ROOT, file))) continue;
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const m of line.matchAll(OLD_INTENT))
      report(file, i, `intent word "${m[1]}"  →  use "${m[1] === "positive" ? "success" : "danger"}". Only Alert, Toast and Badge keep the old words until the Figma rename (AGENTS.md "Intent words").`);
  });
}

// ─── Stand-ins ───────────────────────────────────────────────────────────────
// A minimal stand-in for a missing component is marked `// stand-in: <Name>` and needs a `- <Name>:` line in
// GAPS.md, so every workaround is on the team's list.
const gapsFile = join(ROOT, "GAPS.md");
let gapNames = new Set();
try {
  gapNames = new Set([...readFileSync(gapsFile, "utf8").matchAll(/^- ([^:\n]+):/gm)].map((m) => m[1].trim().toLowerCase()));
} catch {
  // no GAPS.md: every stand-in fails below
}
const STAND_IN = /stand-in:\s*([^—*\n]+?)\s*(?:—|\*\/|$)/;
for (const scope of ["src/app", "src/components"]) {
  for (const file of tryWalk(scope)) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      const m = STAND_IN.exec(line);
      if (m && !gapNames.has(m[1].trim().toLowerCase()))
        report(file, i, `stand-in "${m[1].trim()}" has no line in GAPS.md. Add \`- ${m[1].trim()}: <what it must do> — needed by ${relative(ROOT, file)}\` under Components.`);
    });
  }
}

if (problems) {
  console.log(`\n✗ ${problems} token problem(s): hard-coded values, unknown token classes, exceptions without a reason, old intent words, or animations over ${MAX_MS}ms.`);
  process.exit(1);
}
console.log(
  `✓ No hard-coded colours in ${SCOPES.join(", ")}; no unexcused arbitrary values in ${STRICT_SCOPES.join(", ")} (stories excepted); every exception has a reason; every token class exists; old intent words only in Alert, Toast, Badge; every stand-in is listed in GAPS.md; no animation over ${MAX_MS}ms.`
);
