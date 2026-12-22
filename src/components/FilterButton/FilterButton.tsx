"use client";

import * as React from "react";
import { ChevronDown, X } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "../IconButton/IconButton";

/**
 * FilterButton — Figma: StudioKIT 2.0 › Filter Button (557:49476). Description: docs/figma-descriptions/filter-button.md
 *
 * A toolbar button that opens a filter (Popup or DropdownMenu) and shows whether it is active.
 * Figma property → prop:  Size → size (small · medium · large) · Selected → selected (filter active) ·
 * Prefix → prefix (off by default) · Text "Value" → value / count · State Disabled → disabled.
 * Heights follow Button: small Forms/Small 28 · medium Forms/Medium 32 · large Forms/Large 40, Corner Radius
 * Control/lg, and the same edge as a Border Button (bg/control, border/control, its shadow).
 * Off: label Label/Small in text/body and a chevron in text/control.
 * Selected: border/brand; the label stays text/body and the value follows in Label/Strong/Small text/brand
 * ("Status Open"), so the state is in the text, never colour alone.
 * `onClear` (while selected) replaces the chevron with a ghost × inside the border, as in Figma. The × is its own
 * button beside the filter button ("Clear Status filter"), never nested in it.
 * Use it as the child of `PopupTrigger asChild` or `DropdownMenuTrigger asChild`: `aria-expanded` comes from there.
 */
export type FilterButtonSize = "small" | "medium" | "large";

const sizeClass: Record<FilterButtonSize, string> = {
  small: "h-forms-small px-gap-5 gap-gap-3 type-label-small",
  medium: "h-forms-medium px-gap-6 gap-gap-3 type-label-small",
  large: "h-forms-large px-gap-7 gap-gap-4 type-label-medium",
};
const valueClass: Record<FilterButtonSize, string> = {
  small: "type-label-strong-small",
  medium: "type-label-strong-small",
  large: "type-label-strong-medium",
};
/** Right padding of the button when the × sits inside the border (the × brings its own space). */
const clearPadding: Record<FilterButtonSize, string> = { small: "pr-gap-2", medium: "pr-gap-2", large: "pr-gap-3" };
const height: Record<FilterButtonSize, string> = { small: "h-forms-small", medium: "h-forms-medium", large: "h-forms-large" };

export interface FilterButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "prefix" | "value"> {
  /** What the filter is about ("Status", "Owner", "Filters"). */
  label: string;
  /** Figma "Value": the active value, shown after the label in brand ("Status Open"). */
  value?: React.ReactNode;
  /** Number of active filters, shown like a value ("Filters 2"); use instead of `value` for a combined filter button. */
  count?: number;
  /** Figma "Selected": the filter is active. Defaults to true when `value` or a `count` above 0 is given. */
  selected?: boolean;
  /** Figma "Size": small 28 · medium 32 (default) · large 40. */
  size?: FilterButtonSize;
  /** Figma "Prefix": an icon before the label. Off by default, as in Figma. */
  prefix?: React.ReactNode;
  /** Clears this filter. While selected, a × inside the border replaces the chevron. */
  onClear?: () => void;
}

/** Opens a filter and shows whether it's active (Figma Filter Button). Wrap in PopupTrigger or DropdownMenuTrigger with asChild. */
const FilterButton = React.forwardRef<HTMLButtonElement, FilterButtonProps>(
  ({ className, label, value, count, selected, size = "medium", prefix, onClear, disabled, ...props }, ref) => {
    const shownValue = value ?? (count != null && count > 0 ? count : undefined);
    const active = selected ?? shownValue != null;
    const withClear = !!onClear && active;
    const accessibleName =
      value != null && typeof value === "string"
        ? `${label}: ${value}`
        : count != null && count > 0
          ? `${label}, ${count} active`
          : undefined;

    // The edge of a Border Button; a brand border while selected.
    const edge = cn(
      "rounded-control-lg border bg-control",
      disabled
        ? "border-control-disabled"
        : active
          ? "border-brand shadow-controls-control hover:border-brand-hover"
          : "border-control shadow-controls-control hover:border-control-hover active:border-control-pressed aria-expanded:border-control-pressed"
    );

    const button = (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        aria-label={accessibleName}
        data-active={active || undefined}
        className={cn(
          "inline-flex w-fit shrink-0 cursor-pointer items-center whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-fast",
          "focus-visible:shadow-focus-base focus-visible:outline-none disabled:pointer-events-none [&_svg]:size-size-9 [&_svg]:shrink-0",
          sizeClass[size],
          disabled ? "text-control-disabled" : "text-body",
          withClear ? cn("h-full rounded-l-control-lg bg-transparent", clearPadding[size]) : edge,
          className
        )}
        {...props}
      >
        {prefix != null && <span aria-hidden="true" className="inline-flex">{prefix}</span>}
        <span>
          {label}
          {shownValue != null && (
            <>
              {" "}
              <span className={cn(valueClass[size], disabled ? "text-control-disabled" : "text-brand")}>{shownValue}</span>
            </>
          )}
        </span>
        {!withClear && <ChevronDown aria-hidden="true" className={disabled ? undefined : "text-control"} />}
      </button>
    );
    if (!withClear) return button;
    return (
      <span className={cn("inline-flex w-fit shrink-0 items-center pr-gap-2 transition-[border-color] duration-fast", height[size], edge)}>
        {button}
        <IconButton
          icon={<X />}
          size={size === "small" ? "xsmall" : "small"}
          disabled={disabled}
          onClick={onClear}
          aria-label={`Clear ${label} filter`}
        />
      </span>
    );
  }
);
FilterButton.displayName = "FilterButton";

export { FilterButton };
