import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Component,
  Github,
  Layers,
  LayoutGrid,
  Menu,
  Palette,
  PlayCircle,
  Settings2,
} from "@omostical/studio-kit/icons";
import {
  Accordion,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Chip,
  Divider,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  IconButton,
  LinkButton,
  ProgressBar,
  Search,
  Switch,
  Tag,
  Typography,
} from "@omostical/studio-kit";
import { CodeSnippet } from "@/site/CodeSnippet";

/*
 * The Studio Kit home page, built only from kit components and tokens (see .agents/rules/screens.md).
 * Content width: 896px (max-w-4xl), the kit's default. A standalone page: grey bg-canvas with white Cards.
 * Marketing type: title-large for the h1, subtitle-medium for section titles, subtitle-large for key numbers.
 */

// The full site map lives in the docs sidebar; the home page links to its three main doors.
const NAV = [
  { href: "/docs", label: "Docs" },
  { href: "/library", label: "Library" },
  { href: "/templates", label: "Templates" },
];

const GITHUB = "https://github.com/omostical/studio-kit";
const STORYBOOK = "https://storybook-static-pi-sable.vercel.app";
const PACKAGE = "@omostical/studio-kit";
const INSTALL = `npm install ${PACKAGE}`;
const GUIDE = `${GITHUB}/tree/main/packages/ui#readme`;
const SITE = "https://studio-kit-xi.vercel.app";
const SETUP = `curl -fsSL ${SITE}/install | sh`;

// What public/install.sh does, in its order. Change both together.
const SETUP_DOES = [
  "Finds a token that can read the private package: your NPM_TOKEN, your GitHub CLI login, or one you paste",
  "Adds the GitHub Packages lines to the project's .npmrc (no secret in it)",
  "Installs the kit with your package manager",
  "Adds the styles import after Tailwind in your global CSS",
  "Adds the Studio Kit instructions for AI agents to AGENTS.md",
];

// The install guide. Mirrors packages/ui/README.md: change both together.
const STEPS: { title: string; description: React.ReactNode; code?: string; label?: string; prompt?: boolean }[] = [
  {
    title: "Make a read-only token",
    description: (
      <>
        The package is private on GitHub Packages. Create a GitHub token (classic) with only the{" "}
        <code className="font-code">read:packages</code> scope, then save it in your shell as{" "}
        <code className="font-code">NPM_TOKEN</code>, and in Vercel under the same name.
      </>
    ),
    code: "export NPM_TOKEN=your-token",
    label: "the token line",
    prompt: true,
  },
  {
    title: "Point npm at GitHub Packages",
    description: (
      <>
        Add an <code className="font-code">.npmrc</code> file at the project&rsquo;s root. It holds no secret, so commit it.
      </>
    ),
    code: "@omostical:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${NPM_TOKEN}",
    label: "the .npmrc lines",
  },
  {
    title: "Install the kit",
    description: "Needs React 19 and Tailwind CSS v4.",
    code: INSTALL,
    label: "the install command",
    prompt: true,
  },
  {
    title: "Add the styles",
    description: "In your global CSS, after Tailwind. This brings the tokens in light and dark, and the fonts.",
    code: `@import "tailwindcss";\n@import "${PACKAGE}/styles.css";`,
    label: "the CSS imports",
  },
  {
    title: "Use the components",
    description: (
      <>
        Dark mode is <code className="font-code">{'data-theme="dark"'}</code> on any parent.
      </>
    ),
    code: `import { Button } from "${PACKAGE}";\nimport { Plus } from "${PACKAGE}/icons";\n\n<Button prefixIcon={<Plus />}>Create</Button>`,
    label: "the example code",
  },
  {
    title: "Tell your AI agents",
    description: (
      <>
        Add this to the project&rsquo;s <code className="font-code">AGENTS.md</code> or{" "}
        <code className="font-code">CLAUDE.md</code>, so Claude builds with the kit instead of inventing UI.
      </>
    ),
    code: `Build UI only from ${PACKAGE} and its token classes. Every token, its light and dark value and when to use it:\nnode_modules/${PACKAGE}/dist/DESIGN.md. No hex codes, no Tailwind palette classes, no other icon packages.`,
    label: "the agent instructions",
  },
];

// Counts from docs/figma-descriptions/index.json and src/components (2026-12-05).
const NUMBERS = [
  { label: "Components in Figma", value: "75" },
  { label: "Built in code", value: "43" },
  { label: "Stable", value: "46" },
  { label: "Themes", value: "Light + dark" },
];

const PARTS = [
  {
    icon: <Palette />,
    title: "Foundations",
    description: "Every colour, space, radius, shadow and type style from Figma, with its light and dark value and when to use it.",
    href: "/foundations",
    action: "Browse foundations",
  },
  {
    icon: <Component />,
    title: "Components",
    description: "Accessible React components whose props mirror Figma: variant, appearance and size.",
    href: "/library",
    action: "Browse components",
  },
  {
    icon: <LayoutGrid />,
    title: "Templates",
    description: "Complete screens built from the kit, from starting points like a dashboard to a full app flow, each with its review status.",
    href: "/templates",
    action: "See templates",
  },
  {
    icon: <PlayCircle />,
    title: "Playground",
    description: "Two or more components working together in a real product moment, and labs that compare options.",
    href: "/playground",
    action: "Open the playground",
  },
  {
    icon: <Settings2 />,
    title: "Workbench",
    description: "Tune a component's size, spacing and colour on a canvas, then save the change back to code.",
    href: "/workbench",
    action: "Open the workbench",
  },
  {
    icon: <Layers />,
    title: "Storybook",
    description: "Every component in isolation, with its props, states and accessibility checks.",
    href: STORYBOOK,
    action: "Open Storybook",
    external: true,
  },
];

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-gap-12">
      <div className="flex flex-col gap-gap-3">
        <Typography as="h2" variant="subtitle-medium" tone="strong">
          {title}
        </Typography>
        {description && (
          <Typography variant="body-medium" tone="subtle">
            {description}
          </Typography>
        )}
      </div>
      {children}
    </section>
  );
}

/** A live sample of one component, with its name under it. */
function Sample({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-gap-5 rounded-container-lg bg-surface-muted p-gap-9">
      <div className="flex min-h-size-20 flex-wrap items-center justify-center gap-gap-5">{children}</div>
      <Typography variant="caption-medium" tone="subtle" className="text-center">
        {name}
      </Typography>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="px-gap-9 sm:px-gap-13">
        <div className="mx-auto flex max-w-4xl flex-col">
          {/* Top bar */}
          <header className="flex items-center justify-between gap-gap-9 py-gap-9">
            <Link href="/" className="flex items-center gap-gap-5 rounded-control-lg outline-none focus-visible:shadow-focus-base">
              <span aria-hidden="true" className="flex size-size-14 items-center justify-center rounded-control-lg bg-surface-inverse type-label-strong-small text-inverse">
                SK
              </span>
              <Typography variant="label-strong-medium" tone="strong">
                Studio Kit
              </Typography>
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-gap-9 sm:flex">
              {NAV.map((n) => (
                <LinkButton key={n.href} asChild variant="secondary" size="small">
                  <Link href={n.href}>{n.label}</Link>
                </LinkButton>
              ))}
            </nav>

            <div className="flex items-center gap-gap-3">
              <LinkButton asChild variant="secondary" size="small" prefixIcon={<Github />}>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </LinkButton>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <IconButton icon={<Menu />} aria-label="Open menu" className="sm:hidden" />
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

          <div className="flex flex-col gap-gap-16 pb-gap-16 pt-gap-14 sm:gap-gap-18 sm:pt-gap-18">
            {/* Hero */}
            <section className="flex flex-col items-start gap-gap-9">
              <Tag color="blue" size="small">
                Figma → tokens → React → prototypes
              </Tag>
              <Typography as="h1" variant="title-large" tone="strong" className="max-w-3xl text-balance">
                One design system, from Figma to production.
              </Typography>
              <Typography variant="body-large" tone="subtle" className="max-w-2xl">
                Studio Kit turns the StudioKIT 2.0 Figma library into design tokens and accessible React components, then
                puts them to work in clickable prototypes your team can review.
              </Typography>
              <div className="flex flex-wrap items-center gap-gap-5 pt-gap-5">
                <Button asChild size="large" suffixIcon={<ArrowRight />}>
                  <Link href="/library">Browse components</Link>
                </Button>
                <Button asChild size="large" variant="secondary" appearance="border">
                  <Link href="/templates">See templates</Link>
                </Button>
              </div>
              <div className="flex max-w-full flex-wrap items-center gap-gap-5">
                <CodeSnippet inline prompt code={SETUP} label="the setup command" />
                <LinkButton asChild size="small" suffixIcon={<ArrowRight />}>
                  <a href="#install">Setup guide</a>
                </LinkButton>
              </div>
            </section>

            {/* Key numbers */}
            <section aria-label="Studio Kit in numbers" className="grid grid-cols-2 gap-gap-9 lg:grid-cols-4 lg:gap-gap-12">
              {NUMBERS.map((n) => (
                <Card key={n.label}>
                  <CardContent className="flex flex-col gap-gap-3">
                    <Typography variant="caption-medium" tone="subtle">
                      {n.label}
                    </Typography>
                    <Typography as="p" variant="subtitle-large" tone="strong">
                      {n.value}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </section>

            {/* Install guide */}
            <section id="install" aria-labelledby="install-title" className="flex scroll-mt-gap-12 flex-col gap-gap-12">
              <div className="flex flex-col gap-gap-3">
                <Typography as="h2" id="install-title" variant="subtitle-medium" tone="strong">
                  Use it in your project
                </Typography>
                <Typography variant="body-medium" tone="subtle">
                  One command in your project&rsquo;s folder. After that, every release arrives as a normal package update.
                </Typography>
              </div>
              <Card>
                <CardContent className="flex flex-col gap-gap-12">
                  <div className="flex flex-col gap-gap-7">
                    <CodeSnippet prompt code={SETUP} label="the setup command" />
                    <div className="flex flex-col gap-gap-5">
                      <Typography as="h3" variant="label-strong-medium" tone="strong">
                        What it does
                      </Typography>
                      <ul className="flex flex-col gap-gap-3">
                        {SETUP_DOES.map((line) => (
                          <li key={line} className="flex gap-gap-5">
                            <Check aria-hidden="true" className="mt-gap-1 size-size-9 shrink-0 text-status-success" />
                            <Typography variant="body-medium" tone="subtle">
                              {line}
                            </Typography>
                          </li>
                        ))}
                      </ul>
                      <Typography variant="body-medium" tone="subtle">
                        It skips what is already done, asks before saving the token in your shell, and never prints it.
                        Deploying on Vercel? Add <code className="font-code">NPM_TOKEN</code> in the project&rsquo;s
                        environment variables too.
                      </Typography>
                    </div>
                  </div>
                  <Accordion contained title="Set it up by hand" headingLevel={3}>
                    <ol className="flex w-full flex-col gap-gap-12">
                      {STEPS.map((step, i) => (
                        <li key={step.title} className="flex gap-gap-7">
                          <span
                            aria-hidden="true"
                            className="flex size-size-12 shrink-0 items-center justify-center rounded-full bg-surface-muted type-label-strong-small text-secondary"
                          >
                            {i + 1}
                          </span>
                          <div className="flex min-w-0 flex-1 flex-col gap-gap-5">
                            <div className="flex flex-col gap-gap-2">
                              <Typography as="h4" variant="label-strong-medium" tone="strong">
                                {step.title}
                              </Typography>
                              <Typography variant="body-medium" tone="subtle">
                                {step.description}
                              </Typography>
                            </div>
                            {step.code && <CodeSnippet code={step.code} label={step.label ?? step.title} prompt={step.prompt} />}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </Accordion>
                </CardContent>
                <CardFooter className="flex-wrap justify-start gap-gap-9">
                  <LinkButton asChild size="small" suffixIcon={<ArrowUpRight />}>
                    <a href="/install" target="_blank" rel="noopener noreferrer">
                      Read the script
                    </a>
                  </LinkButton>
                  <LinkButton asChild size="small" suffixIcon={<ArrowUpRight />}>
                    <a href={GUIDE} target="_blank" rel="noopener noreferrer">
                      Full guide, with automatic updates
                    </a>
                  </LinkButton>
                </CardFooter>
              </Card>
            </section>

            {/* What's inside */}
            <Section title="What's inside" description="Six places to work with the kit, from the raw tokens to finished screens.">
              <div className="grid gap-gap-9 sm:grid-cols-2 lg:grid-cols-3">
                {PARTS.map((p) => (
                  <Card key={p.title}>
                    <CardHeader className="flex-col items-start gap-gap-7">
                      <span aria-hidden="true" className="flex size-size-16 items-center justify-center rounded-control-lg bg-surface-muted text-secondary [&_svg]:size-size-9">
                        {p.icon}
                      </span>
                      <div>
                        <CardTitle as="h3">{p.title}</CardTitle>
                        <CardDescription>{p.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardFooter className="mt-auto justify-start">
                      <LinkButton asChild size="small" suffixIcon={p.external ? <ArrowUpRight /> : <ArrowRight />}>
                        {p.external ? (
                          <a href={p.href} target="_blank" rel="noopener noreferrer">
                            {p.action}
                          </a>
                        ) : (
                          <Link href={p.href}>{p.action}</Link>
                        )}
                      </LinkButton>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </Section>

            {/* Live samples */}
            <Section title="Built from the parts" description="These are the real components, live on this page, in light and dark.">
              <Card>
                <CardContent className="grid gap-gap-9 sm:grid-cols-2 lg:grid-cols-3">
                  <Sample name="Button">
                    <Button size="small" variant="secondary" appearance="border">
                      Cancel
                    </Button>
                    <Button size="small">Save</Button>
                  </Sample>
                  <Sample name="Search">
                    <Search size="small" label="Search projects" placeholder="Search projects" wrapperClassName="w-full" />
                  </Sample>
                  <Sample name="Badge and Tag">
                    <Badge status="positive" size="small">
                      Live
                    </Badge>
                    <Badge status="notice" size="small">
                      Pending
                    </Badge>
                    <Tag color="purple" size="small">
                      Design
                    </Tag>
                  </Sample>
                  <Sample name="Chip">
                    <Chip size="small" pressed>
                      All
                    </Chip>
                    <Chip size="small">Open</Chip>
                    <Chip size="small">Closed</Chip>
                  </Sample>
                  <Sample name="Avatar group">
                    <AvatarGroup aria-label="4 members" size="small">
                      <Avatar name="Ada Byron" />
                      <Avatar name="Grace Hopper" />
                      <Avatar name="Alan Kay" />
                      <Avatar name="Mary Allen" />
                    </AvatarGroup>
                  </Sample>
                  <Sample name="Switch and Progress bar">
                    <div className="flex w-full flex-col gap-gap-7">
                      <Switch size="small" label="Email updates" defaultChecked />
                      <ProgressBar label="Storage" value={64} valueText="64%" hideLabel />
                    </div>
                  </Sample>
                </CardContent>
                <CardFooter className="justify-start">
                  <LinkButton asChild size="small" suffixIcon={<ArrowRight />}>
                    <Link href="/library">See all components</Link>
                  </LinkButton>
                </CardFooter>
              </Card>
            </Section>

            {/* Closing call to action */}
            <Card>
              <CardContent className="flex flex-col items-start gap-gap-9 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-gap-3">
                  <Typography as="h2" variant="subtitle-medium" tone="strong">
                    Start building
                  </Typography>
                  <Typography variant="body-medium" tone="subtle">
                    Open a page template, or ask Claude to prototype a screen with /prototype.
                  </Typography>
                </div>
                <div className="flex flex-wrap gap-gap-5">
                  <Button asChild variant="secondary" appearance="border" prefixIcon={<Github />}>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                      View on GitHub
                    </a>
                  </Button>
                  <Button asChild>
                    <Link href="/templates">See templates</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <Divider />
          <footer className="flex flex-col gap-gap-7 py-gap-12 sm:flex-row sm:items-center sm:justify-between">
            <Typography variant="caption-medium" tone="subtle">
              Studio Kit · open source, MIT licensed
            </Typography>
            <nav aria-label="Footer" className="flex flex-wrap gap-gap-9">
              <LinkButton asChild variant="secondary" size="small">
                <a href={STORYBOOK} target="_blank" rel="noopener noreferrer">
                  Storybook
                </a>
              </LinkButton>
              <LinkButton asChild variant="secondary" size="small">
                <a href="https://www.figma.com/design/yEvYgthP0qWo5EV4QUjZ8Z" target="_blank" rel="noopener noreferrer">
                  Figma
                </a>
              </LinkButton>
              <LinkButton asChild variant="secondary" size="small">
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </LinkButton>
            </nav>
          </footer>
        </div>
      </div>
    </main>
  );
}
