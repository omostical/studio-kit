import Link from "next/link";
import { Typography } from "@omostical/studio-kit";
import { CodeSnippet } from "@/site/CodeSnippet";
import { DOCS, type DocSlug } from "@/site/sitemap";
import { hasWork, isListed } from "@/site/work";

/*
 * The Docs pages (/docs and /docs/<slug>): what someone needs to know about the kit before using it. Listed under
 * Docs in the sidebar, in this order.
 */

const SITE = "https://canter-ui.vercel.app";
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
    { href: "/foundations", title: "Foundations", text: "The colours, type, spacing and shadows behind every component, in light and dark." },
    { href: "/library", title: "Library", text: "Every component, with live examples, usage advice and props." },
    { href: "/patterns", title: "Patterns", text: "Small blocks of two or three components, each doing one job." },
    { href: "/templates", title: "Templates", text: "Complete screens to start from, such as a sales dashboard." },
  ].filter(isListed);
  return (
    <>
      <Prose>
        <p>
          Canter is an interface kit for data-heavy apps: the kind where people spend the day in tables, boards and
          records. It gives you the parts to build those screens{hasWork("templates") && ", and templates to start from"}.
        </p>
        <p>
          Everything shares one set of colours, type and spacing, so the pieces look right together in light and dark.
          The first full example is a sales CRM, which you can try on the{" "}
          <Link href="/" className={linkClass}>
            homepage
          </Link>
          .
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
          Ready to build? Start with{" "}
          <Link href="/docs/installation" className={linkClass}>
            Installation
          </Link>
          , then{" "}
          <Link href="/docs/usage" className={linkClass}>
            Usage
          </Link>
          . To see what&apos;s new, read the{" "}
          <Link href="/changelog" className={linkClass}>
            changelog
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
        You need a project with React 19 and Tailwind CSS v4. Run this command in the project folder. It adds the package,
        imports its styles into your global CSS, and adds the kit&apos;s rules for AI assistants to{" "}
        <code className="font-code">AGENTS.md</code>.
      </p>
      <CodeSnippet code={`curl -fsSL ${SITE}/install | sh`} label="Copy the install command" prompt />
      <p>
        The package is private, so the script asks for a GitHub token that can read it. It never prints the token, and it
        skips any step you&apos;ve already done. Deploying on Vercel? Add <code className="font-code">NPM_TOKEN</code> to the
        project&apos;s environment variables too.
      </p>

      <H2 id="by-hand">Set it up by hand</H2>
      {/* Mirrors packages/ui/README.md: change both together. */}
      <p>
        1. Create a GitHub token (classic) with only the <code className="font-code">read:packages</code> scope, and save it
        in your shell.
      </p>
      <CodeSnippet code="export NPM_TOKEN=your-token" label="the token line" prompt />
      <p>
        2. Add an <code className="font-code">.npmrc</code> file at the project&apos;s root. It holds no secret, so commit it.
      </p>
      <CodeSnippet
        code={"@omostical:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${NPM_TOKEN}"}
        label="the .npmrc lines"
      />
      <p>
        3. Install Canter. Its package still has the kit&apos;s first name, <code className="font-code">studio-kit</code>.
      </p>
      <CodeSnippet code="npm install @omostical/studio-kit" label="the install command" prompt />
      <p>4. In your global CSS, add the styles after Tailwind. This brings the tokens, in light and dark, and the fonts.</p>
      <CodeSnippet code={'@import "tailwindcss";\n@import "@omostical/studio-kit/styles.css";'} label="the CSS imports" />
      <p>
        5. Tell your AI assistants: add this to the project&apos;s <code className="font-code">AGENTS.md</code> or{" "}
        <code className="font-code">CLAUDE.md</code>.
      </p>
      <CodeSnippet
        code={
          "Build UI only from @omostical/studio-kit and its token classes. Every token, its light and dark value and when to use it:\nnode_modules/@omostical/studio-kit/dist/DESIGN.md. No hex codes, no Tailwind palette classes, no other icon packages."
        }
        label="the assistant instructions"
      />
    </Prose>
  );
}

function Usage() {
  return (
    <Prose>
      <p>
        Import components from the package, and icons from <code className="font-code">/icons</code>.
      </p>
      <CodeSnippet
        label="Copy the example"
        code={`import { Button } from "@omostical/studio-kit";
import { Plus } from "@omostical/studio-kit/icons";

<Button variant="primary" appearance="filled" size="medium" prefixIcon={<Plus />}>
  Add record
</Button>`}
      />
      <p>
        Three props come up again and again: <code className="font-code">variant</code> says what an action means,{" "}
        <code className="font-code">appearance</code> how much it stands out, and <code className="font-code">size</code>{" "}
        how much room it takes. In Figma they are called Variant, Style and Size.
      </p>
      <p>
        To see what each component takes, open its page in the{" "}
        <Link href="/library" className={linkClass}>
          Library
        </Link>
        .
        {hasWork("templates") && (
          <>
            {" "}
            To start from a full screen instead, pick a{" "}
            <Link href="/templates" className={linkClass}>
              template
            </Link>
            .
          </>
        )}
      </p>
    </Prose>
  );
}

function Theming() {
  return (
    <Prose>
      <p>
        Style your screens with the kit&apos;s token classes, such as{" "}
        <code className="font-code">bg-canvas</code>, <code className="font-code">text-primary</code>,{" "}
        <code className="font-code">p-gap-9</code> or <code className="font-code">rounded-control-lg</code>. They keep
        your own layouts in step with the components, which hex codes and Tailwind palette classes can&apos;t. See{" "}
        <Link href="/foundations" className={linkClass}>
          Foundations
        </Link>{" "}
        for each one and when to use it.
      </p>
      <p>
        For dark mode, put <code className="font-code">data-theme=&quot;dark&quot;</code> on a parent element. Everything
        inside it switches, with no changes to the components.
      </p>
    </Prose>
  );
}

function BuildWithAi() {
  return (
    <Prose>
      <p>
        Give your assistant the real props, so it can look them up instead of guessing. Every component page has a{" "}
        <strong className="font-semibold text-primary">Copy prompt</strong> button. It copies the component&apos;s usage
        advice and props as a prompt for Claude, Cursor or v0, and leaves a line for your task.
      </p>
      <p>
        If your assistant can read web pages, point it to{" "}
        <a href="/llms.txt" className={linkClass}>
          /llms.txt
        </a>{" "}
        for the rules and a list of components, or{" "}
        <a href="/llms-full.txt" className={linkClass}>
          /llms-full.txt
        </a>{" "}
        for everything in one file.
      </p>
    </Prose>
  );
}

function FigmaAndWorkbench() {
  return (
    <Prose>
      <p>
        This page is for people who change the kit itself. You don&apos;t need Figma to build with it.
      </p>
      <p>
        Colours, type and spacing are set in Figma, exported as tokens and rebuilt into code, so one change reaches every
        component. The{" "}
        <Link href="/workbench" className={linkClass}>
          workbench
        </Link>{" "}
        lets you adjust a component&apos;s sizes and colours on a canvas. Saving those changes to the code only works when
        you run the kit on your own computer.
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
    <div className="flex w-full flex-col gap-gap-14">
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
