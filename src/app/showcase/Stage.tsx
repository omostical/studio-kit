"use client";

import * as React from "react";
import Link from "next/link";
import { Button, LinkButton, SegmentedControl, SegmentedControlItem, Typography } from "@omostical/studio-kit";
import { ArrowLeft, Eye, Maximize, Moon, Sun } from "@omostical/studio-kit/icons";

type Theme = "light" | "dark";
type Frame = "desktop" | "mobile";

/**
 * The showcase stage: one component, centred on a soft inset panel (bg-canvas on a bg-surface-section page), with a small control bar for theme and
 * frame width. "Hide controls" (or the H key) clears the bar for a clean screen recording; H or Escape brings it
 * back. The theme is set on <html> so menus, tooltips and other overlays (portalled to <body>) follow it.
 */
export function Stage({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Theme>("light");
  const [frame, setFrame] = React.useState<Frame>("desktop");
  const [controls, setControls] = React.useState(true);
  const showButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const root = document.documentElement;
    const previous = root.getAttribute("data-theme");
    root.setAttribute("data-theme", theme);
    return () => {
      if (previous === null) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", previous);
    };
  }, [theme]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable='true'], [role='menu'], [role='dialog']")) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "h" || event.key === "H") setControls((shown) => !shown);
      else if (event.key === "Escape") setControls(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-surface-section text-body">
      {controls ? (
        <header className="flex flex-wrap items-center justify-between gap-gap-9 px-gap-9 py-gap-7 sm:px-gap-12">
          <div className="flex min-w-0 items-center gap-gap-9">
            <LinkButton asChild variant="secondary" size="small" prefixIcon={<ArrowLeft />}>
              <Link href="/showcase">Showcase</Link>
            </LinkButton>
            <div className="min-w-0">
              <Typography as="h1" variant="label-strong-small" tone="strong" className="truncate">
                {title}
              </Typography>
              <Typography as="p" variant="caption-medium" tone="subtle" className="hidden truncate sm:block">
                {description}
              </Typography>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-gap-5">
            <SegmentedControl aria-label="Theme" size="small" value={theme} onValueChange={(value) => setTheme(value as Theme)}>
              <SegmentedControlItem value="light" icon={<Sun />} aria-label="Light" />
              <SegmentedControlItem value="dark" icon={<Moon />} aria-label="Dark" />
            </SegmentedControl>
            <SegmentedControl aria-label="Frame width" size="small" value={frame} onValueChange={(value) => setFrame(value as Frame)}>
              <SegmentedControlItem value="desktop">Desktop</SegmentedControlItem>
              <SegmentedControlItem value="mobile">375</SegmentedControlItem>
            </SegmentedControl>
            <Button variant="secondary" appearance="ghost" size="small" prefixIcon={<Maximize />} onClick={() => setControls(false)}>
              Hide controls
            </Button>
          </div>
        </header>
      ) : (
        <>
          <Typography as="h1" variant="label-strong-small" className="sr-only">
            {title}
          </Typography>
          {/* Visible only on keyboard focus, so a recording stays clean. */}
          <Button
            ref={showButtonRef}
            variant="secondary"
            appearance="border"
            size="small"
            prefixIcon={<Eye />}
            onClick={() => setControls(true)}
            className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-gap-9 focus-visible:top-gap-9"
          >
            Show controls
          </Button>
        </>
      )}
      {/* The stage: a soft, inset panel on the page, so the component sits on a calm surface with room around it. */}
      <div className={`flex flex-1 px-gap-5 pb-gap-5 sm:px-gap-7 sm:pb-gap-7 ${controls ? "" : "pt-gap-5 sm:pt-gap-7"}`}>
        <div className="flex flex-1 items-center justify-center rounded-container-xl bg-canvas px-gap-9 py-gap-14 sm:px-gap-12">
          <div
            className="flex w-full justify-center"
            // A 375pt phone frame: a device width, not a design value, so no token describes it.
            style={frame === "mobile" ? { maxWidth: 375 } : undefined}
          >
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
