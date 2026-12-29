import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { controlColors, controlFocus, type ControlAppearance, type ControlVariant } from "../_shared/controlColors";
import { IconSlot } from "../_shared/IconSlot";

/**
 * IconButton — Figma: StudioKIT 2.0 › Icon Button (557:13737). Description: docs/figma-descriptions/icon-button.md
 *
 * Same Variant × Style × Size model and colours as Button, square: width = height = Components/Forms/<Size>.
 * Icons are 16px (xsmall, small) and 20px (medium, large).
 * The icon plays its own motion on press, cross-fades when it changes, and a refresh icon turns while `aria-busy`
 * (src/styles/icon-motion.css); code only, not in Figma.
 */
const iconButtonVariants = cva(
  "icon-motion inline-flex shrink-0 items-center justify-center transition-[background-color,border-color,color,scale] duration-fast motion-safe:active:scale-96 focus-visible:outline-none disabled:pointer-events-none",
  {
    variants: {
      size: {
        xsmall: "size-forms-xsmall rounded-control-md [&_svg]:size-size-9",
        small: "size-forms-small rounded-control-lg [&_svg]:size-size-9",
        medium: "size-forms-medium rounded-control-lg [&_svg]:size-size-9",
        large: "size-forms-large rounded-control-xl [&_svg]:size-size-11",
      },
    },
    defaultVariants: { size: "medium" },
  }
);

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  /** Figma Variant — intent. */
  variant?: ControlVariant;
  /** Figma Style — filled · border · ghost. Toolbars usually use secondary + ghost. */
  appearance?: ControlAppearance;
  /** The icon (Figma "Icon" swap). Pass another icon and the two cross-fade (copy, then check). */
  icon: React.ReactNode;
  /**
   * When the icon's own motion plays. `press` (default): when the button is pressed. `hover`: also once when the pointer
   * arrives; keep it for a single standalone action whose icon shows what happens, never in toolbars, tables or lists.
   */
  iconMotion?: "press" | "hover";
  /** Required: names the action for screen readers ("Close dialog"). */
  "aria-label": string;
}

/** Icon-only button for compact, well-known actions (Figma Icon Button). Always pass aria-label; pair with a Tooltip. */
const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = "secondary", appearance = "ghost", size, icon, iconMotion = "press", "aria-busy": busy, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(iconButtonVariants({ size }), iconMotion === "hover" && "icon-motion-hover", controlColors[variant][appearance], controlFocus[variant], className)}
      aria-busy={busy}
      {...props}
    >
      <IconSlot working={busy === true || busy === "true"}>{icon}</IconSlot>
    </button>
  )
);
IconButton.displayName = "IconButton";

export { IconButton, iconButtonVariants };
