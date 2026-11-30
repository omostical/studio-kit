import Link from "next/link";
import { Badge, type BadgeStatus, Card, CardContent, CardDescription, CardHeader, CardTitle, Typography } from "@/components";
import { type Prototype, type PrototypeStatus, screens, templates } from "./catalog";

export const metadata = { title: "Prototypes — Studio Kit" };

const statusBadge: Record<PrototypeStatus, { label: string; status: BadgeStatus }> = {
  draft: { label: "Draft", status: "neutral" },
  review: { label: "In review", status: "info" },
  approved: { label: "Approved", status: "positive" },
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

function PrototypeCard({ item }: { item: Prototype }) {
  const badge = statusBadge[item.status];
  return (
    <li className="flex">
      <Card className="w-full">
        <CardHeader>
          <div className="min-w-0">
            <CardTitle as="h3">
              <Link
                href={`/prototypes/${item.path}`}
                className="rounded-control-sm text-static-text-strong underline-offset-4 hover:underline focus-visible:shadow-focus-base focus-visible:outline-none"
              >
                {item.title}
              </Link>
            </CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="mt-auto flex flex-wrap items-center justify-between gap-gap-5">
          <Badge status={badge.status}>{badge.label}</Badge>
          <Typography as="p" variant="caption-medium" tone="subtle">
            /prototypes/{item.path} · {dateFormat.format(new Date(item.updated))}
          </Typography>
        </CardContent>
      </Card>
    </li>
  );
}

function Section({ id, title, description, items, empty }: { id: string; title: string; description: string; items: Prototype[]; empty: string }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-gap-9">
      <div>
        <Typography as="h2" id={id} variant="subtitle-large">
          {title}
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="mt-gap-3">
          {description}
        </Typography>
      </div>
      {items.length > 0 ? (
        <ul className="m-0 grid list-none gap-gap-9 p-0 sm:grid-cols-2 lg:gap-gap-12">
          {items.map((item) => (
            <PrototypeCard key={item.path} item={item} />
          ))}
        </ul>
      ) : (
        <Typography variant="body-medium" tone="subtle">
          {empty}
        </Typography>
      )}
    </section>
  );
}

/** /prototypes — every template and screen in `catalog.ts`, with its status. */
export default function PrototypesIndex() {
  return (
    <main className="min-h-screen bg-static-fill-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <header>
          <Typography as="h1" variant="title-small">
            Prototypes
          </Typography>
          <Typography variant="body-large" tone="subtle" className="mt-gap-5">
            Screens built from the Studio Kit components. Every pull request gets its own preview link, so you can share
            a screen while it&rsquo;s in review.
          </Typography>
        </header>
        <Section
          id="templates"
          title="Templates"
          description="Starting points for new screens: copy a template's folder, rename it and change the content."
          items={templates}
          empty="No templates yet."
        />
        <Section
          id="screens"
          title="Screens"
          description="Prototypes for real features. Ask for a new one with /prototype in Claude Code."
          items={screens}
          empty="No screens yet. Ask for one with /prototype in Claude Code."
        />
      </div>
    </main>
  );
}
