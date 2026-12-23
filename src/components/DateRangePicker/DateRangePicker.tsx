"use client";
import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Calendar as CalendarIcon, Check } from "@/icons";
import { cn } from "@/lib/utils";
import { Calendar, type CalendarProps } from "../Calendar";
import { parseDate } from "../DatePicker";
import { IconButton } from "../IconButton";
import {
  FieldShell,
  fieldAriaProps,
  fieldBoxVariants,
  type FieldAppearance,
  type FieldSize,
} from "../_shared/field";
import { listCheck, listLabel, listRow, listTrailing } from "../_shared/listRow";

/**
 * DateRangePicker — Figma: StudioKIT 2.0 › Date picker (Date range) (4209:18675) with Calendar Type Date Range (Two),
 * Container, Predefined Options (9734:87499). Description: docs/figma-descriptions/date-picker-date-range.md
 *
 * A start and end date in one field. Each half can be typed ("Aug 17 2024", "2024-08-17"); the calendar button opens
 * two months side by side (one on phones) with preset ranges on the left. The first day you pick is the start, the
 * second the end (picking an earlier day moves the start); the band follows the pointer in between. A preset applies at
 * once. The popover returns focus to the start date when it closes; closing it halfway keeps the old range.
 * Figma property → prop:  Size → size · Predefined Options → presets (`false` hides them) · Helper Text → calendarHelperText.
 */

/** A start and end date; either can be `null` while the range is being entered. */
export interface DateRange {
  start: Date | null;
  end: Date | null;
}

/** A preset range in the list on the left of the calendar. */
export interface DateRangePreset {
  /** Name in the list ("Last 7 days"). */
  label: string;
  /** The range it stands for, worked out from today. */
  range: (today: Date) => { start: Date; end: Date };
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const isSameDay = (a?: Date | null, b?: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const startOfWeek = (d: Date) => addDays(d, -d.getDay());

/** The presets in Figma's Predefined Options: Today … This year. */
export const defaultDateRangePresets: DateRangePreset[] = [
  { label: "Today", range: (t) => ({ start: t, end: t }) },
  { label: "Yesterday", range: (t) => ({ start: addDays(t, -1), end: addDays(t, -1) }) },
  { label: "This week", range: (t) => ({ start: startOfWeek(t), end: t }) },
  { label: "Last week", range: (t) => ({ start: addDays(startOfWeek(t), -7), end: addDays(startOfWeek(t), -1) }) },
  { label: "This month", range: (t) => ({ start: new Date(t.getFullYear(), t.getMonth(), 1), end: t }) },
  {
    label: "Last month",
    range: (t) => ({ start: new Date(t.getFullYear(), t.getMonth() - 1, 1), end: new Date(t.getFullYear(), t.getMonth(), 0) }),
  },
  { label: "This year", range: (t) => ({ start: new Date(t.getFullYear(), 0, 1), end: t }) },
];

/** "Last N days" presets ending today, for dashboards and reports. */
export const lastDaysPresets = (...days: number[]): DateRangePreset[] =>
  days.map((n) => ({ label: `Last ${n} days`, range: (t) => ({ start: addDays(t, -(n - 1)), end: t }) }));

export interface DateRangePickerProps {
  /** The chosen range (controlled). */
  value?: DateRange;
  /** The chosen range on first render (uncontrolled). */
  defaultValue?: DateRange;
  /** Called with the new range: after picking an end date or a preset, or when a typed date is read. */
  onValueChange?: (range: DateRange) => void;
  /** Earliest date that can be chosen. */
  min?: Date;
  /** Latest date that can be chosen. */
  max?: Date;
  /** Return true for other dates that can't be chosen. */
  isDateDisabled?: (date: Date) => boolean;
  /** Preset ranges on the left of the calendar (Figma Predefined Options). Default: Today … This year; `false` hides them. */
  presets?: DateRangePreset[] | false;
  /** Figma Size: small · medium · large. */
  size?: FieldSize;
  /** Figma Style: `border` (default) or `ghost`. */
  appearance?: FieldAppearance;
  /** Visible label above the field ("Report period"). Every field needs one. */
  label?: React.ReactNode;
  /** Show the "Optional" marker. */
  optional?: boolean;
  /** Text of the optional marker (default "Optional"). */
  optionalLabel?: string;
  /** Hint under the field. Replaced by an error when there is one. */
  helperText?: React.ReactNode;
  /** Error message from your own validation. Typing errors are built in. */
  error?: React.ReactNode;
  /** Names of the two halves for screen readers. Default "Start date" and "End date". */
  startLabel?: string;
  endLabel?: string;
  /** Name of the calendar button. Default "Choose dates". */
  calendarLabel?: string;
  /** Line under the calendars (Figma Helper Text), e.g. "Based on Pacific Time zone." */
  calendarHelperText?: React.ReactNode;
  /** Language for the dates, month and day names (BCP 47). Default "en-US". */
  locale?: string;
  /** How each date is written in the field. Default "August 17, 2024". */
  formatOptions?: Intl.DateTimeFormatOptions;
  /** First day of the week: 0 Sunday (Figma) … 6 Saturday. */
  weekStartsOn?: CalendarProps["weekStartsOn"];
  /** Form field names; each half is sent as YYYY-MM-DD under `${name}-start` and `${name}-end`. */
  name?: string;
  disabled?: boolean;
  id?: string;
  /** Class for the field box. */
  className?: string;
  /** Class for the outer Form Field wrapper (width, grid placement). */
  wrapperClassName?: string;
}

/** A start and end date in one field, with two calendars and presets (Figma Date picker, Date range). */
const DateRangePicker = React.forwardRef<HTMLInputElement, DateRangePickerProps>(
  (
    {
      value: valueProp,
      defaultValue = { start: null, end: null },
      onValueChange,
      min,
      max,
      isDateDisabled,
      presets = defaultDateRangePresets,
      size = "medium",
      appearance = "border",
      label,
      optional,
      optionalLabel,
      helperText,
      error,
      startLabel = "Start date",
      endLabel = "End date",
      calendarLabel = "Choose dates",
      calendarHelperText,
      locale = "en-US",
      formatOptions = { month: "long", day: "numeric", year: "numeric" },
      weekStartsOn,
      name,
      disabled,
      id,
      className,
      wrapperClassName,
    },
    ref
  ) => {
    const generatedId = React.useId();
    const startId = id ?? generatedId;
    const endId = `${startId}-end`;
    const startRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => startRef.current as HTMLInputElement);

    const [internal, setInternal] = React.useState<DateRange>(defaultValue);
    const value = valueProp ?? internal;
    const format = React.useMemo(() => new Intl.DateTimeFormat(locale, formatOptions), [locale, formatOptions]);
    const [today] = React.useState(() => startOfDay(new Date()));

    const [text, setText] = React.useState<{ start: string | null; end: string | null }>({ start: null, end: null });
    const [typingError, setTypingError] = React.useState<React.ReactNode>(null);
    const [open, setOpen] = React.useState(false);
    // While the popover is open: the range being picked, and the day under the pointer.
    const [draft, setDraft] = React.useState<DateRange>(value);
    const [hover, setHover] = React.useState<Date | null>(null);
    const [month, setMonth] = React.useState<Date>(() => value.start ?? today);
    const [announcement, setAnnouncement] = React.useState("");

    const unavailable = (d: Date) =>
      (!!min && d < startOfDay(min)) || (!!max && d > startOfDay(max)) || !!isDateDisabled?.(d);
    const describe = (r: DateRange) =>
      r.start && r.end ? `${format.format(r.start)} to ${format.format(r.end)}` : r.start ? format.format(r.start) : "";

    const commit = (next: DateRange) => {
      if (valueProp === undefined) setInternal(next);
      if (!isSameDay(next.start, value.start) || !isSameDay(next.end, value.end) || !next.start !== !value.start || !next.end !== !value.end) {
        onValueChange?.(next);
      }
      setText({ start: null, end: null });
      setTypingError(null);
      if (next.start && next.end) setAnnouncement(`${describe(next)} selected.`);
    };

    // Reads both typed halves; returns false when one isn't a usable date.
    const readText = () => {
      if (text.start === null && text.end === null) return true;
      const read = (t: string | null, current: Date | null): Date | null | "invalid" | "unavailable" => {
        if (t === null) return current;
        if (!t.trim()) return null;
        const parsed = parseDate(t, locale);
        if (!parsed) return "invalid";
        return unavailable(parsed) ? "unavailable" : parsed;
      };
      const start = read(text.start, value.start);
      const end = read(text.end, value.end);
      if (start === "invalid" || end === "invalid") {
        setTypingError(`Enter dates like ${format.format(new Date(2024, 7, 17))}.`);
        return false;
      }
      if (start === "unavailable" || end === "unavailable") {
        const from = min && format.format(min);
        const to = max && format.format(max);
        setTypingError(
          from && to ? `Choose dates between ${from} and ${to}.` : from ? `Choose ${from} or later.` : to ? `Choose ${to} or earlier.` : "That date isn't available. Choose another one."
        );
        return false;
      }
      if (start && end && end < start) {
        setTypingError(`Choose an end date on or after ${format.format(start)}.`);
        return false;
      }
      commit({ start, end });
      return true;
    };

    const openCalendar = (next: boolean) => {
      if (next) {
        if (!readText()) return;
        setDraft(value);
        setHover(null);
        setMonth(value.start ?? today);
      }
      setOpen(next);
    };

    const pickDay = (d: Date) => {
      if (draft.start && !draft.end && d >= draft.start) {
        const next = { start: draft.start, end: d };
        setDraft(next);
        commit(next);
        setOpen(false);
      } else {
        setDraft({ start: d, end: null });
        setAnnouncement(`Start date ${format.format(d)}. Choose the end date.`);
      }
    };

    const applyPreset = (preset: DateRangePreset) => {
      const r = preset.range(today);
      setDraft(r);
      setMonth(r.start);
      commit(r);
      setOpen(false);
    };
    const activePreset =
      presets && value.start && value.end
        ? presets.find((p) => {
            const r = p.range(today);
            return isSameDay(r.start, value.start) && isSameDay(r.end, value.end);
          })
        : undefined;

    const shownError = typingError ?? error;
    const resolvedVariant = shownError != null ? "danger" : "primary";
    const aria = fieldAriaProps(startId, { error: shownError ?? undefined, helperText });
    const shown = draft.start && !draft.end && hover && hover >= draft.start ? { start: draft.start, end: hover } : draft;
    const secondMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    const calendarShared = {
      range: shown,
      onValueChange: pickDay,
      onDayHover: setHover,
      min,
      max,
      isDateDisabled,
      locale,
      weekStartsOn,
    } satisfies Partial<CalendarProps>;

    const half = (which: "start" | "end") => {
      const current = value[which];
      return (
        <input
          ref={which === "start" ? startRef : undefined}
          id={which === "start" ? startId : endId}
          type="text"
          autoComplete="off"
          disabled={disabled}
          aria-label={which === "start" ? startLabel : endLabel}
          // The visible label names the field; each half adds its own name.
          aria-labelledby={label != null ? `${startId}-label ${which === "start" ? startId : endId}` : undefined}
          placeholder={which === "start" ? startLabel : endLabel}
          value={text[which] ?? (current ? format.format(current) : "")}
          onChange={(e) => {
            setText((t) => ({ ...t, [which]: e.target.value }));
            if (typingError) setTypingError(null);
          }}
          onBlur={(e) => {
            // Read only when focus leaves the field, so tabbing from start to end doesn't flag a half-typed range.
            if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) readText();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && text[which] !== null) {
              e.preventDefault();
              readText();
            } else if (e.key === "ArrowDown" && e.altKey) {
              e.preventDefault();
              openCalendar(true);
            }
          }}
          className="min-w-0 flex-1 truncate bg-transparent outline-none placeholder:text-secondary disabled:cursor-not-allowed"
          {...aria}
        />
      );
    };

    return (
      <FieldShell
        id={startId}
        label={label != null ? <span id={`${startId}-label`}>{label}</span> : undefined}
        optional={optional}
        optionalLabel={optionalLabel}
        helperText={helperText}
        error={shownError ?? undefined}
        disabled={disabled}
        className={wrapperClassName}
      >
        <PopoverPrimitive.Root open={open} onOpenChange={openCalendar}>
          <PopoverPrimitive.Anchor asChild>
            <div
              className={cn(
                fieldBoxVariants({ size, appearance, variant: resolvedVariant, disabled: !!disabled }),
                "gap-0 pr-gap-3",
                className
              )}
            >
              {half("start")}
              {/* The line between the halves, as in Figma's joined Start and End boxes. */}
              <span aria-hidden="true" className="mx-gap-7 h-size-11 w-px shrink-0 bg-border-default" />
              {half("end")}
              {name != null && (
                <>
                  <input type="hidden" name={`${name}-start`} value={value.start ? toISO(value.start) : ""} />
                  <input type="hidden" name={`${name}-end`} value={value.end ? toISO(value.end) : ""} />
                </>
              )}
              <PopoverPrimitive.Trigger asChild>
                <IconButton
                  size={size === "large" ? "small" : "xsmall"}
                  icon={<CalendarIcon />}
                  aria-label={value.start && value.end ? `${calendarLabel}, ${describe(value)}` : calendarLabel}
                  disabled={disabled}
                  className="ml-gap-5"
                />
              </PopoverPrimitive.Trigger>
            </div>
          </PopoverPrimitive.Anchor>
          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              align="end"
              sideOffset={4}
              collisionPadding={8}
              aria-label={calendarLabel}
              onOpenAutoFocus={(e) => e.preventDefault()}
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                startRef.current?.focus();
              }}
              className="motion-menu z-50 flex w-min flex-col overflow-hidden rounded-container-md bg-surface-overlay shadow-elevation-medium outline-none sm:w-auto sm:flex-row"
            >
              {presets && presets.length > 0 && (
                <div
                  role="group"
                  aria-label="Preset ranges"
                  className="flex w-0 min-w-full shrink-0 gap-gap-2 overflow-x-auto border-b border-default p-gap-5 sm:w-size-28 sm:min-w-0 sm:flex-col sm:overflow-visible sm:border-b-0 sm:border-r"
                >
                  {presets.map((preset) => {
                    const selected = preset === activePreset;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => applyPreset(preset)}
                        className={cn(
                          listRow(false),
                          "w-auto shrink-0 text-primary hover:bg-fill-ghost-hover focus-visible:shadow-focus-base sm:w-full"
                        )}
                      >
                        <span className={cn(listLabel, "whitespace-nowrap")}>{preset.label}</span>
                        {selected && (
                          <span className={listTrailing}>
                            <Check className={listCheck} aria-hidden="true" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="flex flex-col">
                {/* Phones: one month with both arrows. From sm: two months, ‹ on the left one and › on the right one. */}
                <Calendar {...calendarShared} autoFocus month={month} onMonthChange={setMonth} className="sm:hidden" />
                <div className="hidden gap-gap-5 sm:flex">
                  <Calendar {...calendarShared} autoFocus month={month} onMonthChange={setMonth} nextMonth={false} />
                  <Calendar
                    {...calendarShared}
                    month={secondMonth}
                    onMonthChange={(m) => setMonth(new Date(m.getFullYear(), m.getMonth() - 1, 1))}
                    previousMonth={false}
                  />
                </div>
                {calendarHelperText != null && (
                  <p className="m-0 px-gap-12 pb-gap-9 pt-gap-3 text-center type-caption-medium text-secondary">
                    {calendarHelperText}
                  </p>
                )}
              </div>
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
        <span role="status" className="sr-only">
          {announcement}
        </span>
      </FieldShell>
    );
  }
);
DateRangePicker.displayName = "DateRangePicker";

export { DateRangePicker };
