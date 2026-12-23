"use client";

import * as React from "react";
import { CircleAlert, Check } from "@/icons";
import { cn } from "@/lib/utils";

/**
 * ProgressBar — Figma: StudioKIT 2.0 › Progress Bar (4716:92306). Description: docs/figma-descriptions/progress-bar.md
 *
 * Figma property → prop:  Type → type (line · circle) · Progress (0–100%) → value · Progress=Success/Error → status
 * (success · danger) · Label → label · Description → description.
 * Line: label row (Label/Strong/Small in text/primary, value in Label/Small text/secondary), 4px track
 * (Size/3) in border/control, fill bg/fill/brand (success: border/status-success,
 * danger: border/status-danger), pill ends; Gap/5 between rows; helper text Body/Small in text/secondary.
 * Circle: value text then a 20px ring (inner radius 75%), Gap/5 apart; success fills the ring in
 * bg/fill/success with a check, danger shows the danger icon (text/danger).
 */
export type ProgressBarType = "line" | "circle";
export type ProgressBarStatus = "success" | "danger";

export interface ProgressBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Figma "Type": `line` (default) or `circle` (compact, e.g. in a table cell). */
  type?: ProgressBarType;
  /** Figma "Progress": 0–100. Leave it out only with a `status`. */
  value?: number;
  /** Figma "Progress=Success/Error": finished (`success`) or failed (`danger`). Shown with an icon or text, never colour alone. */
  status?: ProgressBarStatus;
  /** Figma "Label": what is progressing ("Uploading report.pdf"). Also the accessible name. */
  label: string;
  /** Hide the label visually (it stays the accessible name). The circle type always hides it, as in Figma. */
  hideLabel?: boolean;
  /** Figma "Description": helper text under the line ("2 of 5 files"). In `danger`, say how to fix it. */
  description?: React.ReactNode;
  /** The value text (default "60%"). Pass e.g. "3 of 5 steps". */
  valueText?: string;
}

const fillTone = (status?: ProgressBarStatus) =>
  status === "success" ? "bg-border-status-success" : status === "danger" ? "bg-border-status-danger" : "bg-fill-brand";

/** Shows how far a task has got (Figma Progress Bar). Use a spinner when progress can't be measured. */
const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, type = "line", value = 0, status, label, hideLabel = false, description, valueText, ...props }, ref) => {
    const pct = Math.max(0, Math.min(100, status === "success" ? 100 : value));
    const text = valueText ?? (status === "success" ? "Done" : status === "danger" ? "Failed" : `${Math.round(pct)}%`);
    const descId = React.useId();
    const aria = {
      role: "progressbar" as const,
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(pct),
      "aria-valuetext": `${text}`,
      "aria-describedby": description != null ? descId : undefined,
    };

    if (type === "circle") {
      const r = 8.75;
      const c = 2 * Math.PI * r;
      return (
        <div ref={ref} className={cn("inline-flex items-center gap-gap-5", className)} {...aria} {...props}>
          <span className="type-label-small text-secondary">{text}</span>
          <span className="relative inline-flex size-size-11 shrink-0 items-center justify-center">
            {status === "danger" ? (
              <CircleAlert aria-hidden="true" className="size-size-11 text-danger" />
            ) : (
              <>
                <svg viewBox="0 0 20 20" aria-hidden="true" className="size-size-11 -rotate-90">
                  <circle cx="10" cy="10" r={r} fill="none" strokeWidth="2.5" className="stroke-border-control" />
                  <circle
                    cx="10" cy="10" r={r} fill="none" strokeWidth="2.5" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)}
                    className={cn(
                      "transition-[stroke-dashoffset] duration-slow ease-move motion-reduce:transition-none",
                      status === "success" ? "stroke-bg-fill-success" : "stroke-bg-fill-brand"
                    )}
                  />
                </svg>
                {status === "success" && <Check aria-hidden="true" className="absolute size-size-7 text-success" />}
              </>
            )}
          </span>
        </div>
      );
    }

    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-gap-5", className)} {...aria} {...props}>
        <div className={cn("flex items-baseline justify-between gap-gap-3", hideLabel && "justify-end")}>
          {!hideLabel && <span className="type-label-strong-small text-primary">{label}</span>}
          <span className="type-label-small text-secondary">{text}</span>
        </div>
        <div className="relative h-size-3 w-full overflow-hidden rounded-control-full bg-border-control">
          <div
            className={cn(
              // The fill is always full width and slides in from the left: transform animates without layout, and
              // the track's rounded, overflow-hidden edge clips it (scaleX would squash the rounded end).
              "h-full w-full rounded-control-full transition-transform duration-slow ease-move motion-reduce:transition-none",
              fillTone(status)
            )}
            style={{ transform: `translateX(-${100 - pct}%)` }}
          />
        </div>
        {description != null && (
          <p id={descId} className={cn("flex items-center gap-gap-3 type-body-small", status === "danger" ? "text-status-danger" : "text-secondary")}>
            {status === "danger" && <CircleAlert aria-hidden="true" className="size-size-9 shrink-0" />}
            {status === "success" && <Check aria-hidden="true" className="size-size-9 shrink-0 text-status-success" />}
            {description}
          </p>
        )}
      </div>
    );
  }
);
ProgressBar.displayName = "ProgressBar";

export { ProgressBar };
