"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronDown, ChevronRight, ChevronsUpDown, PanelLeft, Search as SearchIcon, X } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/IconButton/IconButton";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { ProgressBar } from "@/components/ProgressBar/ProgressBar";
import { Avatar } from "@/components/Avatar/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/DropdownMenu/DropdownMenu";

/**
 * Sidebar — Figma: StudioKIT 2.0 › Sidebar (5240:20822) and Assets / Sidebar Item (5240:11629).
 * Description: docs/figma-descriptions/sidebar.md
 *
 * The app's main side navigation. Compose it from parts, top to bottom:
 * SidebarHeader (logo, product name, collapse button; `menu` makes the name a workspace switcher) · SidebarSwitcher
 * (Figma "App Switch", a bordered switcher under the header, usually a DropdownMenuTrigger) · SidebarContent (the `<nav>`) with SidebarItem, SidebarGroup and SidebarSeparator ·
 * SidebarFooter (settings, help, the account menu).
 *
 * Figma property → prop:  Expanded → `expanded` / `defaultExpanded` / `onExpandedChange` · Divider → `divider` (the
 * right border) · App Switch → SidebarSwitcher · Template → how you compose the parts. Sidebar Item Type:
 * Icon Navigation and Thumbnail → SidebarItem `icon` (an icon, or a Thumbnail / Avatar for spaces and projects) ·
 * Group → SidebarGroup `label` · Folder → SidebarGroup `collapsible` · Divider → SidebarSeparator. Nesting Level 1 →
 * `level={1}`. Show/hide Shortcut → `shortcut`, Badge → `badge`. State Active → `active` (adds aria-current="page").
 *
 * Panel: bg/surface-section, padding Gap/7 × Gap/5, gap Gap/7, 260 wide (52 collapsed; no container-width token,
 * GAPS.md), right border border/subtle. Item: min height Size/14 (32), padding Gap/3 × Gap/5, gap Gap/5,
 * Corner Radius/Control/lg, Label/Strong/Small in text/body, 20px icon; hover bg/fill/ghost-hover, pressed
 * bg/fill/ghost-pressed, active bg/fill/tertiary-subtle with text/primary, disabled text/secondary, focus Focus/Base.
 * Group label: Caption/Strong/Medium in text/secondary. Collapsed: icons only, each label in a Tooltip.
 *
 * Below 768px the sidebar starts collapsed as a 52px rail, and expanding it lays the full panel over the page;
 * Escape, a click outside or choosing a link collapses it again.
 */

interface SidebarContextValue {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  narrow: boolean;
  toggleRef: React.RefObject<HTMLButtonElement | null>;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

/** Reads the nearest Sidebar's state: `expanded`, `setExpanded` and `narrow` (below 768px). Use it inside a Sidebar. */
function useSidebar() {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("Sidebar parts must be used inside <Sidebar>");
  return ctx;
}

const NARROW = "(max-width: 767px)";

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Names the sidebar landmark for screen readers (default "Sidebar"); use the product or workspace name. */
  "aria-label"?: string;
  /** Figma "Expanded": full width with labels (`true`), or a 52px rail of icons (`false`). Controlled. */
  expanded?: boolean;
  /** Starting state when `expanded` isn't controlled. Default `true`, but always collapsed below 768px. */
  defaultExpanded?: boolean;
  /** Called when the collapse button, Escape, a click outside or (on small screens) choosing a link changes the state. */
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Divider": the line on the right edge. Default `true`; turn it off when the page already has an edge. */
  divider?: boolean;
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ expanded: expandedProp, defaultExpanded = true, onExpandedChange, divider = true, className, children, ...props }, ref) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultExpanded);
    const [narrow, setNarrow] = React.useState(false);
    const expanded = expandedProp ?? uncontrolled;
    const panelRef = React.useRef<HTMLElement>(null);
    const toggleRef = React.useRef<HTMLButtonElement>(null);

    const setExpanded = React.useCallback(
      (next: boolean) => {
        if (expandedProp === undefined) setUncontrolled(next);
        onExpandedChange?.(next);
      },
      [expandedProp, onExpandedChange]
    );

    // Collapse to a rail on small screens, on first render and whenever the window becomes narrow.
    React.useEffect(() => {
      const query = window.matchMedia(NARROW);
      const apply = () => {
        setNarrow(query.matches);
        if (query.matches) setExpanded(false);
      };
      apply();
      query.addEventListener("change", apply);
      return () => query.removeEventListener("change", apply);
      // Runs once: setExpanded changes identity with the controlled value, and re-running would re-collapse.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // On small screens the expanded panel lies over the page: Escape or a click outside closes it.
    React.useEffect(() => {
      if (!narrow || !expanded) return;
      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setExpanded(false);
          // The collapse button gives way to the expand button: focus it once it has rendered.
          requestAnimationFrame(() => toggleRef.current?.focus());
        }
      };
      const onPointer = (event: PointerEvent) => {
        const target = event.target instanceof Node ? event.target : null;
        // Menus and tooltips opened from the sidebar are portalled to <body>; leave clicks inside them alone.
        if (target && !panelRef.current?.contains(target) && !(target instanceof Element && target.closest("[data-radix-popper-content-wrapper]"))) {
          setExpanded(false);
        }
      };
      document.addEventListener("keydown", onKey);
      document.addEventListener("pointerdown", onPointer);
      return () => {
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("pointerdown", onPointer);
      };
    }, [narrow, expanded, setExpanded]);

    const value = React.useMemo(() => ({ expanded, setExpanded, narrow, toggleRef }), [expanded, setExpanded, narrow]);

    return (
      <SidebarContext.Provider value={value}>
        {/* The rail keeps its 52px in the layout on small screens while the expanded panel lies over the page. */}
        <div
          className={cn(
            "relative h-full shrink-0",
            // token-lint-ignore: Figma Sidebar widths 260 and 52 (no container-width token, GAPS.md)
            narrow ? "w-[52px]" : expanded ? "w-[260px]" : "w-[52px]"
          )}
        >
          <aside
            ref={(node) => {
              panelRef.current = node;
              if (typeof ref === "function") ref(node);
              else if (ref) ref.current = node;
            }}
            data-expanded={expanded}
            // A complementary landmark needs a name; pass `aria-label` to name it after the product ("Acme").
            aria-label="Sidebar"
            className={cn(
              "flex h-full flex-col gap-gap-7 overflow-hidden bg-surface-section px-gap-5 py-gap-7",
              // token-lint-ignore: Figma Sidebar widths 260 and 52 (no container-width token, GAPS.md)
              expanded ? "w-[260px]" : "w-[52px]",
              divider && "border-r border-subtle",
              narrow && expanded && "absolute inset-y-0 left-0 z-40 shadow-elevation-medium",
              className
            )}
            {...props}
          >
            {children}
          </aside>
        </div>
      </SidebarContext.Provider>
    );
  }
);
Sidebar.displayName = "Sidebar";

export interface SidebarHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /**
   * The product mark, 32px: a Thumbnail, a square Avatar or your logo. When collapsed it stays in the rail and turns
   * into the expand button on hover or keyboard focus.
   */
  logo?: React.ReactNode;
  /** The product or workspace name. */
  title: React.ReactNode;
  /** A second line under the name (Template 3), e.g. the plan. */
  description?: React.ReactNode;
  /**
   * Makes the logo and name one button that opens a menu: the workspace switcher in the header ("Acme ▾"). Pass
   * `DropdownMenuItem`s (Invite people, Workspace settings, a "Switch workspace" submenu…). Use this or
   * SidebarSwitcher, not both.
   */
  menu?: React.ReactNode;
  /** Show the collapse button (Figma "Prefix" Icon Button). Default `true`. */
  collapsible?: boolean;
}

/**
 * The top row of the Sidebar in Figma: logo, name and the collapse button. Collapsed, only the logo stays, and it
 * becomes the expand button (without a logo, the expand button shows on its own).
 */
const SidebarHeader = React.forwardRef<HTMLDivElement, SidebarHeaderProps>(
  ({ logo, title, description, menu, collapsible = true, className, ...props }, ref) => {
    const { expanded, setExpanded, toggleRef } = useSidebar();
    const toggleLabel = expanded ? "Collapse sidebar" : "Expand sidebar";
    const name = (
      <span className="flex min-w-0 flex-col text-left">
        <span className="truncate type-label-strong-small text-control">{title}</span>
        {description != null && <span className="truncate type-caption-medium text-secondary">{description}</span>}
      </span>
    );
    return (
      <div ref={ref} className={cn("flex min-h-size-16 items-center gap-gap-7 py-gap-3", expanded && "pl-gap-5", className)} {...props}>
        {expanded &&
          (menu != null ? (
            <div className="flex min-w-0 flex-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="-ml-gap-3 flex min-w-0 items-center gap-gap-5 rounded-control-lg px-gap-3 py-gap-2 outline-none transition-colors duration-fast hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed focus-visible:shadow-focus-base"
                  >
                    {logo && <span className="flex shrink-0">{logo}</span>}
                    {name}
                    <ChevronDown aria-hidden="true" className="size-size-7 shrink-0 text-secondary" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">{menu}</DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <>
              {logo && <span className="flex shrink-0">{logo}</span>}
              <span className="flex min-w-0 flex-1">{name}</span>
            </>
          ))}
        {collapsible && (
          <Tooltip content={toggleLabel} side="right">
            {!expanded && logo ? (
              // Collapsed with a logo: the logo is the expand button, and shows the panel icon on hover or focus.
              <button
                ref={toggleRef}
                type="button"
                aria-label={toggleLabel}
                aria-expanded={expanded}
                onClick={(event) => {
                  setExpanded(true);
                  // This button gives way to the collapse button. After a key press (detail 0), keep focus on the
                  // toggle; after a click or tap, don't, or its tooltip would cover the name.
                  if (event.detail === 0) requestAnimationFrame(() => toggleRef.current?.focus());
                }}
                className="group mx-auto flex size-forms-small shrink-0 items-center justify-center rounded-control-lg text-body outline-none transition-colors duration-fast hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed focus-visible:shadow-focus-base"
              >
                <span aria-hidden="true" className="flex group-hover:hidden group-focus-visible:hidden">
                  {logo}
                </span>
                <PanelLeft aria-hidden="true" className="hidden size-size-9 group-hover:block group-focus-visible:block" />
              </button>
            ) : (
              <IconButton
                ref={toggleRef}
                size="small"
                icon={<PanelLeft />}
                aria-label={toggleLabel}
                aria-expanded={expanded}
                onClick={(event) => {
                  setExpanded(!expanded);
                  // Collapsing swaps in the logo's expand button; after a key press, move focus to it.
                  if (expanded && logo && event.detail === 0) requestAnimationFrame(() => toggleRef.current?.focus());
                }}
                className={cn(!expanded && "mx-auto")}
              />
            )}
          </Tooltip>
        )}
      </div>
    );
  }
);
SidebarHeader.displayName = "SidebarHeader";

export interface SidebarSwitcherProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** The current workspace, team or app. */
  title: string;
  /** A second line, e.g. "31 seats". */
  description?: React.ReactNode;
}

/**
 * Figma "App Switch": the current workspace, team or app, as a button that opens a switcher. Put it in a
 * `DropdownMenuTrigger asChild`. When the sidebar is collapsed it shrinks to a 36px button; its name stays readable to
 * screen readers.
 */
const SidebarSwitcher = React.forwardRef<HTMLButtonElement, SidebarSwitcherProps>(
  ({ title, description, className, ...props }, ref) => {
    const { expanded } = useSidebar();
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "flex shrink-0 items-center rounded-control-lg border border-control bg-field text-left shadow-forms-base outline-none transition-colors duration-fast hover:bg-fill-ghost-hover focus-visible:shadow-focus-base",
          expanded ? "min-h-size-19 w-full gap-gap-5 px-gap-7 py-gap-5" : "mx-auto size-size-15 justify-center",
          className
        )}
        {...props}
      >
        <span className={cn("flex min-w-0 flex-1 flex-col", !expanded && "sr-only")}>
          <span className="truncate type-label-strong-small text-control">{title}</span>
          {description != null && <span className="truncate type-label-small text-secondary">{description}</span>}
        </span>
        <ChevronsUpDown aria-hidden="true" className="size-size-7 shrink-0 text-secondary" />
      </button>
    );
  }
);
SidebarSwitcher.displayName = "SidebarSwitcher";

export interface SidebarSearchProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Text in the field and the button's name. Default "Search". */
  label?: string;
  /** Shortcut hint on the right. Default "⌘K" on Mac and "Ctrl K" elsewhere; `null` hides it. Only show a shortcut that works (CommandMenu `hotkey`). */
  shortcut?: React.ReactNode | null;
}

/**
 * A search field that opens the CommandMenu: put it in `CommandMenuTrigger asChild`, between the header and the
 * items. It is a button that looks like a field, because typing happens in the menu. Collapsed: an icon button
 * with a tooltip.
 */
const SidebarSearch = React.forwardRef<HTMLButtonElement, SidebarSearchProps>(
  ({ label = "Search", shortcut, className, ...props }, ref) => {
    const { expanded } = useSidebar();
    const [mac, setMac] = React.useState(true);
    React.useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
    const hint = shortcut === undefined ? (mac ? "⌘K" : "Ctrl K") : shortcut;
    const button = (
      <button
        ref={ref}
        type="button"
        aria-haspopup="dialog"
        aria-label={expanded ? undefined : label}
        aria-keyshortcuts={shortcut === undefined ? (mac ? "Meta+K" : "Control+K") : undefined}
        className={cn(
          "flex shrink-0 items-center rounded-control-lg text-left outline-none transition-colors duration-fast hover:bg-fill-ghost-hover focus-visible:shadow-focus-base",
          expanded
            ? "h-forms-small w-full gap-gap-5 border border-control bg-field px-gap-5 shadow-forms-base"
            : "mx-auto size-forms-small justify-center",
          className
        )}
        {...props}
      >
        <SearchIcon aria-hidden="true" className="size-size-9 shrink-0 text-secondary" />
        {expanded && (
          <>
            <span className="min-w-0 flex-1 truncate type-label-small text-secondary">{label}</span>
            {hint != null && <kbd aria-hidden="true" className="shrink-0 font-sans type-label-small text-secondary">{hint}</kbd>}
          </>
        )}
      </button>
    );
    return expanded ? (
      button
    ) : (
      <Tooltip content={label} description={typeof hint === "string" ? hint : undefined} side="right">
        {button}
      </Tooltip>
    );
  }
);
SidebarSearch.displayName = "SidebarSearch";

export interface SidebarContentProps extends React.HTMLAttributes<HTMLElement> {
  /** Names the navigation landmark for screen readers. Default "Main". */
  "aria-label"?: string;
}

/** The scrolling middle of the sidebar: a `<nav>` holding SidebarItem, SidebarGroup and SidebarSeparator. */
const SidebarContent = React.forwardRef<HTMLElement, SidebarContentProps>(
  ({ className, "aria-label": label = "Main", ...props }, ref) => (
    <nav
      ref={ref}
      aria-label={label}
      className={cn("-mx-gap-3 flex min-h-0 flex-1 flex-col gap-gap-7 overflow-y-auto px-gap-3", className)}
      {...props}
    />
  )
);
SidebarContent.displayName = "SidebarContent";

export interface SidebarItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** The page or action name. Also the tooltip when the sidebar is collapsed. */
  label: string;
  /** Figma "Icon" (Type=Icon Navigation), or a Thumbnail / Avatar (Type=Thumbnail). 20px. */
  icon?: React.ReactNode;
  /** Where it goes. Leave it out for an action (a button), or use `asChild` with Next.js `Link`. */
  href?: string;
  /** Figma State=Active: the current page. Adds `aria-current="page"`. */
  active?: boolean;
  /** Figma State=Disabled. */
  disabled?: boolean;
  /** Figma "Shortcut": a key hint on the right, e.g. "⌘1". Show it only if the shortcut really works. */
  shortcut?: React.ReactNode;
  /** Figma "Badge": a count or Badge on the right, e.g. unread items. */
  badge?: React.ReactNode;
  /**
   * A second line under the label, e.g. the email in the account row. With it, `icon` can be a 32px Avatar
   * (`size="medium"`). Hidden when collapsed.
   */
  description?: React.ReactNode;
  /**
   * Something at the right end, e.g. a `ChevronsUpDown` on an item that opens a menu (the account row), drawn at
   * 12px like every chevron in the Sidebar. Hidden when collapsed.
   */
  suffix?: React.ReactNode;
  /** Figma "Nesting": `0` (default) or `1`, an item under another. */
  level?: 0 | 1;
  /** Render your own link (e.g. Next.js `Link`) as the item: pass it as the only child, with no text inside. */
  asChild?: boolean;
  children?: React.ReactElement;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

/** One row of the sidebar (Figma Sidebar Item, Type Icon Navigation or Thumbnail): a link, or a button for an action. */
const SidebarItem = React.forwardRef<HTMLElement, SidebarItemProps>(
  ({ label, icon, href, active = false, disabled = false, shortcut, badge, description, suffix, level = 0, asChild = false, className, children, onClick, ...props }, ref) => {
    const { expanded, setExpanded, narrow } = useSidebar();
    // On small screens the open sidebar covers the page: going somewhere closes it.
    const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
      onClick?.(event);
      if (!event.defaultPrevented && narrow && expanded && (href || asChild)) setExpanded(false);
    };
    const classes = cn(
      "flex min-h-size-14 w-full shrink-0 items-center gap-gap-5 rounded-control-lg px-gap-5 py-gap-3 text-left outline-none transition-colors duration-fast focus-visible:shadow-focus-base",
      // Nested (level 1) items are quieter than their parent: grey at rest, dark on hover and when active, never bold.
      active
        ? cn("bg-fill-tertiary-subtle text-primary", level === 1 ? "type-label-small" : "type-label-strong-small")
        : cn(
            "type-label-small hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed",
            level === 1 ? "text-secondary hover:text-body" : "text-body"
          ),
      disabled && "pointer-events-none text-secondary",
      // token-lint-ignore: Nesting=Level 1 left padding 36 = 8 padding + 20 icon + 8 gap, so the label sits under the parent's label (Figma has 34)
      level === 1 && expanded && "pl-[36px]",
      className
    );
    const inner = (
      <>
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              "flex shrink-0 items-center justify-center [&_svg]:size-size-9",
              description == null && "size-size-11",
              active ? "text-primary" : "text-secondary"
            )}
          >
            {icon}
          </span>
        )}
        {description != null ? (
          <span className={cn("flex min-w-0 flex-1 flex-col", !expanded && "sr-only")}>
            <span className="truncate type-label-strong-small text-control">{label}</span>
            <span className="truncate type-label-small text-secondary">{description}</span>
          </span>
        ) : (
          <span className={cn("min-w-0 flex-1 truncate", !expanded && "sr-only")}>{label}</span>
        )}
        {expanded && badge != null && <span className="ml-auto flex shrink-0">{badge}</span>}
        {expanded && shortcut != null && <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut>}
        {expanded && suffix != null && (
          <span aria-hidden="true" className="ml-auto flex shrink-0 text-secondary [&_svg]:size-size-7">
            {suffix}
          </span>
        )}
      </>
    );
    const shared = {
      ref,
      className: classes,
      "aria-current": active ? ("page" as const) : undefined,
      "aria-disabled": disabled || undefined,
      onClick: handleClick,
      ...props,
    };

    let node: React.ReactElement;
    if (asChild && children) {
      // The link (e.g. Next.js Link) becomes the item and wraps the icon and the label.
      node = (
        <Slot {...shared}>
          {React.cloneElement(children as React.ReactElement<{ children?: React.ReactNode }>, undefined, inner)}
        </Slot>
      );
    } else if (href && !disabled) {
      node = (
        <a {...shared} ref={ref as React.Ref<HTMLAnchorElement>} href={href}>
          {inner}
        </a>
      );
    } else {
      node = (
        <button {...shared} ref={ref as React.Ref<HTMLButtonElement>} type="button" disabled={disabled}>
          {inner}
        </button>
      );
    }
    return expanded ? (
      node
    ) : (
      <Tooltip content={label} side="right">
        {node}
      </Tooltip>
    );
  }
);
SidebarItem.displayName = "SidebarItem";

export interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Type=Group: the short section label ("Projects"). */
  label: string;
  /** Figma Type=Folder: the label becomes a button that shows and hides the items, with a 12px chevron after it. */
  collapsible?: boolean;
  /** For a collapsible group: open at first. Default `true`. */
  defaultOpen?: boolean;
  /** One small action on the right of the label, e.g. an IconButton "Add project" (Template 3 "Shared +"). */
  action?: React.ReactNode;
}

/** A labelled section of items (Figma Sidebar Item Type Group, or Folder when `collapsible`). The label hides when collapsed. */
const SidebarGroup = React.forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ label, collapsible = false, defaultOpen = true, action, className, children, ...props }, ref) => {
    const { expanded } = useSidebar();
    const [open, setOpen] = React.useState(defaultOpen);
    // Items fade in when the person opens the folder, not on page load.
    const [toggled, setToggled] = React.useState(false);
    const id = React.useId();
    const showItems = !expanded || !collapsible || open;
    return (
      <div ref={ref} role="group" aria-labelledby={`${id}-label`} className={cn("flex flex-col gap-gap-2", className)} {...props}>
        {expanded ? (
          <div
            className={cn(
              "flex min-h-size-14 items-center gap-gap-3 px-gap-5",
              // One surface: the folder button and its count or action share the row's hover fill.
              collapsible && "rounded-control-lg transition-colors duration-fast hover:bg-fill-ghost-hover"
            )}
          >
            {collapsible ? (
              <button
                type="button"
                id={`${id}-label`}
                aria-expanded={open}
                aria-controls={`${id}-items`}
                onClick={() => {
                  setOpen(!open);
                  setToggled(true);
                }}
                className="flex min-h-size-14 min-w-0 flex-1 items-center gap-gap-3 self-stretch rounded-control-md text-left type-caption-strong-medium text-secondary outline-none focus-visible:shadow-focus-base"
              >
                {/* Puts the folder label in the same column as the item labels (8 padding + 24 + 4 gap = 36). */}
                <span aria-hidden="true" className="size-size-12 shrink-0" />
                <span className="truncate">{label}</span>
                <ChevronDown aria-hidden="true" className={cn("size-size-7 shrink-0 transition-transform duration-base motion-reduce:transition-none", !open && "-rotate-90")} />
              </button>
            ) : (
              <span id={`${id}-label`} className="min-w-0 flex-1 truncate type-caption-strong-medium text-secondary">
                {label}
              </span>
            )}
            {action}
          </div>
        ) : (
          <>
            <span id={`${id}-label`} className="sr-only">
              {label}
            </span>
            <div aria-hidden="true" className="mx-gap-3 my-gap-3 h-px bg-border-subtle" />
          </>
        )}
        <div id={`${id}-items`} hidden={!showItems} className={cn("flex flex-col gap-gap-2", toggled && "motion-reveal")}>
          {children}
        </div>
      </div>
    );
  }
);
SidebarGroup.displayName = "SidebarGroup";

/** Figma Sidebar Item Type=Divider: a line between groups of items. */
const SidebarSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} role="separator" className={cn("mx-gap-3 my-gap-3 h-px shrink-0 bg-border-subtle", className)} {...props} />
));
SidebarSeparator.displayName = "SidebarSeparator";

export interface SidebarFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A line above the footer (Template 3). */
  divider?: boolean;
}

/** The bottom of the sidebar: settings, help, an onboarding card, the account menu. Pinned to the bottom. */
const SidebarFooter = React.forwardRef<HTMLDivElement, SidebarFooterProps>(({ divider = false, className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mt-auto flex shrink-0 flex-col gap-gap-3", divider && "-mx-gap-5 border-t border-default px-gap-5 pt-gap-5", className)}
    {...props}
  />
));
SidebarFooter.displayName = "SidebarFooter";

export interface SidebarAnnouncement {
  /** Stable key; passed to `onDismiss`. */
  id: string;
  /** The small coloured line above the title, e.g. "New in Acme". */
  eyebrow?: React.ReactNode;
  /** What's new, in a few words: "Shared folders". */
  title: string;
}

export interface SidebarAnnouncementsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Newest first. The first one shows; the next peeks out behind it. Nothing renders when the list is empty. */
  items: SidebarAnnouncement[];
  /** Called with the item's id when someone closes it. Save it, so it stays closed next time. */
  onDismiss?: (id: string) => void;
  /** Where the link at the bottom of the card goes, e.g. your changelog. */
  href?: string;
  /** The link's text. Default "Full changelog". */
  linkLabel?: string;
  /** Names the region for screen readers. Default "What's new". */
  "aria-label"?: string;
}

/**
 * "What's new" cards stacked like a deck at the bottom of the sidebar (affectUI App Shell): the newest on top, the
 * next peeking out behind it. Closing one shows the next. Hidden when the sidebar is collapsed. Put it in
 * SidebarFooter, above the account row.
 */
const SidebarAnnouncements = React.forwardRef<HTMLElement, SidebarAnnouncementsProps>(
  ({ items, onDismiss, href, linkLabel = "Full changelog", "aria-label": label = "What's new", className, ...props }, ref) => {
    const { expanded } = useSidebar();
    const [dismissed, setDismissed] = React.useState<string[]>([]);
    const regionRef = React.useRef<HTMLElement | null>(null);
    const visible = items.filter((item) => !dismissed.includes(item.id));
    if (!expanded || visible.length === 0) return null;
    const [current, next] = visible;

    const dismiss = () => {
      setDismissed((ids) => [...ids, current.id]);
      onDismiss?.(current.id);
      // The close button disappears with its card: move focus to the next card's close button, if there is one.
      requestAnimationFrame(() => regionRef.current?.querySelector<HTMLButtonElement>("button[data-dismiss]")?.focus());
    };

    return (
      <section
        ref={(node) => {
          regionRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        aria-label={label}
        className={cn("relative flex shrink-0 flex-col", next && "pt-gap-12", className)}
        {...props}
      >
        {next && (
          // The next card, peeking out above the current one.
          <div
            aria-hidden="true"
            className="absolute inset-x-gap-5 top-0 h-size-16 truncate rounded-container-md border border-default bg-surface-section px-gap-7 pt-gap-3 type-caption-medium text-brand shadow-default"
          >
            {next.eyebrow}
          </div>
        )}
        <div className="relative flex flex-col rounded-container-md border border-default bg-surface-section shadow-default">
          <div className="flex items-start gap-gap-3 px-gap-7 pt-gap-5 pb-gap-7">
            <div className="flex min-w-0 flex-1 flex-col">
              {current.eyebrow != null && <span className="truncate type-caption-medium text-brand">{current.eyebrow}</span>}
              <span className="truncate type-label-strong-small text-control">{current.title}</span>
            </div>
            <IconButton data-dismiss size="xsmall" className="[&_svg]:size-size-7" icon={<X />} aria-label={`Dismiss "${current.title}"`} onClick={dismiss} />
          </div>
          {href && (
            <a
              href={href}
              className="flex items-center gap-gap-3 rounded-b-container-md border-t border-default px-gap-7 py-gap-5 type-label-small text-secondary outline-none transition-colors duration-fast hover:bg-fill-ghost-hover hover:text-body focus-visible:shadow-focus-base"
            >
              <span className="min-w-0 flex-1 truncate">{linkLabel}</span>
              <ChevronRight aria-hidden="true" className="size-size-7 shrink-0" />
            </a>
          )}
        </div>
      </section>
    );
  }
);
SidebarAnnouncements.displayName = "SidebarAnnouncements";

export interface SidebarProgressCardProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  /** What people are working through: "Getting started". Also names the progress bar. */
  title: string;
  /** How far they are, 0–100. */
  value: number;
  /** The value in words, next to the bar. Default "<value>% done". */
  valueText?: string;
  /** A short encouraging or next-step line under the bar: "Great start!", "Next: invite your team". */
  description?: React.ReactNode;
  /** Where the card goes: the checklist. */
  href: string;
}

/**
 * A "Getting started" card for the bottom of the sidebar (affectUI App Shell): title, progress and a next step; the
 * whole card is one link. Hidden when the sidebar is collapsed. Put it in SidebarFooter, above the account row.
 */
const SidebarProgressCard = React.forwardRef<HTMLAnchorElement, SidebarProgressCardProps>(
  ({ title, value, valueText, description, href, className, ...props }, ref) => {
    const { expanded } = useSidebar();
    if (!expanded) return null;
    const pct = Math.round(Math.max(0, Math.min(100, value)));
    const classes = cn(
      "flex w-full shrink-0 flex-col gap-gap-5 rounded-container-md border border-default bg-surface-section px-gap-7 py-gap-5 text-left shadow-default outline-none transition-colors duration-fast hover:bg-fill-ghost-hover focus-visible:shadow-focus-base",
      className
    );
    const inner = (
      <>
        <span className="flex items-center gap-gap-3">
          <span className="min-w-0 flex-1 truncate type-label-strong-small text-control">{title}</span>
          <ChevronRight aria-hidden="true" className="size-size-7 shrink-0 text-secondary" />
        </span>
        <ProgressBar label={title} hideLabel value={pct} valueText={valueText ?? `${pct}% done`} description={description} />
      </>
    );
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {inner}
      </a>
    );
  }
);
SidebarProgressCard.displayName = "SidebarProgressCard";

export interface SidebarAccountProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** The signed-in person's name. Also the row's label and the tooltip when collapsed. */
  name: string;
  /** Their email: the row's second line (unless `showEmail` is off) and the top of the menu. */
  email?: string;
  /** Their photo URL. Without it the Avatar shows initials. */
  avatarSrc?: string;
  /** Shows the presence dot on the avatar, read out as `statusLabel`. */
  status?: boolean;
  /** What the presence dot means, for screen readers. Default "Online". */
  statusLabel?: string;
  /** Show the email as a second line in the row, with a bigger avatar (Figma). Default `true`; `false` keeps one line with the name only. */
  showEmail?: boolean;
  /**
   * The account menu under the name and email: DropdownMenuItems, submenus (Language, Appearance) and separators.
   * Put Log out last.
   */
  children: React.ReactNode;
}

/**
 * The account row at the bottom of the sidebar: avatar, name and an arrow, opening the account menu. The menu starts
 * with the person's name and email. Collapsed, only the avatar shows, with the name in a tooltip. Put it last in
 * SidebarFooter.
 */
const SidebarAccount = React.forwardRef<HTMLButtonElement, SidebarAccountProps>(
  ({ name, email, avatarSrc, status = false, statusLabel, showEmail = true, children, className, ...props }, ref) => {
    // Two lines only when there is an email to show.
    const twoLine = showEmail && email != null;
    const { expanded } = useSidebar();
    const trigger = (
      <DropdownMenuTrigger asChild>
        <button
          ref={ref}
          type="button"
          aria-label={expanded ? undefined : name}
          className={cn(
            "flex min-h-size-14 w-full shrink-0 items-center gap-gap-5 rounded-control-lg px-gap-5 py-gap-3 text-left outline-none transition-colors duration-fast hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed focus-visible:shadow-focus-base data-[state=open]:bg-fill-ghost-pressed",
            !expanded && "justify-center px-gap-0",
            className
          )}
          {...props}
        >
          <Avatar name={name} src={avatarSrc} size={twoLine && expanded ? "medium" : "small"} status={status} statusLabel={statusLabel} alt="" />
          {expanded && (
            <>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={cn("truncate text-control", twoLine ? "type-label-strong-small" : "type-label-small")}>{name}</span>
                {twoLine && <span className="truncate type-meta text-secondary">{email}</span>}
              </span>
              <ChevronDown aria-hidden="true" className="size-size-7 shrink-0 text-secondary" />
            </>
          )}
        </button>
      </DropdownMenuTrigger>
    );
    return (
      <DropdownMenu>
        {expanded ? (
          trigger
        ) : (
          <Tooltip content={name} side="right">
            {trigger}
          </Tooltip>
        )}
        <DropdownMenuContent side={expanded ? "top" : "right"} align={expanded ? "start" : "end"}>
          <div className="flex items-center gap-gap-5 px-gap-5 py-gap-3">
            <Avatar name={name} src={avatarSrc} size="small" alt="" />
            <span className="flex min-w-0 flex-col">
              <span className="truncate type-label-strong-small text-control">{name}</span>
              {email != null && <span className="truncate type-meta text-secondary">{email}</span>}
            </span>
          </div>
          <DropdownMenuSeparator />
          {children}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
);
SidebarAccount.displayName = "SidebarAccount";

export {
  Sidebar,
  SidebarHeader,
  SidebarSwitcher,
  SidebarSearch,
  SidebarContent,
  SidebarItem,
  SidebarGroup,
  SidebarSeparator,
  SidebarFooter,
  SidebarAnnouncements,
  SidebarProgressCard,
  SidebarAccount,
  useSidebar,
};
