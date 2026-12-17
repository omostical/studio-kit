import Link from "next/link";
import { Badge, Typography } from "@omostical/studio-kit";
import { siteComponents } from "@/site/catalog";
import { componentGroups } from "@/site/nav";
import { STATUS_LABEL, labs, pageTemplates, pages, patterns, type WorkItem } from "@/site/work";

const BADGE = { draft: "neutral", review: "info", approved: "positive" } as const;

/** One section of built work (Pages, Templates, Patterns): cards that open its docs page. */
function WorkSection({ id, title, intro, base, items }: { id: string; title: string; intro: string; base: string; items: WorkItem[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-gap-16 flex-col gap-gap-9">
      <div className="flex flex-col gap-gap-3">
        <div className="flex items-baseline gap-gap-5">
          <Typography as="h2" id={`${id}-title`} variant="subtitle-small" tone="strong">
            {title}
          </Typography>
          <span className="type-caption-medium text-secondary">{items.length}</span>
        </div>
        <Typography variant="body-small" tone="subtle">
          {intro}
        </Typography>
      </div>
      <ul className="grid gap-gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.slug}>
            <Link
              href={`${base}/${p.slug}`}
              className="flex h-full flex-col gap-gap-3 rounded-container-lg border border-default bg-surface p-gap-9 outline-none transition-colors duration-150 hover:border-strong hover:bg-surface-section focus-visible:shadow-focus-base"
            >
              <span className="flex items-center gap-gap-5">
                <span className="type-label-strong-medium text-primary">{p.title}</span>
                {p.status && (
                  <Badge status={BADGE[p.status]} size="small">
                    {STATUS_LABEL[p.status]}
                  </Badge>
                )}
              </span>
              <span className="type-body-small text-secondary">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const metadata = { title: "Library — Studio Kit" };

/** Library: everything in the kit — components by group, then the pages, templates and patterns built from them. */
export default function LibraryPage() {
  const all = siteComponents();
  const beta = all.filter((c) => c.status === "beta").length;
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          Library
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          {all.length} React components built from the StudioKIT 2.0 Figma library, and the {pages().length} pages,{" "}
          {pageTemplates().length} templates and {patterns().length} patterns built from them. Stable components are the
          default answer; the {beta} in beta are in code, but their props may still change.
        </Typography>
      </header>

      {componentGroups.map((g) => {
        const items = all.filter((c) => c.group === g.name);
        return (
          <section key={g.name} aria-labelledby={`group-${g.name}`} className="flex flex-col gap-gap-9">
            <div className="flex items-baseline gap-gap-5">
              <Typography as="h2" id={`group-${g.name}`} variant="subtitle-small" tone="strong">
                {g.name}
              </Typography>
              <span className="type-caption-medium text-secondary">{items.length}</span>
            </div>
            <ul className="grid gap-gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/components/${c.slug}`}
                    className="flex h-full flex-col gap-gap-3 rounded-container-lg border border-default bg-surface p-gap-9 outline-none transition-colors duration-150 hover:border-strong hover:bg-surface-section focus-visible:shadow-focus-base"
                  >
                    <span className="flex items-center gap-gap-5">
                      <span className="type-label-strong-medium text-primary">{c.title}</span>
                      {c.status === "beta" && (
                        <Badge status="notice" emphasis="low" size="small">
                          Beta
                        </Badge>
                      )}
                    </span>
                    <span className="type-body-small text-secondary">{c.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <WorkSection id="pages" title="Pages" intro="Whole screens built from the kit, with their review status." base="/pages" items={pages()} />
      <WorkSection id="templates" title="Templates" intro="Starting points: copy one to begin a new page." base="/pages" items={pageTemplates()} />
      <WorkSection id="patterns" title="Patterns" intro="One module or component in a real product moment." base="/patterns" items={patterns()} />
      <WorkSection id="labs" title="Labs" intro="Options side by side, to pick a design direction before the kit changes." base="/pages" items={labs()} />
    </div>
  );
}
