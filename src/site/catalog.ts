import fs from "node:fs";
import path from "node:path";
import { componentGroups, type DocItem } from "./nav";

/*
 * What the docs site knows about each component, read at build time from the repository: its status
 * (docs/figma-descriptions/index.json), its one-line purpose (the components table in AGENTS.md) and its full page
 * (public/llms/<slug>.md, written by scripts/build-llms.mjs before dev and build).
 */

const ROOT = process.cwd();
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf8");

/** Components with a full workbench-style page (canvas with Properties, States and Anatomy). The rest get a docs page. */
export const CANVAS_PAGES = new Set(["button"]);

export interface SiteComponent extends DocItem {
  group: string;
  status: "stable" | "beta";
  /** One line: what it's for. */
  summary: string;
  /** The `src/components` folder name, e.g. "ComboBox". */
  code: string;
}

const pascal = (slug: string) => slug.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());

export function siteComponents(): SiteComponent[] {
  const catalog = JSON.parse(read("docs/figma-descriptions/index.json")) as { code?: string; status: string; file?: string }[];
  // The first sentence of the Figma description, after its status line ("Buttons trigger an action: …").
  const lead = (file?: string) => {
    const f = file && path.join(ROOT, "docs/figma-descriptions", file);
    if (!f || !fs.existsSync(f)) return "";
    const para = fs.readFileSync(f, "utf8").split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !p.startsWith("**Status"));
    if (!para || para.startsWith("**") || para.startsWith("-") || para.startsWith("#")) return "";
    const sentence = para.replace(/\*\*/g, "").replace(/`/g, "").match(/^.*?[.!?](\s|$)/);
    return (sentence ? sentence[0] : para).trim();
  };
  const rows = new Map<string, string>();
  for (const line of read("AGENTS.md").split("\n")) {
    const m = line.match(/^\| `(\w+)`[^|]*\| ([^|]+) \|/);
    if (m) rows.set(m[1], m[2].trim());
  }
  return componentGroups.flatMap((g) =>
    g.items.map((item) => {
      const code = pascal(item.slug);
      const entries = catalog.filter((c) => c.code === `src/components/${code}`);
      const status = entries.some((e) => e.status === "stable") ? "stable" : "beta";
      const summary = lead(entries.find((e) => e.file)?.file) || rows.get(code) || "";
      return { ...item, group: g.name, status, summary, code };
    })
  );
}

/**
 * A component's docs page without its title, status and "Live examples" lines (the site shows those itself):
 * the import, Usage (from Figma) and Props (from the code). Null when the page wasn't generated.
 */
export function componentDoc(slug: string): string | null {
  const file = path.join(ROOT, "public/llms", `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  return fs
    .readFileSync(file, "utf8")
    .replace(/^# .*\n+/, "")
    .replace(/^Status: .*\n+/m, "")
    .replace(/^Use it for: .*\n+/m, "")
    .replace(/\nLive examples: .*\n?$/, "\n");
}

/** The Changelog, from "## Unreleased" on. */
export function changelog(): string {
  const md = read("CHANGELOG.md");
  const at = md.indexOf("## Unreleased");
  return at >= 0 ? md.slice(at) : md;
}
