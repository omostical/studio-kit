import Link from "next/link";
import { Typography } from "@omostical/studio-kit";
import { CodeSnippet } from "@/site/CodeSnippet";

export const metadata = { title: "Docs — Studio Kit" };

const SITE = "https://studio-kit-xi.vercel.app";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-gap-7">
      <Typography as="h2" id={id} variant="subtitle-small" tone="strong">
        {title}
      </Typography>
      <div className="flex max-w-prose flex-col gap-gap-7 type-body-medium text-body">{children}</div>
    </section>
  );
}

const linkClass = "text-brand underline underline-offset-2 hover:no-underline";

/** Getting started: install, use, theme, build with AI, and where Figma and the workbench fit. */
export default function DocsPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          Docs
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          Studio Kit turns the StudioKIT 2.0 Figma library into design tokens and accessible React components. Here is how
          to add it to a project and build with it, by hand or with an AI assistant.
        </Typography>
      </header>

      <Section id="install" title="Install">
        <p>
          In a React 19 project with Tailwind CSS v4, run this in the project folder. It adds the package, imports its
          styles into your global CSS, and adds the kit&apos;s rules for AI assistants to AGENTS.md.
        </p>
        <CodeSnippet code={`curl -fsSL ${SITE}/install | sh`} label="Copy the install command" prompt />
        <p>The package is private on GitHub Packages, so the script asks for a token that can read it and never prints it.</p>
      </Section>

      <Section id="use" title="Use a component">
        <p>
          Import components from the package and icons from its <code className="font-code">/icons</code> entry. Props
          mirror Figma: Variant is <code className="font-code">variant</code>, Style is{" "}
          <code className="font-code">appearance</code>, Size is <code className="font-code">size</code>.
        </p>
        <CodeSnippet
          label="Copy the example"
          code={`import { Button } from "@omostical/studio-kit";
import { Plus } from "@omostical/studio-kit/icons";

<Button variant="primary" appearance="filled" size="medium" prefixIcon={<Plus />}>
  New project
</Button>`}
        />
      </Section>

      <Section id="style" title="Colours, spacing and dark mode">
        <p>
          Every colour, space, radius, type style and shadow is a token class, such as{" "}
          <code className="font-code">bg-canvas</code>, <code className="font-code">text-primary</code>,{" "}
          <code className="font-code">p-gap-9</code> or <code className="font-code">rounded-control-lg</code>. Don&apos;t use
          hex codes or Tailwind palette classes. See{" "}
          <Link href="/components/foundations" className={linkClass}>
            Foundations
          </Link>{" "}
          for each one and when to use it.
        </p>
        <p>
          Dark mode: put <code className="font-code">data-theme=&quot;dark&quot;</code> on a parent element. Every token
          switches; components need nothing else.
        </p>
      </Section>

      <Section id="ai" title="Build with AI">
        <p>
          Each component page has a <strong className="font-semibold text-primary">Copy prompt</strong> button: it copies
          a ready prompt for Claude, Cursor or v0 with that component&apos;s usage and every prop.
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
      </Section>

      <Section id="figma" title="Figma and the workbench">
        <p>
          Design changes start in Figma: tokens are exported from the StudioKIT 2.0 variables and rebuilt into code. The{" "}
          <Link href="/workbench" className={linkClass}>
            workbench
          </Link>{" "}
          is where a designer tunes a component&apos;s sizes and colours on a canvas and saves them to the code; it saves
          only when it runs on your own computer.
        </p>
      </Section>
    </div>
  );
}
