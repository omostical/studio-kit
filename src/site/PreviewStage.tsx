"use client";

import * as React from "react";
import { IconButton, Tooltip } from "@omostical/studio-kit";
import { Moon, Sun } from "@omostical/studio-kit/icons";
import { cn } from "@/lib/utils";

/**
 * The large preview at the top of a component page: a dotted stage with the component in the middle. It starts in the
 * site's light or dark mode, and its own switch shows the other one without changing the page.
 */
export function PreviewStage({ label, children }: { label: string; children: React.ReactNode }) {
  const [dark, setDark] = React.useState<boolean | null>(null);
  const [siteDark, setSiteDark] = React.useState(false);
  React.useEffect(() => {
    const root = document.documentElement;
    const sync = () => setSiteDark(root.getAttribute("data-theme") === "dark");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);
  const isDark = dark ?? siteDark;
  const switchLabel = isDark ? "Show the preview in light mode" : "Show the preview in dark mode";
  return (
    <section
      aria-label={label}
      data-theme={isDark ? "dark" : "light"}
      className="relative overflow-hidden rounded-container-xl border border-default bg-canvas"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-tertiary opacity-30"
        style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)", backgroundSize: "16px 16px" }}
      />
      <div className="absolute right-gap-7 top-gap-7 z-10">
        <Tooltip content={switchLabel}>
          <IconButton size="small" appearance="border" icon={isDark ? <Sun /> : <Moon />} aria-label={switchLabel} onClick={() => setDark(!isDark)} />
        </Tooltip>
      </div>
      <div className={cn("relative flex min-h-size-28 items-center justify-center overflow-x-auto px-gap-9 py-gap-18 sm:px-gap-16")}>
        <div className="flex w-full max-w-3xl flex-col items-center gap-gap-9 text-primary">{children}</div>
      </div>
    </section>
  );
}
