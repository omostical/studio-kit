"use client";
import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Checkbox — Figma: StudioKIT 2.0 › Checkbox (557:18425). Description: docs/figma-descriptions/checkbox.md
 *
 * Figma property → prop:  Variant → variant · Type (Unselected/Selected/Indeterminate) → checked ·
 * Size → size · State → interaction / disabled · Label / Description → label / description.
 * Box: Components/Control/Medium (20, large) or Small (16), radius Control/md / Control/sm.
 * Unselected: bg/field + border/control; Selected: bg/fill/brand (or Danger).
 */
type CheckedState = boolean | "indeterminate";

const boxVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center border transition-colors duration-fast",
    "focus-visible:outline-none focus-visible:shadow-focus-base disabled:cursor-not-allowed",
    "data-[state=unchecked]:bg-field data-[state=unchecked]:border-control data-[state=unchecked]:hover:border-control-hover",
    "data-[state=unchecked]:disabled:bg-surface-muted data-[state=unchecked]:disabled:border-control-disabled",
    "data-[state=checked]:border-transparent data-[state=indeterminate]:border-transparent",
    "[&_svg]:text-on-brand",
  ].join(" "),
  {
    variants: {
      size: {
        small: "size-control-small rounded-control-sm [&_svg]:size-size-7",
        large: "size-control-medium rounded-control-md [&_svg]:size-size-9",
      },
      variant: {
        primary:
          "data-[state=checked]:bg-fill-brand data-[state=indeterminate]:bg-fill-brand hover:data-[state=checked]:bg-fill-brand-hover hover:data-[state=indeterminate]:bg-fill-brand-hover disabled:data-[state=checked]:bg-fill-brand-disabled disabled:data-[state=indeterminate]:bg-fill-brand-disabled",
        danger:
          "data-[state=unchecked]:border-danger-strong focus-visible:shadow-focus-danger data-[state=checked]:bg-fill-danger data-[state=indeterminate]:bg-fill-danger hover:data-[state=checked]:bg-fill-danger-hover disabled:data-[state=checked]:bg-fill-danger-disabled disabled:data-[state=indeterminate]:bg-fill-danger-disabled",
      },
    },
    defaultVariants: { size: "large", variant: "primary" },
  }
);

export interface CheckboxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "defaultChecked"> {
  /** Figma Size: `large` (20px box, default) or `small` (16px). */
  size?: "small" | "large";
  /** Danger only for high-risk choices ("Delete permanently"). */
  variant?: "primary" | "danger";
  /** Figma Type: false (unselected) · true (selected) · "indeterminate" (parent with some children selected). Controlled. */
  checked?: CheckedState;
  /** Initial state when uncontrolled. */
  defaultChecked?: CheckedState;
  /** Called with the new state when toggled. */
  onCheckedChange?: (checked: CheckedState) => void;
  /** Label next to the box; clicking it toggles. Without one, pass aria-label. */
  label?: React.ReactNode;
  /** Helper text under the label. */
  description?: React.ReactNode;
  /** Name for checkboxes without a visible label ("Select row Adam Smith"). */
  "aria-label"?: string;
}

/** Turns one option on/off or picks several from a list (Figma Checkbox). Use Switch for settings that apply immediately. */
const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    { className, size = "large", variant = "primary", checked: checkedProp, defaultChecked = false, onCheckedChange, label, description, disabled, id, ...props },
    ref
  ) => {
    const generatedId = React.useId();
    const boxId = id ?? generatedId;
    const [internal, setInternal] = React.useState<CheckedState>(defaultChecked);
    const checked = checkedProp ?? internal;
    const state = checked === "indeterminate" ? "indeterminate" : checked ? "checked" : "unchecked";

    // The mark animates when the state changes, not on the first render (a table full of checked rows).
    const [initial] = React.useState(state);
    const [changed, setChanged] = React.useState(false);
    if (!changed && state !== initial) setChanged(true);
    const mark = changed ? "motion-mark" : undefined;

    const toggle = () => {
      if (disabled) return;
      const next = checked === "indeterminate" ? true : !checked;
      if (checkedProp === undefined) setInternal(next);
      onCheckedChange?.(next);
    };

    return (
      <div className={cn("inline-flex items-start gap-gap-5", disabled && "cursor-not-allowed")}>
        <button
          ref={ref}
          type="button"
          role="checkbox"
          id={boxId}
          aria-checked={checked === "indeterminate" ? "mixed" : !!checked}
          aria-describedby={description != null ? `${boxId}-description` : undefined}
          disabled={disabled}
          data-state={state}
          onClick={toggle}
          className={cn(boxVariants({ size, variant }), className)}
          {...props}
        >
          {state === "checked" && (
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={mark}>
              <path d="M13 4.5 6.5 11 3 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {state === "indeterminate" && (
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={mark}>
              <path d="M3.5 8h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
        {(label != null || description != null) && (
          <div className="flex flex-col gap-gap-3">
            {label != null && (
              <label
                htmlFor={boxId}
                className={cn(
                  size === "large" ? "type-label-small" : "type-body-small",
                  disabled ? "cursor-not-allowed text-control-disabled" : "cursor-pointer text-body"
                )}
              >
                {label}
              </label>
            )}
            {description != null && (
              <span id={`${boxId}-description`} className="type-body-small text-secondary">
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox, boxVariants as checkboxVariants };
