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
 * groups gap Gap/9; links gap Gap/3. Link: Components/Forms/Small (32) high, padding Gap/3 × Gap/5, gap Gap/5,
 * Corner Radius/Control/lg, Label/Strong/Small in text/body with an 18px icon; hover bg/fill/ghost-hover, pressed
 * bg/fill/ghost-pressed, active bg/fill/tertiary-subtle with text/primary, disabled text/secondary, focus Focus/Base.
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

/** Figma "Navigation Links": the top-level sections, as a `<nav>`. Keep to about 5–7. Hidden below 768px. */
const NavigationBarLinks = React.forwardRef<HTMLElement, NavigationBarLinksProps>(
  ({ className, "aria-label": label = "Main", ...props }, ref) => (
    <nav ref={ref} aria-label={label} className={cn("hidden min-w-0 items-center gap-gap-3 md:flex", className)} {...props} />
  )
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
      "inline-flex h-size-14 shrink-0 items-center gap-gap-5 rounded-control-lg px-gap-5 py-gap-3 type-label-strong-small outline-none transition-colors duration-150 focus-visible:shadow-focus-base [&_svg]:size-size-10 [&_svg]:shrink-0",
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
