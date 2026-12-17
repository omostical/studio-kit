"use client";

import * as React from "react";
import { ChevronDown, ListFilter, X } from "@/icons";
import { cn } from "@/lib/utils";

/**
 * FilterButton — Figma: StudioKIT 2.0 › Filter Button (557:49476). Description: docs/figma-descriptions/filter-button.md
 *
 * A toolbar button that opens a filter (Popup or DropdownMenu) and shows whether it is active.
 * Figma property → prop:  Size → size (small · medium · large) · Selected → selected (filter active) ·
 * Prefix → prefix (default the filter icon; `null` hides it) · Text "Value" → value / count · State Disabled → disabled.
 * Heights follow Button: small Forms/Small 32 · medium Forms/Medium 40 · large Forms/Large 48, Corner Radius
 * Control/lg. Off: bg/field, border/control, text/control. Active (selected): bg/fill/brand-subtle, border/brand,
 * text/brand, and the value or count in text, so the state is never colour alone. A chevron marks that it opens.
 * `onClear` adds a separate "Clear <label> filter" button beside it while active (never nested in the button).
 * Use it as the child of `PopupTrigger asChild` or `DropdownMenuTrigger asChild`: `aria-expanded` comes from there.
 */
export type FilterButtonSize = "small" | "medium" | "large";

const sizeClass: Record<FilterButtonSize, string> = {
  small: "h-forms-small px-gap-5 gap-gap-3 type-label-strong-small",
  medium: "h-forms-medium px-gap-6 gap-gap-3 type-label-strong-small",
  large: "h-forms-large px-gap-7 gap-gap-4 type-label-strong-medium",
};

export interface FilterButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "prefix" | "value"> {
  /** What the filter is about ("Status", "Owner", "Filters"). */
  label: string;
  /** Figma "Value": the active value, shown as "Status: Open". */
  value?: React.ReactNode;
  /** Number of active filters, shown as "Filters · 2" (use instead of `value` for a combined filter button). */
  count?: number;
  /** Figma "Selected": the filter is active. Defaults to true when `value` or a `count` above 0 is given. */
  selected?: boolean;
  /** Figma "Size": small 32 · medium 40 (default) · large 48. */
  size?: FilterButtonSize;
  /** Figma "Prefix": an icon before the label. Defaults to the filter icon; pass `null` to hide it. */
  prefix?: React.ReactNode;
  /** Clears this filter. Shows a separate clear button while the filter is active. */
  onClear?: () => void;
}

/** Opens a filter and shows whether it's active (Figma Filter Button). Wrap in PopupTrigger or DropdownMenuTrigger with asChild. */
const FilterButton = React.forwardRef<HTMLButtonElement, FilterButtonProps>(
  ({ className, label, value, count, selected, size = "medium", prefix, onClear, disabled, ...props }, ref) => {
    const active = selected ?? (value != null || (count ?? 0) > 0);
    const icon = prefix === undefined ? <ListFilter /> : prefix;
    const accessibleName =
      value != null && typeof value === "string"
        ? `${label}: ${value}`
        : count != null && count > 0
          ? `${label}, ${count} active`
          : undefined;
    const tone = disabled
      ? "border-control-disabled bg-field text-on-neutral-disabled"
      : active
        ? "border-brand bg-fill-brand-subtle text-brand hover:bg-fill-brand-subtle-hover active:bg-fill-brand-subtle-pressed"
        : "border-control bg-field text-control hover:border-control-hover hover:bg-surface-hover active:border-control-pressed";
    const button = (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        aria-label={accessibleName}
        data-active={active || undefined}
        className={cn(
          "inline-flex w-fit shrink-0 cursor-pointer items-center whitespace-nowrap rounded-control-lg border transition-[background-color,border-color,color,box-shadow] duration-150",
          "focus-visible:shadow-focus-base focus-visible:outline-none disabled:pointer-events-none [&_svg]:size-size-9 [&_svg]:shrink-0",
          sizeClass[size],
          tone,
          onClear && active && "rounded-r-none",
          className
        )}
        {...props}
      >
        {icon != null && <span aria-hidden="true" className="inline-flex">{icon}</span>}
        <span>
          {label}
          {value != null && (
            <>
              <span aria-hidden="true">: </span>
              <span className="type-label-small">{value}</span>
            </>
          )}
          {value == null && count != null && count > 0 && <span> · {count}</span>}
        </span>
        <ChevronDown aria-hidden="true" />
      </button>
    );
    if (!onClear || !active) return button;
    return (
      <span className="inline-flex w-fit shrink-0">
        {button}
        <button
          type="button"
          disabled={disabled}
          onClick={onClear}
          aria-label={`Clear ${label} filter`}
          className={cn(
            "-ml-px inline-flex aspect-square cursor-pointer items-center justify-center rounded-r-control-lg border border-brand bg-fill-brand-subtle text-brand transition-colors",
            "hover:bg-fill-brand-subtle-hover focus-visible:shadow-focus-base focus-visible:outline-none disabled:pointer-events-none [&_svg]:size-size-9",
            size === "small" ? "h-forms-small" : size === "large" ? "h-forms-large" : "h-forms-medium"
          )}
        >
          <X aria-hidden="true" />
        </button>
      </span>
    );
  }
);
FilterButton.displayName = "FilterButton";

export { FilterButton };
