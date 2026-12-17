"use client";
import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown, X } from "@/icons";
import { cn } from "@/lib/utils";
import { listCheck, listDescription, listLabel, listLeading, listRow, listText, listTrailing } from "../_shared/listRow";
import { Chip } from "../Chip";
import type { ComboBoxOption } from "../ComboBox";
import { IconButton } from "../IconButton";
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
 * Tags: secondary filled Small Chips (24px) inside the field, 4px apart, each with its own "Remove <label>" button;
 * the field grows a row when they wrap. Count: "3 selected" in the field instead.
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
}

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
    const picked = value.map((v) => options.find((o) => o.value === v)).filter((o): o is MultiSelectOption => !!o);

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [active, setActive] = React.useState<string | null>(null);
    const [announce, setAnnounce] = React.useState("");

    const filtered = options.filter((o) => matches(o, query));
    const enabled = filtered.filter((o) => !o.disabled);
    const optionId = (v: string) => `${listId}-${v.replace(/\W/g, "_")}`;
    const resolvedVariant = error != null ? "danger" : (variant ?? "primary");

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
    const remove = (option: MultiSelectOption) => {
      commit(value.filter((v) => v !== option.value), `${option.label} removed`);
      inputRef.current?.focus();
    };

    const show = () => {
      if (disabled) return;
      setOpen(true);
      setActive((current) => current ?? enabled[0]?.value ?? null);
    };

    React.useEffect(() => {
      if (open && active) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, active]);

    const move = (step: number) => {
      if (!open) return show();
      if (!enabled.length) return;
      const at = enabled.findIndex((o) => o.value === active);
      setActive(enabled[(at + step + enabled.length) % enabled.length].value);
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
      } else if (event.key === "Enter" && open) {
        const option = enabled.find((o) => o.value === active);
        if (option) {
          event.preventDefault();
          toggle(option);
        }
      } else if (event.key === "Backspace" && query === "" && picked.length) {
        remove(picked[picked.length - 1]);
      } else if (event.key === "Escape" && (open || query)) {
        event.preventDefault();
        if (open) setOpen(false);
        else setQuery("");
      }
    };

    const tags = display === "tags" && picked.length > 0;
    const summary = display === "count" && picked.length > 0 ? countLabel(picked.length) : undefined;

    return (
      <FieldShell
        id={inputId}
        label={label}
        optional={optional}
        optionalLabel={optionalLabel}
        helperText={helperText}
        error={error}
        disabled={disabled}
        className={wrapperClassName}
      >
        <PopoverPrimitive.Root open={open} onOpenChange={(next) => (next ? show() : setOpen(false))}>
          <PopoverPrimitive.Anchor asChild>
            <div
              ref={boxRef}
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
                tags && "h-auto py-gap-2 pl-gap-3",
                size === "small" ? "min-h-forms-small" : size === "large" ? "min-h-forms-large" : "min-h-forms-medium",
                className
              )}
            >
              {prefix != null && <FieldAffix>{prefix}</FieldAffix>}
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-gap-3">
                {tags &&
                  picked.map((option) => (
                    <Chip
                      key={option.value}
                      size="small"
                      variant="secondary"
                      disabled={disabled}
                      onRemove={() => remove(option)}
                      removeLabel={`Remove ${option.label}`}
                      onMouseDown={(event) => event.stopPropagation()}
                    >
                      {option.label}
                    </Chip>
                  ))}
                <input
                  ref={inputRef}
                  id={inputId}
                  type="text"
                  role="combobox"
                  aria-expanded={open}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={open && active ? optionId(active) : undefined}
                  autoComplete="off"
                  spellCheck={false}
                  disabled={disabled}
                  placeholder={summary ?? (tags ? undefined : placeholder)}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    const next = options.filter((o) => matches(o, event.target.value) && !o.disabled);
                    setActive(next[0]?.value ?? null);
                    setOpen(true);
                  }}
                  onClick={() => !open && show()}
                  onKeyDown={handleKeyDown}
                  onBlur={(event) => {
                    onBlur?.(event);
                    setQuery("");
                    setOpen(false);
                  }}
                  className={cn(
                    "h-size-12 w-0 min-w-size-16 flex-1 bg-transparent outline-none disabled:cursor-not-allowed",
                    tags && "px-gap-3",
                    // The "3 selected" summary is a value, not a hint, so it reads in the value colour.
                    summary ? "placeholder:text-primary" : "placeholder:text-secondary"
                  )}
                  {...fieldAriaProps(inputId, { error, helperText })}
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
              <ChevronDown
                aria-hidden="true"
                className={cn("shrink-0 text-secondary transition-transform duration-150 motion-reduce:transition-none", open && "rotate-180")}
                onMouseDown={(event) => {
                  event.preventDefault();
                  inputRef.current?.focus();
                  if (open) setOpen(false);
                  else show();
                }}
              />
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
              className="z-50 max-h-[min(20rem,var(--radix-popover-content-available-height))] w-[var(--radix-popover-trigger-width)] overflow-y-auto rounded-container-lg bg-surface-overlay p-gap-3 shadow-elevation-medium outline-none"
            >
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
                {filtered.length === 0 && <p className="m-0 px-gap-5 py-gap-7 type-body-medium text-secondary">{emptyMessage(query)}</p>}
              </div>
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
        <span role="status" className="sr-only">
          {open && query ? `${enabled.length} ${enabled.length === 1 ? "option" : "options"}` : announce}
        </span>
      </FieldShell>
    );
  }
);
MultiSelect.displayName = "MultiSelect";

export { MultiSelect };
