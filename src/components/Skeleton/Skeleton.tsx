"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Skeleton — grey placeholder shapes that hold the layout while content loads. Not in Figma yet (GAPS.md, Tier 1).
 *
 * Shapes are `bg-surface-hover` (one step stronger than icon tiles, so they stay visible on a white Card at the low
 * point of the pulse) and pulse gently; with reduced motion on they stay still. Each text line is a 12px bar in a
 * 20px line, the height of 13/20 text, so a paragraph keeps its height when it loads. Rows whose second line is 12/16
 * (a person with an email) are 4px shorter once loaded: give those rows a set height, as a Table row has. Shapes are hidden from screen readers: wrap them in a `SkeletonGroup label="Loading orders"`, which says
 * "Loading orders" once (role="status", aria-busy) instead of reading every shape.
 * Shape the skeleton like the content it stands in for (same rows, same avatar size), so nothing jumps when it loads.
 */

const sizes = {
  xsmall: "size-size-11",
  small: "size-size-12",
  medium: "size-size-14",
  large: "size-size-16",
  xlarge: "size-size-18",
} as const;

export type SkeletonSize = keyof typeof sizes;

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** `text`: lines of text (see `lines`) · `circle`: an avatar or round icon (see `size`) · `rect`: anything else; give it a height and width with `className` (`h-size-14 w-1/2`). Default `text`. */
  shape?: "text" | "circle" | "rect";
  /** Number of text lines (`shape="text"`), each 20px high like 13/20 text. The last of several lines is shorter, like a paragraph. Default 1. */
  lines?: number;
  /** Size of a `circle`, matching Avatar sizes: xsmall 20 · small 24 · medium 32 (default) · large 40 · xlarge 48. */
  size?: SkeletonSize;
}

const block = "block shrink-0 bg-surface-hover motion-safe:animate-pulse";

/** A placeholder shape. Put several in a `SkeletonGroup` that names what is loading. */
const Skeleton = React.forwardRef<HTMLSpanElement, SkeletonProps>(
  ({ shape = "text", lines = 1, size = "medium", className, ...props }, ref) => {
    if (shape === "circle") {
      return <span ref={ref} aria-hidden="true" className={cn(block, "rounded-control-full", sizes[size], className)} {...props} />;
    }
    if (shape === "rect") {
      return <span ref={ref} aria-hidden="true" className={cn(block, "rounded-control-lg", className)} {...props} />;
    }
    return (
      <span ref={ref} aria-hidden="true" className={cn("flex w-full flex-col", className)} {...props}>
        {Array.from({ length: Math.max(1, lines) }, (_, i) => (
          <span key={i} className="flex h-size-11 items-center">
            <span className={cn(block, "h-size-7 rounded-control-sm", lines > 1 && i === lines - 1 ? "w-3/5" : "w-full")} />
          </span>
        ))}
      </span>
    );
  }
);
Skeleton.displayName = "Skeleton";

export interface SkeletonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What is loading, read once by screen readers: "Loading orders". Required. */
  label: string;
}

/** Wraps the shapes of one loading area and announces it once (role="status", aria-busy). Lay out the shapes inside with `className`. */
const SkeletonGroup = React.forwardRef<HTMLDivElement, SkeletonGroupProps>(({ label, className, children, ...props }, ref) => (
  <div ref={ref} role="status" aria-busy="true" className={className} {...props}>
    <span className="sr-only">{label}</span>
    {children}
  </div>
));
SkeletonGroup.displayName = "SkeletonGroup";

export { Skeleton, SkeletonGroup };
