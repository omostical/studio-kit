import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { controlColors, controlFocus, type ControlAppearance, type ControlVariant } from "../_shared/controlColors";
import { IconSlot } from "../_shared/IconSlot";
import { Spinner } from "@/components/Spinner/Spinner";

/**
 * Button — Figma: StudioKIT 2.0 › Button (557:14433). Description: docs/figma-descriptions/button.md
 *
 * Figma property → prop:  Variant → variant · Style → appearance · Size → size · State → (interaction / disabled)
 * Sizes (height · radius · padding · gap · text style · icon):
 *   xsmall 24 · Control/md · Gap/5 · Gap/3 · Caption/Strong/Medium · 16
 *   small  32 · Control/lg · Gap/6 · Gap/3 · Label/Strong/Small    · 16
 *   medium 40 · Control/lg · Gap/7 · Gap/4 · Label/Strong/Small    · 20
 *   large  48 · Control/xl · Gap/9 · Gap/4 · Label/Strong/Medium   · 20
 * Icons play their own motion on press and cross-fade when they change (src/styles/icon-motion.css); code only, not in Figma.
 * Heights use Components/Forms/*, so they grow on mobile (touch targets) like the Figma Mobile mode.
 */
const buttonVariants = cva(
  "icon-motion inline-flex items-center justify-center whitespace-nowrap transition-[background-color,border-color,color,scale] duration-fast motion-safe:active:scale-96 focus-visible:outline-none disabled:pointer-events-none",
  {
    variants: {
      size: {
        xsmall: "h-forms-xsmall px-gap-5 gap-gap-3 rounded-control-md type-caption-strong-medium [&_svg]:size-size-9",
        small: "h-forms-small px-gap-6 gap-gap-3 rounded-control-lg type-label-strong-small [&_svg]:size-size-9",
        medium: "h-forms-medium px-gap-7 gap-gap-4 rounded-control-lg type-label-strong-small [&_svg]:size-size-9",
        large: "h-forms-large px-gap-9 gap-gap-4 rounded-control-xl type-label-strong-medium [&_svg]:size-size-11",
      },
    },
    defaultVariants: { size: "medium" },
  }
);

export type ButtonVariant = ControlVariant;
export type ButtonAppearance = ControlAppearance;

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Figma Variant — intent. */
  variant?: ButtonVariant;
  /** Figma Style — emphasis: filled (highest) · border · ghost (lowest). */
  appearance?: ButtonAppearance;
  /** Render as the child element (e.g. a Next.js Link) with button styles. */
  asChild?: boolean;
  /** Icon before the label (Figma Prefix). Pass another icon and the two cross-fade. */
  prefixIcon?: React.ReactNode;
  /** Icon after the label (Figma Suffix). */
  suffixIcon?: React.ReactNode;
  /** Show a spinner and block interaction. */
  loading?: boolean;
  /**
   * When the icon's own motion plays. `press` (default): when the button is pressed. `hover`: also once when the pointer
   * arrives; keep it for a single standalone action whose icon shows what happens, never in toolbars, tables or lists.
   */
  iconMotion?: "press" | "hover";
}

/** Triggers an action (Figma Button). One Primary per section; Danger for destructive actions; Ghost for low-emphasis toolbar actions. */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      appearance = "filled",
      size,
      asChild = false,
      prefixIcon,
      suffixIcon,
      loading = false,
      iconMotion = "press",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;
    const classes = cn(buttonVariants({ size }), iconMotion === "hover" && "icon-motion-hover", controlColors[variant][appearance], controlFocus[variant], className);

    if (asChild) {
      return (
        <Comp ref={ref} className={classes} aria-disabled={isDisabled || undefined} {...props}>
          {children}
        </Comp>
      );
    }
    return (
      <Comp
        ref={ref}
        className={classes}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? (
          // The kit Spinner, in the button's text colour and icon size; decorative because aria-busy says it's busy.
          <Spinner decorative size={size === "large" ? "medium" : "small"} className="text-current" />
        ) : (
          <IconSlot>{prefixIcon}</IconSlot>
        )}
        {children != null && <span>{children}</span>}
        {!loading && <IconSlot>{suffixIcon}</IconSlot>}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
