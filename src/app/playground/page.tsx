import { Typography } from "@omostical/studio-kit";
import { ComingSoon } from "@/site/ComingSoon";

export const metadata = { title: "Playground — Canter" };

export default function Page() {
  return (
    <div className="flex w-full flex-col gap-gap-16">
      <header className="flex flex-col gap-gap-3">
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          Playground
        </Typography>
        <Typography variant="body-medium" tone="subtle" className="max-w-prose">
          Two or more components working together in a real product moment, for you to try.
        </Typography>
      </header>
      <ComingSoon title="Coming soon" description="The Playground is a work in progress." />
    </div>
  );
}
