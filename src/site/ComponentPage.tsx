import Link from "next/link";
import { Badge } from "@omostical/studio-kit";
import type { ComponentDoc, SiteComponent } from "./catalog";
import { CodeSnippet } from "./CodeSnippet";
import { CopyPrompt } from "./CopyPrompt";
import { Examples } from "./Examples";
import { Markdown } from "./Markdown";
import { PreviewStage } from "./PreviewStage";
import { SectionNav } from "./SectionNav";

/** A numbered section: "01 Install", a one-line intro, a rule, then the content. */
function Section({ n, id, title, intro, children }: { n: number; id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-gap-18 flex-col gap-gap-9">
      <header className="flex flex-col gap-gap-2 border-b border-subtle pb-gap-7">
        <h2 id={`${id}-title`} className="flex items-baseline gap-gap-5 type-label-strong-medium text-primary">
          <span aria-hidden="true" className="font-code type-caption-medium text-tertiary">
            {String(n).padStart(2, "0")}
          </span>
          {title}
        </h2>
        <p className="type-body-small text-secondary">{intro}</p>
      </header>
      {children}
    </section>
  );
}

/**
 * One component on the docs site, in the order people need it: what it is, one large live preview, then
 * Examples, About, Usage, Props and Accessibility as numbered sections with a sticky jump bar.
 */
export function ComponentPage({ item, doc, hasExamples }: { item: SiteComponent; doc: ComponentDoc | null; hasExamples: boolean }) {
  const sections = [
    hasExamples && { id: "examples", label: "Examples", title: "Examples", intro: "Live examples you can try here." },
    { id: "install", label: "Install", title: "Install", intro: "Add the package, then import what you need." },
    doc?.about && { id: "about", label: "About", title: "About", intro: "What it does, when to choose it and the options it has." },
    doc?.usage && { id: "usage", label: "Usage", title: "Usage", intro: "What to do, and what to avoid." },
    doc?.props && { id: "props", label: "Props", title: "Props", intro: "Every prop, with its type and default." },
    (doc?.accessibility || doc?.knownIssues) && { id: "accessibility", label: "Accessibility", title: "Accessibility", intro: "How it works with a keyboard and a screen reader, and what you need to add." },
  ].filter(Boolean) as { id: string; label: string; title: string; intro: string }[];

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
          {/* Short imports sit under the title; long ones (Sidebar's ten parts) only under Install, where they wrap. */}
          {doc?.importLine && doc.importLine.length <= 72 && (
            <div className="min-w-0 max-w-full">
              <CodeSnippet code={doc.importLine} label={`Copy the ${item.title} import`} inline />
            </div>
          )}
          <CopyPrompt slug={item.slug} title={item.title} />
        </div>
      </header>

      <PreviewStage label={`${item.title} preview`}>
        {hasExamples ? (
          <Examples slug={item.slug} part="hero" />
        ) : (
          <p className="max-w-sm text-center type-body-small text-secondary">
            There&apos;s no live preview yet. Usage and props are below.
          </p>
        )}
      </PreviewStage>

      <div className="flex flex-col gap-gap-16">
        <SectionNav items={sections.map(({ id, label }) => ({ id, label }))} />

        {sections.map((s, i) => (
          <Section key={s.id} n={i + 1} id={s.id} title={s.title} intro={s.intro}>
            {s.id === "examples" && (
              <div className="flex flex-col gap-gap-14">
                <Examples slug={item.slug} part="rest" />
              </div>
            )}
            {s.id === "install" && (
              <div className="flex flex-col gap-gap-7 type-body-medium text-body">
                <CodeSnippet code="npm install @omostical/studio-kit" label="Copy the install command" prompt />
                {doc?.importLine && <CodeSnippet code={doc.importLine} label={`Copy the ${item.title} import`} />}
                <p className="max-w-prose type-body-small text-secondary">
                  First time using the kit? Follow the{" "}
                  <Link href="/docs/installation" className="text-brand underline underline-offset-2 hover:no-underline">
                    installation guide
                  </Link>{" "}
                  to get access and add the styles.
                </p>
              </div>
            )}
            {s.id === "about" && doc && <Markdown source={doc.about} boldHeadingAs="h3" />}
            {s.id === "usage" && doc && <Markdown source={doc.usage} />}
            {s.id === "props" && doc && <Markdown source={doc.props} headingOffset={2} />}
            {s.id === "accessibility" && doc && (
              <div className="flex flex-col gap-gap-9">
                {doc.accessibility && <Markdown source={doc.accessibility} />}
                {doc.knownIssues && (
                  <>
                    <h3 className="type-label-strong-medium text-primary">Known issues</h3>
                    <Markdown source={doc.knownIssues} />
                  </>
                )}
              </div>
            )}
          </Section>
        ))}
      </div>
    </article>
  );
}
