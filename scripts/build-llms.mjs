#!/usr/bin/env node
/**
 * Writes the docs that assistants outside this repository read (llmstxt.org):
 *   public/llms.txt          an index: rules, then one line per component with a link to its page
 *   public/llms-full.txt     everything in one file: rules, every component page, then DESIGN.md
 *   public/llms/<slug>.md    one page per component: when to use it, its parts and every prop (from the code)
 *   public/llms/design.md    DESIGN.md, every token
 * The docs site's "Copy prompt" buttons read the same pages.
 *
 * Sources: docs/figma-descriptions (usage, from Figma), the JSDoc and prop types in src/components (props),
 * the components table in AGENTS.md (one-line summary). Generated on every build (prebuild/predev), not committed.
 *   node scripts/build-llms.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { withCustomConfig } from "react-docgen-typescript";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "public");
const SITE = "https://canter-ui.vercel.app";
const PACKAGE = "@omostical/studio-kit";
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

// ── Components: one entry per folder in src/components ─────────────────────────────────────────────────────────
// Main entries first (`code:` ones describe a whole component), so its Figma parts come after it.
const catalog = JSON.parse(read("docs/figma-descriptions/index.json")).sort((a, b) => b.id.startsWith("code:") - a.id.startsWith("code:"));
const folders = fs
  .readdirSync(path.join(ROOT, "src/components"))
  .filter((n) => !n.startsWith("_") && fs.statSync(path.join(ROOT, "src/components", n)).isDirectory())
  .sort();

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

// AGENTS.md component table: | `Name` + parts | Use it for | Key props |
const agentsRows = new Map();
for (const line of read("AGENTS.md").split("\n")) {
  const m = line.match(/^\| `(\w+)`[^|]*\| ([^|]+) \| ([^|]+) \|$/);
  if (m) agentsRows.set(m[1], { use: m[2].trim(), keyProps: m[3].trim() });
}

// Exported (runtime) names from each folder's index.ts, following `export * from "./File"`.
function namesIn(file, seen = new Set()) {
  if (seen.has(file) || !fs.existsSync(path.join(ROOT, file))) return [];
  seen.add(file);
  const src = read(file);
  const names = [];
  for (const m of src.matchAll(/export\s+(type\s+)?\{([^}]+)\}(?:\s+from\s+"([^"]+)")?/g)) {
    if (m[1]) continue;
    for (const part of m[2].split(",")) {
      const t = part.trim();
      if (!t || t.startsWith("type ")) continue;
      names.push(t.split(/\s+as\s+/).pop());
    }
  }
  for (const m of src.matchAll(/export\s+(?:const|function|class)\s+(\w+)/g)) names.push(m[1]);
  for (const m of src.matchAll(/export\s+\*\s+from\s+"([^"]+)"/g)) {
    const target = path.posix.join(path.posix.dirname(file), m[1]);
    names.push(...namesIn(`${target}.tsx`, seen), ...namesIn(`${target}.ts`, seen));
  }
  return [...new Set(names)];
}
const exportsOf = (folder) => namesIn(`src/components/${folder}/index.ts`);

// The first block comment in the component file: what it is, when there's no Figma description.
function headerComment(folder) {
  const file = `src/components/${folder}/${folder}.tsx`;
  if (!fs.existsSync(path.join(ROOT, file))) return "";
  const m = read(file).match(/\/\*\*([\s\S]*?)\*\//);
  if (!m) return "";
  return m[1]
    .split("\n")
    .map((l) => l.replace(/^\s*\* ?/, ""))
    .join("\n")
    .trim();
}

// Props from the code: every prop the component declares, with its JSDoc. Props inherited from React/DOM types are
// left out (they are the usual HTML attributes).
const parser = withCustomConfig(path.join(ROOT, "tsconfig.json"), {
  savePropValueAsString: true,
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  propFilter: (prop) => !prop.declarations?.every((d) => d.fileName.includes("node_modules")),
});
const files = folders
  .map((f) => path.join(ROOT, `src/components/${f}/${f}.tsx`))
  .filter((f) => fs.existsSync(f));
const docs = parser.parse(files);

const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ").trim();
function propsTable(doc) {
  const props = Object.values(doc.props).sort((a, b) => Number(b.required) - Number(a.required));
  if (!props.length) return "";
  const rows = props.map((p) => {
    const literal = p.type?.name === "enum" && Array.isArray(p.type.value) ? p.type.value.map((v) => v.value).join(" | ") : null;
    const type = literal && literal.length < 160 ? literal : p.type?.raw && p.type.raw.length < 140 ? p.type.raw : p.type?.name;
    const def = p.defaultValue?.value != null ? `\`${cell(p.defaultValue.value)}\`` : "";
    return `| \`${p.name}\`${p.required ? " (required)" : ""} | \`${cell(type)}\` | ${def} | ${cell(p.description)} |`;
  });
  return [`### ${doc.displayName}`, "", "| Prop | Type | Default | Description |", "|---|---|---|---|", ...rows].join("\n");
}

function statusOf(folder) {
  const entries = catalog.filter((c) => c.code === `src/components/${folder}`);
  if (entries.some((e) => e.status === "stable")) return "stable";
  return entries.length ? entries[0].status : "beta";
}

const pages = folders.map((folder) => {
  const slug = kebab(folder);
  const entries = catalog.filter((c) => c.code === `src/components/${folder}` && c.file);
  const title = catalog.find((c) => c.code === `src/components/${folder}`)?.name ?? folder;
  const status = statusOf(folder);
  const names = exportsOf(folder);
  const row = agentsRows.get(folder);
  const usage = entries.length
    ? entries
        .map((e) => {
          const md = read(`docs/figma-descriptions/${e.file}`).replace(/^\*\*Status:[^\n]*\n+/, "");
          return entries.length > 1 ? `### ${e.name}\n\n${md.trim()}` : md.trim();
        })
        .join("\n\n")
    : headerComment(folder);
  const own = docs.filter((d) => names.includes(d.displayName) && Object.keys(d.props).length);
  const body = [
    `# ${title} (\`${folder}\`)`,
    "",
    `Status: **${status}**${status === "beta" ? " (in code; the API may still change, so use only the props below)" : ""}.`,
    row ? `\nUse it for: ${row.use}` : "",
    "",
    "```tsx",
    `import { ${names.filter((n) => /^[A-Z]|^use[A-Z]/.test(n)).join(", ")} } from "${PACKAGE}";`,
    "```",
    "",
    "## Usage",
    "",
    usage,
    "",
    own.length ? "## Props\n\n" + own.map(propsTable).join("\n\n") : "",
    "",
    `Live examples: ${SITE}/components/${slug}`,
    "",
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n");
  return { folder, slug, title, status, row, body };
});

// ── Rules for assistants working in a project that installed the package ───────────────────────────────────────
const RULES = `## Rules

- Install: \`curl -fsSL ${SITE}/install | sh\` in the project (React 19 and Tailwind CSS v4). It adds \`${PACKAGE}\`, its CSS and these rules to AGENTS.md.
- Build UI only from \`${PACKAGE}\` (components) and \`${PACKAGE}/icons\` (icons). Don't hand-build a button, input, badge, tag, card, tabs, modal, tooltip, toast or table, and don't import another icon package.
- Every colour, spacing, radius, type style and shadow comes from a token class (\`bg-canvas\`, \`text-primary\`, \`p-gap-9\`, \`rounded-control-lg\`, \`type-body-medium\`). No hex codes, no \`rgb()\`, no Tailwind palette classes (\`bg-blue-500\`). The tokens and when to use each: ${SITE}/llms/design.md
- Dark mode: \`data-theme="dark"\` on a parent element.
- Props mirror Figma: Variant → \`variant\`, Style → \`appearance\`, Size → \`size\` (\`xsmall | small | medium | large\`). Use only the props a component's page lists.
- Accessibility: every field has a \`label\`; icon-only buttons have \`aria-label\`; error messages say how to fix the problem; one Primary button per section; status is never shown by colour alone; headings go h1 → h2 → h3.
- Status words: \`danger\` and \`success\`, except the older values on Alert (\`error\`), Toast (\`error\`, \`positive\`) and Badge (\`negative\`, \`positive\`).
- Status of each component: \`stable\` (the default answer) or \`beta\` (in code, API may still change). When the kit has no component for something, say so instead of building a lookalike.`;

const header = `# Canter

> The AI-ready design system for data-heavy apps: components, icons and design tokens (light and dark), for React 19 and Tailwind CSS v4. Package: \`${PACKAGE}\`.`;

// llms.txt
const index = [
  header,
  "",
  RULES,
  "",
  "## Components",
  "",
  ...pages.map(
    (p) => `- [${p.title}](${SITE}/llms/${p.slug}.md): ${p.row ? p.row.use : p.title}${p.status === "beta" ? " (beta)" : ""}`
  ),
  "",
  "## Docs",
  "",
  `- [Design tokens](${SITE}/llms/design.md): every colour, spacing, size, radius, shadow and type token, its light and dark value, and when to use it`,
  `- [Everything in one file](${SITE}/llms-full.txt): these rules, every component page and the tokens`,
  `- [Components with live examples](${SITE}/library)`,
  "",
].join("\n");

const design = read("DESIGN.md");
const full = [header, "", RULES, "", ...pages.map((p) => p.body), design].join("\n\n");

fs.mkdirSync(path.join(OUT, "llms"), { recursive: true });
for (const f of fs.readdirSync(path.join(OUT, "llms"))) fs.rmSync(path.join(OUT, "llms", f));
fs.writeFileSync(path.join(OUT, "llms.txt"), index);
fs.writeFileSync(path.join(OUT, "llms-full.txt"), full);
fs.writeFileSync(path.join(OUT, "llms", "design.md"), design);
for (const p of pages) fs.writeFileSync(path.join(OUT, "llms", `${p.slug}.md`), p.body);
console.log(`llms: ${pages.length} component pages, llms.txt and llms-full.txt (${Math.round(full.length / 1024)} KB) in public/`);
