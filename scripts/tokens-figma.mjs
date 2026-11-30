#!/usr/bin/env node
/**
 * Push workbench token edits to Figma — the tools behind `/figma-push` (.claude/skills/figma-push).
 *
 *   node scripts/tokens-figma.mjs plan           JSON list of unsynced changes, with Figma variable IDs
 *   node scripts/tokens-figma.mjs code           Plugin code for figma_execute (Figma Console MCP) that applies them
 *   node scripts/tokens-figma.mjs mark <file>    Record what Figma accepted: takes figma_execute's JSON result
 *   node scripts/tokens-figma.mjs discard        Put every unsynced token back to Figma's value (then tokens:build)
 *
 * "Unsynced" = `$value` differs from `$extensions.figma-console-mcp.lastSyncedValue[mode]` (see tokens-unsynced.mjs).
 * The plugin code refuses to overwrite a variable whose Figma value has changed since the last export, so a
 * designer's edit in Figma is never silently replaced; those come back as "conflict".
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = new URL("..", import.meta.url).pathname;
const DIR = join(ROOT, "tokens/figma");
const MODE_OF = { light: "Light", dark: "Dark", desktop: "Desktop", mobile: "Mobile", values: "Values" };
const EXT = "figma-console-mcp";

function* leaves(node, path = []) {
  if (node && typeof node === "object" && "$value" in node) return yield [path, node];
  if (node && typeof node === "object")
    for (const [k, v] of Object.entries(node)) if (!k.startsWith("$")) yield* leaves(v, [...path, k]);
}

const isRef = (v) => typeof v === "string" && v.startsWith("{") && v.endsWith("}");
const files = () =>
  readdirSync(DIR)
    .filter((f) => f.endsWith(".tokens.json") && MODE_OF[f.split(".")[1]])
    .map((f) => ({ file: f, mode: MODE_OF[f.split(".")[1]], doc: JSON.parse(readFileSync(join(DIR, f), "utf8")) }));
const write = ({ file, doc }) => writeFileSync(join(DIR, file), JSON.stringify(doc, null, 2) + "\n");

/** "{wds-primitives.Radius.300}" → Figma variable ID, from every exported leaf. */
function variableIds(all) {
  const ids = new Map();
  for (const { doc } of all)
    for (const [path, leaf] of leaves(doc)) {
      const id = leaf.$extensions?.[EXT]?.variableId;
      if (id) ids.set(`{${path.join(".")}}`, id);
    }
  return ids;
}

const asValue = (v, ids) => {
  if (!isRef(v)) return { literal: v };
  const alias = ids.get(v);
  if (!alias) throw new Error(`No Figma variable for ${v}. Re-export from Figma, or point the token at an exported variable.`);
  return { alias, name: v.slice(1, -1).split(".").slice(1).join("/") };
};

export function plan() {
  const all = files();
  const ids = variableIds(all);
  const changes = [];
  for (const { file, mode, doc } of all)
    for (const [path, leaf] of leaves(doc)) {
      const ext = leaf.$extensions?.[EXT];
      const synced = ext?.lastSyncedValue?.[mode];
      if (!synced || !ext.variableId) continue;
      const figma = synced.reference ?? synced.literal;
      if (String(figma) === String(leaf.$value)) continue;
      changes.push({
        token: path.slice(1).join("/"),
        collection: path[0],
        file,
        mode,
        variableId: ext.variableId,
        type: ext.figmaResolvedType,
        from: asValue(figma, ids),
        to: asValue(leaf.$value, ids),
      });
    }
  return changes;
}

/** Self-contained plugin code; returns [{ variableId, mode, token, status, figmaNow? }]. */
function pluginCode(changes) {
  const slim = changes.map(({ token, mode, variableId, type, from, to }) => ({ token, mode, variableId, type, from, to }));
  return `const changes = ${JSON.stringify(slim)};
const hex = (h) => { const s = h.replace("#", ""); const n = (i) => parseInt(s.slice(i, i + 2), 16) / 255;
  return { r: n(0), g: n(2), b: n(4), a: s.length >= 8 ? n(6) : 1 }; };
const toFigma = async (v, type) => {
  if (v.alias) { const t = await figma.variables.getVariableByIdAsync(v.alias); if (!t) throw new Error("alias target missing"); return figma.variables.createVariableAlias(t); }
  return type === "COLOR" && typeof v.literal === "string" ? hex(v.literal) : v.literal;
};
const same = (cur, v, type) => {
  if (cur && typeof cur === "object" && cur.type === "VARIABLE_ALIAS") return !!v.alias && cur.id === v.alias;
  if (v.alias) return false;
  if (type === "COLOR") { const e = hex(v.literal); return ["r","g","b","a"].every((k) => Math.abs((cur[k] ?? 1) - e[k]) < 0.003); }
  return typeof cur === "number" ? Math.abs(cur - Number(v.literal)) < 1e-6 : cur === v.literal;
};
const out = [];
for (const c of changes) {
  const r = { token: c.token, mode: c.mode, variableId: c.variableId };
  try {
    const v = await figma.variables.getVariableByIdAsync(c.variableId);
    if (!v) { out.push({ ...r, status: "missing" }); continue; }
    const col = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
    const m = col.modes.find((x) => x.name === c.mode);
    if (!m) { out.push({ ...r, status: "no-mode" }); continue; }
    const cur = v.valuesByMode[m.modeId];
    if (same(cur, c.to, c.type)) { out.push({ ...r, status: "already" }); continue; }
    if (!same(cur, c.from, c.type)) { out.push({ ...r, status: "conflict", figmaNow: cur }); continue; }
    v.setValueForMode(m.modeId, await toFigma(c.to, c.type));
    out.push({ ...r, status: same(v.valuesByMode[m.modeId], c.to, c.type) ? "pushed" : "failed" });
  } catch (e) { out.push({ ...r, status: "failed", error: String(e && e.message || e) }); }
}
return out;`;
}

/** After a push: lastSyncedValue[mode] = $value for every variable Figma now has, in all files of its collection. */
function mark(resultFile) {
  let results = JSON.parse(readFileSync(resultFile, "utf8"));
  if (!Array.isArray(results)) results = results.result ?? results.results ?? [];
  const ok = new Set(results.filter((r) => r.status === "pushed" || r.status === "already").map((r) => `${r.variableId}|${r.mode}`));
  const all = files();
  const now = new Date().toISOString();
  // The new value for each variable+mode lives in the file of that mode.
  const value = new Map();
  for (const { mode, doc } of all)
    for (const [, leaf] of leaves(doc)) {
      const id = leaf.$extensions?.[EXT]?.variableId;
      if (id && ok.has(`${id}|${mode}`)) value.set(`${id}|${mode}`, leaf.$value);
    }
  let n = 0;
  for (const f of all) {
    let changed = false;
    for (const [, leaf] of leaves(f.doc)) {
      const ext = leaf.$extensions?.[EXT];
      if (!ext?.variableId) continue;
      for (const mode of Object.keys(ext.lastSyncedValue ?? {})) {
        const key = `${ext.variableId}|${mode}`;
        if (!value.has(key)) continue;
        const v = value.get(key);
        ext.lastSyncedValue[mode] = isRef(v) ? { reference: v } : { literal: v };
        ext.lastSyncedAt = now;
        changed = true;
        if (mode === f.mode) n++;
      }
    }
    if (changed) write(f);
  }
  const skipped = results.filter((r) => !ok.has(`${r.variableId}|${r.mode}`));
  console.log(`✓ Marked ${n} token value${n === 1 ? "" : "s"} as in Figma.`);
  for (const r of skipped) console.log(`  ✗ ${r.token} (${r.mode}): ${r.status}${r.error ? ` — ${r.error}` : ""}`);
  return skipped.length ? 1 : 0;
}

/** Undo workbench token edits: $value = Figma's value, then rebuild. */
function discard() {
  let n = 0;
  for (const f of files()) {
    let changed = false;
    for (const [, leaf] of leaves(f.doc)) {
      const synced = leaf.$extensions?.[EXT]?.lastSyncedValue?.[f.mode];
      if (!synced) continue;
      const figma = synced.reference ?? synced.literal;
      if (String(figma) !== String(leaf.$value)) {
        leaf.$value = figma;
        changed = true;
        n++;
      }
    }
    if (changed) write(f);
  }
  if (n) execFileSync(process.execPath, [join(ROOT, "scripts/build-tokens.mjs")], { cwd: ROOT, stdio: "inherit" });
  console.log(`✓ Discarded ${n} token change${n === 1 ? "" : "s"}; tokens/figma matches Figma.`);
  return 0;
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === "plan") console.log(JSON.stringify(plan(), null, 2));
else if (cmd === "code") {
  const changes = plan();
  if (!changes.length) {
    console.error("✓ Nothing to push: every token in tokens/figma matches Figma.");
    process.exit(0);
  }
  console.log(pluginCode(changes));
} else if (cmd === "mark") {
  if (!arg) {
    console.error("Pass the file with figma_execute's JSON result: node scripts/tokens-figma.mjs mark result.json");
    process.exit(2);
  }
  process.exit(mark(arg));
} else if (cmd === "discard") process.exit(discard());
else {
  console.error("Usage: node scripts/tokens-figma.mjs plan | code | mark <result.json> | discard");
  process.exit(2);
}
