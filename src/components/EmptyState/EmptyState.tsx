import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * EmptyState — what an empty list, table, search or page shows instead of nothing. Not in Figma yet (GAPS.md, Tier 1).
 *
 * Centred: an icon in a quiet tile (bg/surface-muted, Corner Radius/Container/sm), a title, one line of help in
 * text/secondary and the action that fills the space (one Button; a secondary one beside it at most).
 * The Button is Primary when there is nothing yet ("Add customer"), unless the page already shows that Primary, and
 * `variant="secondary" appearance="border"` when a search or filter found nothing ("Clear filters"): that is a way
 * back, not the main task.
 * `size="small"` sits inside a Card, Table or menu, with its title the size of a Card title; `size="large"` fills a
 * page or a whole panel. Both have Gap/16 above and below.
 * Write the title as the situation ("No customers yet", "No results for “acme”"), the help as the next step, and
 * name the action by what it does ("Add customer", "Clear filters"), never "OK".
 */

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Icon from `@/icons` that says what is missing (Users for people, Search for no results). Decorative: hidden from screen readers. */
  icon?: React.ReactNode;
  /** The situation, short: "No customers yet". */
  title: React.ReactNode;
  /** One line on what to do next: "Customers appear here after their first order, or add one yourself." */
  description?: React.ReactNode;
  /** The way out: one `Button`, Primary for nothing yet and secondary + border for no results, or two Buttons (secondary first) in a fragment. */
  action?: React.ReactNode;
  /** `small` (default) inside a Card, Table or panel; `large` for an empty page. */
  size?: "small" | "large";
  /** Heading level of the title, to fit the page outline: "h2" (default), "h3" inside a titled Card, or "p" when it isn't a heading. */
  titleAs?: "h2" | "h3" | "h4" | "p";
}

/** Shown in place of content that doesn't exist yet or a search that found nothing: icon, title, help and one action. */
const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, action, size = "small", titleAs: Title = "h2", className, ...props }, ref) => {
    const large = size === "large";
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col items-center text-center",
          large ? "gap-gap-9 px-gap-9 py-gap-16" : "gap-gap-7 px-gap-9 py-gap-16",
          className
        )}
        {...props}
      >
        {icon != null && (
          <span
            aria-hidden="true"
            className={cn(
              "flex items-center justify-center rounded-container-sm bg-surface-muted text-secondary",
              large ? "size-size-18 [&_svg]:size-size-12" : "size-size-15 [&_svg]:size-size-10"
            )}
          >
            {icon}
          </span>
        )}
        <div className="flex max-w-sm flex-col gap-gap-3">
          <Title className={cn("m-0 text-primary", large ? "type-subtitle-small" : "type-label-strong-small")}>{title}</Title>
          {description != null && (
            <p className={cn("m-0 text-secondary", large ? "type-body-large" : "type-body-medium")}>{description}</p>
          )}
        </div>
        {action != null && <div className="flex flex-wrap items-center justify-center gap-gap-5">{action}</div>}
      </div>
    );
  }
);
EmptyState.displayName = "EmptyState";

export { EmptyState };
