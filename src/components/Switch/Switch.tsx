import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

/**
 * Switch — Figma: StudioKIT 2.0 › Switch (557:75442). Description: docs/figma-descriptions/switch.md
 *
 * Figma property → prop:  Size → size · Selected → checked · Label (None/Left/Right) → labelPosition ·
 * State → interaction / disabled · Description → description.
 * Track: large 32×20 (Control/XXLarge × Control/Medium), small 28×16 (Control/XLarge × Control/Small);
 * off bg/fill/subtle, on bg/fill/brand.
 * Thumb: 16 / 12, text/on-brand with the Elevation/Medium shadow.
 */
export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  /** Figma Size: `large` (32×20, default) or `small` (28×16). */
  size?: "small" | "large";
  /** Name of the setting, not its state ("Email notifications"). */
  label?: React.ReactNode;
  /** Helper text under the label. */
  description?: React.ReactNode;
  /** Where the label sits. Label the setting, not the state ("Email notifications", not "On"). */
  labelPosition?: "left" | "right";
}

/** Turns a setting on or off immediately (Figma Switch). Use Checkbox in forms that are submitted. */
const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  ({ className, size = "large", label, description, labelPosition = "right", id, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const switchId = id ?? generatedId;
    const large = size === "large";

    const control = (
      <SwitchPrimitive.Root
        ref={ref}
        id={switchId}
        disabled={disabled}
        aria-describedby={description != null ? `${switchId}-description` : undefined}
        className={cn(
          "peer inline-flex shrink-0 cursor-pointer items-center rounded-control-full p-gap-2 transition-colors duration-fast",
          "focus-visible:outline-none focus-visible:shadow-focus-base",
          "data-[state=unchecked]:bg-fill-subtle data-[state=unchecked]:hover:bg-fill-subtle-hover",
          "data-[state=checked]:bg-fill-brand data-[state=checked]:hover:bg-fill-brand-hover",
          "disabled:cursor-not-allowed disabled:data-[state=checked]:bg-fill-brand-disabled disabled:data-[state=unchecked]:bg-surface-muted",
          large ? "h-control-medium w-control-xxlarge" : "h-control-small w-control-xlarge",
          className
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb
          className={cn(
            "pointer-events-none block rounded-control-full bg-text-on-brand shadow-elevation-medium transition-transform duration-fast ease-move motion-reduce:transition-none",
            "data-[state=unchecked]:translate-x-0",
            large ? "size-control-small data-[state=checked]:translate-x-3" : "size-control-xsmall data-[state=checked]:translate-x-3"
          )}
        />
      </SwitchPrimitive.Root>
    );

    if (label == null && description == null) return control;

    const text = (
      <div className="flex flex-col gap-gap-3">
        {label != null && (
          <label
            htmlFor={switchId}
            className={cn("type-label-small", disabled ? "cursor-not-allowed text-control-disabled" : "cursor-pointer text-control")}
          >
            {label}
          </label>
        )}
        {description != null && (
          <p id={`${switchId}-description`} className="type-body-small text-secondary">
            {description}
          </p>
        )}
      </div>
    );
    return (
      <div className={cn("items-start gap-gap-7", labelPosition === "left" ? "flex w-full justify-between" : "inline-flex")}>
        {labelPosition === "left" ? <>{text}{control}</> : <>{control}{text}</>}
      </div>
    );
  }
);
Switch.displayName = "Switch";

export { Switch };
