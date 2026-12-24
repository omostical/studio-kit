import { Typography } from "@omostical/studio-kit";
import { FOUNDATIONS, type FoundationSlug } from "@/site/sitemap";

export { FOUNDATIONS, type FoundationSlug };
import { color, cssVar, effectStyles, measurements, typeRoles, typeStyles } from "@/tokens/generated";
import usage from "../../tokens/usage.json";

/*
 * Foundations (/foundations/<slug>): the tokens every component is built from, read from src/tokens/generated.ts (built from the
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

const radius = Object.keys(m).filter((k) => k.startsWith("Corner Radius/"));
const heights = Object.keys(m).filter((k) => k.startsWith("Components/"));
const gaps = Object.keys(m)
  .filter((k) => k.startsWith("Gap/"))
  .sort((a, b) => parseFloat(m[a]) - parseFloat(m[b]));
const names = Object.keys(light);


function Colour() {
  return (
    <div className="flex flex-col gap-gap-14">
      <p className="type-body-small text-secondary">The left half is light mode and the right half is dark. Use the name as the class, and choose it by its job: two colours can match in one mode and differ in the other.</p>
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
    </div>
  );
}

/** Helper text for a type name, from tokens/usage.json (the same text as DESIGN.md), without the Markdown backticks. */
const typeHelp = (name: string) => usage.type.find((r) => new RegExp(r.match).test(name))?.usage.replaceAll("`", "");

function TypeList({ title, about, items }: { title: string; about: string; items: { name: string; className: string; style?: string }[] }) {
  return (
    <section aria-labelledby={`type-${kebab(title)}`} className="flex flex-col gap-gap-7">
      <div className="flex max-w-2xl flex-col gap-gap-2">
        <Typography variant="section-title" id={`type-${kebab(title)}`}>
          {title}
        </Typography>
        <Typography variant="description">{about}</Typography>
      </div>
      <div>
        {items.map((t) => (
          <div key={t.name} className="grid gap-gap-3 border-b border-subtle py-gap-7 last:border-0 sm:grid-cols-[14rem_1fr] sm:items-baseline sm:gap-gap-9">
            <div className="flex flex-col gap-gap-2">
              <code className="font-code type-text-xs text-primary">{t.className}</code>
              {t.style && <Typography variant="meta">{t.style}</Typography>}
            </div>
            <div className="flex min-w-0 flex-col gap-gap-2">
              <span className={`${t.className} text-primary`}>Rent is due on the first of the month</span>
              <Typography variant="helper">{typeHelp(t.name)}</Typography>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TypeStyles() {
  return (
    <div className="flex flex-col gap-gap-14">
      <TypeList
        title="Roles"
        about="Start here. A role says what the text is for, so every page title and every note looks the same across the app."
        items={Object.entries(typeRoles).map(([name, r]) => ({ name, ...r }))}
      />
      <TypeList
        title="Styles"
        about="For text that no role covers. The name gives the group, the size and the weight."
        items={Object.entries(typeStyles).map(([name, className]) => ({ name, className }))}
      />
    </div>
  );
}

function Spacing() {
  return (
    <div>
      <h2 className="sr-only">Spacing</h2>
      <p className="max-w-prose pb-gap-7 type-body-small text-secondary">
        Space shows what belongs together. Use 4 to 8px inside a record, 12 to 16px inside a card, and 32px or more between
        sections. Add the step to any spacing class, such as <code className="font-code">p-gap-9</code>.
      </p>
      {gaps.map((k) => (
        <Row key={k} name={`gap-${k.split("/")[1]}`} value={m[k]}>
          <div className="h-size-6 rounded-control-sm bg-fill-brand" style={{ width: cssVar(k) }} />
        </Row>
      ))}
    </div>
  );
}

function Radius() {
  return (
    <div>
      <h2 className="sr-only">Corner radius</h2>
      <p className="max-w-prose pb-gap-7 type-body-small text-secondary">
        When one shape sits inside another, take the padding between them off the outer corner to get the inner one.
      </p>
      {radius.map((k) => (
        <Row key={k} name={`rounded-${k.split("/").slice(1).join("-").toLowerCase()}`} value={m[k]}>
          <div className="size-size-20 border-2 border-brand-strong bg-fill-brand-subtle" style={{ borderRadius: cssVar(k) }} />
        </Row>
      ))}
    </div>
  );
}

function Sizes() {
  return (
    <div>
      <h2 className="sr-only">Component sizes</h2>
      <p className="pb-gap-7 type-body-small text-secondary">The first height is for desktop. The second is for screens up to 767px wide, where fingers need more room.</p>
      {heights.map((k) => (
        <Row key={k} name={k.split("/").slice(1).join("-").toLowerCase()} value={`${m[k]} · ${mobile[k]}`}>
          <div className="w-size-20 rounded-control-sm bg-fill-brand" style={{ height: cssVar(k) }} />
        </Row>
      ))}
    </div>
  );
}

function Elevation() {
  return (
    <div>
      <h2 className="sr-only">Shadows</h2>
      <p className="max-w-prose pb-gap-7 type-body-small text-secondary">
        The higher something sits above the page, the stronger its shadow. A card barely lifts, and a dialog clearly does.
      </p>
      <div className="grid grid-cols-2 gap-gap-12 rounded-container-lg bg-surface-section p-gap-12 sm:grid-cols-4">
        {Object.entries(effectStyles).map(([name, utility]) => (
          <div key={name} className="flex flex-col gap-gap-5">
            <div className={`h-size-24 rounded-container-md bg-surface ${utility}`} />
            <code className="font-code type-caption-medium text-secondary">{utility}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

const SECTIONS: Record<FoundationSlug, () => React.ReactElement> = {
  colour: Colour,
  type: TypeStyles,
  spacing: Spacing,
  radius: Radius,
  sizes: Sizes,
  elevation: Elevation,
};

/** One Foundations sub-page: its title, what it holds, then every token in it. */
export function FoundationPage({ slug }: { slug: FoundationSlug }) {
  const f = FOUNDATIONS.find((x) => x.slug === slug)!;
  const Section = SECTIONS[slug];
  return (
    <div className="flex w-full flex-col gap-gap-14">
      <header className="flex flex-col gap-gap-3">
        <span className="type-body-small text-secondary">Foundations</span>
        <Typography variant="page-title">
          {f.title}
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          {f.summary}
        </Typography>
      </header>
      <Section />
    </div>
  );
}
