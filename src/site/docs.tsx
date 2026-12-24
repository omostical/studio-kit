import { Fragment } from "react";
import Link from "next/link";
import { Badge, Typography } from "@omostical/studio-kit";
import { CodeSnippet } from "@/site/CodeSnippet";
import { componentGroups } from "@/site/nav";
import { DOCS, type DocSlug } from "@/site/sitemap";
import { hasWork, isListed } from "@/site/work";

/*
 * The Docs pages (/docs and /docs/<slug>): what someone needs to know about the kit before using it. Listed under
 * Docs in the sidebar, in this order. How to write them: .agents/rules/writing.md.
 */

const SITE = "https://canter-ui.vercel.app";
const linkClass = "text-brand underline underline-offset-2 hover:no-underline";
const cardClass =
  "flex h-full flex-col gap-gap-3 rounded-container-lg border border-default bg-surface p-gap-9 outline-none transition-colors duration-fast hover:border-strong hover:bg-surface-section focus-visible:shadow-focus-base";

// ── Building blocks ─────────────────────────────────────────────────────────────────────────────────────────────

/** Paragraphs and code, 12px apart, at a readable width. */
function Prose({ children }: { children: React.ReactNode }) {
  return <div className="flex max-w-prose flex-col gap-gap-7 type-body-medium text-body">{children}</div>;
}

/** A titled section. Its content sits 16px under the heading; the page puts 40px between sections. */
function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-gap-9">
      <Typography as="h2" id={id} variant="section-title" className="scroll-mt-gap-18">
        <a href={`#${id}`} className="rounded-control-sm outline-none underline-offset-4 hover:underline focus-visible:shadow-focus-base">
          {title}
        </a>
      </Typography>
      {children}
    </section>
  );
}

/** Numbered steps, 24px apart; the text and code of one step sit 12px apart. */
function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="flex max-w-prose flex-col gap-gap-12 type-body-medium [counter-reset:step]">{children}</ol>;
}

function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-gap-7 [counter-increment:step]">
      <span
        aria-hidden="true"
        className="flex size-size-12 shrink-0 items-center justify-center rounded-control-md bg-surface-muted type-text-xs-medium text-secondary before:content-[counter(step)]"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-gap-7 type-body-medium text-body">
        <h3 className="type-body-medium font-medium text-primary">{title}</h3>
        {children}
      </div>
    </li>
  );
}

/** Pairs of a situation and its answer, one per row; they stack on phones. */
function Pairs({ rows }: { rows: { when: string; then: React.ReactNode }[] }) {
  return (
    <dl className="flex max-w-3xl flex-col border-t border-subtle type-body-medium">
      {rows.map((r) => (
        <div key={r.when} className="grid gap-x-gap-12 gap-y-gap-3 border-b border-subtle py-gap-7 sm:grid-cols-5">
          <dt className="font-medium text-primary sm:col-span-2">{r.when}</dt>
          <dd className="m-0 text-body sm:col-span-3">{r.then}</dd>
        </div>
      ))}
    </dl>
  );
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex max-w-prose list-disc flex-col gap-gap-5 pl-gap-9 type-body-medium text-body marker:text-tertiary">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded-control-sm bg-surface-muted px-gap-2 font-code text-primary">{children}</code>
);

const Strong = ({ children }: { children: React.ReactNode }) => <strong className="font-medium text-primary">{children}</strong>;

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

/** A link to a component's page, by its title. */
const C = ({ children }: { children: string }) => (
  <A href={`/components/${children === "Pop-up" ? "popup" : children.toLowerCase().replaceAll(" ", "-")}`}>{children}</A>
);

// ── Pages ───────────────────────────────────────────────────────────────────────────────────────────────────────

const INDUSTRIES: { name: string; status: "Building now" | "Soon"; text: string }[] = [
  {
    name: "Canter for Sales",
    status: "Building now",
    text: "Finding leads, ranking them, reaching out and closing. It knows that a deal with no buyer needs a warning, and that a close date moved three times means something.",
  },
  {
    name: "Canter for Property",
    status: "Soon",
    text: "Units, tenants and leases. Occupancy and rent due come first, and a lease ending with no renewal shouldn't go unnoticed.",
  },
  {
    name: "Canter for Fintech",
    status: "Soon",
    text: "Balances, payments and reconciliation. Every amount has a reference and a date, and a payment nobody can match stands out.",
  },
];

function About() {
  const count = componentGroups.reduce((n, g) => n + g.items.length, 0);
  const layers = [
    { href: "/foundations", title: "Foundations", text: "The colours, type and spacing everything shares, in light and dark." },
    { href: "/library", title: "Library", text: `${count} components, from a button to the frame of a whole app. They fit any industry.` },
    { href: "/patterns", title: "Patterns", text: "A few components doing one job, with the rules of an industry built in." },
    { href: "/templates", title: "Templates", text: "Whole screens to start from, made of the patterns and components." },
  ];
  return (
    <>
      <Section id="what-canter-is" title="What Canter is">
        <Prose>
          <p>
            Some apps stay open all day. People work down a list of leads, invoices or tickets, open one, change something and
            move to the next. Canter is a design system for those screens.
          </p>
          <p>
            It gives you the parts to build them, in Figma and in code, with the same names in both. The components fit a lot on
            a screen without crowding it, work from the keyboard, and stay clear when the data is long, late or missing.
          </p>
          <p>Canter began as Studio Kit. The name changed in December 2026, and the package still has the old one.</p>
        </Prose>
      </Section>

      <Section id="vision" title="The vision">
        <Prose>
          <p>
            An assistant can draw a convincing screen in seconds. The hard part comes after: a name that&apos;s too long, a filter
            that finds nothing, forty rows selected by mistake. If nobody has decided what happens then, the assistant guesses.
          </p>
          <p>
            We want those decisions made once, by people who understand the work, and written where designers, engineers and AI
            can all use them. You then spend your time on what makes your product different, not on what a table does when
            it&apos;s empty.
          </p>
        </Prose>
      </Section>

      <Section id="ai-ready" title="What AI-ready means">
        <List
          items={[
            <>
              <Strong>The reasons are written down.</Strong> Each component says when to use it, what to use instead, and what it
              already handles.
            </>,
            <>
              <Strong>Everyone reads the same words.</Strong> What you see on a component&apos;s page is what your assistant reads.
            </>,
            <>
              <Strong>Gaps are named, not hidden.</Strong> When Canter has no component for something, the rules tell the
              assistant to say so and not invent a lookalike.
            </>,
          ]}
        />
        <Prose>
          <p>
            <A href="/docs/build-with-ai">Build with AI</A> shows how to set it up.
          </p>
        </Prose>
      </Section>

      <Section id="organised" title="How it&apos;s organised">
        <Prose>
          <p>Canter has four layers, and each is built from the one before it.</p>
        </Prose>
        <Pairs
          rows={layers.map((l) => ({
            when: l.title,
            then: (
              <>
                {l.text} {isListed(l) ? <A href={l.href}>See {l.title.toLowerCase()}</A> : "The first ones are being built."}
              </>
            ),
          }))}
        />
      </Section>

      <Section id="components" title={`The ${count} components`}>
        <Pairs
          rows={componentGroups.map((g) => ({
            when: g.name,
            then: g.items.map((i, n) => (
              <Fragment key={i.slug}>
                {n > 0 && ", "}
                <Link href={`/components/${i.slug}`} className="rounded-control-sm underline-offset-2 outline-none hover:text-primary hover:underline focus-visible:shadow-focus-base">
                  {i.title}
                </Link>
              </Fragment>
            )),
          }))}
        />
      </Section>

      <Section id="industries" title="One industry at a time">
        <Prose>
          <p>
            A table is as useful to a letting agent as to a sales team. What changes is the work around it: the stages a record
            moves through, the number people check first, the mistake that costs money. Patterns and templates hold that
            knowledge, so we build them for one industry at a time.
          </p>
        </Prose>
        <ul className="grid gap-gap-7 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <li key={i.name} className="flex flex-col gap-gap-5 rounded-container-lg border border-default bg-surface p-gap-9">
              <div className="flex flex-wrap items-center justify-between gap-gap-5">
                <h3 className="type-label-strong-medium text-primary">{i.name}</h3>
                <Badge size="small" status={i.status === "Soon" ? "neutral" : "info"}>
                  {i.status}
                </Badge>
              </div>
              <p className="type-body-small text-secondary">{i.text}</p>
            </li>
          ))}
        </ul>
        <Prose>
          <p>
            You can try the sales screen on the <A href="/">homepage</A>.
          </p>
        </Prose>
      </Section>

      <Section id="component-page" title="How to read a component page">
        <Prose>
          <p>Every page has the same order, so you can go straight to the part you need:</p>
        </Prose>
        <List
          items={[
            <><Strong>Preview:</Strong> the real component. Try it, in light or dark.</>,
            <><Strong>When to use:</Strong> the situations it&apos;s for, and what to use in the others.</>,
            <><Strong>Examples and guidelines:</Strong> its variations, and how to use it well.</>,
            <><Strong>Code and props:</Strong> an example to copy, and every option.</>,
            <><Strong>Accessibility:</Strong> what&apos;s built in, and what you add.</>,
          ]}
        />
        <Prose>
          <p>
            A Beta label means the component works, but its props may still change.
          </p>
        </Prose>
      </Section>
    </>
  );
}

function Installation() {
  return (
    <>
      <Section id="before" title="Before you start">
        <List
          items={[
            <>A project with React 19 and Tailwind CSS v4.</>,
            <>
              A GitHub account with access to the package. It&apos;s private for now, so npm needs a token that can read it. The
              installer helps you get one.
            </>,
          ]}
        />
      </Section>

      <Section id="one-command" title="Install with one command">
        <Prose>
          <p>Run this in your project&apos;s root folder:</p>
          <CodeSnippet code={`curl -fsSL ${SITE}/install | sh`} label="the install command" prompt />
          <p>It works through five things, says what it did for each, and skips what&apos;s already done:</p>
        </Prose>
        <List
          items={[
            <>Finds a token that can read the package, or asks you for one. It never prints it.</>,
            <>
              Points npm to the package in <Code>.npmrc</Code>.
            </>,
            <>Installs Canter with the package manager you already use.</>,
            <>Imports the styles into your global CSS.</>,
            <>
              Adds Canter&apos;s rules for AI assistants to <Code>AGENTS.md</Code> or <Code>CLAUDE.md</Code>.
            </>,
          ]}
        />
        <Prose>
          <p>
            When it ends with <Code>Done.</Code>, <A href="#check">check that it works</A>.
          </p>
        </Prose>
      </Section>

      <Section id="by-hand" title="Install by hand">
        {/* Mirrors packages/ui/README.md: change both together. */}
        <Steps>
          <Step title="Create a token">
            <p>
              On GitHub, make a classic token with only the <Code>read:packages</Code> scope. Then save it in your shell:
            </p>
            <CodeSnippet code="export NPM_TOKEN=your-token" label="the token line" prompt />
          </Step>
          <Step title="Tell npm where the package is">
            <p>
              Add these lines to <Code>.npmrc</Code> in your project&apos;s root. The file only names the token, so it&apos;s safe
              to commit.
            </p>
            <CodeSnippet
              code={"@omostical:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${NPM_TOKEN}"}
              label="the .npmrc lines"
            />
          </Step>
          <Step title="Install the package">
            <p>
              It still has Canter&apos;s first name, <Code>studio-kit</Code>.
            </p>
            <CodeSnippet code="npm install @omostical/studio-kit" label="the package command" prompt />
          </Step>
          <Step title="Import the styles">
            <p>In your global CSS, after Tailwind. This brings the colours in light and dark, the spacing and the fonts.</p>
            <CodeSnippet code={'@import "tailwindcss";\n@import "@omostical/studio-kit/styles.css";'} label="the CSS imports" />
          </Step>
          <Step title="Give your assistant the rules">
            <p>
              Add this to <Code>AGENTS.md</Code> or <Code>CLAUDE.md</Code>, so it builds with Canter and doesn&apos;t invent its
              own buttons.
            </p>
            <CodeSnippet
              code={
                "Build UI only from @omostical/studio-kit and its token classes. Every token, its light and dark value and when to use it:\nnode_modules/@omostical/studio-kit/dist/DESIGN.md. No hex codes, no Tailwind palette classes, no other icon packages."
              }
              label="the assistant rules"
            />
          </Step>
        </Steps>
      </Section>

      <Section id="check" title="Check that it works">
        <Prose>
          <p>Put a button on any page:</p>
          <CodeSnippet
            code={'import { Button } from "@omostical/studio-kit";\nimport { Plus } from "@omostical/studio-kit/icons";\n\n<Button prefixIcon={<Plus />}>Add record</Button>'}
            label="the test button"
          />
          <p>You should see a filled button with rounded corners and a plus icon. If you do, everything is in place.</p>
        </Prose>
      </Section>

      <Section id="problems" title="If something goes wrong">
        <Pairs
          rows={[
            {
              when: "npm can't find the package, or says you're not allowed",
              then: <>The token is missing from this terminal, or can&apos;t read packages. Check that it has <Code>read:packages</Code>, then open a new terminal and try again.</>,
            },
            {
              when: "The button has no colour or padding",
              then: <>The styles aren&apos;t loading. Check that Canter&apos;s import comes right after Tailwind&apos;s in your global CSS.</>,
            },
            {
              when: "It works on your computer but not on Vercel",
              then: <>Add <Code>NPM_TOKEN</Code> to the project&apos;s environment variables, then deploy again.</>,
            },
          ]}
        />
      </Section>
    </>
  );
}

function Usage() {
  return (
    <>
      <Section id="import" title="Import what you need">
        <Prose>
          <p>
            Components come from the package and icons from <Code>/icons</Code>. Here is a list of invoices with the action
            people need most:
          </p>
          <CodeSnippet
            label="the invoice list"
            code={`import {
  Badge, Button, Card, CardContent, CardHeader, CardTitle,
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@omostical/studio-kit";
import { Plus } from "@omostical/studio-kit/icons";

export function Invoices() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoices</CardTitle>
        <Button size="small" prefixIcon={<Plus />}>New invoice</Button>
      </CardHeader>
      <CardContent>
        <Table size="small">
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead numeric>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Kestrel Analytics</TableCell>
              <TableCell><Badge status="notice">Overdue</Badge></TableCell>
              <TableCell numeric>£2,400</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}`}
          />
        </Prose>
      </Section>

      <Section id="three-props" title="Learn three props">
        <Prose>
          <p>Most components share them, so what you learn on a button works on a chip or a badge. Figma has the same three.</p>
        </Prose>
        <Pairs
          rows={[
            { when: "variant", then: "What it means: primary, secondary, danger. In Figma, Variant." },
            { when: "appearance", then: "How much it stands out: filled, border or ghost. In Figma, Style." },
            { when: "size", then: "How much room it takes. Use small in tables and dense screens. In Figma, Size." },
          ]}
        />
      </Section>

      <Section id="choose" title="Choose between lookalikes">
        <Prose>
          <p>These are the ones people mix up most. Every component page has its own list.</p>
        </Prose>
        <Pairs
          rows={[
            { when: "People need to act on one record", then: <><C>Side Panel</C> if they still need the list. <C>Modal</C> if they must finish first. <C>Pop-up</C> if it&apos;s one small change.</> },
            { when: "You need a small label", then: <><C>Badge</C> for a state that changes. <C>Tag</C> for a kind that doesn&apos;t. <C>Chip</C> if people can press it.</> },
            { when: "You have something to tell people", then: <><C>Toast</C> if it worked. <C>Alert</C> if they have to fix something. <C>System Alert</C> if it affects the whole app.</> },
            { when: "People switch between things", then: <><C>Tabs</C> for the sections of a page. <C>Segmented Control</C> for two views of the same data.</> },
            { when: "Something takes time", then: <><C>Skeleton</C> if you know the layout. <C>Progress Bar</C> if you can measure it. <C>Spinner</C> if neither.</> },
          ]}
        />
      </Section>

      <Section id="before-you-ship" title="Test the difficult cases">
        <Prose>
          <p>A screen that looks finished with ten tidy rows often isn&apos;t. Before you ship, check it with:</p>
        </Prose>
        <List
          items={[
            <>No records at all, and a filter that finds nothing. They need different <C>Empty State</C> messages.</>,
            <>Data that&apos;s still loading, and data that fails to load.</>,
            <>The longest name you have, and a missing value.</>,
            <>Hundreds of rows, and forty of them selected.</>,
            <>Only a keyboard.</>,
            <>A phone, in light and in dark.</>,
          ]}
        />
        {hasWork("templates") && (
          <Prose>
            <p>
              To start from a screen that already covers these, pick a <A href="/templates">template</A>.
            </p>
          </Prose>
        )}
      </Section>
    </>
  );
}

function Theming() {
  return (
    <>
      <Section id="tokens" title="Style with tokens">
        <Prose>
          <p>
            A token is a value with a job. <Code>bg-surface</Code> isn&apos;t &quot;white&quot;, it&apos;s &quot;the background of a
            card&quot;, so it knows what to be in dark mode. A hex code doesn&apos;t.
          </p>
          <p>Use token classes for everything you add around the components:</p>
        </Prose>
        <Pairs
          rows={[
            { when: "Colour", then: <><Code>bg-canvas</Code> behind the page, <Code>bg-surface</Code> for cards, <Code>text-primary</Code> and <Code>text-secondary</Code> for text.</> },
            { when: "Spacing", then: <><Code>p-gap-9</Code> inside a card, <Code>gap-gap-14</Code> between sections.</> },
            { when: "Corners", then: <><Code>rounded-control-lg</Code> for controls, <Code>rounded-container-lg</Code> for cards.</> },
            { when: "Text", then: <>A role, such as <Code>type-page-title</Code> or <Code>type-helper</Code>.</> },
          ]}
        />
        <Prose>
          <p>
            Choose by the job and not by the closest value. Two greys can match in light mode and differ in dark. <A href="/foundations">Foundations</A> lists them all.
          </p>
        </Prose>
      </Section>

      <Section id="dark-mode" title="Turn on dark mode">
        <Prose>
          <p>
            Set <Code>data-theme</Code> on a parent. Everything inside it changes, and the components need nothing else.
          </p>
          <CodeSnippet code={'<html data-theme="dark">'} label="the dark mode attribute" />
          <p>Put it on a smaller element to make one part of the page dark, such as a preview.</p>
        </Prose>
      </Section>
    </>
  );
}

function BuildWithAi() {
  return (
    <>
      <Section id="rules" title="Give it the rules once">
        <Prose>
          <p>
            The <A href="/docs/installation">installer</A> adds Canter&apos;s rules to your project&apos;s <Code>AGENTS.md</Code> or{" "}
            <Code>CLAUDE.md</Code>. Assistants that read those files, such as Claude Code, Cursor and Codex, then know to build
            with Canter, where to look up a component, and to leave hex codes alone.
          </p>
        </Prose>
      </Section>

      <Section id="component" title="Hand it one component">
        <Prose>
          <p>
            Working in a chat instead? Every component page has a <Strong>Copy prompt</Strong>{" "}
            button. It copies when to use the component, its props and an example, and leaves a line for your task.
          </p>
        </Prose>
      </Section>

      <Section id="files" title="Point it to the docs">
        <Pairs
          rows={[
            { when: "The rules and a list of components", then: <a href="/llms.txt" className={linkClass}>/llms.txt</a> },
            { when: "Everything, in one file", then: <a href="/llms-full.txt" className={linkClass}>/llms-full.txt</a> },
            { when: "One component", then: <><a href="/llms/table.md" className={linkClass}>/llms/table.md</a>, and the same for any other.</> },
          ]}
        />
      </Section>

      <Section id="ask" title="Describe the work, not the layout">
        <Prose>
          <p>
            &quot;Make a table of invoices&quot; gets you a table. Say who uses it, what they decide and what can go wrong, and
            you get a screen:
          </p>
          <CodeSnippet
            label="the example prompt"
            code={`Build a list of unpaid invoices for an accounts team, with Canter.

They check it every morning to decide who to chase first, so sort by days
overdue. They select several and send a reminder.

Cover these too: nothing is overdue, a filter finds nothing, the list
fails to load, and a reminder can't be sent to one of the customers.

If Canter has no component for something, tell me. Don't build a lookalike.`}
          />
        </Prose>
      </Section>

      <Section id="check" title="Check what it made">
        <List
          items={[
            <>Every component comes from <Code>@omostical/studio-kit</Code>, and every icon from its <Code>/icons</Code>.</>,
            <>Colours are Canter&apos;s token classes, with no hex codes and nothing from Tailwind&apos;s own palette.</>,
            <>Each section has one Primary button.</>,
            <>
              The difficult cases are there. Use the <A href="/docs/usage#before-you-ship">list in Usage</A>.
            </>,
          ]}
        />
      </Section>
    </>
  );
}

function FigmaAndWorkbench() {
  return (
    <>
      <Prose>
        <p>This page is for people who change Canter itself. To build with it, you don&apos;t need Figma or the workbench.</p>
      </Prose>
      <Section id="path" title="How a change travels">
        <Prose>
          <p>
            Design decisions start in Figma. Colours, type and spacing live there as variables, get exported as tokens and
            become the classes in the code. Change one variable, and every component that uses it follows.
          </p>
          <p>Names match on both sides: what Figma calls Variant, Style and Size, the code calls variant, appearance and size.</p>
        </Prose>
      </Section>
      <Section id="workbench" title="Try a change in the workbench">
        <Prose>
          <p>
            The <A href="/workbench">workbench</A> shows the components on a canvas, where you can adjust their sizes and colours
            and see the result at once. Anyone can try it. Saving to the code only works when you run Canter on your own
            computer.
          </p>
        </Prose>
      </Section>
    </>
  );
}

const BODIES: Record<DocSlug, () => React.ReactElement> = {
  "": About,
  installation: Installation,
  usage: Usage,
  theming: Theming,
  "build-with-ai": BuildWithAi,
  "figma-and-workbench": FigmaAndWorkbench,
};

export { DOCS };

/** One Docs page: "Docs" above its title, a one-line summary, its sections, then the page to read next. */
export function DocPage({ slug }: { slug: DocSlug }) {
  const at = DOCS.findIndex((d) => d.slug === slug);
  const doc = DOCS[at];
  const next = DOCS[at + 1];
  const Body = BODIES[slug];
  return (
    <div className="flex w-full flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-3">
        <span className="type-body-small text-secondary">Docs</span>
        <Typography variant="page-title">{doc.title}</Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          {doc.summary}
        </Typography>
      </header>
      <Body />
      {next && (
        <nav aria-label="Next page" className="border-t border-subtle pt-gap-12">
          <Link href={`/docs/${next.slug}`} className={`${cardClass} sm:max-w-sm`}>
            <span className="type-body-small text-secondary">Next</span>
            <span className="type-label-strong-medium text-primary">{next.title}</span>
            <span className="type-body-small text-secondary">{next.summary}</span>
          </Link>
        </nav>
      )}
    </div>
  );
}
