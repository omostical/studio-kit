import Link from "next/link";
import { Badge, Button, EmptyState, LinkButton, Typography } from "@omostical/studio-kit";
import { ArrowUpRight } from "@omostical/studio-kit/icons";
import { ComingSoon } from "@/site/ComingSoon";
import { ScaledPreview } from "@/site/ScaledPreview";
import { STATUS_LABEL, workGroups, type WorkItem, type WorkSection } from "@/site/work";

const BADGE = { draft: "neutral", review: "info", approved: "positive" } as const;
const SOURCE = { prototype: "Prototype", template: "Template", showcase: "Showcase scene" } as const;

export const SECTION_INFO: Record<WorkSection, { title: string; intro: string }> = {
  patterns: {
    title: "Patterns",
    intro: "A few components working together on one job, with the rules of an industry built in. Use one as it is, or take it apart to see how it handles the difficult cases.",
  },
  templates: {
    title: "Templates",
    intro: "Whole screens to start from, such as a dashboard with its sidebar, tables and charts. Replace the sample data with yours.",
  },
  lab: {
    title: "Lab",
    intro: "Private: work in progress, labs and reviews. Nothing links here, and the public site doesn't have this page.",
  },
};

/** The /patterns, /templates and /lab index: each group as cards that open the item's page. */
export function WorkIndex({ section }: { section: WorkSection }) {
  const info = SECTION_INFO[section];
  const groups = workGroups(section);
  return (
    <div className="flex w-full flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-3">
        <Typography variant="page-title">
          {info.title}
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          {info.intro}
        </Typography>
      </header>
      {groups.length === 0 && (
        <EmptyState
          title={`No ${info.title.toLowerCase()} yet`}
          description="We're building the first ones. Until then, start from the components in the Library."
          action={
            <Button asChild variant="secondary" appearance="border">
              <Link href="/library">Browse the library</Link>
            </Button>
          }
        />
      )}
      {groups.map((g) => (
        <section key={g.name} aria-labelledby={`group-${g.name}`} className="flex flex-col gap-gap-9">
          <div className="flex items-baseline gap-gap-5">
            <Typography as="h2" id={`group-${g.name}`} variant="section-title">
              {g.name}
            </Typography>
            <span className="type-caption-medium text-secondary">{g.items.length}</span>
          </div>
          <ul className="grid gap-gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${section}/${p.slug}`}
                  className="flex h-full flex-col gap-gap-3 rounded-container-lg border border-default bg-surface p-gap-9 outline-none transition-colors duration-fast hover:border-strong hover:bg-surface-section focus-visible:shadow-focus-base"
                >
                  <span className="flex items-center gap-gap-5">
                    <span className="truncate type-label-strong-medium text-primary">{p.title}</span>
                    {section === "lab" && p.status && (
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
      ))}
      {section === "patterns" && (
        <ComingSoon title="More sales patterns are coming" description="We add each one when it handles the difficult cases, not only the tidy ones." />
      )}
    </div>
  );
}

/**
 * One Patterns, Templates or Lab entry on the docs site: its name, status and purpose, then the live page in a frame.
 * The prototype itself stays a full-screen route (`src`), so "Open full screen" shows it without the docs around it.
 */
export function WorkPage({ item, section, group }: { item: WorkItem; section: WorkSection; group: string }) {
  return (
    <article className="flex w-full flex-col gap-gap-12">
      <header className="flex flex-col gap-gap-7">
        <nav aria-label="Breadcrumb" className="type-body-small text-secondary">
          <Link href={`/${section}`} className="hover:text-primary hover:underline">
            {SECTION_INFO[section].title}
          </Link>
          <span aria-hidden="true" className="px-gap-3">
            /
          </span>
          <span>{group}</span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-gap-9">
          <div className="flex min-w-0 flex-col gap-gap-3">
            <div className="flex flex-wrap items-center gap-gap-5">
              <Typography variant="page-title">
                {item.title}
              </Typography>
              {section === "lab" && item.status && (
                <Badge status={BADGE[item.status]} size="small">
                  {STATUS_LABEL[item.status]}
                </Badge>
              )}
            </div>
            <Typography variant="body-medium" tone="subtle" className="max-w-prose">
              {item.description}
            </Typography>
            <Typography variant="caption-medium" tone="subtle">
              {section === "lab" ? `${SOURCE[item.source]} · updated ` : "Updated "}
              <time dateTime={item.updated}>{item.updated}</time>
            </Typography>
          </div>
          <LinkButton asChild size="small" suffixIcon={<ArrowUpRight />}>
            <a href={item.src} target="_blank" rel="noopener noreferrer">
              Open full screen
            </a>
          </LinkButton>
        </div>
      </header>
      <div className="overflow-hidden rounded-container-lg border border-default bg-canvas">
        <ScaledPreview src={item.src} title={`${item.title}, live preview`} />
      </div>
    </article>
  );
}
