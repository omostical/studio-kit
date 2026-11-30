import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Reads the exported Figma tokens (tokens/figma/*.tokens.json) for the workbench: which primitive each
 * semantic token points at, per mode, plus which components use each token. Server-side only; the
 * workbench fetches it from /workbench/api/tokens.
 */

const ROOT = process.cwd();

/** Same naming as scripts/build-tokens.mjs, so CSS variable names line up. */
const slug = (segments: string[]) =>
  segments.join("-").toLowerCase().replace(/%/g, "pct").replace(/[ ,.]+/g, "-").replace(/[()]/g, "").replace(/-+/g, "-");

export interface Primitive {
  /** Figma path without the collection, e.g. "Radius/200", "Colors/Light/Brand/600". */
  path: string;
  cssVar: string;
  /** Path without the last segment, e.g. "Radius", "Colors/Light/Brand". */
  family: string;
  value: string | number;
}

export interface ModeValue {
  /** CSS variable of the primitive it points at, when it is an alias. */
  ref?: string;
  /** Raw value, when it isn't. */
  literal?: string | number;
}

export interface SemanticToken {
  path: string;
  cssVar: string;
  collection: "wds-color-tokens" | "wds-measurements";
  kind: "color" | "dimension";
  modes: Record<string, ModeValue>;
  /** Components whose code uses this token. */
  usedBy: string[];
}

/** A token whose value in tokens/figma differs from what Figma last exported: edited here, not yet in Figma. */
export interface Unsynced {
  path: string;
  cssVar: string;
  mode: string;
  /** Value in the file now and the one Figma has, as written ("{wds-primitives.Radius.300}", 40). */
  current: string;
  figma: string;
}

export interface TokenIndex {
  primitives: Primitive[];
  tokens: Record<string, SemanticToken>;
  unsynced: Unsynced[];
}

type Synced = { reference?: string; literal?: unknown };
type Leaf = {
  $value: unknown;
  $type?: string;
  $extensions?: { "figma-console-mcp"?: { lastSyncedValue?: Record<string, Synced> } };
};

function* leaves(node: unknown, path: string[] = []): Generator<[string[], Leaf]> {
  if (node && typeof node === "object" && "$value" in node) {
    yield [path, node as Leaf];
    return;
  }
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) if (!k.startsWith("$")) yield* leaves(v, [...path, k]);
  }
}

const readJson = (file: string) => JSON.parse(readFileSync(join(ROOT, "tokens/figma", file), "utf8"));

/** "{wds-primitives.Colors.Light.Brand.600}" → "--colors-light-brand-600" */
function refToVar(ref: string) {
  const inner = ref.slice(1, -1).split(".");
  return "--" + slug(inner.slice(1));
}

function modeValue(v: unknown): ModeValue {
  return typeof v === "string" && v.startsWith("{") ? { ref: refToVar(v) } : { literal: v as string | number };
}

// ── Usage: which components use which token ──────────────────────────────────
const COLOR_PREFIX = "(?:bg|text|border(?:-[trblxy])?|fill|stroke|outline|ring|divide|placeholder|decoration|caret|accent)";
const RADIUS_PREFIX = "rounded(?:-[trbl]{1,2})?";
const SPACE_PREFIX =
  "-?(?:p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|space-[xy]|h|w|size|min-[hw]|max-[hw]|top|bottom|left|right|inset(?:-[xy])?|translate-[xy])";
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Tailwind theme key → the token it reads, from the generated theme.css. */
function themeMappings() {
  const theme = readFileSync(join(ROOT, "src/styles/generated/theme.css"), "utf8");
  const byVar = new Map<string, RegExp[]>();
  for (const m of theme.matchAll(/--(color|radius|spacing)-([a-z0-9-]+):\s*var\((--[a-z0-9-]+)\)/g)) {
    const [, ns, suffix, cssVar] = m;
    const prefix = ns === "color" ? COLOR_PREFIX : ns === "radius" ? RADIUS_PREFIX : SPACE_PREFIX;
    const re = new RegExp(`(?:^|[\\s"'\`:])${prefix}-${escape(suffix)}(?![\\w-])`);
    byVar.set(cssVar, [...(byVar.get(cssVar) ?? []), re]);
  }
  return byVar;
}

/** Each component's source, plus the shared files it imports (e.g. _shared/controlColors). */
function componentSources() {
  const dir = join(ROOT, "src/components");
  const shared = join(dir, "_shared");
  const sharedFiles = Object.fromEntries(
    readdirSync(shared).map((f) => [f.replace(/\.tsx?$/, ""), readFileSync(join(shared, f), "utf8")])
  );
  const out: Record<string, string> = {};
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (!name.isDirectory() || name.name.startsWith("_")) continue;
    const files = readdirSync(join(dir, name.name)).filter((f) => /\.tsx?$/.test(f) && !/\.(stories|meta)\.tsx?$/.test(f));
    let text = files.map((f) => readFileSync(join(dir, name.name, f), "utf8")).join("\n");
    for (const m of text.matchAll(/_shared\/([A-Za-z]+)/g)) text += "\n" + (sharedFiles[m[1]] ?? "");
    out[name.name] = text;
  }
  return out;
}

export function loadTokenIndex(): TokenIndex {
  const primitives: Primitive[] = [];
  for (const [path, leaf] of leaves(readJson("wds-primitives.values.tokens.json"))) {
    const p = path.slice(1);
    primitives.push({ path: p.join("/"), cssVar: "--" + slug(p), family: p.slice(0, -1).join("/"), value: leaf.$value as string | number });
  }

  const tokens: Record<string, SemanticToken> = {};
  const unsynced: Unsynced[] = [];
  const add = (collection: SemanticToken["collection"], kind: SemanticToken["kind"], file: string, mode: string) => {
    for (const [path, leaf] of leaves(readJson(file))) {
      const p = path.slice(1);
      if (leaf.$type === "string") continue;
      const cssVar = "--" + slug(p);
      tokens[cssVar] ??= { path: p.join("/"), cssVar, collection, kind, modes: {}, usedBy: [] };
      tokens[cssVar].modes[mode] = modeValue(leaf.$value);
      const synced = leaf.$extensions?.["figma-console-mcp"]?.lastSyncedValue?.[mode];
      const figma = synced ? String(synced.reference ?? synced.literal) : undefined;
      if (figma !== undefined && figma !== String(leaf.$value)) {
        unsynced.push({ path: p.join("/"), cssVar, mode, current: String(leaf.$value), figma });
      }
    }
  };
  add("wds-color-tokens", "color", "wds-color-tokens.light.tokens.json", "Light");
  add("wds-color-tokens", "color", "wds-color-tokens.dark.tokens.json", "Dark");
  add("wds-measurements", "dimension", "wds-measurements.desktop.tokens.json", "Desktop");
  add("wds-measurements", "dimension", "wds-measurements.mobile.tokens.json", "Mobile");

  const mappings = themeMappings();
  const sources = componentSources();
  for (const token of Object.values(tokens)) {
    const patterns = [...(mappings.get(token.cssVar) ?? []), new RegExp(`var\\(${escape(token.cssVar)}\\)`)];
    token.usedBy = Object.entries(sources)
      .filter(([, text]) => patterns.some((re) => re.test(text)))
      .map(([name]) => name);
  }

  return { primitives, tokens, unsynced };
}
