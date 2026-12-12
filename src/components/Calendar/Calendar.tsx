"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "../IconButton";

/**
 * Calendar — Figma: StudioKIT 2.0 › Calendar (557:17399), Type Single Date. Description: docs/figma-descriptions/calendar.md
 *
 * A month grid for picking one date. Usually inside DatePicker; on its own only when the calendar is the main content.
 * Figma property → prop:  Container → container · Helper Text → helperText · First/Last Month → yearButtons ·
 * Previous/Next Month are always shown. Type Date Range, Month, Year and Predefined Options aren't built yet.
 * Sizes from Figma: 296 wide, 8 padding; 40px header with 28px arrow buttons; 32px weekday row; 40px round days. Day numbers are 13px (Label/Small), like the field text, not Figma's 16px.
 * Today has a brand ring; the chosen day is filled brand; days you can't pick are at half opacity.
 * Keyboard (grid pattern): arrows move by day, Page Up / Page Down by month (with Shift by year), Home / End to the
 * start or end of the week, Enter or Space picks. Only one day is in the tab order.
 */

/** A date at local midnight; the time part is ignored. */
export type CalendarDate = Date;

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** The chosen date (controlled); `null` for none. */
  value?: Date | null;
  /** The chosen date on first render (uncontrolled). */
  defaultValue?: Date | null;
  /** Called with the date someone picks. */
  onValueChange?: (date: Date) => void;
  /** The month shown (controlled): any date in it. */
  month?: Date;
  /** The month shown first: any date in it. Default: the chosen date's month, else this month. */
  defaultMonth?: Date;
  /** Called when the shown month changes. */
  onMonthChange?: (month: Date) => void;
  /** Earliest date that can be picked. */
  min?: Date;
  /** Latest date that can be picked. */
  max?: Date;
  /** Return true for other dates that can't be picked (weekends, holidays). */
  isDateDisabled?: (date: Date) => boolean;
  /** First day of the week: 0 Sunday (Figma) … 6 Saturday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Language for month and day names (BCP 47). Default "en-US". */
  locale?: string;
  /** Show « » to move a year at a time (Figma First/Last Month). Default true. */
  yearButtons?: boolean;
  /** Line under the grid, e.g. "Based on Pacific Time zone." (Figma Helper Text). */
  helperText?: React.ReactNode;
  /** Draw the white panel with a shadow (Figma Container). DatePicker turns this on in its popover. */
  container?: boolean;
  /** Focus the chosen day (or today) when the calendar first shows, as when DatePicker opens it. */
  autoFocus?: boolean;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
};
const isSameDay = (a?: Date | null, b?: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/** A month grid for picking one date (Figma Calendar, Single Date). */
const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onValueChange,
      month: monthProp,
      defaultMonth,
      onMonthChange,
      min,
      max,
      isDateDisabled,
      weekStartsOn = 0,
      locale = "en-US",
      yearButtons = true,
      helperText,
      container = false,
      autoFocus = false,
      className,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState<Date | null>(defaultValue);
    const value = valueProp !== undefined ? valueProp : internalValue;
    const [today] = React.useState(() => startOfDay(new Date()));

    const [internalMonth, setInternalMonth] = React.useState(() => startOfMonth(defaultMonth ?? value ?? today));
    const month = monthProp ? startOfMonth(monthProp) : internalMonth;
    const [focused, setFocused] = React.useState<Date>(() => startOfDay(value ?? (sameMonth(today, month) ? today : month)));
    const shouldFocus = React.useRef(autoFocus);
    const gridRef = React.useRef<HTMLTableElement>(null);
    const captionId = React.useId();

    const minDay = min ? startOfDay(min) : undefined;
    const maxDay = max ? startOfDay(max) : undefined;
    const disabled = (d: Date) => (!!minDay && d < minDay) || (!!maxDay && d > maxDay) || !!isDateDisabled?.(d);

    const setMonth = (next: Date) => {
      const m = startOfMonth(next);
      if (!monthProp) setInternalMonth(m);
      onMonthChange?.(m);
    };

    // Keep the focusable day inside the shown month.
    const focusDay = sameMonth(focused, month) ? focused : addMonths(month, 0);
    const tabbable = sameMonth(focused, month)
      ? focused
      : value && sameMonth(value, month)
        ? value
        : sameMonth(today, month)
          ? today
          : month;

    const moveFocus = (next: Date) => {
      shouldFocus.current = true;
      setFocused(next);
      if (!sameMonth(next, month)) setMonth(next);
    };

    React.useEffect(() => {
      if (!shouldFocus.current) return;
      shouldFocus.current = false;
      gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${key(focusDay)}"]`)?.focus();
    });

    const pick = (d: Date) => {
      if (disabled(d)) return;
      if (valueProp === undefined) setInternalValue(d);
      setFocused(d);
      onValueChange?.(d);
    };

    const onKeyDown = (event: React.KeyboardEvent, d: Date) => {
      const weekday = (d.getDay() - weekStartsOn + 7) % 7;
      const moves: Record<string, () => Date> = {
        ArrowLeft: () => addDays(d, -1),
        ArrowRight: () => addDays(d, 1),
        ArrowUp: () => addDays(d, -7),
        ArrowDown: () => addDays(d, 7),
        Home: () => addDays(d, -weekday),
        End: () => addDays(d, 6 - weekday),
        PageUp: () => addMonths(d, event.shiftKey ? -12 : -1),
        PageDown: () => addMonths(d, event.shiftKey ? 12 : 1),
      };
      const move = moves[event.key];
      if (move) {
        event.preventDefault();
        moveFocus(move());
      }
    };

    // Weeks of the shown month; days of other months are empty cells, as in Figma.
    const lead = (month.getDay() - weekStartsOn + 7) % 7;
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
    ];
    while (cells.length % 7) cells.push(null);
    const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));

    const weekdays = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(2023, 0, 1 + ((i + weekStartsOn) % 7)); // 1 Jan 2023 was a Sunday
      return {
        short: new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d).slice(0, 2),
        long: new Intl.DateTimeFormat(locale, { weekday: "long" }).format(d),
      };
    });
    const caption = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month);
    const dayLabel = new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" });

    const canGo = (delta: number) => {
      const target = addMonths(month, delta);
      if (delta < 0 && minDay) return new Date(target.getFullYear(), target.getMonth() + 1, 0) >= minDay;
      if (delta > 0 && maxDay) return startOfMonth(target) <= maxDay;
      return true;
    };
    const nav = (delta: number, label: string, icon: React.ReactNode) => (
      <IconButton
        size="small"
        icon={icon}
        aria-label={label}
        disabled={!canGo(delta)}
        onClick={() => {
          setMonth(addMonths(month, delta));
          setFocused(addMonths(focusDay, delta));
        }}
      />
    );

    return (
      <div
        ref={ref}
        className={cn(
          "flex w-fit max-w-full flex-col",
          container && "rounded-container-md bg-surface-overlay shadow-elevation-medium",
          className
        )}
        {...props}
      >
        {/* token-lint-ignore: Figma Calendar width 296 (seven 40px days and 8px padding); no size token is that wide */}
        <div className="flex w-[296px] min-w-0 max-w-full flex-col p-gap-5">
          <div className="relative flex h-size-18 items-center justify-center p-gap-3">
            <div className="absolute left-gap-3 flex items-center gap-gap-5">
              {yearButtons && nav(-12, "Previous year", <ChevronsLeft />)}
              {nav(-1, "Previous month", <ChevronLeft />)}
            </div>
            <p id={captionId} aria-live="polite" className="m-0 px-gap-6 type-label-strong-small text-primary">
              {caption}
            </p>
            <div className="absolute right-gap-3 flex items-center gap-gap-5">
              {nav(1, "Next month", <ChevronRight />)}
              {yearButtons && nav(12, "Next year", <ChevronsRight />)}
            </div>
          </div>

          <table ref={gridRef} role="grid" aria-labelledby={captionId} className="w-full table-fixed border-collapse">
            <thead>
              <tr>
                {weekdays.map((w) => (
                  <th
                    key={w.long}
                    scope="col"
                    abbr={w.long}
                    className="h-size-14 p-0 text-center type-caption-medium font-normal text-secondary"
                  >
                    <span aria-hidden="true">{w.short}</span>
                    <span className="sr-only">{w.long}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week, i) => (
                <tr key={i}>
                  {week.map((d, j) => {
                    if (!d) return <td key={`empty-${i}-${j}`} className="h-size-16 p-0" />;
                    const isSelected = isSameDay(d, value);
                    const isToday = isSameDay(d, today);
                    const isDisabled = disabled(d);
                    return (
                      <td key={key(d)} role="gridcell" aria-selected={isSelected} className="h-size-16 p-0 text-center">
                        <button
                          type="button"
                          data-day={key(d)}
                          tabIndex={isSameDay(d, tabbable) ? 0 : -1}
                          aria-label={`${dayLabel.format(d)}${isToday ? ", today" : ""}`}
                          aria-current={isToday ? "date" : undefined}
                          aria-disabled={isDisabled || undefined}
                          onClick={() => pick(d)}
                          onKeyDown={(e) => onKeyDown(e, d)}
                          onFocus={() => !isSameDay(d, focused) && setFocused(d)}
                          className={cn(
                            "mx-auto flex size-size-16 items-center justify-center rounded-full outline-none",
                            "type-label-small text-secondary transition-colors duration-100 motion-reduce:transition-none",
                            "focus-visible:shadow-focus-base",
                            isSelected
                              ? "bg-fill-brand type-label-strong-small text-on-brand hover:bg-fill-brand-hover"
                              : isToday
                                ? "border border-brand-strong type-label-strong-small text-brand hover:bg-fill-brand-ghost-hover"
                                : "hover:bg-fill-ghost-hover hover:text-primary",
                            isDisabled && "cursor-not-allowed opacity-50 hover:bg-transparent"
                          )}
                        >
                          {d.getDate()}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          {helperText != null && (
            <p className="m-0 px-gap-5 pb-gap-7 pt-gap-5 text-center type-caption-medium text-secondary">{helperText}</p>
          )}
        </div>
      </div>
    );
  }
);
Calendar.displayName = "Calendar";

export { Calendar };
