import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger, Typography } from "@omostical/studio-kit";
import { color, cssVar, effectStyles, measurements, textStyles } from "@/tokens/generated";

export const metadata = { title: "Foundations — Studio Kit" };

/*
 * Foundations: the tokens every component is built from, read from src/tokens/generated.ts (built from the
 * StudioKIT 2.0 Figma variables). Colour swatches show Light | Dark. Edit them in the workbench. This is the one
 * token reference: the old /tokens page redirects here.
 */

const light = color.light as Record<string, string>;
const dark = color.dark as Record<string, string>;
const m = measurements.desktop as Record<string, string>;
const mobile = measurements.mobile as Record<string, string>;

const COLOUR_GROUPS: { title: string; prefixes: string[]; exclude?: string[] }[] = [
  { title: "Surfaces", prefixes: ["bg/"], exclude: ["bg/fill/", "bg/status/", "bg/category/"] },
  { title: "Text", prefixes: ["text/"], exclude: ["text/category/", "text/status-", "text/on-status-"] },
  { title: "Borders", prefixes: ["border/"], exclude: ["border/category/", "border/status-"] },
  { title: "Buttons and controls", prefixes: ["bg/fill/"] },
  { title: "Status", prefixes: ["bg/status/", "text/status-", "text/on-status-", "border/status-"] },
  { title: "Categories (Tag and Avatar colours)", prefixes: ["bg/category/", "text/category/", "border/category/"] },
];

const kebab = (name: string) => name.replace(/\//g, "-").replace(/\s+/g, "-").toLowerCase();

function Swatch({ name }: { name: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-gap-3">
      <div className="flex h-size-20 overflow-hidden rounded-control-lg border border-default">
        <div className="flex-1" style={{ backgroundColor: light[name] }} />
        <div className="flex-1" style={{ backgroundColor: dark[name] }} />
      </div>
      <code className="truncate font-code type-caption-medium text-primary" title={name}>
        {kebab(name)}
      </code>
      <span className="type-caption-medium text-secondary">
        {light[name]} · {dark[name]}
      </span>
    </div>
  );
}

function Row({ name, value, children }: { name: string; value: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,12rem)_4rem_1fr] items-center gap-gap-9 border-b border-subtle py-gap-5 last:border-0">
      <code className="truncate font-code type-caption-medium text-primary">{name}</code>
      <span className="type-caption-medium text-secondary">{value}</span>
      <div>{children}</div>
    </div>
  );
}

export default function FoundationsPage() {
  const radius = Object.keys(m).filter((k) => k.startsWith("Corner Radius/"));
  const heights = Object.keys(m).filter((k) => k.startsWith("Components/"));
  const gaps = Object.keys(m)
    .filter((k) => k.startsWith("Gap/"))
    .sort((a, b) => parseFloat(m[a]) - parseFloat(m[b]));
  const names = Object.keys(light);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-gap-14">
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          Foundations
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          The tokens every component is built from: {names.length} colours, {gaps.length} spacing steps,{" "}
          {radius.length} corner radii, {Object.keys(textStyles).length} text styles and {Object.keys(effectStyles).length}{" "}
          shadows, from the StudioKIT 2.0 Figma variables. Use them as classes. To change one, open it in the{" "}
          <Link href="/workbench" className="text-brand underline underline-offset-2 hover:no-underline">
            workbench
          </Link>
. Every token is also a CSS variable (<code className="font-code">{cssVar("bg/fill/brand")}</code>).
        </Typography>
      </header>

      <Tabs defaultValue="colour">
        <TabsList aria-label="Foundations">
          <TabsTrigger value="colour">Colour</TabsTrigger>
          <TabsTrigger value="type">Type</TabsTrigger>
          <TabsTrigger value="spacing">Spacing</TabsTrigger>
          <TabsTrigger value="radius">Radius</TabsTrigger>
          <TabsTrigger value="sizes">Sizes</TabsTrigger>
          <TabsTrigger value="elevation">Elevation</TabsTrigger>
        </TabsList>

        <TabsContent value="colour" className="flex flex-col gap-gap-14 pt-gap-12">
          <p className="type-body-small text-secondary">Each swatch: Light on the left, Dark on the right. Class: the name shown.</p>
          {COLOUR_GROUPS.map((g) => (
            <section key={g.title} aria-labelledby={`colour-${kebab(g.title)}`} className="flex flex-col gap-gap-9">
              <Typography as="h2" id={`colour-${kebab(g.title)}`} variant="label-strong-medium" tone="strong">
                {g.title}
              </Typography>
              <div className="grid grid-cols-2 gap-gap-9 sm:grid-cols-3 lg:grid-cols-5">
                {names
                  .filter((n) => g.prefixes.some((p) => n.startsWith(p)) && !g.exclude?.some((p) => n.startsWith(p)))
                  .map((n) => (
                    <Swatch key={n} name={n} />
                  ))}
              </div>
            </section>
          ))}
        </TabsContent>

        <TabsContent value="type" className="pt-gap-12">
          <h2 className="sr-only">Text styles</h2>
          {Object.entries(textStyles).map(([name, utility]) => (
            <div key={name} className="grid gap-gap-3 border-b border-subtle py-gap-7 last:border-0 sm:grid-cols-[14rem_1fr] sm:items-baseline sm:gap-gap-9">
              <code className="font-code type-caption-medium text-secondary">{utility}</code>
              <span className={`${utility} text-primary`}>Design systems at scale</span>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="spacing" className="pt-gap-12">
          <h2 className="sr-only">Spacing</h2>
          {gaps.map((k) => (
            <Row key={k} name={`gap-${k.split("/")[1]}`} value={m[k]}>
              <div className="h-size-6 rounded-control-sm bg-fill-brand" style={{ width: cssVar(k) }} />
            </Row>
          ))}
        </TabsContent>

        <TabsContent value="radius" className="pt-gap-12">
          <h2 className="sr-only">Corner radius</h2>
          {radius.map((k) => (
            <Row key={k} name={`rounded-${k.split("/").slice(1).join("-").toLowerCase()}`} value={m[k]}>
              <div className="size-size-20 border-2 border-brand-strong bg-fill-brand-subtle" style={{ borderRadius: cssVar(k) }} />
            </Row>
          ))}
        </TabsContent>

        <TabsContent value="sizes" className="pt-gap-12">
          <h2 className="sr-only">Component sizes</h2>
          <p className="pb-gap-7 type-body-small text-secondary">Heights of controls and fields: Desktop · Mobile (767px and below).</p>
          {heights.map((k) => (
            <Row key={k} name={k.split("/").slice(1).join("-").toLowerCase()} value={`${m[k]} · ${mobile[k]}`}>
              <div className="w-size-20 rounded-control-sm bg-fill-brand" style={{ height: cssVar(k) }} />
            </Row>
          ))}
        </TabsContent>

        <TabsContent value="elevation" className="pt-gap-12">
          <h2 className="sr-only">Shadows</h2>
          <div className="grid grid-cols-2 gap-gap-12 bg-surface-section p-gap-12 sm:grid-cols-4">
            {Object.entries(effectStyles).map(([name, utility]) => (
              <div key={name} className="flex flex-col gap-gap-5">
                <div className={`h-size-24 rounded-container-md bg-surface ${utility}`} />
                <code className="font-code type-caption-medium text-secondary">{utility}</code>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
