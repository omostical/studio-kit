import Link from "next/link";
import { Badge, LinkButton, Typography } from "@omostical/studio-kit";
import { ArrowUpRight } from "@omostical/studio-kit/icons";
import { STATUS_LABEL, type WorkItem } from "@/site/work";

const BADGE = { draft: "neutral", review: "info", approved: "positive" } as const;
const SOURCE = { prototype: "Prototype", template: "Template", showcase: "Showcase scene" } as const;

/**
 * One page, template or pattern on the docs site: its name, status and purpose, then the live page in a frame. The
 * prototype itself stays a full-screen route (`src`), so "Open full screen" shows it without the docs around it.
 */
export function WorkPage({ item, section }: { item: WorkItem; section: "Pages" | "Templates" | "Patterns" | "Labs" }) {
  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-gap-12">
      <header className="flex flex-col gap-gap-7">
        <nav aria-label="Breadcrumb" className="type-body-small text-secondary">
          <Link href="/library" className="hover:text-primary hover:underline">
            Library
          </Link>
          <span aria-hidden="true" className="px-gap-3">
            /
          </span>
          <span>{section}</span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-gap-9">
          <div className="flex min-w-0 flex-col gap-gap-3">
            <div className="flex flex-wrap items-center gap-gap-5">
              <Typography as="h1" variant="subtitle-medium" tone="strong">
                {item.title}
              </Typography>
              {item.status && (
                <Badge status={BADGE[item.status]} size="small">
                  {STATUS_LABEL[item.status]}
                </Badge>
              )}
            </div>
            <Typography variant="body-medium" tone="subtle" className="max-w-prose">
              {item.description}
            </Typography>
            <Typography variant="caption-medium" tone="subtle">
              {SOURCE[item.source]} · updated <time dateTime={item.updated}>{item.updated}</time>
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
        <iframe src={item.src} title={`${item.title}, live preview`} className="block aspect-3/4 w-full sm:aspect-16/10" />
      </div>
    </article>
  );
}
