import Link from "next/link";
import { Badge, Typography } from "@omostical/studio-kit";
import { siteComponents } from "@/site/catalog";
import { componentGroups } from "@/site/nav";
export const metadata = {
  title: "Library — Canter",
  description: "Tables, boards, forms, navigation and more for data-heavy apps, with live examples and usage advice.",
};

/** Library: every component, by group, as cards that open its page. */
export default function LibraryPage() {
  const all = siteComponents();
  const beta = all.filter((c) => c.status === "beta").length;
  return (
    <div className="flex w-full flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          Library
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          {all.length} components for data-heavy apps, from a single field to the frame of a whole screen. Open one to try
          it and see how to use it. The {beta} marked Beta are ready to try, but their props may still change.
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

    </div>
  );
}
