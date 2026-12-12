import * as React from "react";
import { ArrowDown, ArrowRight, ArrowUp } from "@/icons";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "../Card/Card";
import { Skeleton, SkeletonGroup } from "../Skeleton/Skeleton";

/**
 * StatCard — one key number with how it changed (Revenue £48,210, ↑ 12% vs last month). Not in Figma yet (GAPS.md, Tier 1).
 *
 * A Card with the label (Caption/Medium, text/secondary), the value (Subtitle/Small) and a change pill in the
 * status-subtle colours (like a low-emphasis Badge). The change never relies on colour: it has an arrow and a sign,
 * and screen readers hear "Up 12% vs last month".
 * Whether a change is good depends on the number: revenue going up is good, refunds going up are not. Set
 * `goodWhen="down"` for those; `sentiment` overrides the colour when neither fits (a small rise worth watching).
 */

export type StatTrend = "up" | "down" | "flat";
export type StatSentiment = "success" | "danger" | "warning" | "neutral";

const pill: Record<StatSentiment, string> = {
  success: "bg-status-success-subtle text-on-status-success-subtle",
  danger: "bg-status-danger-subtle text-on-status-danger-subtle",
  warning: "bg-status-warning-subtle text-on-status-warning-subtle",
  neutral: "bg-status-neutral-subtle text-on-status-neutral-subtle",
};

const arrows = { up: ArrowUp, down: ArrowDown, flat: ArrowRight };
const spoken = { up: "Up", down: "Down", flat: "No change," };

export interface StatCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** What the number is: "Revenue". */
  label: React.ReactNode;
  /** The number, formatted: "£48,210". */
  value: React.ReactNode;
  /** The change, formatted, without an arrow: "12%", "0.4 pts", "9". Leave out for no change row. */
  change?: React.ReactNode;
  /** Which way the number moved; sets the arrow. Default "up". */
  trend?: StatTrend;
  /** Which direction is good for this number: "up" (default; revenue, customers) or "down" (refunds, open tickets). Sets the colour. */
  goodWhen?: "up" | "down";
  /** Overrides the colour worked out from `trend` and `goodWhen`: success · danger · warning · neutral. */
  sentiment?: StatSentiment;
  /** What the change is measured against: "vs last month". */
  comparison?: React.ReactNode;
  /** Shows a placeholder for the value (and hides the change) while it loads; the label stays. */
  loading?: boolean;
  /** Card `container`: `false` for no box, on a grey background. */
  container?: boolean;
}

/** A key number in a Card, with its change as an arrow, sign and colour, and a loading placeholder. Put several in a grid. */
const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  (
    { label, value, change, trend = "up", goodWhen = "up", sentiment, comparison, loading = false, container, className, ...props },
    ref
  ) => {
    const tone: StatSentiment = sentiment ?? (trend === "flat" ? "neutral" : trend === goodWhen ? "success" : "danger");
    const Arrow = arrows[trend];
    return (
      <Card ref={ref} container={container} className={cn("w-full", className)} {...props}>
        <CardContent className="flex flex-col gap-gap-5">
          <span className="type-caption-medium text-secondary">{label}</span>
          {loading ? (
            <SkeletonGroup label={`Loading ${typeof label === "string" ? label : "value"}`} className="flex flex-col gap-gap-5">
              <Skeleton shape="rect" className="h-size-14 w-3/4" />
              {change != null && <Skeleton shape="rect" className="h-control-medium w-1/2" />}
            </SkeletonGroup>
          ) : (
            <>
              <p className="m-0 type-subtitle-small text-primary">{value}</p>
              {change != null && (
                <p className="m-0 flex flex-wrap items-center gap-gap-3">
                  <span
                    className={cn(
                      "inline-flex h-control-medium items-center gap-gap-3 rounded-control-md px-gap-4 type-caption-strong-medium",
                      pill[tone]
                    )}
                  >
                    <Arrow aria-hidden="true" className="size-size-7" />
                    <span className="sr-only">{spoken[trend]} </span>
                    {change}
                  </span>
                  {comparison != null && (
                    <>
                      {" "}
                      <span className="type-caption-medium text-secondary">{comparison}</span>
                    </>
                  )}
                </p>
              )}
            </>
          )}
        </CardContent>
      </Card>
    );
  }
);
StatCard.displayName = "StatCard";

export { StatCard };
