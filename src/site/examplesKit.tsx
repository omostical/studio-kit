"use client";

import * as React from "react";
import { PreviewBare, PreviewBareContext } from "./PreviewFrame";

/*
 * The pieces every example file uses: which component's examples to show (ExamplesContext), one component's set of
 * examples (ComponentSection) and one titled example (SubBlock). Examples.tsx and ExamplesMore.tsx both use them;
 * src/site/catalog.ts finds the components with examples by scanning those files for `<ComponentSection id="…"`.
 */

/** Which component's examples to show, and which part: the first example (the big preview) or the rest. */
export const ExamplesContext = React.createContext<{ slug: string; part: "hero" | "rest" }>({ slug: "", part: "rest" });


/** One component's examples. The first child is the big preview (`hero`); the rest are shown under it. */
export function ComponentSection({ id, children }: { id: string; eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  const { slug, part } = React.useContext(ExamplesContext);
  if (id !== slug) return null;
  const items = React.Children.toArray(children);
  if (part === "hero") return <PreviewBare>{items[0]}</PreviewBare>;
  return <>{items.slice(1)}</>;
}

/** One titled example. Inside the hero only its preview shows. */
export function SubBlock({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  const bare = React.useContext(PreviewBareContext);
  if (bare) return <>{children}</>;
  return (
    <div className="flex flex-col gap-gap-7">
      <h3 id={id} className="scroll-mt-gap-16 type-label-strong-medium text-primary">
        {title}
      </h3>
      {children}
    </div>
  );
}

