"use client";
import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Calendar as CalendarIcon } from "@/icons";
import { cn } from "@/lib/utils";
import { Calendar, type CalendarProps } from "../Calendar";
import { IconButton } from "../IconButton";
import {
  FieldShell,
  fieldAriaProps,
  fieldBoxVariants,
  type FieldAppearance,
  type FieldSize,
  type FieldVariant,
} from "../_shared/field";

/**
 * DatePicker — Figma: StudioKIT 2.0 › Date picker (Single date) (4209:13875).
 * Description: docs/figma-descriptions/date-picker-single-date.md
 *
 * A date field you can type in ("Aug 17 2024", "8/17/2024", "2024-08-17") or fill from a Calendar popover. Use it
 * for dates near today (due date, billing date). For birth dates and other dates far in the past, typing works better:
 * use Input with a format hint.
 * Figma property → prop:  Variant → variant (or `error`) · Style → appearance · Size → size · Filled → value ·
 * Icon → the calendar button at the end · Label → the date text.
 * Same field box, label, helper text and error as Input. The calendar button is named "Choose date"; the popover
 * returns focus to the field when it closes. Text that isn't a date, or is outside min/max, shows an error that says
 * how to fix it and leaves the value unchanged until it's corrected.
 */

export interface DatePickerProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "value" | "defaultValue" | "onChange" | "min" | "max"> {
  /** The chosen date (controlled); `null` for none. */
  value?: Date | null;
  /** The chosen date on first render (uncontrolled). */
  defaultValue?: Date | null;
  /** Called with the new date, or `null` when the field is emptied. */
  onValueChange?: (date: Date | null) => void;
  /** Earliest date that can be chosen, by typing or in the calendar. */
  min?: Date;
  /** Latest date that can be chosen. */
  max?: Date;
  /** Return true for other dates that can't be chosen (weekends, holidays). */
  isDateDisabled?: (date: Date) => boolean;
  /** Figma Size: small · medium · large. */
  size?: FieldSize;
  /** `danger` marks the value invalid; passing `error` does this for you. */
  variant?: FieldVariant;
  /** Figma Style: `border` (default), or `ghost`: no border, the calendar icon first and the field as wide as the date, for toolbars and headers. */
  appearance?: FieldAppearance;
  /** Visible label above the field. Every field needs one. */
  label?: React.ReactNode;
  /** Show the "Optional" marker. */
  optional?: boolean;
  /** Text of the optional marker (default "Optional"). */
  optionalLabel?: string;
  /** Hint under the field. Replaced by an error when there is one. */
  helperText?: React.ReactNode;
  /** Error message from your own validation ("Choose a date after the start date."). Typing errors are built in. */
  error?: React.ReactNode;
  /** Language for the date text, month and day names (BCP 47). Default "en-US". */
  locale?: string;
  /** How the chosen date is written in the field. Default `{ month: "long", day: "numeric", year: "numeric" }` (August 17, 2024). */
  formatOptions?: Intl.DateTimeFormatOptions;
  /** Error when the text isn't a date. Default: Enter a date like August 17, 2024. */
  invalidMessage?: (example: string) => React.ReactNode;
  /** Error when the date is outside min/max or disabled. Default names the allowed range. */
  unavailableMessage?: (range: { min?: string; max?: string }) => React.ReactNode;
  /** Name of the calendar button. Default "Choose date". */
  calendarLabel?: string;
  /** Props for the Calendar in the popover (weekStartsOn, helperText, yearButtons). */
  calendarProps?: Pick<CalendarProps, "weekStartsOn" | "helperText" | "yearButtons">;
  /** Class for the outer Form Field wrapper. `className` styles the field box. */
  wrapperClassName?: string;
}

const MONTH_INDEX = (locale: string) => {
  const names = new Map<string, number>();
  for (let m = 0; m < 12; m++) {
    for (const style of ["long", "short"] as const) {
      const name = new Intl.DateTimeFormat(locale, { month: style }).format(new Date(2000, m, 1));
      names.set(name.toLowerCase().replace(/\.$/, ""), m);
    }
  }
  return names;
};

/** Reads typed text as a date: ISO (2024-08-17), month names (Aug 17 2024, 17 August 2024) or numbers in the locale's order. */
export function parseDate(text: string, locale = "en-US"): Date | null {
  const t = text.trim();
  if (!t) return null;
  const make = (y: number, m: number, d: number) => {
    if (y < 100) y += 2000;
    const date = new Date(y, m, d);
    return date.getFullYear() === y && date.getMonth() === m && date.getDate() === d ? date : null;
  };
  const iso = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (iso) return make(+iso[1], +iso[2] - 1, +iso[3]);

  const words = t.toLowerCase().match(/[\p{L}]+/gu) ?? [];
  const numbers = (t.match(/\d+/g) ?? []).map(Number);
  const months = MONTH_INDEX(locale);
  const monthWord = words.map((w) => months.get(w) ?? months.get(w.slice(0, 3))).find((m) => m !== undefined);
  if (monthWord !== undefined && numbers.length === 2) {
    const [a, b] = numbers;
    return a > 31 ? make(a, monthWord, b) : make(b, monthWord, a);
  }
  if (words.length === 0 && numbers.length === 3) {
    const order = new Intl.DateTimeFormat(locale)
      .formatToParts(new Date(2000, 11, 31))
      .filter((p) => p.type === "day" || p.type === "month" || p.type === "year")
      .map((p) => p.type);
    const parts: Record<string, number> = {};
    order.forEach((type, i) => (parts[type] = numbers[i]));
    return make(parts.year, parts.month - 1, parts.day);
  }
  return null;
}

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** A date field: type a date or pick it from a calendar (Figma Date picker, Single date). */
const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onValueChange,
      min,
      max,
      isDateDisabled,
      size = "medium",
      variant,
      appearance = "border",
      label,
      optional,
      optionalLabel,
      helperText,
      error,
      locale = "en-US",
      formatOptions = { month: "long", day: "numeric", year: "numeric" },
      invalidMessage = (example) => `Enter a date like ${example}.`,
      unavailableMessage = ({ min: from, max: to }) =>
        from && to
          ? `Choose a date between ${from} and ${to}.`
          : from
            ? `Choose ${from} or later.`
            : to
              ? `Choose ${to} or earlier.`
              : "That date isn't available. Choose another one.",
      calendarLabel = "Choose date",
      calendarProps,
      placeholder,
      disabled,
      id,
      name,
      className,
      wrapperClassName,
      onBlur,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const [internal, setInternal] = React.useState<Date | null>(defaultValue);
    const value = valueProp !== undefined ? valueProp : internal;
    const format = React.useMemo(() => new Intl.DateTimeFormat(locale, formatOptions), [locale, formatOptions]);
    const formatted = value ? format.format(value) : "";

    const [text, setText] = React.useState<string | null>(null); // null: showing the formatted value
    const [typingError, setTypingError] = React.useState<React.ReactNode>(null);
    const [open, setOpen] = React.useState(false);

    const unavailable = (d: Date) =>
      (!!min && d < startOfDay(min)) || (!!max && d > startOfDay(max)) || !!isDateDisabled?.(d);

    const commit = (next: Date | null) => {
      if (valueProp === undefined) setInternal(next);
      if (!(next === null && value === null) && !(next && value && next.getTime() === value.getTime())) onValueChange?.(next);
      setText(null);
      setTypingError(null);
    };

    // Reads the typed text; returns false when it isn't a usable date.
    const readText = () => {
      if (text === null) return true;
      if (!text.trim()) {
        commit(null);
        return true;
      }
      const parsed = parseDate(text, locale);
      if (!parsed) {
        setTypingError(invalidMessage(format.format(new Date(2024, 7, 17))));
        return false;
      }
      if (unavailable(parsed)) {
        setTypingError(unavailableMessage({ min: min && format.format(min), max: max && format.format(max) }));
        return false;
      }
      commit(parsed);
      return true;
    };

    const shownError = typingError ?? error;
    const resolvedVariant = shownError != null ? "danger" : (variant ?? "primary");

    const ghost = appearance === "ghost";
    // Border: the calendar button ends the field. Ghost (Figma): it comes first and the field hugs the date, like a toolbar button.
    const calendarButton = (
      <PopoverPrimitive.Trigger asChild>
        <IconButton
          size={size === "large" ? "small" : "xsmall"}
          icon={<CalendarIcon />}
          aria-label={value ? `${calendarLabel}, ${formatted}` : calendarLabel}
          disabled={disabled}
          onPointerDown={() => readText()}
          className={ghost ? "-ml-gap-5" : "-mr-gap-3"}
        />
      </PopoverPrimitive.Trigger>
    );

    return (
      <FieldShell
        id={inputId}
        label={label}
        optional={optional}
        optionalLabel={optionalLabel}
        helperText={helperText}
        error={shownError ?? undefined}
        disabled={disabled}
        className={wrapperClassName}
      >
        <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
          <PopoverPrimitive.Anchor asChild>
            <div className={cn(fieldBoxVariants({ size, appearance, variant: resolvedVariant, disabled: !!disabled }), ghost && "w-fit", className)}>
              {ghost && calendarButton}
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                inputMode="text"
                autoComplete="off"
                disabled={disabled}
                placeholder={placeholder ?? format.format(new Date(2024, 7, 17))}
                value={text ?? formatted}
                onChange={(event) => {
                  setText(event.target.value);
                  if (typingError) setTypingError(null);
                }}
                onBlur={(event) => {
                  onBlur?.(event);
                  readText();
                }}
                onKeyDown={(event) => {
                  onKeyDown?.(event);
                  if (event.defaultPrevented) return;
                  if (event.key === "Enter" && text !== null) {
                    event.preventDefault();
                    readText();
                  } else if (event.key === "ArrowDown" && event.altKey) {
                    event.preventDefault();
                    if (readText()) setOpen(true);
                  }
                }}
                size={ghost ? Math.max((text ?? formatted ?? "").length || 15, 1) : undefined}
                className={cn("min-w-0 bg-transparent outline-none placeholder:text-secondary disabled:cursor-not-allowed", ghost ? "flex-none" : "flex-1")}
                {...fieldAriaProps(inputId, { error: shownError ?? undefined, helperText })}
                {...props}
              />
              {name != null && <input type="hidden" name={name} value={value ? toISO(value) : ""} />}
              {!ghost && calendarButton}
            </div>
          </PopoverPrimitive.Anchor>
          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              align="end"
              sideOffset={4}
              collisionPadding={8}
              aria-label={calendarLabel}
              onOpenAutoFocus={(event) => event.preventDefault()}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                inputRef.current?.focus();
              }}
              className="motion-menu z-50 outline-none"
            >
              <Calendar
                container
                autoFocus
                value={value}
                onValueChange={(d) => {
                  commit(d);
                  setOpen(false);
                }}
                min={min}
                max={max}
                isDateDisabled={isDateDisabled}
                locale={locale}
                {...calendarProps}
              />
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      </FieldShell>
    );
  }
);
DatePicker.displayName = "DatePicker";

export { DatePicker };
