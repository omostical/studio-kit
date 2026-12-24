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
  // Main entries first (`code:` ones describe a whole component), so its Figma parts come after it.
  const catalog = (JSON.parse(read("docs/figma-descriptions/index.json")) as { id: string; code?: string; status: string; file?: string }[]).sort(
    (a, b) => Number(b.id.startsWith("code:")) - Number(a.id.startsWith("code:"))
  );
  // The first sentence of the description, after its status line: what the component does for people.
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
 * How many live examples each component has in src/site/Examples.tsx or ExamplesMore.tsx. The first is the big preview,
 * so a component with only one has no Examples section. A <SubBlock> made in a `.map()` counts as two: it's several.
 */
export function exampleCounts(): Map<string, number> {
  const src = read("src/site/Examples.tsx") + read("src/site/ExamplesMore.tsx");
  const sections = src.matchAll(/<ComponentSection\s+id="([^"]+)"([\s\S]*?)<\/ComponentSection>/g);
  const count = (text: string, pattern: RegExp) => text.match(pattern)?.length ?? 0;
  return new Map([...sections].map((m) => [m[1], count(m[2], /<SubBlock[\s>]/g) + count(m[2], /=> \(\s*<SubBlock[\s>]/g)]));
}

/** One Figma part of a component ("Table Cell"), shown under the component's own guidelines. */
export interface ComponentPart {
  name: string;
  summary: string;
  guidelines: string;
}

export interface ComponentDoc {
  /** The import line, e.g. `import { Button } from "@omostical/studio-kit";`. */
  importLine: string;
  /** Situations it's for, as a Markdown list. */
  when: string;
  /** What to use in other situations, as a Markdown list; component names link to their pages. */
  instead: string;
  /** How to choose between its variants (Button). */
  choosing: string;
  guidelines: string;
  parts: ComponentPart[];
  /** A short example, ready to copy. */
  sample: string;
  /** What the example doesn't show, as a Markdown list. */
  codeNotes: string;
  accessibility: string;
  /** The props tables, from the code. */
  props: string;
}

/** The sections of one description file: each `---` block that starts with a **Heading**, by heading. */
function sections(md: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const chunk of md.split(/\n---+\n/).map((c) => c.trim()).filter(Boolean)) {
    const heading = chunk.match(/^\*\*([^*]+)\*\*\s*\n/)?.[1];
    if (heading) out[heading] = chunk.slice(chunk.indexOf("\n") + 1).trim();
    else out.lead ??= chunk.replace(/^###[^\n]*\n+/, "").trim();
  }
  return out;
}

/** Turns **Component** into a link to its page, except on that component's own page. */
function linkComponents(md: string, own: string) {
  const pages = new Map(componentGroups.flatMap((g) => g.items).map((i) => [i.title, i.slug]));
  return md.replace(/\*\*([^*]+)\*\*/g, (all, name: string) => {
    const slug = pages.get(name);
    return slug && slug !== own ? `[${name}](/components/${slug})` : slug ? name : all;
  });
}

/**
 * A component's documentation, split into the page's sections. Read from public/llms/<slug>.md, which
 * scripts/build-llms.mjs writes before dev and build from the descriptions and the component's types. The Figma
 * property list and known issues of the Figma file stay in that file: the page has the props table instead.
 */
export function componentDoc(slug: string): ComponentDoc | null {
  const file = path.join(ROOT, "public/llms", `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const md = fs.readFileSync(file, "utf8");
  const importLine = md.match(/```tsx\n(import[^\n]*)\n```/)?.[1] ?? "";
  const usageAt = md.indexOf("## Usage");
  const propsAt = md.indexOf("## Props");
  const usage = usageAt >= 0 ? md.slice(usageAt + "## Usage".length, propsAt >= 0 ? propsAt : undefined).trim() : "";
  const props = propsAt >= 0 ? md.slice(propsAt + "## Props".length).replace(/\nLive examples: .*\n?$/, "\n").trim() : "";

  // A component with Figma parts has one "### Name" block per entry, the component itself first.
  const [main = "", ...rest] = usage.split(/\n(?=### )/);
  const own = sections(main);
  const others = rest.map((block) => ({ name: block.match(/^### (.*)/)?.[1] ?? "", ...sections(block) }) as Record<string, string>);
  // Notes from the parts join the component's own, each starting with the part it's about.
  const all = (pick: (s: Record<string, string>) => string | undefined) =>
    [own, ...others]
      .map((s) => {
        const text = (pick(s) ?? "").trim();
        const part = s.name?.split(" / ").pop();
        return part ? text.replace(/^- ((?:Built in|You add): )?/gm, (_, who = "") => `- ${who}**${part}:** `) : text;
      })
      .filter(Boolean)
      .join("\n");
  const link = (text = "") => linkComponents(text, slug);
  const code = own["In code"] ?? "";

  return {
    importLine,
    when: link(own["When to use"]),
    instead: link(own["Use something else"]),
    choosing: own["Choosing a variant"] ?? "",
    guidelines: link(own["Guidelines"]),
    parts: others.map((o) => ({ name: o.name, summary: link(o.lead), guidelines: link(o["Guidelines"]) })),
    sample: code.match(/```tsx\n([\s\S]*?)\n```/)?.[1] ?? "",
    codeNotes: link(all((s) => s["In code"]?.replace(/```[\s\S]*?```/, ""))),
    accessibility: link(all((s) => s["Accessibility"])),
    // The site doesn't need the Figma name of each prop; the AI page and the JSDoc keep it.
    props: props.replace(/\| Figma "?[A-Z][^|:"]*"?: (\w)/g, (_, c: string) => `| ${c.toUpperCase()}`),
  };
}

/** The Changelog, from "## Unreleased" on. */
export function changelog(): string {
  const md = read("CHANGELOG.md");
  const at = md.indexOf("## Unreleased");
  return at >= 0 ? md.slice(at) : md;
}
