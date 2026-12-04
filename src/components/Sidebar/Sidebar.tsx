"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronDown, PanelLeft } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/IconButton/IconButton";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { DropdownMenuShortcut } from "@/components/DropdownMenu/DropdownMenu";

/**
 * Sidebar — Figma: StudioKIT 2.0 › Sidebar (5240:20822) and Assets / Sidebar Item (5240:11629).
 * Description: docs/figma-descriptions/sidebar.md
 *
 * The app's main side navigation. Compose it from parts, top to bottom:
 * SidebarHeader (logo, product name, collapse button) · SidebarSwitcher (Figma "App Switch", usually a
 * DropdownMenuTrigger) · SidebarContent (the `<nav>`) with SidebarItem, SidebarGroup and SidebarSeparator ·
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
          toggleRef.current?.focus();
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
  /** The product mark, 32px: a Thumbnail, a square Avatar or your logo. Hidden when collapsed. */
  logo?: React.ReactNode;
  /** The product or workspace name. */
  title: React.ReactNode;
  /** A second line under the name (Template 3), e.g. the plan. */
  description?: React.ReactNode;
  /** Show the collapse button (Figma "Prefix" Icon Button). Default `true`. */
  collapsible?: boolean;
}

/** The top row (Figma "Wideset" frame): logo, name and the collapse button, which stays visible when collapsed. */
const SidebarHeader = React.forwardRef<HTMLDivElement, SidebarHeaderProps>(
  ({ logo, title, description, collapsible = true, className, ...props }, ref) => {
    const { expanded, setExpanded, toggleRef } = useSidebar();
    return (
      <div ref={ref} className={cn("flex min-h-size-16 items-center gap-gap-7 py-gap-3", expanded && "pl-gap-5", className)} {...props}>
        {expanded && (
          <>
            {logo && <span className="flex shrink-0">{logo}</span>}
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate type-label-strong-small text-control">{title}</span>
              {description != null && <span className="truncate type-caption-medium text-secondary">{description}</span>}
            </span>
          </>
        )}
        {collapsible && (
          <Tooltip content={expanded ? "Collapse sidebar" : "Expand sidebar"} side="right">
            <IconButton
              ref={toggleRef}
              size="small"
              icon={<PanelLeft />}
              aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
              className={cn(!expanded && "mx-auto")}
            />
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
          "flex shrink-0 items-center rounded-control-lg border border-control bg-field text-left shadow-forms-base outline-none transition-colors duration-150 hover:bg-fill-ghost-hover focus-visible:shadow-focus-base",
          expanded ? "min-h-size-19 w-full gap-gap-5 px-gap-7 py-gap-5" : "mx-auto size-size-15 justify-center",
          className
        )}
        {...props}
      >
        <span className={cn("flex min-w-0 flex-1 flex-col", !expanded && "sr-only")}>
          <span className="truncate type-label-strong-small text-control">{title}</span>
          {description != null && <span className="truncate type-label-small text-secondary">{description}</span>}
        </span>
        <ChevronDown aria-hidden="true" className="size-size-9 shrink-0 text-secondary" />
      </button>
    );
  }
);
SidebarSwitcher.displayName = "SidebarSwitcher";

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
  /** Figma "Nesting": `0` (default) or `1`, an item under another. */
  level?: 0 | 1;
  /** Render your own link (e.g. Next.js `Link`) as the item: pass it as the only child, with no text inside. */
  asChild?: boolean;
  children?: React.ReactElement;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

/** One row of the sidebar (Figma Sidebar Item, Type Icon Navigation or Thumbnail): a link, or a button for an action. */
const SidebarItem = React.forwardRef<HTMLElement, SidebarItemProps>(
  ({ label, icon, href, active = false, disabled = false, shortcut, badge, level = 0, asChild = false, className, children, onClick, ...props }, ref) => {
    const { expanded, setExpanded, narrow } = useSidebar();
    // On small screens the open sidebar covers the page: going somewhere closes it.
    const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
      onClick?.(event);
      if (!event.defaultPrevented && narrow && expanded && (href || asChild)) setExpanded(false);
    };
    const classes = cn(
      "flex min-h-size-14 w-full shrink-0 items-center gap-gap-5 rounded-control-lg px-gap-5 py-gap-3 text-left outline-none transition-colors duration-150 focus-visible:shadow-focus-base",
      active
        ? "bg-fill-tertiary-subtle type-label-strong-small text-primary"
        : "type-label-small text-body hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed",
      disabled && "pointer-events-none text-secondary",
      // token-lint-ignore: Figma Nesting=Level 1 left padding 34 (lines the label up under the parent's label)
      level === 1 && expanded && "pl-[34px]",
      className
    );
    const inner = (
      <>
        {icon && (
          <span aria-hidden="true" className={cn("flex size-size-11 shrink-0 items-center justify-center [&_svg]:size-size-9", active ? "text-primary" : "text-secondary")}>
            {icon}
          </span>
        )}
        <span className={cn("min-w-0 flex-1 truncate", !expanded && "sr-only")}>{label}</span>
        {expanded && badge != null && <span className="ml-auto flex shrink-0">{badge}</span>}
        {expanded && shortcut != null && <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut>}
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
  /** Figma Type=Folder: the label becomes a button that shows and hides the items. */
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
    const id = React.useId();
    const showItems = !expanded || !collapsible || open;
    return (
      <div ref={ref} role="group" aria-labelledby={`${id}-label`} className={cn("flex flex-col gap-gap-2", className)} {...props}>
        {expanded ? (
          <div className="flex min-h-size-14 items-center gap-gap-3 px-gap-5">
            {collapsible ? (
              <button
                type="button"
                id={`${id}-label`}
                aria-expanded={open}
                aria-controls={`${id}-items`}
                onClick={() => setOpen(!open)}
                className="-mx-gap-3 flex min-w-0 flex-1 items-center gap-gap-3 rounded-control-md px-gap-3 py-gap-2 text-left type-caption-strong-medium text-secondary outline-none hover:bg-fill-ghost-hover focus-visible:shadow-focus-base"
              >
                <ChevronDown aria-hidden="true" className={cn("size-size-10 shrink-0 transition-transform duration-150", !open && "-rotate-90")} />
                <span className="truncate">{label}</span>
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
        <div id={`${id}-items`} hidden={!showItems} className="flex flex-col gap-gap-2">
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

export {
  Sidebar,
  SidebarHeader,
  SidebarSwitcher,
  SidebarContent,
  SidebarItem,
  SidebarGroup,
  SidebarSeparator,
  SidebarFooter,
  useSidebar,
};
