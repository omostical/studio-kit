import { Typography } from "@omostical/studio-kit";
import { changelog } from "@/site/catalog";
import { Markdown } from "@/site/Markdown";

export const metadata = { title: "Changelog — Studio Kit" };

/** CHANGELOG.md, from "Unreleased" down. */
export default function ChangelogPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-gap-14">
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          Changelog
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          Every change to a component or token, newest first. Each line says what kind of change it is: create (new),
          refine (looks only), extend (adds props or values) or refactor (same look and props).
        </Typography>
      </header>
      <Markdown source={changelog()} />
    </div>
  );
}
