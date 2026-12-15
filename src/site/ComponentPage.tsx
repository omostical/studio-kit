import Link from "next/link";
import { Badge, Typography } from "@omostical/studio-kit";
import { ArrowUpRight } from "@omostical/studio-kit/icons";
import { componentDoc, type SiteComponent } from "./catalog";
import { CopyPrompt } from "./CopyPrompt";
import { Markdown } from "./Markdown";

/**
 * One component on the docs site: title, status, what it's for and Copy prompt; then the canvas when it has one
 * (Properties · States · Anatomy); then its documentation (import, usage from Figma, props from the code).
 */
export function ComponentPage({ item, canvas }: { item: SiteComponent; canvas?: React.ReactNode }) {
  const doc = componentDoc(item.slug);
  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-gap-14">
      <header className="flex flex-col gap-gap-7">
        <div className="flex flex-col gap-gap-3">
          <p className="type-caption-strong-medium text-secondary">{item.group}</p>
          <div className="flex flex-wrap items-center gap-gap-5">
            <Typography as="h1" variant="subtitle-medium" tone="strong">
              {item.title}
            </Typography>
            <Badge status={item.status === "stable" ? "positive" : "notice"} emphasis="low" size="small">
              {item.status === "stable" ? "Stable" : "Beta"}
            </Badge>
          </div>
          {item.summary && (
            <Typography variant="body-medium" tone="subtle" className="max-w-prose">
              {item.summary}
            </Typography>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-gap-9">
          <CopyPrompt slug={item.slug} title={item.title} />
          {item.classic !== false && (
            <Link href={`/components/all#${item.slug}`} className="inline-flex items-center gap-gap-2 type-label-strong-small text-brand hover:underline">
              Live examples <ArrowUpRight className="size-size-8" aria-hidden="true" />
            </Link>
          )}
        </div>
      </header>

      {canvas && (
        <section aria-label={`${item.title} canvas`} className="-mx-gap-3 sm:mx-0">
          {canvas}
        </section>
      )}

      {doc ? (
        <section aria-labelledby="documentation" className="flex max-w-4xl flex-col gap-gap-9">
          <Typography as="h2" id="documentation" variant="subtitle-small" tone="strong">
            Documentation
          </Typography>
          <Markdown source={doc} headingOffset={1} />
        </section>
      ) : (
        <p className="type-body-medium text-secondary">This component&apos;s documentation hasn&apos;t been generated yet. Run npm run llms:build.</p>
      )}
    </article>
  );
}
