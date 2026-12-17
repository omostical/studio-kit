import Link from "next/link";
import { Typography } from "@omostical/studio-kit";
import { cssVar } from "@/tokens/generated";
import { FOUNDATIONS } from "@/site/foundations";

export const metadata = { title: "Foundations — Studio Kit" };

const linkClass = "text-brand underline underline-offset-2 hover:no-underline";

/** Foundations overview: what the tokens are, then a card per sub-page (Colour, Type, Spacing …). */
export default function FoundationsPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-gap-14">
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          Foundations
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          The tokens every component is built from, read from the StudioKIT 2.0 Figma variables. Use them as classes; each
          is also a CSS variable (<code className="font-code">{cssVar("bg/fill/brand")}</code>). To change one, open it in
          the{" "}
          <Link href="/workbench" className={linkClass}>
            workbench
          </Link>
          .
        </Typography>
      </header>
      <ul className="grid gap-gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {FOUNDATIONS.map((f) => (
          <li key={f.slug}>
            <Link
              href={`/foundations/${f.slug}`}
              className="flex h-full flex-col gap-gap-3 rounded-container-lg border border-default bg-surface p-gap-9 outline-none transition-colors duration-150 hover:border-strong hover:bg-surface-section focus-visible:shadow-focus-base"
            >
              <span className="type-label-strong-medium text-primary">{f.title}</span>
              <span className="type-body-small text-secondary">{f.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
