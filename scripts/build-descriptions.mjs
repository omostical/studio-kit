#!/usr/bin/env node
// Builds Figma component descriptions (markdown) for StudioKIT 2.0.
//
//   docs/figma-descriptions/components.json      hand-written prose per component set (by node id)
//   docs/figma-descriptions/figma-properties.json  property definitions exported from Figma
//   → docs/figma-descriptions/<slug>.md            one file per component; written to Figma as-is
//
// Button and Input keep their hand-written button.md / input.md and are skipped here.
//
// Each entry's `status` (stable · beta · planned) and `code` path go into index.json and onto the first line of
// its description, so agents and designers see whether a component exists in code. Keys starting with `code:`
// have no Figma component of their own: those with a `summary` still get a description file, and Button and Input
// point at their hand-written one. How to write the text: .agents/rules/writing.md.
//
// `--check` (npm run descriptions:check, run in CI) writes nothing and fails when a generated file differs from
// what components.json and figma-properties.json produce.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = "docs/figma-descriptions";
const CHECK = process.argv.includes("--check");
const stale = [];
function output(file, text) {
  const path = join(dir, file);
  if (!CHECK) return writeFileSync(path, text);
  if (!existsSync(path) || readFileSync(path, "utf8") !== text) stale.push(path);
}
const prose = JSON.parse(readFileSync(join(dir, "components.json"), "utf8"));
const props = JSON.parse(readFileSync(join(dir, "figma-properties.json"), "utf8"));

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const clean = (k) => k.split("#")[0].trim();

function propertySection(defs) {
  const variants = [], toggles = [], texts = [], swaps = [];
  for (const [key, d] of Object.entries(defs)) {
    const name = clean(key);
    if (d.type === "VARIANT") variants.push(`- **${name}** — ${d.options.map((o) => `\`${o}\``).join(" · ")}`);
    else if (d.type === "BOOLEAN") toggles.push(name);
    else if (d.type === "TEXT") texts.push(name);
    else if (d.type === "INSTANCE_SWAP") swaps.push(name);
  }
  const out = [];
  if (variants.length) out.push(...variants);
  if (toggles.length) out.push(`- **Show/hide** — ${toggles.join(", ")}`);
  if (texts.length) out.push(`- **Text** — ${texts.join(", ")}`);
  if (swaps.length) out.push(`- **Swappable** — ${swaps.join(", ")}`);
  return out;
}

const STATUSES = ["stable", "beta", "planned"];
const codeName = (p) => p.code?.split("/").pop()?.replace(/\.tsx$/, "");
function statusLine(p) {
  if (p.status === "planned") return "**Status: planned** — Figma only; there is no code component yet.";
  const where = p.via ? `covered by ${p.via}` : `in code as \`${codeName(p)}\``;
  return `**Status: ${p.status}** — ${where}.`;
}

const index = [];
const problems = [];
for (const [id, p] of Object.entries(prose)) {
  if (id.startsWith("_")) continue;
  if (!STATUSES.includes(p.status)) problems.push(`${p.name}: status "${p.status}" is not one of ${STATUSES.join(", ")}`);
  if (p.status !== "planned" && !p.code) problems.push(`${p.name}: status ${p.status} needs a code path`);
  const entry = { id, name: p.name, status: p.status, ...(p.code && { code: p.code }), ...(p.via && { via: p.via }) };
  const codeOnly = id.startsWith("code:");
  if (codeOnly && !p.summary) { index.push({ ...entry, ...(p.file && { file: p.file }) }); continue; }
  const defs = codeOnly ? {} : props[id];
  if (!defs) { console.warn(`no properties for ${p.name} (${id}) — skipped`); continue; }
  const parts = [statusLine(p), p.summary];
  const list = (title, items) => items?.length && parts.push("---", `**${title}**`, ...items.map((t) => `- ${t}`));
  list("When to use", p.when);
  list("Use something else", p.instead);
  const prop = propertySection(defs);
  if (prop.length) parts.push("---", "**Properties**", ...prop);
  list("Guidelines", p.usage);
  if (p.sample || p.codeNotes) {
    parts.push("---", "**In code**");
    if (p.sample) parts.push(["```tsx", ...p.sample, "```"].join("\n"));
    parts.push(...(p.codeNotes ?? []).map((n) => `- ${n}`));
  }
  list("Accessibility", p.a11y);
  const md = parts.join("\n\n").replace(/\n\n- /g, "\n- ").replace(/(\*\*[A-Za-z ]+\*\*)\n- /g, "$1\n- ");
  const file = `${slug(p.name)}.md`;
  if (index.some((e) => e.file === file)) { problems.push(`${p.name}: ${file} is already used by another entry`); continue; }
  output(file, md + "\n");
  index.push({ ...entry, file });
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
output("index.json", JSON.stringify(index, null, 2) + "\n");
if (CHECK) {
  if (stale.length) {
    console.error(`${stale.join("\n")}\n\n✗ ${stale.length} generated description file(s) are out of date. Edit docs/figma-descriptions/components.json (never the .md), run \`npm run descriptions:build\` and commit the result.`);
    process.exit(1);
  }
  console.log(`✓ docs/figma-descriptions is current: ${index.length} components in index.json.`);
  process.exit(0);
}
console.log(`wrote ${index.filter((e) => !e.id.startsWith("code:")).length} descriptions; index.json lists ${index.length} components`);
