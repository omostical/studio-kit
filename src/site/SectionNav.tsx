"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** The sticky row of section links under a component's preview; the one on screen is underlined. */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = React.useState(items[0]?.id);
  React.useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );
    els.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="sticky top-0 z-20 -mx-gap-3 overflow-x-auto bg-surface px-gap-3">
      <ul className="flex gap-gap-9 border-b border-subtle">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "-mb-px flex h-size-18 items-center whitespace-nowrap border-b-2 border-transparent type-label-small text-secondary outline-none hover:text-primary focus-visible:shadow-focus-base",
                active === i.id && "border-brand-strong type-label-strong-small text-primary"
              )}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
