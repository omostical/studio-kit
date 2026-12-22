"use client";

import * as React from "react";
import * as MenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Minus } from "@/icons";
import { cn } from "@/lib/utils";
import {
  listCheck,
  listDescription,
  listLabel,
  listLeading,
  listRow,
  listText,
  listTrailing,
} from "../_shared/listRow";
import { checkboxVariants } from "@/components/Checkbox/Checkbox";
import { Search, type SearchProps } from "@/components/Search/Search";

/**
 * DropdownMenu — Figma: StudioKIT 2.0 › Dropdown Menu (1490:38985) and Dropdown Menu / Menu Item (1294:41224).
 * Description: docs/figma-descriptions/dropdown-menu.md
 *
 * A list of actions or options that opens from a button. Built on Radix Dropdown Menu, which gives the ARIA menu
 * pattern: arrow keys move, Enter/Space activate, Escape closes and returns focus to the trigger, typing jumps to
 * an item.
 *
 * Figma Menu Item "Type" → part:  Single Select → DropdownMenuItem (actions) or DropdownMenuRadioItem (one option
 * of several, check on the right) · Multi Select → DropdownMenuCheckboxItem (Checkbox on the left) ·
 * Destructive → DropdownMenuItem variant="danger" · Group → DropdownMenuLabel · Divider → DropdownMenuSeparator.
 * Show/hide Prefix → icon · Description → description · Shortcut → shortcut · Suffix → suffix (an icon), or the
 * submenu chevron on DropdownMenuSubTrigger.
 *
 * Panel: bg/surface-overlay, Elevation/Medium, Corner Radius/Container/lg, padding Gap/3 (so items at Control/lg nest: 12 = 8 + 4), min width 320 (no
 * container-width token yet, recorded exception). Item: 32px, padding Gap/3 × Gap/6, gap Gap/5, Control/lg, Label/Small
 * in text/control; hover and keyboard focus bg/fill/ghost-hover; selected
 * bg/fill/brand-subtle; keyboard focus adds the Focus/Base ring (Figma's item ring is bound to
 * bg/surface* variables that aren't in the token export).
 *
 * Dropdown Menu Type=Selection slots: Search → DropdownMenuSearch (Search small, padding Gap/5, then a Divider) ·
 * Select All → a DropdownMenuCheckboxItem with `checked="indeterminate"` when only some are on · Create → a
 * DropdownMenuItem with a plus `icon` at the end. Menu Item Type=Progress → DropdownMenuProgress (padding Gap/7,
 * gap Gap/5, Label/Small title and value in text/control, a 4px bar bg/surface-hover with
 * bg/fill/brand, Body/Medium description in text/secondary).
 */
const DropdownMenu = MenuPrimitive.Root;
const DropdownMenuTrigger = MenuPrimitive.Trigger;
const DropdownMenuGroup = MenuPrimitive.Group;
const DropdownMenuPortal = MenuPrimitive.Portal;
const DropdownMenuSub = MenuPrimitive.Sub;
const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup;

const panel =
  // token-lint-ignore: Figma menu width 320 (no container-width token, GAPS.md) and the Radix available-height variable
  "motion-menu z-50 min-w-[320px] max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto rounded-container-lg bg-surface-overlay p-gap-3 text-primary shadow-elevation-medium outline-none";

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Content>
>(
  (
    {
      className,
      sideOffset = 6,
      align = "start",
      collisionPadding = 8,
      onEscapeKeyDown,
      children,
      ...props
    },
    ref,
  ) => {
    // A DropdownMenuSearch first: a text field isn't allowed inside role="menu", so the panel becomes a plain
    // container and the items get their own role="menu" under the field.
    const kids = React.Children.toArray(children);
    const search = kids[0];
    const hasSearch =
      React.isValidElement(search) && search.type === DropdownMenuSearch;
    return (
      <MenuPrimitive.Portal>
        <MenuPrimitive.Content
          ref={ref}
          sideOffset={sideOffset}
          align={align}
          collisionPadding={collisionPadding}
          className={cn(panel, className)}
          onEscapeKeyDown={(e) => {
            onEscapeKeyDown?.(e);
            // Escape in a DropdownMenuSearch with text clears the text (DropdownMenuSearch does it); the menu stays open.
            const el = document.activeElement;
            if (
              el instanceof HTMLInputElement &&
              el.value !== "" &&
              el.closest("[data-menu-search]")
            )
              e.preventDefault();
          }}
          {...props}
          {...(hasSearch
            ? {
                role: "none",
                "aria-labelledby": undefined,
                "aria-orientation": undefined,
              }
            : {})}
        >
          {hasSearch ? (
            <>
              {search}
              <div
                role="menu"
                aria-label={
                  (search.props as DropdownMenuSearchProps).label ?? "Options"
                }
                aria-orientation="vertical"
              >
                {kids.slice(1)}
              </div>
            </>
          ) : (
            children
          )}
        </MenuPrimitive.Content>
      </MenuPrimitive.Portal>
    );
  },
);
DropdownMenuContent.displayName = "DropdownMenuContent";

/** Rows follow the shared list-row rule (`_shared/listRow.ts`): 32px one line, 48px with a description. */
const row = (twoLine: boolean) =>
  cn(
    listRow(twoLine),
    "focus-visible:shadow-focus-base data-[disabled]:pointer-events-none data-[disabled]:text-control-disabled [&_svg]:shrink-0",
  );

const tone = {
  default:
    "text-control data-[highlighted]:bg-fill-ghost-hover active:bg-fill-ghost-pressed",
  danger:
    "text-danger data-[highlighted]:bg-fill-danger-ghost-hover active:bg-fill-danger-ghost-pressed",
};

interface ItemContentProps {
  /** Figma "Prefix": a 16px icon before the label. */
  icon?: React.ReactNode;
  /** Figma "Description": a second line under the label. */
  description?: React.ReactNode;
  /** Figma "Shortcut": key hint on the right, e.g. "⌘D". Show it only if the shortcut really works. */
  shortcut?: React.ReactNode;
  /**
   * Figma "Suffix": a 16px icon on the right, e.g. an external-link icon on an item that opens another site or app.
   * Decorative (hidden from screen readers): say what happens in the label or `aria-label` ("Rejoin Plus, opens in a
   * new tab"). Use `DropdownMenuSubTrigger` for a submenu chevron.
   */
  suffix?: React.ReactNode;
}

function ItemContent({
  icon,
  description,
  shortcut,
  suffix,
  children,
  iconTone,
}: ItemContentProps & { children: React.ReactNode; iconTone?: string }) {
  return (
    <>
      {icon && (
        <span aria-hidden="true" className={cn(listLeading, iconTone)}>
          {icon}
        </span>
      )}
      <span className={listText}>
        <span className={listLabel}>{children}</span>
        {description && <span className={listDescription}>{description}</span>}
      </span>
      {shortcut && <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut>}
      {suffix && (
        <span
          aria-hidden="true"
          className={cn(
            "flex size-size-9 items-center justify-center text-secondary [&_svg]:size-size-9",
            !shortcut && "ml-auto",
          )}
        >
          {suffix}
        </span>
      )}
    </>
  );
}

export interface DropdownMenuItemProps
  extends
    React.ComponentPropsWithoutRef<typeof MenuPrimitive.Item>,
    ItemContentProps {
  /** Figma Menu Item Type: `default`, or `danger` (Figma "Destructive") for destructive actions — put them last. */
  variant?: "default" | "danger";
}

/** An action. Start the label with a verb ("Duplicate", "Download invoice"). */
const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Item>,
  DropdownMenuItemProps
>(
  (
    {
      className,
      variant = "default",
      icon,
      description,
      shortcut,
      suffix,
      children,
      asChild,
      ...props
    },
    ref,
  ) => {
    const content = (label: React.ReactNode) => (
      <ItemContent
        icon={icon}
        description={description}
        shortcut={shortcut}
        suffix={suffix}
        iconTone={variant === "danger" ? "text-danger" : undefined}
      >
        {label}
      </ItemContent>
    );
    // With `asChild` (a link), the child element becomes the row and the icon and label go inside it.
    const child =
      asChild && React.isValidElement<{ children?: React.ReactNode }>(children)
        ? children
        : null;
    return (
      <MenuPrimitive.Item
        ref={ref}
        asChild={Boolean(child)}
        className={cn(row(Boolean(description)), tone[variant], className)}
        {...props}
      >
        {child
          ? React.cloneElement(child, undefined, content(child.props.children))
          : content(children)}
      </MenuPrimitive.Item>
    );
  },
);
DropdownMenuItem.displayName = "DropdownMenuItem";

export interface DropdownMenuCheckboxItemProps
  extends
    React.ComponentPropsWithoutRef<typeof MenuPrimitive.CheckboxItem>,
    Omit<ItemContentProps, "icon" | "suffix"> {}

/** Figma "Multi Select": an option that toggles on and off; several can be on. Pass `checked` and `onCheckedChange`. */
const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.CheckboxItem>,
  DropdownMenuCheckboxItemProps
>(({ className, checked, description, shortcut, children, ...props }, ref) => (
  <MenuPrimitive.CheckboxItem
    ref={ref}
    checked={checked}
    className={cn(row(Boolean(description)), tone.default, className)}
    {...props}
  >
    <span
      aria-hidden="true"
      data-state={
        checked === "indeterminate"
          ? "indeterminate"
          : checked
            ? "checked"
            : "unchecked"
      }
      className={checkboxVariants({ size: "large" })}
    >
      <MenuPrimitive.ItemIndicator>
        {checked === "indeterminate" ? <Minus /> : <Check />}
      </MenuPrimitive.ItemIndicator>
    </span>
    <ItemContent description={description} shortcut={shortcut}>
      {children}
    </ItemContent>
  </MenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export interface DropdownMenuRadioItemProps
  extends
    React.ComponentPropsWithoutRef<typeof MenuPrimitive.RadioItem>,
    Omit<ItemContentProps, "suffix"> {}

/** Figma "Single Select" with Selected: one option of several, inside a DropdownMenuRadioGroup. */
const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.RadioItem>,
  DropdownMenuRadioItemProps
>(({ className, icon, description, shortcut, children, ...props }, ref) => (
  <MenuPrimitive.RadioItem
    ref={ref}
    className={cn(row(Boolean(description)), tone.default, className)}
    {...props}
  >
    <ItemContent icon={icon} description={description} shortcut={shortcut}>
      {children}
    </ItemContent>
    <MenuPrimitive.ItemIndicator className={listTrailing}>
      <Check aria-hidden="true" className={listCheck} />
    </MenuPrimitive.ItemIndicator>
  </MenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

/** Figma "Group": a short heading above a group of items, in capitals. For a name, wrap it in `<span className="normal-case">`. */
const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Label>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Label
    ref={ref}
    className={cn(
      "px-gap-5 pb-gap-5 pt-gap-7 type-group-label text-secondary",
      className,
    )}
    {...props}
  />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

/** Figma "Divider": separates groups of items. */
const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Separator
    ref={ref}
    className={cn("mx-gap-4 my-gap-3 h-px bg-border-default", className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

/** Figma "Shortcut" (Emphasis=Weak): the key hint on the right of an item, plain grey text with no box. */
function DropdownMenuShortcut({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <kbd
      className={cn(
        "ml-auto inline-flex shrink-0 items-center pl-gap-9 font-sans type-caption-medium text-secondary",
        className,
      )}
      {...props}
    />
  );
}

export interface DropdownMenuSubTriggerProps
  extends
    React.ComponentPropsWithoutRef<typeof MenuPrimitive.SubTrigger>,
    Omit<ItemContentProps, "shortcut" | "suffix"> {}

/** Opens a submenu (Figma "Suffix" chevron). Keep to one level of submenu. */
const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.SubTrigger>,
  DropdownMenuSubTriggerProps
>(({ className, icon, description, children, ...props }, ref) => (
  <MenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      row(Boolean(description)),
      tone.default,
      "data-[state=open]:bg-fill-ghost-hover",
      className,
    )}
    {...props}
  >
    <ItemContent icon={icon} description={description}>
      {children}
    </ItemContent>
    <span aria-hidden="true" className={listTrailing}>
      <ChevronRight />
    </span>
  </MenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.SubContent>
>(({ className, sideOffset = 8, collisionPadding = 8, ...props }, ref) => (
  <MenuPrimitive.Portal>
    <MenuPrimitive.SubContent
      ref={ref}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(panel, className)}
      {...props}
    />
  </MenuPrimitive.Portal>
));
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

export interface DropdownMenuSearchProps extends Omit<SearchProps, "size"> {
  /** Accessible name of the field (hidden; default "Filter options"). */
  label?: string;
}

/**
 * Figma Dropdown Menu "Search": a filter field at the top of a long menu. Put it first in DropdownMenuContent and
 * filter the items yourself from `value`. It takes focus when the menu opens; typing goes to the field (not the
 * menu's jump-to-item search), ↓ moves to the first item, Escape clears the field and then closes the menu.
 */
const DropdownMenuSearch = React.forwardRef<
  HTMLInputElement,
  DropdownMenuSearchProps
>(({ label = "Filter options", onKeyDown, searchClassName, ...props }, ref) => {
  const inner = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => inner.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <>
      <div data-menu-search="" className="p-gap-5">
        <Search
          ref={inner}
          size="small"
          label={label}
          searchClassName={searchClassName}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.key === "ArrowDown") {
              e.preventDefault();
              const panel = e.currentTarget.closest(
                "[data-radix-menu-content]",
              );
              panel
                ?.querySelector<HTMLElement>(
                  '[role^="menuitem"]:not([data-disabled])',
                )
                ?.focus();
              return;
            }
            if (e.key === "Escape" && e.currentTarget.value !== "") {
              // The menu's Escape handler runs first and keeps the menu open; clear the field here.
              const input = e.currentTarget;
              Object.getOwnPropertyDescriptor(
                HTMLInputElement.prototype,
                "value",
              )?.set?.call(input, "");
              input.dispatchEvent(new Event("input", { bubbles: true }));
              return;
            }
            // Other keys stay in the field (not the menu's jump-to-item search); Tab leaves.
            if (e.key !== "Escape" && e.key !== "Tab") e.stopPropagation();
          }}
          {...props}
        />
      </div>
      <DropdownMenuSeparator className="mt-gap-0" />
    </>
  );
});
DropdownMenuSearch.displayName = "DropdownMenuSearch";

export interface DropdownMenuProgressProps extends Omit<
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Item>,
  "children" | "disabled"
> {
  /** What is measured, e.g. "Views". Names the progress bar. */
  label: string;
  /** How far, 0–100. */
  value: number;
  /** The value as people read it, e.g. "8,495 / 12K". Also read out by screen readers. */
  valueText?: string;
  /** A line under the bar, e.g. "Monthly usage resets in 14 days". */
  description?: React.ReactNode;
}

/** Figma Menu Item "Progress": a read-only usage line in a menu. Not an action: the arrow keys skip it, and screen readers read its label, value and description. */
const DropdownMenuProgress = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Item>,
  DropdownMenuProgressProps
>(({ className, label, value, valueText, description, ...props }, ref) => {
  const id = React.useId();
  const pct = Math.min(100, Math.max(0, value));
  return (
    // A menu may only hold menu items, so this is a disabled item (skipped by the arrow keys) whose name reads the value.
    <MenuPrimitive.Item
      ref={ref}
      disabled
      aria-describedby={description != null ? id : undefined}
      aria-label={`${label}: ${valueText ?? `${Math.round(pct)}%`}`}
      className={cn(
        "flex cursor-default flex-col gap-gap-5 p-gap-7 outline-none",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-gap-5 type-label-small text-control"
      >
        <span>{label}</span>
        {valueText && <span>{valueText}</span>}
      </div>
      <div
        aria-hidden="true"
        className="h-gap-3 overflow-hidden rounded-control-full bg-surface-hover"
      >
        <div
          className="h-full rounded-control-full bg-fill-brand"
          style={{ width: `${pct}%` }}
        />
      </div>
      {description != null && (
        <p id={id} className="m-0 type-body-medium text-secondary">
          {description}
        </p>
      )}
    </MenuPrimitive.Item>
  );
});
DropdownMenuProgress.displayName = "DropdownMenuProgress";

export {
  DropdownMenuSearch,
  DropdownMenuProgress,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
