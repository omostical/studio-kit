"use client";
import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown, X } from "@/icons";
import { cn } from "@/lib/utils";
import { listCheck, listDescription, listLabel, listLeading, listRow, listText, listTrailing } from "../_shared/listRow";
import { FreezeWhileClosing } from "../_shared/overlayMotion";
import { Chip } from "../Chip";
import type { ComboBoxOption } from "../ComboBox";
import { IconButton } from "../IconButton";
import { Tooltip } from "../Tooltip";
import {
  FieldAffix,
  FieldShell,
  fieldAriaProps,
  fieldBoxVariants,
  type FieldAppearance,
  type FieldSize,
  type FieldVariant,
} from "../_shared/field";

/**
 * MultiSelect — Figma: StudioKIT 2.0 › Multi Select (1902:4145). Description: docs/figma-descriptions/multi-select.md
 *
 * A field for picking several values from a list (tags, assignees, countries). Type to filter, pick as many as you
 * need; the list stays open. Use Checkbox Group when every option fits on screen, ComboBox to pick one.
 * Figma property → prop:  Variant → variant (or `error`) · Size → size · Filled → value · Filled=Yes (Tags) →
 * `display="tags"` (default), Filled=Yes (Aggregated) → `display="count"` · Prefix 1 → prefix · Clear Button → the
 * × shown while anything is picked.
 * Tags: secondary filled Small Chips (24px) inside the field, 4px apart, each with its own "Remove <label>" button.
 * They stay on one line: the field keeps its height, and the values that don't fit become a "+3" chip whose tooltip
 * (and screen-reader text) lists them. Pressing it shows every value, wrapping, until focus leaves the field.
 * Count: "3 selected" in the field instead.
 * Typed values (`allowCustomValues`): Enter, a comma or a semicolon adds the typed text, and pasting "a, b; c" adds
 * each; `validateCustomValue` checks each one, and a value it rejects stays in the field with its message as the error.
 * Same field box, label, helper text and error as Input; the list uses the shared list rows (`_shared/listRow.ts`),
 * with the brand check on picked options.
 * ARIA combobox + multi-select listbox: focus stays in the field; ↓ / ↑ move (`aria-activedescendant`), Enter picks
 * or unpicks the highlighted option, Backspace in an empty field removes the last value, Escape closes. A live
 * region says how many options match and what was added or removed.
 */

export type MultiSelectOption = ComboBoxOption;

export interface MultiSelectProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "value" | "defaultValue" | "onChange"> {
  /** The options to pick from: `{ value, label, description, icon, disabled }`, as for ComboBox. */
  options: MultiSelectOption[];
  /** The picked values (controlled), in the order they were picked. */
  value?: string[];
  /** The picked values on first render (uncontrolled). */
  defaultValue?: string[];
  /** Called with the new list of values after each pick, removal or clear. */
  onValueChange?: (value: string[]) => void;
  /** Figma Filled: `tags` shows each value as a removable chip (default); `count` shows "3 selected" (Aggregated). */
  display?: "tags" | "count";
  /** Text for `display="count"`. Default "1 selected" / "3 selected". */
  countLabel?: (count: number) => string;
  /** Figma Size: small · medium · large. */
  size?: FieldSize;
  /** `danger` marks the value invalid; passing `error` does this for you. */
  variant?: FieldVariant;
  /** Figma Style: `border` (default) or `ghost`. */
  appearance?: FieldAppearance;
  /** Visible label above the field. Every field needs one. */
  label?: React.ReactNode;
  optional?: boolean;
  optionalLabel?: string;
  /** Hint under the field ("Pick up to 5."). Replaced by `error` when that is set. */
  helperText?: React.ReactNode;
  /** Error under the field; also sets Danger and aria-invalid. Say how to fix it: "Choose at least one region." */
  error?: React.ReactNode;
  /** Icon before the values (Figma Prefix 1). */
  prefix?: React.ReactNode;
  /** Text in the list when nothing matches. Default: No matches for “…”. */
  emptyMessage?: (query: string) => React.ReactNode;
  /** Name of the button that removes every value. Default "Clear all". */
  clearLabel?: string;
  /** Class for the outer Form Field wrapper. `className` styles the field box. */
  wrapperClassName?: string;
  /**
   * Let people add values that aren't in `options` by typing them (email addresses, new tags). Enter, a comma or a
   * semicolon adds the typed text; pasting a list separated by commas, semicolons or new lines adds each item; leaving
   * the field adds what is left. A typed value is its own label. With no `options`, the field has no arrow.
   */
  allowCustomValues?: boolean;
  /**
   * Checks a typed value before it is added. Return a message that says how to fix it ("“sam@” isn't a full email
   * address…"), or `undefined` to accept it. A rejected value stays in the field and the message shows as the error.
   */
  validateCustomValue?: (text: string, value: string[]) => string | undefined;
  /** List row that adds the typed text. Default: Add “…”. */
  createLabel?: (text: string) => React.ReactNode;
}

const CREATE = "\u0000create";
/** What separates typed values: a comma, a semicolon or a line break. */
const SEPARATOR = /[,;\n]/;

const matches = (option: MultiSelectOption, query: string) => {
  const q = query.trim().toLowerCase();
  return !q || option.label.toLowerCase().includes(q) || (option.description?.toLowerCase().includes(q) ?? false);
};

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="type-label-strong-small">{text.slice(at, at + q.length)}</span>
      {text.slice(at + q.length)}
    </>
  );
}

/** Pick several values from a filterable list; they show as removable chips in the field (Figma Multi Select). */
const MultiSelect = React.forwardRef<HTMLInputElement, MultiSelectProps>(
  (
    {
      options,
      value: valueProp,
      defaultValue = [],
      onValueChange,
      display = "tags",
      countLabel = (n) => `${n} selected`,
      size = "medium",
      variant,
      appearance = "border",
      label,
      optional,
      optionalLabel,
      helperText,
      error,
      prefix,
      emptyMessage = (query) => <>No matches for “{query}”.</>,
      clearLabel = "Clear all",
      placeholder,
      disabled,
      id,
      name,
      className,
      wrapperClassName,
      onKeyDown,
      onBlur,
      onPaste,
      allowCustomValues = false,
      validateCustomValue,
      createLabel = (text) => <>Add “{text}”</>,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const listId = `${inputId}-list`;
    const inputRef = React.useRef<HTMLInputElement>(null);
    const boxRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const [internal, setInternal] = React.useState<string[]>(defaultValue);
    const value = valueProp ?? internal;
    const picked = value
      .map((v) => options.find((o) => o.value === v) ?? (allowCustomValues ? { value: v, label: v } : undefined))
      .filter((o): o is MultiSelectOption => !!o);

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [active, setActive] = React.useState<string | null>(null);
    const [announce, setAnnounce] = React.useState("");
    // The message from validateCustomValue for the text still in the field; the `error` prop wins over it.
    const [entryError, setEntryError] = React.useState<string>();
    const shownError = error ?? entryError;

    const filtered = options.filter((o) => matches(o, query));
    const typed = query.trim();
    const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
    const showCreate =
      // Text holding a separator is a rejected value plus more; Enter re-checks each part instead of adding it whole.
      allowCustomValues && typed !== "" && !SEPARATOR.test(typed) && !options.some((o) => same(o.label, typed)) && !value.some((v) => same(v, typed));
    const enabled = filtered.filter((o) => !o.disabled);
    // What ↓ / ↑ move through: the matching options, then the "Add …" row.
    const keys = [...enabled.map((o) => o.value), ...(showCreate ? [CREATE] : [])];
    const optionId = (v: string) => (v === CREATE ? `${listId}-create` : `${listId}-${v.replace(/\W/g, "_")}`);
    const resolvedVariant = shownError != null ? "danger" : (variant ?? "primary");
    // With free entry and nothing typed, an empty option list has nothing to show, so the list stays closed.
    const listOpen = open && (filtered.length > 0 || showCreate || (!allowCustomValues && typed !== ""));

    const commit = (next: string[], message: string) => {
      if (valueProp === undefined) setInternal(next);
      onValueChange?.(next);
      setAnnounce(`${message}. ${next.length} selected.`);
    };
    const toggle = (option: MultiSelectOption) => {
      if (option.disabled) return;
      const on = value.includes(option.value);
      commit(on ? value.filter((v) => v !== option.value) : [...value, option.value], `${option.label} ${on ? "removed" : "added"}`);
      setActive(option.value);
      setQuery("");
    };
    /**
     * Adds typed texts as values; the ones validateCustomValue rejects stay in the field with its message, followed by
     * `rest` (text after the last separator, still being typed).
     */
    const addTexts = (texts: string[], rest = "") => {
      const next = [...value];
      const added: string[] = [];
      const kept: string[] = [];
      let message: string | undefined;
      for (const raw of texts) {
        const text = raw.trim();
        if (!text) continue;
        const option = options.find((o) => same(o.label, text) || same(o.value, text));
        if (option) {
          if (!option.disabled && !next.includes(option.value)) {
            next.push(option.value);
            added.push(option.label);
          }
          continue;
        }
        if (next.some((v) => same(v, text))) continue;
        const problem = validateCustomValue?.(text, next);
        if (problem) {
          message ??= problem;
          kept.push(text);
          continue;
        }
        next.push(text);
        added.push(text);
      }
      if (added.length) commit(next, `${added.join(", ")} added`);
      setQuery([...kept, rest].filter(Boolean).join(", "));
      setEntryError(message);
      setActive(null);
    };
    /** Free entry: a comma, semicolon or line break that arrives as text (phone keyboards, paste) adds what came before it. */
    const takeSeparated = (text: string) => {
      if (!allowCustomValues || !SEPARATOR.test(text)) return false;
      const parts = text.split(SEPARATOR);
      addTexts(parts, (parts.pop() ?? "").trimStart());
      return true;
    };
    const remove = (option: MultiSelectOption) => {
      commit(value.filter((v) => v !== option.value), `${option.label} removed`);
      inputRef.current?.focus();
    };

    const show = () => {
      if (disabled) return;
      setOpen(true);
      setActive((current) => current ?? keys[0] ?? null);
    };

    React.useEffect(() => {
      if (listOpen && active) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [listOpen, active]);

    const move = (step: number) => {
      if (!open) return show();
      if (!keys.length) return;
      const at = keys.indexOf(active ?? "");
      setActive(keys[(at + step + keys.length) % keys.length]);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        move(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        move(-1);
      } else if (event.key === "Enter") {
        const option = listOpen ? enabled.find((o) => o.value === active) : undefined;
        if (option) {
          event.preventDefault();
          toggle(option);
        } else if (allowCustomValues && typed) {
          // Enter adds the typed text instead of submitting the form.
          event.preventDefault();
          addTexts(query.split(SEPARATOR));
        }
      } else if ((event.key === "," || event.key === ";") && allowCustomValues) {
        event.preventDefault();
        if (typed) addTexts(query.split(SEPARATOR));
      } else if (event.key === "Backspace" && query === "" && picked.length) {
        remove(picked[picked.length - 1]);
      } else if (event.key === "Escape" && (open || query)) {
        event.preventDefault();
        if (open) setOpen(false);
        else {
          setQuery("");
          setEntryError(undefined);
        }
      }
    };

    const tags = display === "tags" && picked.length > 0;
    const summary = display === "count" && picked.length > 0 ? countLabel(picked.length) : undefined;

    // Tags stay on one line. A hidden copy of every chip, plus a "+N" sample, is measured to find how many fit
    // beside the typing space; the rest go into the "+N" chip.
    const rowRef = React.useRef<HTMLDivElement>(null);
    const measureRef = React.useRef<HTMLDivElement>(null);
    const [fit, setFit] = React.useState(picked.length);
    // After "+N" is pressed every chip shows, wrapping, until focus leaves the field.
    const [expanded, setExpanded] = React.useState(false);
    const pickedKey = picked.map((o) => `${o.value}\u0001${o.label}`).join("\u0002");
    React.useLayoutEffect(() => {
      const row = rowRef.current;
      const measure = measureRef.current;
      if (!tags || !row || !measure) return;
      const calc = () => {
        const nodes = Array.from(measure.children) as HTMLElement[];
        const more = nodes.pop();
        const input = inputRef.current;
        if (!more || !input) return;
        const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
        const space = row.clientWidth - (parseFloat(getComputedStyle(input).minWidth) || 0);
        const widths = nodes.map((n) => n.getBoundingClientRect().width + gap);
        const moreWidth = more.getBoundingClientRect().width + gap;
        let count = 0;
        for (let k = widths.length; k >= 0; k--) {
          const used = widths.slice(0, k).reduce((a, b) => a + b, 0) + (k < widths.length ? moreWidth : 0);
          if (used <= space) {
            count = k;
            break;
          }
        }
        setFit(count);
      };
      calc();
      const observer = new ResizeObserver(calc);
      observer.observe(row);
      observer.observe(measure);
      return () => observer.disconnect();
    }, [tags, pickedKey, size]);
    const shown = !tags ? [] : expanded ? picked : picked.slice(0, fit);
    const hidden = tags && !expanded ? picked.slice(fit) : [];

    return (
      <FieldShell
        id={inputId}
        label={label}
        optional={optional}
        optionalLabel={optionalLabel}
        helperText={helperText}
        error={shownError}
        disabled={disabled}
        className={wrapperClassName}
      >
        <PopoverPrimitive.Root open={listOpen} onOpenChange={(next) => (next ? show() : setOpen(false))}>
          <PopoverPrimitive.Anchor asChild>
            <div
              ref={boxRef}
              onBlur={(event) => {
                if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) setExpanded(false);
              }}
              onMouseDown={(event) => {
                // A click on the box's empty space focuses the field and opens the list, like a click on the input.
                if (event.target === event.currentTarget) {
                  event.preventDefault();
                  inputRef.current?.focus();
                  if (!open) show();
                }
              }}
              className={cn(
                fieldBoxVariants({ size, appearance, variant: resolvedVariant, disabled: !!disabled }),
                "relative",
                tags && "py-gap-2 pl-gap-3",
                tags && expanded && "h-auto",
                className
              )}
            >
              {prefix != null && <FieldAffix>{prefix}</FieldAffix>}
              {tags && (
                <div
                  ref={measureRef}
                  aria-hidden="true"
                  inert
                  className="pointer-events-none invisible absolute top-gap-0 left-gap-0 flex gap-gap-3 whitespace-nowrap"
                >
                  {picked.map((option) => (
                    <Chip key={option.value} size="small" variant="secondary" className="shrink-0" onRemove={() => {}}>
                      {option.label}
                    </Chip>
                  ))}
                  <Chip size="small" variant="secondary" className="shrink-0">
                    +{picked.length}
                  </Chip>
                </div>
              )}
              <div ref={rowRef} className={cn("flex min-w-0 flex-1 items-center gap-gap-3", expanded ? "flex-wrap" : "flex-nowrap")}>
                {tags &&
                  shown.map((option) => (
                    <Chip
                      key={option.value}
                      size="small"
                      variant="secondary"
                      disabled={disabled}
                      onRemove={() => remove(option)}
                      removeLabel={`Remove ${option.label}`}
                      className="shrink-0"
                      onMouseDown={(event) => event.stopPropagation()}
                    >
                      {option.label}
                    </Chip>
                  ))}
                {hidden.length > 0 && (
                  <Tooltip content={`Show ${hidden.length} more`} description={hidden.map((o) => o.label).join(", ")}>
                    <Chip
                      size="small"
                      variant="secondary"
                      disabled={disabled}
                      className="shrink-0"
                      onMouseDown={(event) => event.stopPropagation()}
                      onClick={() => {
                        setExpanded(true);
                        inputRef.current?.focus();
                      }}
                    >
                      +{hidden.length}
                      <span className="sr-only"> more: {hidden.map((o) => o.label).join(", ")}</span>
                    </Chip>
                  </Tooltip>
                )}
                <input
                  ref={inputRef}
                  id={inputId}
                  type="text"
                  role="combobox"
                  aria-expanded={listOpen}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={listOpen && active ? optionId(active) : undefined}
                  autoComplete="off"
                  spellCheck={false}
                  disabled={disabled}
                  placeholder={summary ?? (tags ? undefined : placeholder)}
                  value={query}
                  onChange={(event) => {
                    if (takeSeparated(event.target.value)) return;
                    setQuery(event.target.value);
                    setEntryError(undefined);
                    const next = options.filter((o) => matches(o, event.target.value) && !o.disabled);
                    setActive(next[0]?.value ?? (allowCustomValues && event.target.value.trim() ? CREATE : null));
                    setOpen(true);
                  }}

                  onClick={() => !open && show()}
                  onKeyDown={handleKeyDown}
                  onPaste={(event) => {
                    onPaste?.(event);
                    const text = event.clipboardData.getData("text");
                    // A text input drops line breaks, so a pasted list on separate lines is split here.
                    if (event.defaultPrevented || !allowCustomValues || !/\n/.test(text)) return;
                    event.preventDefault();
                    takeSeparated(`${query}${text.replace(/\r?\n/g, ",")},`);
                  }}
                  onBlur={(event) => {
                    onBlur?.(event);
                    // Leaving the field adds what was typed (free entry), or drops the filter text.
                    if (allowCustomValues && typed) addTexts(query.split(SEPARATOR));
                    else setQuery("");
                    setOpen(false);
                  }}
                  className={cn(
                    "h-size-12 w-0 min-w-size-16 flex-1 bg-transparent outline-none disabled:cursor-not-allowed",
                    tags && "px-gap-3",
                    // The "3 selected" summary is a value, not a hint, so it reads in the value colour.
                    summary ? "placeholder:text-primary" : "placeholder:text-secondary"
                  )}
                  {...fieldAriaProps(inputId, { error: shownError, helperText })}
                  {...props}
                />
              </div>
              {name != null && value.map((v) => <input key={v} type="hidden" name={name} value={v} />)}
              {picked.length > 0 && !disabled && (
                <IconButton
                  size="xsmall"
                  icon={<X />}
                  aria-label={clearLabel}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    commit([], "All removed");
                    inputRef.current?.focus();
                  }}
                />
              )}
              {/* With free entry and no options there is no list to open, so no arrow. */}
              {options.length > 0 && (
                <ChevronDown
                  aria-hidden="true"
                  className={cn("shrink-0 text-secondary transition-transform duration-base motion-reduce:transition-none", listOpen && "rotate-180")}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    inputRef.current?.focus();
                    if (open) setOpen(false);
                    else show();
                  }}
                />
              )}
            </div>
          </PopoverPrimitive.Anchor>
          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              align="start"
              sideOffset={4}
              collisionPadding={8}
              onOpenAutoFocus={(event) => event.preventDefault()}
              onCloseAutoFocus={(event) => event.preventDefault()}
              onInteractOutside={(event) => {
                if (event.target instanceof Node && boxRef.current?.contains(event.target)) event.preventDefault();
              }}
              // token-lint-ignore: Radix runtime variables, so the list is as wide as the field and fits the screen height
              className="motion-menu z-50 max-h-[min(20rem,var(--radix-popover-content-available-height))] w-[var(--radix-popover-trigger-width)] overflow-y-auto rounded-container-lg bg-surface-overlay p-gap-3 shadow-elevation-medium outline-none"
            >
              {/* Picking clears the typed text; the list keeps its matches while it closes. */}
              <FreezeWhileClosing closing={!listOpen}>
                <div id={listId} role="listbox" aria-multiselectable="true" aria-label={typeof label === "string" ? label : undefined}>
                  {filtered.map((option) => {
                    const isActive = option.value === active;
                    const isSelected = value.includes(option.value);
                    return (
                      <div
                        key={option.value}
                        id={optionId(option.value)}
                        role="option"
                        aria-selected={isSelected}
                        aria-disabled={option.disabled || undefined}
                        data-active={isActive || undefined}
                        onMouseDown={(event) => event.preventDefault()}
                        onPointerMove={() => !option.disabled && !isActive && setActive(option.value)}
                        onClick={() => toggle(option)}
                        className={cn(
                          listRow(option.description != null),
                          "text-primary data-[active]:bg-fill-ghost-hover",
                          option.disabled && "pointer-events-none text-control-disabled"
                        )}
                      >
                        {option.icon != null && (
                          <span aria-hidden="true" className={listLeading}>
                            {option.icon}
                          </span>
                        )}
                        <span className={listText}>
                          <span className={cn("truncate", listLabel)}>
                            <Highlight text={option.label} query={query} />
                          </span>
                          {option.description != null && <span className={cn("truncate", listDescription)}>{option.description}</span>}
                        </span>
                        {isSelected && (
                          <span className={listTrailing}>
                            <Check aria-hidden="true" className={listCheck} />
                          </span>
                        )}
                      </div>
                    );
                  })}
                  {showCreate && (
                    <div
                      id={optionId(CREATE)}
                      role="option"
                      aria-selected={false}
                      data-active={active === CREATE || undefined}
                      onMouseDown={(event) => event.preventDefault()}
                      onPointerMove={() => active !== CREATE && setActive(CREATE)}
                      onClick={() => addTexts(query.split(SEPARATOR))}
                      className={cn(listRow(false), "text-primary data-[active]:bg-fill-ghost-hover")}
                    >
                      <span className={listText}>
                        <span className={cn("truncate", listLabel)}>{createLabel(typed)}</span>
                      </span>
                    </div>
                  )}
                  {filtered.length === 0 && !showCreate && <p className="m-0 px-gap-5 py-gap-7 type-body-medium text-secondary">{emptyMessage(query)}</p>}
                </div>
              </FreezeWhileClosing>
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
        <span role="status" className="sr-only">
          {listOpen && typed
            ? enabled.length === 0 && showCreate
              ? `Press Enter to add “${typed}”`
              : `${enabled.length} ${enabled.length === 1 ? "option" : "options"}${showCreate ? `, or press Enter to add “${typed}”` : ""}`
            : announce}
        </span>
      </FieldShell>
    );
  }
);
MultiSelect.displayName = "MultiSelect";

export { MultiSelect };
