#!/usr/bin/env node
/**
 * Token changes not yet in Figma — `npm run tokens:unsynced`
 *
 * The workbench (/workbench) saves token edits straight into tokens/figma/*.tokens.json. Each token there also
 * records the value Figma last exported (`$extensions.figma-console-mcp.lastSyncedValue`), so a token whose
 * `$value` differs from it was edited here and isn't in Figma yet.
 *
 * Run this before re-exporting from Figma: the export replaces these files and would drop the edits.
 * Push them to Figma first (or discard them). Exits 1 when there are unsynced changes, for scripts and CI.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const DIR = new URL("../tokens/figma/", import.meta.url).pathname;
const MODE_OF = { light: "Light", dark: "Dark", desktop: "Desktop", mobile: "Mobile" };

function* leaves(node, path = []) {
  if (node && typeof node === "object" && "$value" in node) return yield [path, node];
  if (node && typeof node === "object")
    for (const [k, v] of Object.entries(node)) if (!k.startsWith("$")) yield* leaves(v, [...path, k]);
}

const rows = [];
for (const file of readdirSync(DIR).filter((f) => f.endsWith(".tokens.json"))) {
  const mode = MODE_OF[file.split(".")[1]];
  if (!mode) continue;
  const doc = JSON.parse(readFileSync(join(DIR, file), "utf8"));
  for (const [path, leaf] of leaves(doc)) {
    const synced = leaf.$extensions?.["figma-console-mcp"]?.lastSyncedValue?.[mode];
    if (!synced) continue;
    const figma = String(synced.reference ?? synced.literal);
    if (figma !== String(leaf.$value)) rows.push({ token: path.slice(1).join("/"), mode, figma, now: String(leaf.$value), file });
  }
}

if (rows.length === 0) {
  console.log("✓ Every token in tokens/figma matches Figma.");
  process.exit(0);
}
console.log(`${rows.length} token change${rows.length === 1 ? "" : "s"} not yet in Figma:\n`);
for (const r of rows) console.log(`  ${r.token} (${r.mode})\n    Figma: ${r.figma}\n    Here:  ${r.now}   [${r.file}]`);
console.log("\nPush these to Figma (or discard them) before re-exporting: the export replaces tokens/figma.");
process.exit(1);
