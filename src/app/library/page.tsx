import Link from "next/link";
import { Badge, Typography } from "@omostical/studio-kit";
import { siteComponents } from "@/site/catalog";
import { componentGroups } from "@/site/nav";
export const metadata = {
  title: "Library — Canter",
  description: "Tables, boards, forms and navigation for data-heavy apps. See when to use each one, what to use instead, and the code.",
};

/** Library: every component, by group, as cards that open its page. */
export default function LibraryPage() {
  const all = siteComponents();
  const beta = all.filter((c) => c.status === "beta").length;
  return (
    <div className="flex w-full flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-3">
        <Typography variant="page-title">
          Library
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          {all.length} components for screens people work in all day. Each page helps you decide first: when to use it, what to
          use instead, then the code. The {beta} marked Beta work today, but their props may still change.
        </Typography>
      </header>

      {componentGroups.map((g) => {
        const items = all.filter((c) => c.group === g.name);
        return (
          <section key={g.name} aria-labelledby={`group-${g.name}`} className="flex flex-col gap-gap-9">
            <div className="flex flex-wrap items-baseline gap-x-gap-5 gap-y-gap-2">
              <Typography as="h2" id={`group-${g.name}`} variant="section-title">
                {g.name}
              </Typography>
              <span className="type-caption-medium text-secondary">{items.length}</span>
              <Typography variant="description" className="basis-full">
                {g.intro}
              </Typography>
            </div>
            <ul className="grid gap-gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/components/${c.slug}`}
                    className="flex h-full flex-col gap-gap-3 rounded-container-lg border border-default bg-surface p-gap-9 outline-none transition-colors duration-fast hover:border-strong hover:bg-surface-section focus-visible:shadow-focus-base"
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

    </div>
  );
}
