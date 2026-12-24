import Link from "next/link";
import { Badge } from "@omostical/studio-kit";
import type { ComponentDoc, SiteComponent } from "./catalog";
import { CodeSnippet } from "./CodeSnippet";
import { CopyPrompt } from "./CopyPrompt";
import { Examples } from "./Examples";
import { Markdown } from "./Markdown";
import { PreviewStage } from "./PreviewStage";
import { SectionNav } from "./SectionNav";

/** A numbered section: "01 Examples", a rule, then the content. */
function Section({ n, id, title, children }: { n: number; id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-gap-18 flex-col gap-gap-11">
      <h2 id={`${id}-title`} className="flex items-baseline gap-gap-5 border-b border-subtle pb-gap-7 type-label-strong-medium text-primary">
        <span aria-hidden="true" className="font-code type-caption-medium text-tertiary">
          {String(n).padStart(2, "0")}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A small heading with the text it introduces, 8px apart, so the two read as one group. */
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-gap-5">
      <h3 className="type-label-strong-small text-primary">{title}</h3>
      {children}
    </div>
  );
}

/** Splits the accessibility notes into what the component does and what is left to do. */
function a11yGroups(md: string) {
  const lines = md.split("\n").filter((l) => l.startsWith("- "));
  const take = (start: string) =>
    lines
      .filter((l) => l.startsWith(`- ${start}: `))
      .map((l) => l.replace(`- ${start}: `, "- ").replace(/^- (\w)/, (_, c: string) => `- ${c.toUpperCase()}`))
      .join("\n");
  return { built: take("Built in"), yours: take("You add") };
}

/**
 * One component on the docs site, in the order people decide: what it does and a large live preview, then when to
 * use it (and what to use instead), examples, guidelines, code, props and accessibility, with a sticky jump bar.
 */
export function ComponentPage({ item, doc, examples }: { item: SiteComponent; doc: ComponentDoc | null; examples: number }) {
  const sections = [
    doc?.when && { id: "when-to-use", title: "When to use" },
    examples > 1 && { id: "examples", title: "Examples" },
    doc?.guidelines && { id: "guidelines", title: "Guidelines" },
    { id: "code", title: "Code" },
    doc?.props && { id: "props", title: "Props" },
    doc?.accessibility && { id: "accessibility", title: "Accessibility" },
  ].filter(Boolean) as { id: string; title: string }[];
  const a11y = a11yGroups(doc?.accessibility ?? "");

  return (
    <article className="flex w-full flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-7">
        <nav aria-label="Breadcrumb" className="type-body-small text-secondary">
          <Link href="/library" className="hover:text-primary hover:underline">
            Library
          </Link>
          <span aria-hidden="true" className="px-gap-3">
            /
          </span>
          <span>{item.group}</span>
        </nav>
        <div className="flex flex-col gap-gap-5">
          <div className="flex flex-wrap items-center gap-gap-5">
            <h1 className="type-subtitle-medium text-primary">{item.title}</h1>
            {item.status === "beta" && (
              <Badge status="notice" emphasis="low" size="small">
                Beta
              </Badge>
            )}
          </div>
          {item.summary && <p className="max-w-2xl type-body-medium text-body">{item.summary}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-gap-5">
          {/* Short imports sit under the title; long ones (Sidebar's ten parts) only under Code, where they wrap. */}
          {doc?.importLine && doc.importLine.length <= 72 && (
            <div className="min-w-0 max-w-full">
              <CodeSnippet code={doc.importLine} label={`the ${item.title} import`} inline />
            </div>
          )}
          <CopyPrompt slug={item.slug} title={item.title} />
        </div>
      </header>

      <PreviewStage label={`${item.title} preview`}>
        {examples > 0 ? (
          <Examples slug={item.slug} part="hero" />
        ) : (
          <p className="max-w-sm text-center type-body-small text-secondary">
            There&apos;s no live preview yet. The code and props are below.
          </p>
        )}
      </PreviewStage>

      <div className="flex flex-col gap-gap-16">
        <SectionNav items={sections.map(({ id, title }) => ({ id, label: title }))} />

        {sections.map((s, i) => (
          <Section key={s.id} n={i + 1} id={s.id} title={s.title}>
            {s.id === "examples" && (
              <div className="flex flex-col gap-gap-14">
                <Examples slug={item.slug} part="rest" />
              </div>
            )}
            {s.id === "when-to-use" && doc && (
              <div className="grid gap-x-gap-14 gap-y-gap-12 sm:grid-cols-2">
                <Group title="Use it when">
                  <Markdown source={doc.when} />
                </Group>
                {doc.instead && (
                  <Group title="Use something else">
                    <Markdown source={doc.instead} />
                  </Group>
                )}
              </div>
            )}
            {s.id === "guidelines" && doc && (
              <div className="flex flex-col gap-gap-12">
                <Markdown source={doc.guidelines} />
                {doc.choosing && (
                  <Group title="Choosing a variant">
                    <Markdown source={doc.choosing} />
                  </Group>
                )}
                {doc.parts.map((p) => (
                  <Group key={p.name} title={p.name.split(" / ").pop()!}>
                    <Markdown source={[p.summary, p.guidelines].filter(Boolean).join("\n\n")} />
                  </Group>
                ))}
              </div>
            )}
            {s.id === "code" && (
              <div className="flex flex-col gap-gap-9">
                {doc?.importLine && <CodeSnippet code={doc.importLine} label={`the ${item.title} import`} />}
                {doc?.sample && <CodeSnippet code={doc.sample} label={`the ${item.title} example`} />}
                {doc?.codeNotes && <Markdown source={doc.codeNotes} />}
                <p className="max-w-prose type-body-small text-secondary">
                  New to Canter?{" "}
                  <Link href="/docs/installation" className="text-brand underline underline-offset-2 hover:no-underline">
                    Install it first
                  </Link>
                  .
                </p>
              </div>
            )}
            {s.id === "props" && doc && <Markdown source={doc.props} headingOffset={2} />}
            {s.id === "accessibility" && (
              <div className="grid gap-x-gap-14 gap-y-gap-12 sm:grid-cols-2">
                {a11y.built && (
                  <Group title="Built in">
                    <Markdown source={a11y.built} />
                  </Group>
                )}
                {a11y.yours && (
                  <Group title="You add">
                    <Markdown source={a11y.yours} />
                  </Group>
                )}
              </div>
            )}
          </Section>
        ))}
      </div>
    </article>
  );
}
