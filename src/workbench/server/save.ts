import "server-only";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readSizeMap } from "./components";
import { loadTokenIndex } from "./tokens";

/**
 * Save-to-code for the workbench. Builds the new file contents for a set of edits, returns a diff of each,
 * and (when not a dry run) writes them and rebuilds the generated token files.
 * File paths are decided here, never taken from the request.
 */

const ROOT = process.cwd();

export interface SaveRequest {
  dryRun: boolean;
  component?: { id: string; sizes: Record<string, string> };
  tokens?: { cssVar: string; mode: string; primitive: string }[];
}

export interface DiffLine {
  kind: "context" | "add" | "remove" | "gap";
  text: string;
  /** 1-based line number in the new file (old file for removals). */
  line?: number;
}

export interface FileChange {
  path: string;
  kind: "component" | "tokens";
  /** One line per change, in words ("medium: rounded-control-lg → rounded-control-full"). */
  summary: string[];
  diff: DiffLine[];
}

export interface SaveResult {
  files: FileChange[];
  /** Files `npm run tokens:build` regenerates when tokens change. */
  generated: string[];
  written: boolean;
  buildOutput?: string;
}

const GENERATED = ["src/styles/generated/tokens.css", "src/styles/generated/theme.css", "src/tokens/generated.ts"];

const MODE_FILES: Record<string, string> = {
  Light: "tokens/figma/wds-color-tokens.light.tokens.json",
  Dark: "tokens/figma/wds-color-tokens.dark.tokens.json",
  Desktop: "tokens/figma/wds-measurements.desktop.tokens.json",
  Mobile: "tokens/figma/wds-measurements.mobile.tokens.json",
};

/** Only characters a Tailwind token class list needs (`=` for attribute variants such as `data-[variant=pill]:`). */
const SAFE_CLASSES = /^[a-z0-9\-:[\]&_= ]+$/;

/** Line diff with 2 lines of context. Edits here replace values in place, so line counts usually match. */
export function diffLines(before: string, after: string, context = 2): DiffLine[] {
  const a = before.split("\n");
  const b = after.split("\n");
  const out: DiffLine[] = [];

  if (a.length !== b.length) {
    // Fallback: one hunk between the common prefix and suffix.
    let start = 0;
    while (start < a.length && start < b.length && a[start] === b[start]) start++;
    let endA = a.length - 1;
    let endB = b.length - 1;
    while (endA >= start && endB >= start && a[endA] === b[endB]) {
      endA--;
      endB--;
    }
    for (let i = Math.max(0, start - context); i < start; i++) out.push({ kind: "context", text: a[i], line: i + 1 });
    for (let i = start; i <= endA; i++) out.push({ kind: "remove", text: a[i], line: i + 1 });
    for (let i = start; i <= endB; i++) out.push({ kind: "add", text: b[i], line: i + 1 });
    for (let i = endB + 1; i <= Math.min(b.length - 1, endB + context); i++) out.push({ kind: "context", text: b[i], line: i + 1 });
    return out;
  }

  const changed = a.map((line, i) => line !== b[i]);
  const show = changed.map((_, i) => changed.slice(Math.max(0, i - context), i + context + 1).some(Boolean));
  let last = -1;
  for (let i = 0; i < a.length; i++) {
    if (!show[i]) continue;
    if (last !== -1 && i > last + 1) out.push({ kind: "gap", text: "…" });
    if (changed[i]) {
      out.push({ kind: "remove", text: a[i], line: i + 1 });
      out.push({ kind: "add", text: b[i], line: i + 1 });
    } else {
      out.push({ kind: "context", text: a[i], line: i + 1 });
    }
    last = i;
  }
  return out;
}

function componentChange(req: NonNullable<SaveRequest["component"]>) {
  const { file, text, sizes } = readSizeMap(req.id);
  const edits = Object.entries(req.sizes).map(([size, value]) => {
    const lit = sizes.find((s) => s.size === size);
    if (!lit) throw new Error(`${file} has no "${size}" size`);
    const clean = value.trim().replace(/\s+/g, " ");
    if (!SAFE_CLASSES.test(clean)) throw new Error(`The classes for "${size}" contain characters that aren't allowed`);
    return { ...lit, next: JSON.stringify(clean) };
  });
  let next = text;
  for (const e of [...edits].sort((x, y) => y.start - x.start)) next = next.slice(0, e.start) + e.next + next.slice(e.end);
  const summary = edits.flatMap((e) => {
    const was = e.value.split(/\s+/);
    const now = JSON.parse(e.next).split(/\s+/) as string[];
    const removed = was.filter((c) => !now.includes(c));
    const added = now.filter((c) => !was.includes(c));
    return removed.length || added.length ? [`${e.size}: ${removed.join(" ") || "—"} → ${added.join(" ") || "—"}`] : [];
  });
  return { path: file, before: text, after: next, summary };
}

function tokenChanges(edits: NonNullable<SaveRequest["tokens"]>) {
  const index = loadTokenIndex();
  const byFile = new Map<string, { doc: Record<string, unknown>; before: string; summary: string[] }>();
  const short = (cssVar?: string) => index.primitives.find((p) => p.cssVar === cssVar)?.path.replace(/^Colors\/(Light|Dark)\//, "") ?? "raw value";

  for (const edit of edits) {
    const token = index.tokens[edit.cssVar];
    if (!token) throw new Error(`Unknown token ${edit.cssVar}`);
    if (!(edit.mode in token.modes)) throw new Error(`${token.path} has no ${edit.mode} mode`);
    const prim = index.primitives.find((p) => p.cssVar === edit.primitive);
    if (!prim) throw new Error(`Unknown primitive ${edit.primitive}`);
    const file = MODE_FILES[edit.mode];
    if (!file) throw new Error(`Unknown mode ${edit.mode}`);

    if (!byFile.has(file)) {
      const before = readFileSync(join(ROOT, file), "utf8");
      byFile.set(file, { doc: JSON.parse(before), before, summary: [] });
    }
    const { doc, summary } = byFile.get(file)!;
    summary.push(`${token.path} (${edit.mode}): ${short(token.modes[edit.mode].ref)} → ${short(prim.cssVar)}`);
    let node = doc[token.collection] as Record<string, unknown>;
    for (const seg of token.path.split("/")) node = node?.[seg] as Record<string, unknown>;
    if (!node || !("$value" in node)) throw new Error(`Couldn't find ${token.path} in ${file}`);
    node.$value = `{wds-primitives.${prim.path.split("/").join(".")}}`;
  }

  return [...byFile.entries()].map(([path, { doc, before, summary }]) => ({
    path,
    before,
    summary,
    after: JSON.stringify(doc, null, 2) + "\n",
  }));
}

export function save(req: SaveRequest): SaveResult {
  const changes = [
    ...(req.component && Object.keys(req.component.sizes).length ? [{ ...componentChange(req.component), kind: "component" as const }] : []),
    ...(req.tokens?.length ? tokenChanges(req.tokens).map((c) => ({ ...c, kind: "tokens" as const })) : []),
  ].filter((c) => c.before !== c.after);

  const files = changes.map((c) => ({ path: c.path, kind: c.kind, summary: c.summary, diff: diffLines(c.before, c.after) }));
  const tokensChanged = changes.some((c) => c.kind === "tokens");
  const result: SaveResult = { files, generated: tokensChanged ? GENERATED : [], written: false };
  if (req.dryRun || changes.length === 0) return result;

  for (const c of changes) writeFileSync(join(ROOT, c.path), c.after);
  if (tokensChanged) {
    result.buildOutput = execFileSync(process.execPath, ["scripts/build-tokens.mjs"], { cwd: ROOT, encoding: "utf8", timeout: 60_000 });
  }
  result.written = true;
  return result;
}
