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
      const summary = item.summary || lead(entries.find((e) => e.file)?.file) || rows.get(code) || "";
      return { ...item, group: g.name, status, summary, code };
    })
  );
}

/** The components that have live examples in src/site/Examples.tsx or ExamplesMore.tsx. */
export function withExamples(): Set<string> {
  const src = read("src/site/Examples.tsx") + read("src/site/ExamplesMore.tsx");
  return new Set([...src.matchAll(/<ComponentSection\s+id="([^"]+)"/g)].map((m) => m[1]));
}

export interface ComponentDoc {
  /** The import line, e.g. `import { Button } from "@omostical/studio-kit";`. */
  importLine: string;
  /** What it is and its properties (Variant, Style, Size, Anatomy …), as Markdown. */
  about: string;
  usage: string;
  accessibility: string;
  knownIssues: string;
  /** The props tables, from the code. */
  props: string;
}

/**
 * A component's documentation, split into the page's sections. Read from public/llms/<slug>.md, which
 * scripts/build-llms.mjs writes before dev and build from the Figma description and the component's types.
 */
export function componentDoc(slug: string): ComponentDoc | null {
  const file = path.join(ROOT, "public/llms", `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const md = fs.readFileSync(file, "utf8");
  const importLine = md.match(/```tsx\n(import[^\n]*)\n```/)?.[1] ?? "";
  const usageAt = md.indexOf("## Usage");
  const propsAt = md.indexOf("## Props");
  const usageBlock = usageAt >= 0 ? md.slice(usageAt + "## Usage".length, propsAt >= 0 ? propsAt : undefined) : "";
  const props = propsAt >= 0 ? md.slice(propsAt + "## Props".length).replace(/\nLive examples: .*\n?$/, "\n").trim() : "";

  const doc: ComponentDoc = { importLine, about: "", usage: "", accessibility: "", knownIssues: "", props };
  const about: string[] = [];
  for (const chunk of usageBlock.split(/\n---+\n/).map((c) => c.trim()).filter(Boolean)) {
    const heading = chunk.match(/^\*\*([^*]+)\*\*\s*\n/)?.[1];
    const body = heading ? chunk.slice(chunk.indexOf("\n") + 1).trim() : chunk;
    if (heading === "Usage guidelines") doc.usage = body;
    else if (heading === "Accessibility") doc.accessibility = body;
    else if (heading === "Known issues") doc.knownIssues = body;
    else about.push(chunk);
  }
  // The first paragraph is the page's lead line already; About starts after it.
  const first = about[0]?.split(/\n\s*\n/) ?? [];
  if (about.length && first.length && !/^(\*\*|-|#)/.test(first[0])) {
    // The lead line is only the first sentence, so keep the rest ("Use Combo Box for long lists"). Paragraphs that open
    // with the component's name come from the code's header comment, whose notes are for people working on the kit.
    const rest = /^\w+ — /.test(first[0]) ? "" : first[0].replace(/^[\s\S]*?[.!?](\s+|$)/, "").trim();
    about[0] = [rest, ...first.slice(1)].filter(Boolean).join("\n\n");
  }
  doc.about = about.filter((c) => c.trim()).join("\n\n");
  return doc;
}

/** The Changelog, from "## Unreleased" on. */
export function changelog(): string {
  const md = read("CHANGELOG.md");
  const at = md.indexOf("## Unreleased");
  return at >= 0 ? md.slice(at) : md;
}
