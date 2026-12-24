import { Accordion, Typography } from "@omostical/studio-kit";
import { changelog } from "@/site/catalog";
import { changelogWeeks, type DatedEntry } from "@/site/changelogWeeks";
import type { ChangeKind } from "@/site/highlights";
import { inline, Markdown } from "@/site/Markdown";

export const metadata = {
  title: "Changelog — Canter",
  description: "What's better in Canter and what it means for the screens you build, week by week.",
};

const KINDS: { kind: ChangeKind; label: string }[] = [
  { kind: "added", label: "Added" },
  { kind: "refined", label: "Refined" },
  { kind: "fixed", label: "Fixed" },
];

const anchorLink = "rounded-control-sm outline-none underline-offset-4 hover:underline focus-visible:shadow-focus-base";

/** One row of the page: a label that stays in view on the left while its content scrolls past on the right. */
function Row({ id, label, details, children }: { id: string; label: string; details?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="flex scroll-mt-gap-22 flex-col gap-gap-9 lg:flex-row lg:gap-gap-20">
      <div className="flex shrink-0 flex-wrap items-baseline gap-x-gap-7 gap-y-gap-3 lg:sticky lg:top-gap-22 lg:w-size-28 lg:flex-col lg:self-start">
        <Typography as="h2" id={`${id}-label`} variant="text-sm-medium" tone="strong" numeric>
          <a href={`#${id}`} className={anchorLink}>
            {label}
          </a>
        </Typography>
        {details}
      </div>
      <div className="min-w-0 max-w-2xl flex-1">{children}</div>
    </section>
  );
}

function Entry({ entry }: { entry: DatedEntry }) {
  return (
    <article id={entry.id} aria-labelledby={`${entry.id}-title`} className="flex scroll-mt-gap-22 flex-col gap-gap-7">
      <header className="flex flex-col gap-gap-2">
        <Typography as="h3" id={`${entry.id}-title`} variant="section-title" className="text-balance">
          {entry.title}
        </Typography>
        <Typography as="p" variant="meta" numeric>
          <a href={`#${entry.id}`} className={anchorLink}>
            <time dateTime={entry.date}>{entry.day}</time>
          </a>
        </Typography>
      </header>
      {entry.intro && (
        <Typography as="p" variant="description">
          {inline(entry.intro)}
        </Typography>
      )}
      {KINDS.map(({ kind, label }) => {
        const items = entry.changes[kind];
        if (!items?.length) return null;
        return (
          <div key={kind} className="flex flex-col gap-gap-5">
            <Typography as="h4" variant="text-xs-medium" tone="subtle">
              {label}
            </Typography>
            <ul className="flex max-w-prose list-disc flex-col gap-gap-5 pl-gap-11 type-text-sm text-secondary marker:text-tertiary [&_strong]:font-medium">
              {items.map((item) => (
                <li key={item}>{inline(item)}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </article>
  );
}

/** What's new, week by week (src/site/highlights.ts), then CHANGELOG.md from "Unreleased" down. */
export default function ChangelogPage() {
  return (
    <div className="flex w-full flex-col gap-gap-16 lg:gap-gap-18">
      <header className="flex flex-col gap-gap-3">
        <Typography variant="page-title">Changelog</Typography>
        <Typography variant="description" className="max-w-prose">
          What&apos;s better in Canter and what it means for the screens you build, newest first.
        </Typography>
      </header>

      {changelogWeeks().map((week) => (
        <Row
          key={week.id}
          id={week.id}
          label={week.range}
          details={
            week.version && (
              <Typography as="p" variant="meta" numeric>
                Version {week.version}
              </Typography>
            )
          }
        >
          <div className="flex flex-col gap-gap-16">
            {week.entries.map((entry) => (
              <Entry key={entry.id} entry={entry} />
            ))}
          </div>
        </Row>
      ))}

      <Row id="every-change" label="Every change">
        <Typography variant="description" className="max-w-prose">
          The full record, written for people who change Canter itself. Each line starts with the kind of change: create is
          new, extend adds an option, refine changes how something looks or behaves, and refactor only changes the code
          behind it.
        </Typography>
        <Accordion title="Full list" className="mt-gap-7">
          <Markdown source={changelog()} headingOffset={2} />
        </Accordion>
      </Row>
    </div>
  );
}
