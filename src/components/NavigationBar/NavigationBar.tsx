"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/**
 * NavigationBar — Figma: StudioKIT 2.0 › Navigation Bar (5321:9464) and Assets / Navigation Bar Page.
 * Description: docs/figma-descriptions/navigation-bar.md
 *
 * The app's top bar. Compose it from parts: NavigationBarStart (menu button, logo, then NavigationBarLinks or a
 * Breadcrumbs) and NavigationBarEnd (Search, a SegmentedControl, IconButtons, the account menu).
 *
 * Figma property → prop:  Type=Navigation → NavigationBarLinks with NavigationBarLink · Type=Breadcrumbs → a
 * `Breadcrumbs` in NavigationBarStart · Show/hide Search, Segmented Control, Menu Button → put those components in
 * or leave them out. Navigation Bar Page State Active → `active` (adds aria-current="page").
 *
 * Bar: 64 high (Size/20), padding Gap/3 × Gap/12, bottom border border/default, bg/surface-section. Start and end
 * groups gap Gap/9; links gap Gap/3. Link: 32 high (Size/14), padding Gap/3 × Gap/5, gap Gap/5,
 * Corner Radius/Control/lg, Label/Strong/Small in text/body with an 18px icon; hover bg/fill/ghost-hover, pressed
 * bg/fill/ghost-pressed, active bg/fill/tertiary-subtle with text/primary, disabled text/secondary, focus Focus/Base.
 *
 * Links that don't fit: the strip scrolls sideways inside itself with faded edges (affectUI's tab pattern) and keeps
 * the active link in view. More than about 5 sections belong in a Sidebar.
 *
 * Small screens: the links hide below 768px (`md`); give the bar a menu button that opens the Sidebar there. Hide
 * other end items with `hidden sm:flex` when they don't fit at 375px.
 */

export interface NavigationBarProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * The id of the page's main content (e.g. "main"). Adds a "Skip to content" link as the first thing in the bar,
   * visible only on keyboard focus.
   */
  skipToContentId?: string;
}

const NavigationBar = React.forwardRef<HTMLElement, NavigationBarProps>(({ skipToContentId, className, children, ...props }, ref) => (
  <header
    ref={ref}
    className={cn(
      "relative flex h-size-20 shrink-0 items-center justify-between gap-gap-9 border-b border-default bg-surface-section px-gap-9 py-gap-3 sm:px-gap-12",
      className
    )}
    {...props}
  >
    {skipToContentId && (
      <a
        href={`#${skipToContentId}`}
        className="sr-only rounded-control-lg bg-surface-overlay type-label-strong-small text-primary shadow-elevation-medium outline-none focus-visible:not-sr-only focus-visible:absolute focus-visible:px-gap-7 focus-visible:py-gap-5 focus-visible:left-gap-9 focus-visible:top-gap-3 focus-visible:z-50 focus-visible:shadow-focus-base"
      >
        Skip to content
      </a>
    )}
    {children}
  </header>
));
NavigationBar.displayName = "NavigationBar";

/** Figma "Left Items": the menu button, the logo and the links or breadcrumbs. */
const NavigationBarStart = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex min-w-0 items-center gap-gap-9", className)} {...props} />
));
NavigationBarStart.displayName = "NavigationBarStart";

/** Figma "Right Items": search, a segmented control, icon buttons and the account menu. */
const NavigationBarEnd = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex shrink-0 items-center gap-gap-5 sm:gap-gap-9", className)} {...props} />
));
NavigationBarEnd.displayName = "NavigationBarEnd";

export interface NavigationBarLinksProps extends React.HTMLAttributes<HTMLElement> {
  /** Names the navigation landmark for screen readers. Default "Main". */
  "aria-label"?: string;
}

/**
 * Figma "Navigation Links": the top-level sections, as a `<nav>`. Keep to about 5; an app with more sections puts
 * them in a Sidebar. When the links don't fit beside the end items, the strip scrolls sideways inside itself with
 * faded edges and keeps the active link in view, so it never runs under the search field. Hidden below 768px.
 */
const NavigationBarLinks = React.forwardRef<HTMLElement, NavigationBarLinksProps>(
  ({ className, children, "aria-label": label = "Main", ...props }, ref) => {
    const stripRef = React.useRef<HTMLDivElement>(null);
    const [edges, setEdges] = React.useState({ start: false, end: false });

    React.useEffect(() => {
      const strip = stripRef.current;
      if (!strip) return;
      const update = () => {
        const max = strip.scrollWidth - strip.clientWidth;
        setEdges({ start: strip.scrollLeft > 1, end: strip.scrollLeft < max - 1 });
      };
      // Keep the active link in view: centre it if it starts out of sight.
      const active = strip.querySelector<HTMLElement>('[aria-current="page"]');
      if (active && (active.offsetLeft < strip.scrollLeft || active.offsetLeft + active.offsetWidth > strip.scrollLeft + strip.clientWidth)) {
        strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
      }
      update();
      strip.addEventListener("scroll", update, { passive: true });
      const observer = new ResizeObserver(update);
      observer.observe(strip);
      Array.from(strip.children).forEach((child) => observer.observe(child));
      return () => {
        strip.removeEventListener("scroll", update);
        observer.disconnect();
      };
    }, [children]);

    return (
      <nav ref={ref} aria-label={label} className={cn("hidden min-w-0 md:flex", className)} {...props}>
        <div
          ref={stripRef}
          className={cn(
            // The padding (taken back by the negative margin) leaves room for the focus ring inside the scroller.
            "relative -mx-gap-3 -my-gap-3 flex min-w-0 items-center gap-gap-3 overflow-x-auto px-gap-3 py-gap-3",
            // Hide the scrollbar: the faded edges show there is more, and trackpads, touch and Tab still scroll it.
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            edges.start && "mask-l-from-90%",
            edges.end && "mask-r-from-90%"
          )}
        >
          {children}
        </div>
      </nav>
    );
  }
);
NavigationBarLinks.displayName = "NavigationBarLinks";

export interface NavigationBarLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma "Icon": an 18px icon before the label. */
  icon?: React.ReactNode;
  /** Figma State=Active: the current section. Adds `aria-current="page"`. */
  active?: boolean;
  /** Figma State=Disabled. */
  disabled?: boolean;
  /** Render your own link (e.g. Next.js `Link`) as the link, with the label inside, as the only child. */
  asChild?: boolean;
}

/** One top-level section in the bar (Figma Navigation Bar Page): 32px tall, the logo's height. */
const NavigationBarLink = React.forwardRef<HTMLAnchorElement, NavigationBarLinkProps>(
  ({ icon, active = false, disabled = false, asChild = false, className, children, ...props }, ref) => {
    const classes = cn(
      "inline-flex h-size-14 shrink-0 items-center gap-gap-5 rounded-control-lg px-gap-5 py-gap-3 type-label-strong-small outline-none transition-colors duration-fast focus-visible:shadow-focus-base [&_svg]:size-size-10 [&_svg]:shrink-0",
      active ? "bg-fill-tertiary-subtle text-primary" : "text-body hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed",
      disabled && "pointer-events-none text-secondary",
      className
    );
    const iconNode = icon && (
      <span aria-hidden="true" className={cn("flex", active ? "text-primary" : "text-secondary")}>
        {icon}
      </span>
    );
    const shared = {
      ref,
      className: classes,
      "aria-current": active ? ("page" as const) : undefined,
      "aria-disabled": disabled || undefined,
      ...props,
    };
    if (asChild && React.isValidElement<{ children?: React.ReactNode }>(children)) {
      return (
        <Slot {...shared}>
          {React.cloneElement(children, undefined, (
            <>
              {iconNode}
              {children.props.children}
            </>
          ))}
        </Slot>
      );
    }
    return (
      <a {...shared}>
        {iconNode}
        {children}
      </a>
    );
  }
);
NavigationBarLink.displayName = "NavigationBarLink";

export { NavigationBar, NavigationBarStart, NavigationBarEnd, NavigationBarLinks, NavigationBarLink };
