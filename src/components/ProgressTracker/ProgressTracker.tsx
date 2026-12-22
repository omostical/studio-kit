import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * ProgressTracker — Figma: StudioKIT 2.0 › Progress Tracker (2642:14283). Description: docs/figma-descriptions/progress-tracker.md
 *
 * A segmented bar for progress through a fixed number of stages (a status pipeline: Draft → Review → Approved → Live).
 * Figma property → prop:  Type (In progress · Error · Completed) → status (`in-progress` · `danger` · `completed`;
 * Figma's "Error" uses the kit's intent word `danger`).
 * One segment per stage, 4px tall (Size/3), 2px apart (Gap/2), pill ends. Reached stages bg/fill/brand; the rest
 * border/control. `danger` paints the current stage border/status-danger; `completed` paints every stage
 * border/status-success. The text line under it ("Stage 2 of 4: In review") is the text equivalent, so the state is
 * never shown by colour alone.
 */
export type ProgressTrackerStatus = "in-progress" | "danger" | "completed";

export interface ProgressTrackerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** The stage names, in order ("Draft", "In review", "Approved", "Live"). One segment each. */
  stages: string[];
  /** The current stage, counted from 1. Stages up to and including it are filled. */
  current: number;
  /** Figma "Type": `in-progress` (default), `danger` (the current stage failed) or `completed` (all done). */
  status?: ProgressTrackerStatus;
  /** What the tracker is for ("Order status"). Its accessible name. */
  label: string;
  /** Hide the "Stage 2 of 4: In review" line visually (it stays the accessible value). */
  hideText?: boolean;
}

/** Segmented progress through a fixed number of stages (Figma Progress Tracker). */
const ProgressTracker = React.forwardRef<HTMLDivElement, ProgressTrackerProps>(
  ({ className, stages, current, status = "in-progress", label, hideText = false, ...props }, ref) => {
    const total = stages.length;
    const now = status === "completed" ? total : Math.max(0, Math.min(total, current));
    const stageName = stages[Math.max(0, now - 1)] ?? "";
    const text =
      status === "completed"
        ? `All ${total} stages complete`
        : `Stage ${now} of ${total}: ${stageName}${status === "danger" ? " (failed)" : ""}`;
    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-gap-4", className)} {...props}>
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={now}
          aria-valuetext={text}
          className="flex w-full gap-gap-2"
        >
          {stages.map((stage, i) => {
            const reached = i < now;
            const isCurrent = i === now - 1;
            const tone =
              status === "completed"
                ? "bg-border-status-success"
                : status === "danger" && isCurrent
                  ? "bg-border-status-danger"
                  : reached
                    ? "bg-fill-brand"
                    : "bg-border-control";
            return <span key={`${stage}-${i}`} className={cn("h-size-3 min-w-0 flex-1 rounded-control-full transition-colors duration-base", tone)} />;
          })}
        </div>
        <p aria-hidden="true" className={cn("m-0 type-body-small text-secondary", hideText && "sr-only")}>
          {text}
        </p>
      </div>
    );
  }
);
ProgressTracker.displayName = "ProgressTracker";

export { ProgressTracker };
