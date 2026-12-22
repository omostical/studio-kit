import Link from "next/link";
import { Typography } from "@omostical/studio-kit";
import { CodeSnippet } from "@/site/CodeSnippet";
import { DOCS, type DocSlug } from "@/site/sitemap";

/*
 * The Docs pages (/docs and /docs/<slug>): what someone needs to know about the kit before using it. Listed under
 * Docs in the sidebar, in this order.
 */

const SITE = "https://studio-kit-xi.vercel.app";
const linkClass = "text-brand underline underline-offset-2 hover:no-underline";

function Prose({ children }: { children: React.ReactNode }) {
  return <div className="flex max-w-prose flex-col gap-gap-7 type-body-medium text-body">{children}</div>;
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <Typography as="h2" id={id} variant="subtitle-small" tone="strong">
      {children}
    </Typography>
  );
}

function Introduction() {
  const parts = [
    { href: "/foundations", title: "Foundations", text: "The tokens: colour, type, spacing, radius, sizes and shadows." },
    { href: "/library", title: "Library", text: "The components, by group: actions, forms, feedback, navigation and more." },
    { href: "/playground", title: "Playground", text: "Two or more components working together, and labs that compare options." },
    { href: "/templates", title: "Templates", text: "Complete screens built from the kit, such as a dashboard or settings." },
  ];
  return (
    <>
      <Prose>
        <p>
          Studio Kit is a design system: the StudioKIT 2.0 Figma library turned into design tokens and accessible React
          components, then put to work in playgrounds and templates your team can review.
        </p>
        <p>
          It flows one way: <strong className="font-semibold text-primary">Figma → tokens → components → templates</strong>.
          A design change starts in Figma and reaches every screen through the tokens.
        </p>
      </Prose>
      <section aria-labelledby="whats-inside" className="flex flex-col gap-gap-9">
        <H2 id="whats-inside">What&apos;s inside</H2>
        <ul className="grid gap-gap-7 sm:grid-cols-2">
          {parts.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="flex h-full flex-col gap-gap-3 rounded-container-lg border border-default bg-surface p-gap-9 outline-none transition-colors duration-fast hover:border-strong hover:bg-surface-section focus-visible:shadow-focus-base"
              >
                <span className="type-label-strong-medium text-primary">{p.title}</span>
                <span className="type-body-small text-secondary">{p.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Prose>
        <p>
          New here? Start with{" "}
          <Link href="/docs/installation" className={linkClass}>
            Installation
          </Link>
          , then{" "}
          <Link href="/docs/usage" className={linkClass}>
            Usage
          </Link>
          . What changed lately is in the{" "}
          <Link href="/changelog" className={linkClass}>
            Changelog
          </Link>
          .
        </p>
      </Prose>
    </>
  );
}

function Installation() {
  return (
    <Prose>
      <p>
        In a React 19 project with Tailwind CSS v4, run this in the project folder. It adds the package, imports its
        styles into your global CSS, and adds the kit&apos;s rules for AI assistants to AGENTS.md.
      </p>
      <CodeSnippet code={`curl -fsSL ${SITE}/install | sh`} label="Copy the install command" prompt />
      <p>The package is private on GitHub Packages, so the script asks for a token that can read it and never prints it.</p>
    </Prose>
  );
}

function Usage() {
  return (
    <Prose>
      <p>
        Import components from the package and icons from its <code className="font-code">/icons</code> entry. Props mirror
        Figma: Variant is <code className="font-code">variant</code>, Style is <code className="font-code">appearance</code>
        , Size is <code className="font-code">size</code>.
      </p>
      <CodeSnippet
        label="Copy the example"
        code={`import { Button } from "@omostical/studio-kit";
import { Plus } from "@omostical/studio-kit/icons";

<Button variant="primary" appearance="filled" size="medium" prefixIcon={<Plus />}>
  New project
</Button>`}
      />
      <p>
        Every component, its props and live examples are in the{" "}
        <Link href="/library" className={linkClass}>
          Library
        </Link>
        .
      </p>
    </Prose>
  );
}

function Theming() {
  return (
    <Prose>
      <p>
        Every colour, space, radius, type style and shadow is a token class, such as{" "}
        <code className="font-code">bg-canvas</code>, <code className="font-code">text-primary</code>,{" "}
        <code className="font-code">p-gap-9</code> or <code className="font-code">rounded-control-lg</code>. Don&apos;t use
        hex codes or Tailwind palette classes. See{" "}
        <Link href="/foundations" className={linkClass}>
          Foundations
        </Link>{" "}
        for each one and when to use it.
      </p>
      <p>
        Dark mode: put <code className="font-code">data-theme=&quot;dark&quot;</code> on a parent element. Every token
        switches; components need nothing else.
      </p>
    </Prose>
  );
}

function BuildWithAi() {
  return (
    <Prose>
      <p>
        Each component page has a <strong className="font-semibold text-primary">Copy prompt</strong> button: it copies a
        ready prompt for Claude, Cursor or v0 with that component&apos;s usage and every prop.
      </p>
      <p>
        Assistants that read the web can start at{" "}
        <a href="/llms.txt" className={linkClass}>
          /llms.txt
        </a>{" "}
        (the rules and one line per component, each linking to its page) or{" "}
        <a href="/llms-full.txt" className={linkClass}>
          /llms-full.txt
        </a>{" "}
        (everything in one file).
      </p>
    </Prose>
  );
}

function FigmaAndWorkbench() {
  return (
    <Prose>
      <p>
        Design changes start in Figma: tokens are exported from the StudioKIT 2.0 variables and rebuilt into code. The{" "}
        <Link href="/workbench" className={linkClass}>
          workbench
        </Link>{" "}
        is where a designer tunes a component&apos;s sizes and colours on a canvas and saves them to the code; it saves
        only when it runs on your own computer.
      </p>
    </Prose>
  );
}

const BODIES: Record<DocSlug, () => React.ReactElement> = {
  "": Introduction,
  installation: Installation,
  usage: Usage,
  theming: Theming,
  "build-with-ai": BuildWithAi,
  "figma-and-workbench": FigmaAndWorkbench,
};

export { DOCS };

/** One Docs page: "Docs" above its title, a one-line summary, then its content. */
export function DocPage({ slug }: { slug: DocSlug }) {
  const doc = DOCS.find((d) => d.slug === slug)!;
  const Body = BODIES[slug];
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gap-14">
      <header className="flex flex-col gap-gap-3">
        <span className="type-body-small text-secondary">Docs</span>
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          {doc.title}
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          {doc.summary}
        </Typography>
      </header>
      <Body />
    </div>
  );
}
