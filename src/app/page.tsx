import type { Metadata } from "next";
import Link from "next/link";
import {
  Button,
  Divider,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  IconButton,
  LinkButton,
  Typography,
} from "@omostical/studio-kit";
import { ArrowRight, ArrowUpRight, Check, Menu } from "@omostical/studio-kit/icons";
import { CanterLogo } from "@/site/CanterLogo";
import { siteComponents } from "@/site/catalog";
import { hasWork, isListed } from "@/site/work";
import { CodeSnippet } from "@/site/CodeSnippet";
import { ComponentWall } from "@/site/home/ComponentWall";
import { IndustrySwitch } from "@/site/home/IndustrySwitch";
import { flushLink, quietLink } from "@/site/home/quietLink";
import { ThemeSwitch } from "@/site/home/ThemeSwitch";
import { Workflow } from "@/site/home/Workflow";
import { cn } from "@/lib/utils";

/*
 * The Canter home page, built only from kit components and tokens.
 * Content width: 1152px (max-w-6xl), wider than an app screen, so the CRM has room for its sidebar and four stages.
 * Marketing type, kept small: heading-3xl-medium for the h1, heading-2xl for section titles, paragraph-md for the
 * sentence under either, section-title (15px) and description (13px) in the bento boxes, text-sm for the rest. Two
 * text colours: primary for titles, secondary for everything that explains them, links included (quietLink). White
 * page, so the greys stay clean.
 * Spacing: title to sentence 12px, heading to content 40px, section to section 128px.
 */

export const metadata: Metadata = {
  title: "Canter: the AI-ready design system for data-heavy apps",
  description: "Components, patterns and templates that designers and AI can both build from. Starting with sales.",
};

const NAV = [
  { href: "/library", label: "Library" },
  { href: "/patterns", label: "Patterns" },
  { href: "/docs", label: "Docs" },
  { href: "/changelog", label: "Changelog" },
].filter(isListed);

const GITHUB = "https://github.com/omostical/studio-kit";
const SETUP = "curl -fsSL https://canter-ui.vercel.app/install | sh";

// The main things public/install.sh does. Change both together.
const SETUP_DOES = [
  "Installs the package with npm, pnpm, yarn or bun",
  "Adds the tokens and fonts to your global CSS",
  "Adds the kit’s rules for AI agents to AGENTS.md",
];

const STORYBOOK = "https://storybook-static-pi-sable.vercel.app";

// Links to Patterns and Templates show only while those sections have something published.
const TEMPLATES = hasWork("templates");

type SiteLink = { href: string; label: string; external?: boolean };

// Where to go next, under the live components. Saving from the workbench only works in local development, so don't
// promise it here.
const PLACES: (SiteLink & { text: string })[] = [
  { href: "/library", label: "Library", text: "See every component, with its variants and states." },
  { href: "/patterns", label: "Patterns", text: "See two or three components working together, starting with sales." },
  { href: "/templates", label: "Templates", text: "Start from a complete screen, such as a sales dashboard." },
  { href: "/foundations", label: "Foundations", text: "Look up the colours, type and spacing behind the kit." },
  { href: "/workbench", label: "Workbench", text: "Adjust a component’s size, spacing and colour on a canvas." },
  { href: STORYBOOK, label: "Storybook", text: "Inspect the props and test each state on its own.", external: true },
].filter(isListed);

const FOOTER: { title: string; links: SiteLink[] }[] = [
  {
    title: "Build",
    links: [
      { href: "/library", label: "Library" },
      { href: "/patterns", label: "Patterns" },
      { href: "/templates", label: "Templates" },
      { href: "/workbench", label: "Workbench" },
    ].filter(isListed),
  },
  {
    title: "Learn",
    links: [
      { href: "/docs", label: "About Canter" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/foundations", label: "Foundations" },
      { href: "/changelog", label: "Changelog" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { href: GITHUB, label: "GitHub", external: true },
      { href: STORYBOOK, label: "Storybook", external: true },
      { href: "https://www.figma.com/design/yEvYgthP0qWo5EV4QUjZ8Z", label: "Figma", external: true },
    ],
  },
];

/** A quiet link lined up with the text around it; other sites open in a new tab. */
function TextLink({ href, label, external, className, icon, size = "small" }: SiteLink & { className?: string; icon?: React.ReactNode; size?: "small" | "large" }) {
  return (
    <LinkButton asChild variant="secondary" size={size} suffixIcon={icon} className={cn(quietLink, flushLink, className)}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ) : (
        <Link href={href}>{label}</Link>
      )}
    </LinkButton>
  );
}

function SectionHeading({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-gap-7">
      <Typography as="h2" id={id} variant="heading-2xl" className="text-balance">
        {title}
      </Typography>
      <Typography variant="paragraph-md" tone="subtle" className="max-w-lg text-pretty">
        {children}
      </Typography>
    </div>
  );
}

export default function Home() {
  const count = siteComponents().length;
  return (
    <div className="min-h-screen bg-surface-section px-gap-9 sm:px-gap-13">
      <a
        href="#main"
        className="sr-only rounded-control-lg bg-surface type-text-sm-medium text-primary focus:not-sr-only focus:absolute focus:left-gap-9 focus:top-gap-5 focus:z-10 focus:px-gap-7 focus:py-gap-5 focus:shadow-focus-base focus:outline-none"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl flex-col">
        <header className="flex items-center justify-between gap-gap-9 py-gap-11">
          <Link href="/" aria-label="Canter home" className="rounded-control-lg py-gap-3 outline-none focus-visible:shadow-focus-base">
            <CanterLogo />
          </Link>
          <div className="flex items-center gap-gap-5 sm:gap-gap-7">
            <nav aria-label="Main" className="hidden items-center gap-gap-5 sm:flex">
              {NAV.map((n) => (
                <LinkButton key={n.href} asChild variant="secondary" size="small" className={quietLink}>
                  <Link href={n.href}>{n.label}</Link>
                </LinkButton>
              ))}
            </nav>
            <ThemeSwitch />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <IconButton size="small" icon={<Menu />} aria-label="Open menu" className="sm:hidden" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {NAV.map((n) => (
                  <DropdownMenuItem key={n.href} asChild>
                    <Link href={n.href}>{n.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main id="main" className="flex flex-col gap-gap-22 pb-gap-22 pt-gap-16 sm:gap-gap-26 sm:pb-gap-26 sm:pt-gap-21">
          <div className="flex flex-col gap-gap-18 sm:gap-gap-20">
            <section aria-labelledby="hero-title" className="flex flex-col items-start gap-gap-12">
              <div className="flex flex-col gap-gap-7">
                <Typography as="h1" id="hero-title" variant="heading-3xl-medium" tone="strong" className="max-w-xl text-balance">
                  The AI-ready design system for data-heavy apps
                </Typography>
                <Typography variant="paragraph-md" tone="subtle" className="max-w-lg text-pretty">
                  Components, patterns and templates that designers and AI can both build from. Starting with sales.
                </Typography>
              </div>
              <div className="flex flex-wrap items-center gap-gap-5">
                <Button asChild suffixIcon={<ArrowRight />}>
                  <Link href="/library">Browse the library</Link>
                </Button>
                <Button asChild variant="secondary" appearance="border">
                  <Link href="/patterns">See sales patterns</Link>
                </Button>
              </div>
            </section>
            <IndustrySwitch />
          </div>

          <section aria-labelledby="agents-title" className="flex flex-col gap-gap-16">
            <SectionHeading id="agents-title" title="Your AI agent can build with it too">
              Setup gives your agent the kit’s rules and the props of every component, so it can look things up instead of guessing.
            </SectionHeading>
            <Workflow />
          </section>

          <section aria-labelledby="library-title" className="flex flex-col gap-gap-16">
            <div className="flex flex-col items-start justify-between gap-gap-9 sm:flex-row sm:items-end">
              <SectionHeading id="library-title" title="From a single field to a full screen">
                These are live, so try one{TEMPLATES && ", or start with a template"}.
              </SectionHeading>
              <Button asChild variant="secondary" appearance="border" className="shrink-0">
                <Link href="/library">See all {count}</Link>
              </Button>
            </div>
            <ComponentWall />
            <ul className="m-0 grid list-none gap-x-gap-12 gap-y-gap-12 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {PLACES.map(({ text, ...link }) => (
                <li key={link.href} className="flex flex-col items-start">
                  <TextLink {...link} size="large" icon={link.external ? <ArrowUpRight /> : <ArrowRight />} className="text-primary" />
                  <Typography variant="description">{text}</Typography>
                </li>
              ))}
            </ul>
          </section>

          <section id="install" aria-labelledby="install-title" className="grid scroll-mt-gap-12 items-start gap-gap-14 lg:grid-cols-2">
            <SectionHeading id="install-title" title="Add it to your project">
              You can try everything here without installing it. To install, you’ll need React 19, Tailwind CSS v4 and a GitHub token with access to the private package.
            </SectionHeading>
            <div className="flex min-w-0 flex-col gap-gap-11">
              <CodeSnippet prompt code={SETUP} label="the setup command" />
              <ul className="m-0 flex list-none flex-col gap-gap-5 p-0">
                {SETUP_DOES.map((line) => (
                  <li key={line} className="flex items-start gap-gap-5">
                    <Check aria-hidden="true" className="mt-gap-2 size-size-9 shrink-0 text-status-success" />
                    <Typography variant="text-sm">{line}</Typography>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-gap-5">
                <LinkButton asChild variant="secondary" size="small" suffixIcon={<ArrowRight />} className={cn(quietLink, flushLink)}>
                  <Link href="/docs/installation#by-hand">Set it up by hand</Link>
                </LinkButton>
                <LinkButton asChild variant="secondary" size="small" suffixIcon={<ArrowUpRight />} className={quietLink}>
                  <a href="/install" target="_blank" rel="noopener noreferrer">
                    Read the script
                  </a>
                </LinkButton>
              </div>
            </div>
          </section>

          <section aria-labelledby="start-title" className="flex flex-col items-start gap-gap-12">
            <SectionHeading id="start-title" title="Start with the screen you’re building">
              {TEMPLATES ? "Pick one piece to try, or open a template for the whole page." : "Pick one piece to try, then add the next."}
            </SectionHeading>
            <div className="flex flex-wrap items-center gap-gap-5">
              <Button asChild>
                <Link href="/library">Browse the library</Link>
              </Button>
              {TEMPLATES && (
                <Button asChild variant="secondary" appearance="border">
                  <Link href="/templates">Explore templates</Link>
                </Button>
              )}
            </div>
          </section>
        </main>

        <Divider />
        <footer className="flex flex-col gap-gap-16 py-gap-16 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-start gap-gap-3">
            <Link href="/" aria-label="Canter home" className="rounded-control-lg py-gap-3 outline-none focus-visible:shadow-focus-base">
              <CanterLogo />
            </Link>
            <Typography variant="description">The AI-ready design system for data-heavy apps</Typography>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-gap-14 sm:grid-cols-3 sm:gap-gap-20">
            {FOOTER.map((group) => (
              <div key={group.title} className="flex flex-col gap-gap-5">
                <Typography variant="text-sm-medium" tone="strong">
                  {group.title}
                </Typography>
                <ul className="m-0 flex list-none flex-col p-0">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <TextLink {...l} className="type-text-sm" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  );
}
