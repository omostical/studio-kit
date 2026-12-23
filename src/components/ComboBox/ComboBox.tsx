"use client";
import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown, X } from "@/icons";
import { cn } from "@/lib/utils";
import { listCheck, listDescription, listLabel, listLeading, listRow, listText, listTrailing } from "../_shared/listRow";
import { FreezeWhileClosing } from "../_shared/overlayMotion";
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
 * ComboBox — Figma: StudioKIT 2.0 › Combo Box (5141:151685). Description: docs/figma-descriptions/combo-box.md
 *
 * A text field you type in to filter a long list, then pick one option (countries, people, timezones). Use Select
 * for short lists that don't need search. The value must come from the list: text that matches nothing is put
 * back when the field loses focus.
 * Figma property → prop:  Variant → variant (or `error`) · Style → appearance · Size → size · Filled → value ·
 * Prefix 1 → prefix · Value → the chosen option's label.
 * Same field box, label, helper text and error as Input; the list uses Select's panel and rows.
 * ARIA combobox pattern: focus stays in the field; ↓ / ↑ open the list and move through it
 * (`aria-activedescendant`), Enter picks, Escape closes (a second Escape puts the text back), and a live region
 * says how many options match. The matching part of each option is in strong weight.
 */

export interface ComboBoxOption {
  /** Stored value. */
  value: string;
  /** Text shown in the list and in the field once picked; also what typing matches. */
  label: string;
  /** Second line in the list (a country code, an email). Typing matches it too. */
  description?: string;
  /** Icon or avatar before the label. With a `description`, use `<Avatar size="medium" alt="" />` (32px, as tall as
   * the two lines of text); on one-line options use a 16px icon or `size="xsmall"`. A person gets a round avatar
   * (the default), a company or workspace `type="square"`. */
  icon?: React.ReactNode;
  /** Shown but can't be picked. */
  disabled?: boolean;
}

export interface ComboBoxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "value" | "defaultValue" | "onChange"> {
  /** The options to pick from. */
  options: ComboBoxOption[];
  /** The picked option's value (controlled); `null` for none. */
  value?: string | null;
  /** The picked option's value on first render (uncontrolled). */
  defaultValue?: string | null;
  /** Called with the picked value, or `null` when the field is cleared. */
  onValueChange?: (value: string | null) => void;
  /** Figma Size: small · medium · large. */
  size?: FieldSize;
  /** `danger` marks the value invalid; passing `error` does this for you. */
  variant?: FieldVariant;
  /** Figma Style: `border` (default) or `ghost`. */
  appearance?: FieldAppearance;
  /** Visible label above the field. Required in practice: every field needs one. */
  label?: React.ReactNode;
  /** Show the "Optional" marker. */
  optional?: boolean;
  /** Text of the optional marker (default "Optional"). */
  optionalLabel?: string;
  /** Hint under the field. Replaced by `error` when that is set. */
  helperText?: React.ReactNode;
  /** Error message under the field; also sets Danger and aria-invalid. Say how to fix it: "Choose the country on your passport." */
  error?: React.ReactNode;
  /** Icon before the value (Figma Prefix 1). */
  prefix?: React.ReactNode;
  /** Text in the list when nothing matches. Default: No matches for “…”. */
  emptyMessage?: (query: string) => React.ReactNode;
  /** Name of the clear button. Default "Clear". */
  clearLabel?: string;
  /** Class for the outer Form Field wrapper. `className` styles the field box. */
  wrapperClassName?: string;
}

const matches = (option: ComboBoxOption, query: string) => {
  const q = query.trim().toLowerCase();
  return !q || option.label.toLowerCase().includes(q) || (option.description?.toLowerCase().includes(q) ?? false);
};

/** The label with the typed text in strong weight. */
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

/** A field that filters a long list as you type and picks one option (Figma Combo Box). */
const ComboBox = React.forwardRef<HTMLInputElement, ComboBoxProps>(
  (
    {
      options,
      value: valueProp,
      defaultValue = null,
      onValueChange,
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
      clearLabel = "Clear",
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
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const [internal, setInternal] = React.useState<string | null>(defaultValue);
    const value = valueProp !== undefined ? valueProp : internal;
    const selected = options.find((o) => o.value === value) ?? null;

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState<string | null>(null); // null: not typing, the field shows the picked label
    const [active, setActive] = React.useState<string | null>(null);

    const text = query ?? selected?.label ?? "";
    const filtered = options.filter((o) => matches(o, query ?? ""));
    const enabled = filtered.filter((o) => !o.disabled);
    const optionId = (v: string) => `${listId}-${v.replace(/\W/g, "_")}`;
    const resolvedVariant = error != null ? "danger" : (variant ?? "primary");

    const pick = (option: ComboBoxOption | null) => {
      if (valueProp === undefined) setInternal(option?.value ?? null);
      onValueChange?.(option?.value ?? null);
      setQuery(null);
      setOpen(false);
    };

    const show = () => {
      if (disabled) return;
      setOpen(true);
      setActive(selected && !selected.disabled ? selected.value : (enabled[0]?.value ?? null));
    };

    // Keep the highlighted option visible.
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
          pick(option);
        }
      } else if (event.key === "Escape") {
        if (open) {
          event.preventDefault();
          setOpen(false);
        } else if (query !== null) {
          event.preventDefault();
          setQuery(null);
        }
      }
    };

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
            <div className={cn(fieldBoxVariants({ size, appearance, variant: resolvedVariant, disabled: !!disabled }), className)}>
              {prefix != null && <FieldAffix>{prefix}</FieldAffix>}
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
                placeholder={placeholder}
                value={text}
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
                  // Text that wasn't picked from the list is put back; an emptied field clears the value.
                  if (query !== null && query.trim() === "") pick(null);
                  else setQuery(null);
                  setOpen(false);
                }}
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-secondary disabled:cursor-not-allowed"
                {...fieldAriaProps(inputId, { error, helperText })}
                {...props}
              />
              {name != null && <input type="hidden" name={name} value={value ?? ""} />}
              {selected && !disabled && (
                <IconButton
                  size="xsmall"
                  icon={<X />}
                  aria-label={clearLabel}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    pick(null);
                    inputRef.current?.focus();
                  }}
                />
              )}
              <ChevronDown
                aria-hidden="true"
                className={cn("shrink-0 text-secondary transition-transform duration-base motion-reduce:transition-none", open && "rotate-180")}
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
                if (event.target instanceof Node && inputRef.current?.parentElement?.contains(event.target)) event.preventDefault();
              }}
              // token-lint-ignore: Radix runtime variables, so the list is as wide as the field and fits the screen height
              className="motion-menu z-50 max-h-[min(20rem,var(--radix-popover-content-available-height))] w-[var(--radix-popover-trigger-width)] overflow-y-auto rounded-container-lg bg-surface-overlay p-gap-3 shadow-elevation-medium outline-none"
            >
              {/* Picking clears the typed text; the list keeps its matches while it closes. */}
              <FreezeWhileClosing closing={!open}>
                <div id={listId} role="listbox" aria-label={typeof label === "string" ? label : undefined}>
                  {filtered.map((option) => {
                    const isActive = option.value === active;
                    const isSelected = option.value === value;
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
                        onClick={() => !option.disabled && pick(option)}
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
                            <Highlight text={option.label} query={query ?? ""} />
                          </span>
                          {option.description != null && (
                            <span className={cn("truncate", listDescription)}>{option.description}</span>
                          )}
                        </span>
                        {isSelected && (
                          <span className={listTrailing}>
                            <Check aria-hidden="true" className={listCheck} />
                          </span>
                        )}
                      </div>
                    );
                  })}
                  {filtered.length === 0 && (
                    <p className="m-0 px-gap-5 py-gap-7 type-body-medium text-secondary">{emptyMessage(query ?? "")}</p>
                  )}
                </div>
              </FreezeWhileClosing>
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
        {/* Announces how many options match while typing. */}
        <span role="status" className="sr-only">
          {open && query !== null ? `${enabled.length} ${enabled.length === 1 ? "option" : "options"}` : ""}
        </span>
      </FieldShell>
    );
  }
);
ComboBox.displayName = "ComboBox";

export { ComboBox };
