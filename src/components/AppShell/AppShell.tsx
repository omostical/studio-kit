"use client";

import * as React from "react";
import { Menu } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/IconButton/IconButton";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { useExitMotion } from "@/components/_shared/overlayMotion";
import type { SidebarProps } from "@/components/Sidebar/Sidebar";

/**
 * AppShell — the frame of an app screen: a full-height Sidebar on the left and the page on the right, with the
 * "Skip to content" link, a header row inside the page and, below 768px, the sidebar as a drawer behind an
 * "Open sidebar" button, over the page dimmed by the scrim (a tap on it closes the drawer). It replaces the recipe
 * each screen used to copy (.agents/rules/screens.md, "App shell").
 *
 * Content area (the designer picks one per project, ask before the first screen):
 * - `inset`: grey canvas; the Sidebar sits on it with no divider; from 768px the page is a white panel 8px in from
 *   the top, right and bottom, with Corner Radius/Container/xl and a border/default edge (affectUI "App Shell Inset").
 * - `flat`: the page fills the rest of the window with straight edges; the Sidebar keeps its background and divider.
 * Below 768px both go edge to edge. The header row stays at the top of the page while it scrolls, at every size,
 * with a border/subtle line under it.
 *
 * The page scrolls inside itself. Children go in a centred column (`width`, default 896px) with the screen gutters
 * (16px on phones, 28px from 640px) and Gap/14 between sections, so put the page header and sections straight in.
 *
 * AppShell controls the Sidebar you pass: it sets its `id`, `divider`, background and `expanded` state, so leave
 * those off (use `sidebarExpanded` / `onSidebarExpandedChange` here instead).
 */

export type AppShellContentArea = "inset" | "flat";

const AREA: Record<AppShellContentArea, { frame: string; sidebar: string; divider: boolean; wrapper: string; main: string }> = {
  inset: {
    frame: "bg-canvas",
    sidebar: "bg-canvas",
    divider: false,
    wrapper: "md:pb-gap-5 md:pr-gap-5 md:pt-gap-5",
    main: "md:rounded-container-xl md:border md:border-default",
  },
  flat: { frame: "bg-surface", sidebar: "", divider: true, wrapper: "", main: "" },
};

const WIDTH = {
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "",
} as const;

const NARROW = "(max-width: 767px)";

export interface AppShellProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /**
   * How the page sits next to the sidebar: `inset` (a rounded white panel on the grey canvas) or `flat` (straight
   * edges, edge to edge). The designer picks one per project; ask, and use the same value on every screen.
   */
  contentArea: AppShellContentArea;
  /** The `Sidebar` with its parts. AppShell sets its id, divider, background and expanded state. */
  sidebar: React.ReactElement<SidebarProps>;
  /**
   * The header row at the top of the page: search, notifications, the account menu. Put actions on the right with
   * `ml-auto`. On phones AppShell puts the "Open sidebar" button before it.
   */
  header?: React.ReactNode;
  /** Widest the content column gets: 768px `3xl` (reading, single forms), 896px `4xl` (default), 1024px `5xl` (data-heavy), or `full`. A project setting: use one value on every screen. */
  width?: keyof typeof WIDTH;
  /** Sidebar expanded (labels) or collapsed (icon rail); on phones, whether the drawer is open. Controlled. */
  sidebarExpanded?: boolean;
  /** Starting state when `sidebarExpanded` isn't controlled. Default `true`; phones always start closed. */
  defaultSidebarExpanded?: boolean;
  /** Called when the sidebar opens, closes, expands or collapses. */
  onSidebarExpandedChange?: (expanded: boolean) => void;
  /** The `id` of the page (`main`), which the skip link jumps to. Default "main". */
  mainId?: string;
  /** Text of the skip link, the first thing a keyboard reaches. Default "Skip to content". */
  skipLinkLabel?: string;
  /** Name of the button that opens the sidebar on phones. Default "Open sidebar". */
  openSidebarLabel?: string;
  /** The page: its header (h1) and sections. */
  children?: React.ReactNode;
}

const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(
  (
    {
      contentArea,
      sidebar,
      header,
      width = "4xl",
      sidebarExpanded,
      defaultSidebarExpanded = true,
      onSidebarExpandedChange,
      mainId = "main",
      skipLinkLabel = "Skip to content",
      openSidebarLabel = "Open sidebar",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const area = AREA[contentArea];
    const sidebarId = React.useId().replace(/:/g, "") + "-sidebar";
    const [uncontrolled, setUncontrolled] = React.useState(defaultSidebarExpanded);
    const expanded = sidebarExpanded ?? uncontrolled;
    const [narrow, setNarrow] = React.useState(false);
    const menuRef = React.useRef<HTMLButtonElement>(null);
    const drawerRef = React.useRef<HTMLDivElement>(null);
    const wasOpen = React.useRef(false);
    // Phones: the drawer stays on screen, and the sidebar stays expanded, until both have animated out.
    const { mounted: drawerMounted, state: drawerState, ref: scrimRef } = useExitMotion<HTMLDivElement>(narrow && expanded);
    const drawerShown = narrow && drawerMounted;
    const shown = expanded || drawerShown;

    const setExpanded = (next: boolean) => {
      if (sidebarExpanded === undefined) setUncontrolled(next);
      onSidebarExpandedChange?.(next);
      sidebar.props.onExpandedChange?.(next);
    };

    React.useEffect(() => {
      const query = window.matchMedia(NARROW);
      const apply = () => setNarrow(query.matches);
      apply();
      query.addEventListener("change", apply);
      return () => query.removeEventListener("change", apply);
    }, []);

    // Phones: opening the drawer moves focus to the sidebar itself, not its first button, whose tooltip would open and
    // cover the title; Tab goes to that button next. Closing it (Escape, a click outside, a link) brings
    // focus back to the "Open sidebar" button when focus was in the drawer or got lost.
    React.useEffect(() => {
      if (!narrow) {
        wasOpen.current = false;
        return;
      }
      if (expanded && !wasOpen.current) {
        // Not by id: after hydration, useId can differ from the id in server-rendered HTML.
        requestAnimationFrame(() => drawerRef.current?.querySelector<HTMLElement>("aside")?.focus());
      } else if (!expanded && wasOpen.current) {
        const active = document.activeElement;
        if (!active || active === document.body || drawerRef.current?.contains(active)) {
          requestAnimationFrame(() => menuRef.current?.focus());
        }
      }
      wasOpen.current = expanded;
    }, [narrow, expanded]);

    const sidebarElement = React.cloneElement(sidebar, {
      id: sidebarId,
      divider: area.divider,
      className: cn(area.sidebar, drawerShown && "motion-drawer motion-drawer-left outline-none", sidebar.props.className),
      ...(drawerShown && { "data-state": drawerState, tabIndex: -1 }),
      expanded: shown,
      onExpandedChange: setExpanded,
    });

    return (
      <div ref={ref} className={cn("flex h-screen", area.frame, className)} {...props}>
        <a
          href={`#${mainId}`}
          className="sr-only focus:not-sr-only focus:fixed focus:left-gap-5 focus:top-gap-5 focus:z-50 focus:rounded-control-lg focus:bg-surface focus:px-gap-7 focus:py-gap-5 focus:text-primary focus:shadow-focus-base"
        >
          {skipLinkLabel}
        </a>
        {/* Phones: closed, the sidebar is gone and the page goes edge to edge; open, it lies over the dimmed page. */}
        {drawerShown && (
          <div
            ref={scrimRef}
            data-state={drawerState}
            aria-hidden="true"
            className="motion-scrim fixed inset-0 z-40 bg-scrim md:hidden"
            onClick={() => setExpanded(false)}
          />
        )}
        <div
          ref={drawerRef}
          inert={drawerShown && !expanded}
          className={cn(
            "h-full shrink-0",
            shown ? "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50" : "max-md:hidden"
          )}
        >
          {sidebarElement}
        </div>

        <div className={cn("flex min-w-0 flex-1 flex-col", area.wrapper)}>
          <main
            id={mainId}
            tabIndex={-1}
            className={cn("flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-surface outline-none", area.main)}
          >
            <header
              className={cn(
                "sticky top-0 z-30 flex items-center gap-gap-5 border-b border-subtle bg-surface px-gap-9 py-gap-5 sm:px-gap-13 md:pt-gap-7",
                !header && "md:hidden"
              )}
            >
              <Tooltip content={openSidebarLabel}>
                <IconButton
                  ref={menuRef}
                  size="small"
                  icon={<Menu />}
                  aria-label={openSidebarLabel}
                  aria-controls={sidebarId}
                  aria-expanded={narrow ? expanded : undefined}
                  className="md:hidden"
                  onClick={() => setExpanded(true)}
                />
              </Tooltip>
              {header}
            </header>
            <div className="px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16">
              <div className={cn("mx-auto flex flex-col gap-gap-14", WIDTH[width])}>{children}</div>
            </div>
          </main>
        </div>
      </div>
    );
  }
);
AppShell.displayName = "AppShell";

export { AppShell };
