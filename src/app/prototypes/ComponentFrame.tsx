import * as React from "react";
import { Typography } from "@/components";

/**
 * The frame for component prototypes (one module or section, not a whole product screen). Built from the
 * "PLAYGROUND TEMPLATE" frame in Figma: on a white page, one 16px-radius box with a hairline border; inside it, a
 * soft grey stage (16px inset, 3:2 on desktop) with the component centred on it; under the stage, the title and a
 * one-line description.
 *
 * The caption comes first in the DOM (so the h1 is read before the component's own headings) and is shown last.
 * Product prototypes that fill a page (dashboards, settings) use the page shell in `.agents/rules/screens.md`
 * instead.
 */
export function ComponentFrame({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-surface-section px-gap-5 py-gap-9 sm:px-gap-12 sm:py-gap-19">
      <div className="mx-auto flex max-w-5xl flex-col rounded-container-xl border border-subtle p-gap-5 sm:p-gap-9">
        <div className="order-last flex flex-col gap-gap-3 px-gap-5 pb-gap-9 pt-gap-11 sm:pb-gap-13 sm:pt-gap-12">
          <Typography as="h1" variant="subtitle-small">
            {title}
          </Typography>
          <Typography variant="body-medium" tone="subtle">
            {description}
          </Typography>
        </div>
        <div className="flex items-center justify-center rounded-container-xl bg-surface-muted px-gap-5 py-gap-12 sm:aspect-3/2 sm:px-gap-14 sm:py-gap-16">
          <div className="w-full min-w-0">{children}</div>
        </div>
      </div>
    </main>
  );
}
