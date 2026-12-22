"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { SegmentedControl, SegmentedControlItem } from "../SegmentedControl";
import type { TagColor } from "../Tag/tagColors";

/**
 * ChartCard — Figma: StudioKIT 2.0 › Chart Card (15489:18838). Description: docs/figma-descriptions/chart-card.md
 *
 * A card for one chart on a dashboard: title, the key number in text, the chart, its legend and a data-table view.
 * Figma property → prop:  Container → container · Header → title + actions · Description → description ·
 * Footer → footer.
 * Boxed like Card (bg/surface, Shadow/Default ring, Corner Radius/Container/lg, 16px padding, 12px between parts).
 * Title Label/Strong/Small (a heading, `titleAs`), description Body/Medium text/secondary, key number in the metric role
 * with the change in Label/Small. The chart itself is the children: any SVG or chart library drawn with the
 * category colours. `table` adds a Chart / Table switch, so the data is available as text (WCAG: don't rely on the
 * picture alone). Legend swatches use the Tag category colours and always carry a text label.
 */
export interface ChartLegendItem {
  /** Series name, always shown as text. */
  label: string;
  /** Category colour of the series swatch (same names as Tag). */
  color: TagColor;
  /** Optional value beside the label ("£12.4k"). */
  value?: React.ReactNode;
}

export interface ChartCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Figma "Container": `true` (default) draws the card box; `false` for grey backgrounds. */
  container?: boolean;
  /** What the chart shows, with its range ("Revenue, last 30 days"). */
  title: React.ReactNode;
  /** Heading level of the title. Default `h2`. */
  titleAs?: "h2" | "h3" | "h4";
  /** Figma "Description": one line of context under the title. */
  description?: React.ReactNode;
  /** The key number in text ("£48,210"), so it doesn't live only in the chart. */
  value?: React.ReactNode;
  /** Change next to the value ("+12% vs last month"). Say up or down in words, not only with colour. */
  change?: React.ReactNode;
  /** Controls at the end of the header: a period Select, a "More" menu. */
  actions?: React.ReactNode;
  /** The series names and colours under the chart. */
  legend?: ChartLegendItem[];
  /** The same data as a Table. Adds a Chart / Table switch to the header. */
  table?: React.ReactNode;
  /** Figma "Footer": a note or link under the chart ("Updated 5 minutes ago", "View report"). */
  footer?: React.ReactNode;
  /** The chart. */
  children: React.ReactNode;
}

/** One chart with its title, key number, legend and a table view (Figma Chart Card). */
const ChartCard = React.forwardRef<HTMLElement, ChartCardProps>(
  ({ className, container = true, title, titleAs: Title = "h2", description, value, change, actions, legend, table, footer, children, ...props }, ref) => {
    const [view, setView] = React.useState<"chart" | "table">("chart");
    return (
      <section
        ref={ref}
        className={cn(
          "flex min-w-0 flex-col gap-gap-7 text-primary",
          container && "rounded-container-lg bg-surface p-gap-9 shadow-default",
          className
        )}
        {...props}
      >
        <div className="flex flex-wrap items-start justify-between gap-gap-5">
          <div className="flex min-w-0 flex-col gap-gap-2">
            <Title className="m-0 type-label-strong-small text-primary">{title}</Title>
            {description != null && <p className="m-0 type-body-medium text-secondary">{description}</p>}
          </div>
          {(actions != null || table != null) && (
            <div className="flex shrink-0 items-center gap-gap-3">
              {table != null && (
                <SegmentedControl aria-label="Show as" size="small" value={view} onValueChange={(v) => v && setView(v as "chart" | "table")}>
                  <SegmentedControlItem value="chart">Chart</SegmentedControlItem>
                  <SegmentedControlItem value="table">Table</SegmentedControlItem>
                </SegmentedControl>
              )}
              {actions}
            </div>
          )}
        </div>
        {(value != null || change != null) && (
          <div className="flex flex-wrap items-baseline gap-gap-5">
            {value != null && <p className="m-0 type-metric text-primary tabular-nums">{value}</p>}
            {change != null && <p className="m-0 type-label-small text-secondary">{change}</p>}
          </div>
        )}
        <div className="min-w-0">{view === "table" && table != null ? table : children}</div>
        {legend != null && legend.length > 0 && view === "chart" && (
          <ul className="m-0 flex list-none flex-wrap gap-x-gap-9 gap-y-gap-3 p-0">
            {legend.map((item) => (
              <li key={item.label} className="flex items-center gap-gap-3 type-caption-medium text-secondary">
                <span aria-hidden="true" className={cn("size-size-5 shrink-0 rounded-control-sm", chartColorClass(item.color))} />
                <span>{item.label}</span>
                {item.value != null && <span className="type-caption-strong-medium text-primary tabular-nums">{item.value}</span>}
              </li>
            ))}
          </ul>
        )}
        {footer != null && <div className="type-body-small text-secondary">{footer}</div>}
      </section>
    );
  }
);
ChartCard.displayName = "ChartCard";

/** The strong category fill of a series ("bg-category-blue-strong"). Use it to colour your chart's marks. */
function chartColorClass(color: TagColor) {
  return strongFill[color];
}
// Series need the strong category fill (Tag's filled classes hold the subtle tint).
const strongFill: Record<TagColor, string> = {
  brand: "bg-category-brand-strong",
  red: "bg-category-red-strong",
  pink: "bg-category-pink-strong",
  violet: "bg-category-violet-strong",
  purple: "bg-category-purple-strong",
  indigo: "bg-category-indigo-strong",
  blue: "bg-category-blue-strong",
  cyan: "bg-category-cyan-strong",
  teal: "bg-category-teal-strong",
  green: "bg-category-green-strong",
  lime: "bg-category-lime-strong",
  yellow: "bg-category-yellow-strong",
  orange: "bg-category-orange-strong",
};

export { ChartCard, chartColorClass };
