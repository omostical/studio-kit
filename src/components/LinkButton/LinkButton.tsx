import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { controlFocus, type ControlVariant } from "../_shared/controlColors";
import { IconSlot } from "../_shared/IconSlot";

/**
 * LinkButton — Figma: StudioKIT 2.0 › Link Button (557:15154). Description: docs/figma-descriptions/link-button.md
 *
 * Its own component, not a Button `appearance`: Figma gives it no fill, no border and no control height, and only
 * two sizes. Figma property → prop:  Variant → variant · Size → size (small · large) · Prefix / Suffix (+ icons) →
 * prefixIcon / suffixIcon · Label → children · State → interaction / disabled.
 * Padding Gap/3 × Gap/5, gap Space/200 (8px = Gap/5), icons 16px. Text Label/Strong/Small (small) or
 * Label/Strong/Medium (large) in text/<variant>[-hover|-pressed|-disabled].
 * Focused: bg/fill/<variant>-ghost behind the text, the Focus/* ring, Corner Radius/Control/sm.
 * No underline, as in Figma.
 * Icons play their own motion on press and cross-fade when they change (src/styles/icon-motion.css); code only, not in Figma.
 */
export type LinkButtonSize = "small" | "large";

const text: Record<ControlVariant, string> = {
  primary:
    "text-brand hover:text-brand-hover active:text-brand-pressed focus-visible:bg-fill-brand-ghost aria-disabled:text-brand-disabled disabled:text-brand-disabled",
  secondary:
    "text-control hover:text-control-hover active:text-control-pressed focus-visible:bg-fill-ghost aria-disabled:text-control-disabled disabled:text-control-disabled",
  danger:
    "text-danger hover:text-danger-hover active:text-danger-pressed focus-visible:bg-fill-danger-ghost aria-disabled:text-danger-disabled disabled:text-danger-disabled",
  success:
    "text-success hover:text-success-hover active:text-success-pressed focus-visible:bg-fill-success-ghost aria-disabled:text-success-disabled disabled:text-success-disabled",
  inverse:
    "text-inverse-control hover:text-inverse-control-hover active:text-inverse-control-pressed focus-visible:bg-fill-inverse-ghost aria-disabled:text-inverse-control-disabled disabled:text-inverse-control-disabled",
};

export interface LinkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma "Variant": text colour and intent. Primary (default) for most links; secondary inside dense UI. */
  variant?: ControlVariant;
  /** Figma "Size": `small` (default, Label/Strong/Small) or `large` (Label/Strong/Medium). */
  size?: LinkButtonSize;
  /** Figma "Prefix": a 16px icon before the label. Pass another icon and the two cross-fade. */
  prefixIcon?: React.ReactNode;
  /** Figma "Suffix": a 16px icon after the label (e.g. an arrow for "View all"). */
  suffixIcon?: React.ReactNode;
  /**
   * Render as the child element. Navigation must be a link: wrap a `next/link` or `<a href>` with `asChild`.
   * Without it the component is a `<button type="button">` for in-page actions.
   */
  asChild?: boolean;
  /**
   * When the icon's own motion plays. `press` (default): when the link is pressed. `hover`: also once when the pointer
   * arrives; keep it for a single standalone link whose icon shows what happens, never in tables, lists or toolbars.
   */
  iconMotion?: "press" | "hover";
}

/** A text-only action styled as a link (Figma Link Button). Use it to go somewhere; use Button to change data. */
const LinkButton = React.forwardRef<HTMLButtonElement, LinkButtonProps>(
  ({ className, variant = "primary", size = "small", prefixIcon, suffixIcon, asChild = false, iconMotion = "press", disabled, children, ...props }, ref) => {
    const classes = cn(
      "icon-motion inline-flex w-fit items-center gap-gap-5 whitespace-nowrap rounded-control-sm px-gap-5 py-gap-3 transition-[color,background-color] duration-fast focus-visible:outline-none disabled:pointer-events-none aria-disabled:pointer-events-none [&_svg]:size-size-9 [&_svg]:shrink-0",
      size === "large" ? "type-label-strong-medium" : "type-label-strong-small",
      iconMotion === "hover" && "icon-motion-hover",
      text[variant],
      controlFocus[variant],
      className
    );
    const prefix = prefixIcon != null && <span aria-hidden="true" className="inline-flex"><IconSlot>{prefixIcon}</IconSlot></span>;
    const suffix = suffixIcon != null && <span aria-hidden="true" className="inline-flex"><IconSlot>{suffixIcon}</IconSlot></span>;
    if (asChild) {
      // Slottable must be a direct child of Slot, so the icons sit beside it, not inside a fragment.
      return (
        <Slot ref={ref} className={classes} aria-disabled={disabled || undefined} {...props}>
          {prefix}
          <Slottable>{children}</Slottable>
          {suffix}
        </Slot>
      );
    }
    return (
      <button ref={ref} type="button" className={classes} disabled={disabled} {...props}>
        {prefix}
        {children}
        {suffix}
      </button>
    );
  }
);
LinkButton.displayName = "LinkButton";

export { LinkButton };
