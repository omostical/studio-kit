"use client";
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Search as SearchIcon } from "@/icons";
import { cn } from "@/lib/utils";
import { listLabel, listRow, listTrailing } from "../_shared/listRow";
import { Shortcut } from "../Shortcut/Shortcut";

/**
 * CommandMenu — a search dialog for jumping to pages and running actions from the keyboard (⌘K / Ctrl+K).
 * Not in Figma yet (planned in GAPS.md as "Command Menu"); composed from the Modal surface and DropdownMenu rows.
 *
 * Built on Radix Dialog: focus moves to the search field, Escape closes, focus returns to the trigger.
 * The field is a combobox and the results a listbox: ↑ ↓ move through the results (focus stays in the field,
 * `aria-activedescendant` names the highlighted one), Enter runs it, Home / End jump to the first / last.
 * Typing filters items by their text and `keywords`; groups with no match hide, and `CommandMenuEmpty` shows
 * when nothing matches.
 *
 * Look (chosen in the command menu lab, 2026-12-12): one 13px size for the search and the rows; every row 36px
 * with its icon in a 24px tile and any second text inline after the label; 10px uppercase group headings;
 * shortcuts as `Shortcut` key caps on the right; key-cap hints and the result count in the footer.
 */

interface CommandMenuContextValue {
  query: string;
  setQuery: (query: string) => void;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  listId: string;
  resultCount: number;
  setResultCount: (count: number) => void;
  close: () => void;
}

const CommandMenuContext = React.createContext<CommandMenuContextValue | null>(null);

function useCommandMenu() {
  const context = React.useContext(CommandMenuContext);
  if (!context) throw new Error("CommandMenu parts must be inside <CommandMenu>.");
  return context;
}

const matches = (query: string, text: string) =>
  query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.toLowerCase().includes(word));

export interface CommandMenuProps {
  /** Controlled open state. */
  open?: boolean;
  /** Open state on first render (uncontrolled). */
  defaultOpen?: boolean;
  /** Called when the menu opens or closes (trigger, shortcut, Escape, a chosen item). */
  onOpenChange?: (open: boolean) => void;
  /** Letter that opens and closes the menu with ⌘ (Mac) or Ctrl (Windows) from anywhere on the page. Default "k"; `false` turns the shortcut off. */
  hotkey?: string | false;
  children?: React.ReactNode;
}

/** Root of a command menu. Put a `CommandMenuTrigger` (e.g. a `SidebarSearch`) and one `CommandMenuContent` inside. */
function CommandMenu({ open: openProp, defaultOpen = false, onOpenChange, hotkey = "k", children }: CommandMenuProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = openProp ?? internalOpen;
  const [query, setQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [resultCount, setResultCount] = React.useState(0);
  const listId = React.useId();

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next);
      if (!next) setQuery("");
      onOpenChange?.(next);
    },
    [openProp, onOpenChange]
  );

  React.useEffect(() => {
    if (!hotkey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === hotkey.toLowerCase()) {
        event.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [hotkey, open, setOpen]);

  const value = React.useMemo(
    () => ({ query, setQuery, activeId, setActiveId, listId, resultCount, setResultCount, close: () => setOpen(false) }),
    [query, activeId, listId, resultCount, setOpen]
  );

  return (
    <CommandMenuContext.Provider value={value}>
      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        {children}
      </DialogPrimitive.Root>
    </CommandMenuContext.Provider>
  );
}

/** The button that opens the menu. Use `asChild` around your own button (`SidebarSearch`, an `IconButton`) so focus returns to it on close. */
const CommandMenuTrigger = DialogPrimitive.Trigger;

export interface CommandMenuContentProps extends Omit<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, "title"> {
  /** Accessible name of the dialog, read when it opens (visually hidden). Default "Command menu". */
  title?: string;
  /** Label of the search field (visually hidden; the placeholder shows). Default "Search pages and actions". */
  label?: string;
  /** Placeholder of the search field. Default "Search or jump to…". */
  placeholder?: string;
  /** Hint row under the results, e.g. `<Shortcut keys={["↵"]} /> to open`. The result count shows on its right. Leave out for no footer. */
  footer?: React.ReactNode;
}

/** The dialog: search field on top, results below. Children are `CommandMenuGroup`s, `CommandMenuItem`s and one `CommandMenuEmpty`. */
const CommandMenuContent = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, CommandMenuContentProps>(
  (
    { title = "Command menu", label = "Search pages and actions", placeholder = "Search or jump to…", footer, className, children, ...props },
    ref
  ) => {
    const { query, setQuery, activeId, setActiveId, listId, resultCount, setResultCount } = useCommandMenu();
    // The list only exists while the dialog is open (Radix renders it in a portal a moment after opening), so it's
    // kept in state: the effect below runs again as soon as it appears.
    const [listEl, setListEl] = React.useState<HTMLDivElement | null>(null);
    const inputId = React.useId();

    const options = React.useCallback(() => Array.from(listEl?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? []), [listEl]);

    // Highlight the first result and count the results when the menu opens and whenever the search changes.
    React.useLayoutEffect(() => {
      if (!listEl) return;
      const found = options();
      setActiveId(found[0]?.id ?? null);
      setResultCount(found.length);
    }, [listEl, options, query, setActiveId, setResultCount]);

    React.useEffect(() => {
      if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
    }, [activeId]);

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      const found = options();
      const index = found.findIndex((el) => el.id === activeId);
      const move = (next: number) => {
        event.preventDefault();
        if (found.length) setActiveId(found[(next + found.length) % found.length].id);
      };
      if (event.key === "ArrowDown") move(index + 1);
      else if (event.key === "ArrowUp") move(index - 1);
      else if (event.key === "Home" && found.length) move(0);
      else if (event.key === "End" && found.length) move(found.length - 1);
      else if (event.key === "Enter" && index >= 0) {
        event.preventDefault();
        found[index].click();
      }
    };

    return (
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <DialogPrimitive.Content
          ref={ref}
          aria-describedby={undefined}
          className={cn(
            // token-lint-ignore: Figma Modal Medium width 600 and a top offset of 12% of the screen; viewport-relative limits like Modal
            "fixed left-1/2 top-[12vh] z-50 flex max-h-[76vh] w-[calc(100%-32px)] max-w-[600px] -translate-x-1/2 flex-col overflow-hidden",
            "rounded-container-lg bg-surface-overlay text-primary shadow-elevation-high focus:outline-none",
            className
          )}
          {...props}
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <div className="flex h-size-18 items-center gap-gap-5 border-b border-default px-gap-9">
            <SearchIcon aria-hidden="true" className="size-size-9 shrink-0 text-secondary" />
            <label htmlFor={inputId} className="sr-only">
              {label}
            </label>
            <input
              id={inputId}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={activeId ?? undefined}
              autoComplete="off"
              spellCheck={false}
              value={query}
              placeholder={placeholder}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onKeyDown}
              className="h-full min-w-0 flex-1 bg-transparent type-label-small text-primary outline-none placeholder:text-secondary"
            />
            <Shortcut keys={["esc"]} aria-hidden="true" />
          </div>
          <div ref={setListEl} id={listId} role="listbox" aria-label={label} className="flex min-h-0 flex-col overflow-y-auto p-gap-3">
            {children}
          </div>
          {footer != null && (
            <div className="flex flex-wrap items-center gap-x-gap-9 gap-y-gap-3 border-t border-default px-gap-9 py-gap-5 type-caption-medium text-secondary">
              {footer}
              <span className="ml-auto">{resultCount === 1 ? "1 result" : `${resultCount} results`}</span>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    );
  }
);
CommandMenuContent.displayName = "CommandMenuContent";

export interface CommandMenuGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Group heading (e.g. "Pages", "Actions"). Hidden with the group when none of its items match. */
  heading: React.ReactNode;
}

/** A labelled set of items. Hides itself when the search leaves none of its items. */
const CommandMenuGroup = React.forwardRef<HTMLDivElement, CommandMenuGroupProps>(({ heading, className, children, ...props }, ref) => {
  const headingId = React.useId();
  return (
    <div ref={ref} role="group" aria-labelledby={headingId} className={cn("hidden flex-col has-[[role=option]]:flex", className)} {...props}>
      <div id={headingId} className="px-gap-6 pb-gap-3 pt-gap-7 type-caption-strong-small uppercase text-secondary">
        {heading}
      </div>
      {children}
    </div>
  );
});
CommandMenuGroup.displayName = "CommandMenuGroup";

export interface CommandMenuItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Icon on the left (an `@/icons` icon), drawn in a 24px tile. */
  icon?: React.ReactNode;
  /** Short extra text after the label in text/secondary: where it lives or what it does ("Reports", "CSV, last 30 days"). One line; it truncates first. */
  description?: React.ReactNode;
  /** Keys of a shortcut that runs this item, shown as key caps on the right: `["⌘", ","]`. Only show shortcuts that really work. */
  shortcut?: string[];
  /** Extra words that should find this item ("billing" for "Payments"). */
  keywords?: string[];
  /** The text to match the search against. Defaults to the item's text when children are a string. */
  value?: string;
  /** Runs when the item is clicked or chosen with Enter. The menu then closes unless `keepOpen` is set. */
  onSelect?: () => void;
  /** Keep the menu open after `onSelect`. */
  keepOpen?: boolean;
  /** Greys the item out and skips it in keyboard navigation. */
  disabled?: boolean;
}

/** One result: a page to go to or an action to run. Hidden while it doesn't match the search. */
const CommandMenuItem = React.forwardRef<HTMLDivElement, CommandMenuItemProps>(
  ({ icon, description, shortcut, keywords = [], value, onSelect, keepOpen = false, disabled = false, className, children, ...props }, ref) => {
    const { query, activeId, setActiveId, close } = useCommandMenu();
    const id = React.useId();
    const text = [value ?? (typeof children === "string" ? children : ""), ...keywords].join(" ");
    if (query.trim() && !matches(query, text)) return null;
    const active = activeId === id;
    return (
      <div
        ref={ref}
        id={id}
        role="option"
        aria-selected={active}
        aria-disabled={disabled || undefined}
        data-active={active || undefined}
        onPointerMove={() => !disabled && !active && setActiveId(id)}
        onClick={() => {
          if (disabled) return;
          onSelect?.();
          if (!keepOpen) close();
        }}
        className={cn(
          // 36px rows (Size/15) for the launcher: 6px above and below the 24px icon tile
          listRow(false),
          "min-h-size-15 py-gap-4 text-control [&_svg]:shrink-0",
          "data-[active]:bg-fill-ghost-hover active:bg-fill-ghost-pressed",
          disabled && "pointer-events-none text-control-disabled",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden="true"
            className="flex size-size-12 shrink-0 items-center justify-center rounded-control-md border border-default bg-surface text-secondary [&_svg]:size-size-8"
          >
            {icon}
          </span>
        )}
        <span className="flex min-w-0 flex-1 items-baseline gap-gap-4">
          {/* The label keeps its width; the extra text after it truncates first. */}
          <span className={cn("max-w-full shrink-0 truncate", listLabel)}>{children}</span>
          {description != null && <span className={cn("min-w-0 truncate text-secondary", listLabel)}>{description}</span>}
        </span>
        {shortcut != null && shortcut.length > 0 && (
          <span className={listTrailing}>
            <Shortcut keys={shortcut} />
          </span>
        )}
      </div>
    );
  }
);
CommandMenuItem.displayName = "CommandMenuItem";

/** Shown when the search matches nothing. Say what was searched and what to try: "No results for …". */
function CommandMenuEmpty({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  const { query, resultCount } = useCommandMenu();
  const empty = resultCount === 0 && query.trim() !== "";
  // The live region stays mounted so screen readers announce the message when it appears.
  return (
    <div role="status">
      {empty && (
        <p className={cn("m-0 px-gap-9 py-gap-12 text-center type-body-medium text-secondary", className)} {...props}>
          {children ?? <>No results for “{query}”. Try a page name or an action like “invite”.</>}
        </p>
      )}
    </div>
  );
}

export { CommandMenu, CommandMenuTrigger, CommandMenuContent, CommandMenuGroup, CommandMenuItem, CommandMenuEmpty, useCommandMenu };
