"use client";
import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

/**
 * Tooltip — Figma: StudioKIT 2.0 › Tooltip (557:88017). Description: docs/figma-descriptions/tooltip.md
 *
 * Figma property → prop:  Variant (Default / Inverse) → variant · Size → size · Alignment → side ·
 * Label / Description → content / description · Arrow → arrow.
 * Default: bg/surface-inverse, label Body/Strong/Medium in text/inverse,
 * description text/inverse-secondary, Controls/Tooltip shadow. Inverse: bg/surface-overlay + Elevation/Medium.
 * Radix shows it on hover and keyboard focus, links it with aria-describedby, and Escape dismisses it.
 * Keep it to a few words; never put essential information or interactive content in a tooltip.
 */
export interface TooltipProps {
  /** The label (a few words). */
  content: React.ReactNode;
  /** Optional second line. */
  description?: React.ReactNode;
  /** Figma Variant: `default` (dark) or `inverse` (light). */
  variant?: "default" | "inverse";
  /** Figma Size: medium (default) or small. */
  size?: "small" | "medium";
  /** Figma Alignment: which side of the trigger it appears on. */
  side?: "top" | "right" | "bottom" | "left";
  /** Show the arrow (Figma Arrow). */
  arrow?: boolean;
  /** Hover delay in ms before it opens. */
  delayDuration?: number;
  /** The element the tooltip describes. Must be focusable (a button, link or input). */
  children: React.ReactElement;
  /** Controlled open state. Leave unset to open on hover and focus as usual. */
  open?: boolean;
  /** Called when hover or focus would open or close it. With `open`, decide here whether it shows (e.g. only when text is cut off). */
  onOpenChange?: (open: boolean) => void;
}

/** Short hint on hover and keyboard focus (Figma Tooltip) for icon buttons and truncated text. Never put essential info or interactive content in it. */
const Tooltip = ({
  content,
  description,
  variant = "default",
  size = "medium",
  side = "top",
  arrow = true,
  delayDuration = 300,
  children,
  open,
  onOpenChange,
}: TooltipProps) => {
  const isDefault = variant === "default";
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={6}
            collisionPadding={8}
            className={cn(
              "motion-tooltip z-50 flex max-w-64 flex-col rounded-control-md",
              size === "medium" ? "px-gap-5 py-gap-4" : "px-gap-4 py-gap-3",
              isDefault ? "bg-surface-inverse shadow-controls-tooltip" : "bg-surface-overlay shadow-elevation-medium"
            )}
          >
            <span className={cn(size === "medium" ? "type-body-strong-medium" : "type-body-strong-small", isDefault ? "text-inverse" : "text-primary")}>
              {content}
            </span>
            {description != null && (
              <span className={cn(size === "medium" ? "type-body-medium" : "type-body-small", isDefault ? "text-inverse-secondary" : "text-secondary")}>
                {description}
              </span>
            )}
            {arrow && (
              <TooltipPrimitive.Arrow width={8} height={4} className={isDefault ? "fill-bg-surface-inverse" : "fill-bg-surface-overlay"} />
            )}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
};

export { Tooltip };
