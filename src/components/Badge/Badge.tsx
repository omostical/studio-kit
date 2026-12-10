"use client";
import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { BadgeDefaultsContext } from "../_shared/badge-defaults";

/**
 * Badge — Figma: StudioKIT 2.0 › Status Badge (557:10806). Description: docs/figma-descriptions/status-badge.md
 *
 * Shows the status of an item. For categories use Tag; for interactive filters use a Chip.
 * Figma property → prop:  Status → status · Emphasis → emphasis · Shape → shape · Size → size ·
 * Type (Label / Icon / Label + Icon) → children / icon.
 * Low emphasis: bg/status/<status>-subtle + text/on-status-<status>-subtle;
 * high emphasis: bg/status/<status> + text/on-status-<status>.
 * Inside a Table, Badge defaults to size small and shape square (a 20px chip, 12px medium text, 6px corners), the
 * look of a status in a data row; pass `size` or `shape` to override.
 */
export type BadgeStatus = "negative" | "notice" | "positive" | "info" | "neutral";

const badgeVariants = cva("inline-flex w-fit shrink-0 items-center whitespace-nowrap", {
  variants: {
    size: {
      small: "h-control-medium px-gap-4 gap-gap-3 type-caption-strong-medium [&_svg]:size-size-7",
      medium: "h-control-large px-gap-5 gap-gap-3 type-label-strong-small [&_svg]:size-size-9",
      large: "h-size-13 px-gap-7 gap-gap-4 type-label-strong-small [&_svg]:size-size-9",
    },
    shape: { round: "rounded-control-full", square: "rounded-control-md" },
    tone: {
      "negative-low": "bg-status-danger-subtle text-on-status-danger-subtle",
      "notice-low": "bg-status-warning-subtle text-on-status-warning-subtle",
      "positive-low": "bg-status-success-subtle text-on-status-success-subtle",
      "info-low": "bg-status-info-subtle text-on-status-info-subtle",
      "neutral-low": "bg-status-neutral-subtle text-on-status-neutral-subtle",
      "negative-high": "bg-status-danger text-on-status-danger",
      "notice-high": "bg-status-warning text-on-status-warning",
      "positive-high": "bg-status-success text-on-status-success",
      "info-high": "bg-status-info text-on-status-info",
      "neutral-high": "bg-status-neutral text-on-status-neutral",
    },
  },
  defaultVariants: { size: "medium", shape: "round", tone: "neutral-low" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Figma Status: negative · notice · positive · info · neutral. Use a small, consistent set across the product. */
  status?: BadgeStatus;
  /** Figma Emphasis: `low` (tinted, default) or `high` (solid fill). */
  emphasis?: "low" | "high";
  /** Figma Shape: `round` (pill, default) or `square`. Inside a Table the default is `square`. */
  shape?: "round" | "square";
  /** Figma Size: small · medium (default) · large. Inside a Table the default is `small`. */
  size?: "small" | "medium" | "large";
  /** Optional leading icon. Status must still be readable as text. */
  icon?: React.ReactNode;
}

/** Small read-only label for an item's status (Figma Status Badge). Use Tag for categories. */
const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, status = "neutral", emphasis = "low", shape, size, icon, children, ...props }, ref) => {
    const defaults = React.useContext(BadgeDefaultsContext);
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ size: size ?? defaults.size, shape: shape ?? defaults.shape, tone: `${status}-${emphasis}` }), className)}
        {...props}
      >
        {icon != null && <span aria-hidden="true" className="inline-flex">{icon}</span>}
        {children}
      </span>
    );
  }
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
