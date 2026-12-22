import * as React from "react";
import Link from "next/link";

/*
 * A small Markdown renderer for the docs site's own files (docs/figma-descriptions, CHANGELOG.md, the generated
 * llms pages): headings, paragraphs, bullet lists (one level of nesting), tables, rules, fenced code, and inline
 * **bold**, `code` and [links](url). Everything renders as React elements in Studio Kit text styles, so no HTML from
 * the files reaches the page.
 */

/** Inline **bold**, `code` and [links](url) as React elements. */
export function inline(text: string, key = "i"): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[2]) out.push(<strong key={k} className="font-semibold text-primary">{inline(m[2], k)}</strong>);
    else if (m[3]) out.push(<code key={k} className="rounded-control-sm bg-surface-muted px-gap-2 font-code text-[0.9em] text-primary">{m[3]}</code>);
    else if (m[4]) {
      const href = m[5];
      const cls = "text-brand underline underline-offset-2 hover:no-underline";
      out.push(
        href.startsWith("/") ? (
          <Link key={k} href={href} className={cls}>{m[4]}</Link>
        ) : (
          <a key={k} href={href} className={cls}>{m[4]}</a>
        )
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block =
  | { type: "h"; level: number; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: { text: string; children: string[] }[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "hr" }
  | { type: "code"; lang: string; text: string };

function parse(md: string): Block[] {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) body.push(lines[i++]);
      i++;
      blocks.push({ type: "code", lang: fence[1], text: body.join("\n") });
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)/);
    if (h) { blocks.push({ type: "h", level: h[1].length, text: h[2] }); i++; continue; }
    if (/^---+\s*$/.test(line)) { blocks.push({ type: "hr" }); i++; continue; }
    if (line.trim().startsWith("|") && lines[i + 1]?.trim().match(/^\|?\s*:?-{3,}/)) {
      const head = cells(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(cells(lines[i++]));
      blocks.push({ type: "table", head, rows });
      continue;
    }
    if (/^\s*[-*]\s/.test(line)) {
      const items: { text: string; children: string[] }[] = [];
      while (i < lines.length && (/^\s*[-*]\s/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
        const l = lines[i];
        const nested = /^\s{2,}[-*]\s/.test(l);
        const text = l.replace(/^\s*[-*]\s/, "").trim();
        if (nested && items.length) items[items.length - 1].children.push(text);
        else if (/^\s{2,}\S/.test(l) && !/^\s*[-*]\s/.test(l) && items.length) items[items.length - 1].text += " " + l.trim();
        else items.push({ text, children: [] });
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|---+\s*$|\s*[-*]\s|\|)/.test(lines[i])) para.push(lines[i++].trim());
    blocks.push({ type: "p", text: para.join(" ") });
  }
  return blocks;
}

const HEADING = {
  1: { as: "h2", cls: "type-subtitle-medium text-primary" },
  2: { as: "h2", cls: "type-subtitle-small text-primary" },
  3: { as: "h3", cls: "type-label-strong-medium text-primary" },
  4: { as: "h4", cls: "type-label-strong-small text-primary" },
} as const;

/**
 * Renders `source`. `headingOffset` moves every heading down a level, so a file's "#" can sit under the page's h1.
 * A paragraph that is only **bold** reads as a small heading (the Figma descriptions use that for section titles).
 */
export function Markdown({ source, headingOffset = 0, boldHeadingAs = "h3" }: { source: string; headingOffset?: number; boldHeadingAs?: "h2" | "h3" | "h4" }) {
  const blocks = parse(source);
  return (
    <div className="flex flex-col gap-gap-7 type-body-medium text-body">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h": {
            const level = Math.min(4, b.level + headingOffset) as 1 | 2 | 3 | 4;
            const { as: Tag, cls } = HEADING[level];
            return <Tag key={i} className={`${cls} mt-gap-7 first:mt-0`}>{inline(b.text)}</Tag>;
          }
          case "p": {
            const only = b.text.match(/^\*\*([^*]+)\*\*$/);
            if (only) {
              const Tag = boldHeadingAs;
              return <Tag key={i} className="mt-gap-5 type-label-strong-medium text-primary first:mt-0">{only[1]}</Tag>;
            }
            return <p key={i} className="max-w-prose">{inline(b.text)}</p>;
          }
          case "ul":
            return (
              <ul key={i} className="flex max-w-prose list-disc flex-col gap-gap-3 pl-gap-9 marker:text-tertiary">
                {b.items.map((it, j) => (
                  <li key={j}>
                    {inline(it.text)}
                    {it.children.length > 0 && (
                      <ul className="mt-gap-3 flex list-[circle] flex-col gap-gap-3 pl-gap-9">
                        {it.children.map((c, k) => <li key={k}>{inline(c)}</li>)}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-container-md border border-default">
                <table className="w-full border-collapse text-left type-body-small">
                  <thead className="bg-surface-section">
                    <tr>{b.head.map((h, j) => <th key={j} scope="col" className="border-b border-default px-gap-7 py-gap-5 type-caption-strong-medium text-secondary">{inline(h)}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-b border-subtle last:border-0 align-top">
                        {r.map((c, k) => <td key={k} className="px-gap-7 py-gap-5">{inline(c)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "hr":
            return <hr key={i} className="border-subtle" />;
          case "code":
            return (
              <pre key={i} className="overflow-x-auto rounded-container-md border border-default bg-surface-section p-gap-9 font-code type-body-small text-primary">
                <code>{b.text}</code>
              </pre>
            );
        }
      })}
    </div>
  );
}
