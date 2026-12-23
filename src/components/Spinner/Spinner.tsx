import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Spinner — a small loading indicator for something that loads in place (a panel, a list, a "Load more").
 * Not in Figma yet (GAPS.md, Tier 1). Button has its own (`loading`); use Skeleton when the shape of the content
 * is known, and Spinner when it isn't or the wait is short.
 *
 * A ring (the current text colour, 25%) with a turning arc; it turns only when motion is allowed. It says its
 * `label` ("Loading comments") to screen readers once (role="status"). Next to visible text that already says it
 * ("Saving…"), pass `decorative` so it isn't read twice.
 */

const sizes = {
  xsmall: "size-size-7",
  small: "size-size-9",
  medium: "size-size-11",
  large: "size-size-14",
} as const;

export interface SpinnerProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** What is loading, read by screen readers: "Loading comments". Default "Loading". */
  label?: string;
  /** Hide it from screen readers because visible text next to it already says what is happening. */
  decorative?: boolean;
  /** xsmall 12 · small 16 (default, inline with text) · medium 20 · large 32 (a panel on its own). */
  size?: keyof typeof sizes;
}

/** An indeterminate loading indicator with an accessible label. Colour follows the text colour (brand by default); set `text-*` in `className` to change it. */
const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ label = "Loading", decorative = false, size = "small", className, ...props }, ref) => (
    <span
      ref={ref}
      role={decorative ? undefined : "status"}
      aria-hidden={decorative || undefined}
      className={cn("inline-flex shrink-0 text-brand", sizes[size], className)}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-full motion-safe:animate-spin">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="3" className="opacity-25" />
        <path d="M21.5 12A9.5 9.5 0 0 0 12 2.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {!decorative && <span className="sr-only">{label}</span>}
    </span>
  )
);
Spinner.displayName = "Spinner";

export { Spinner };
