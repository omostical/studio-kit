"use client";

import * as React from "react";
import { Check, CircleAlert } from "@/icons";
import { cn } from "@/lib/utils";

/**
 * ProgressStepper — Figma: StudioKIT 2.0 › Progress Stepper (10034:31374), built from Assets / Progress Stepper Item
 * (557:58517). Description: docs/figma-descriptions/progress-stepper.md
 *
 * The steps of a multi-step flow and where people are. Renders an ordered list; the current step has
 * `aria-current="step"`, and every step says its state in text for screen readers ("Completed", "Current step"…).
 * Steps with `onClick` or `href` are links back (usually to completed steps).
 *
 * Figma property → prop:  Stepper Position → `position` · Size → `size` (small only) · Item Type → ProgressStep
 * `type` (Completed → `completed`, Active → `active`, Incompleted → `incomplete`, Error → `danger`) · Description
 * (show/hide) → `description` · Stripe (show/hide) → automatic between horizontal steps · State → hover / pressed /
 * focus-visible / `disabled`.
 *
 * Horizontal: steps Gap/9 apart; circle 32 (Size/14), Control/full; label gap Gap/7; Stripe 64×1 (Size/20) in
 * border/default. Completed bg/fill/success + 20px check in text/inverse · Active
 * bg/fill/brand-subtle + number in text/brand · Incompleted bg/fill/neutral + number
 * in text/on-neutral · Error bg/fill/danger. Focus/Base (Focus/Danger for Error) on the circle.
 * Vertical: steps Gap/3 apart; each a Control/lg row with padding Gap/5 × Gap/7; circle 24 (Size/12). Completed
 * success fill + 16px check · Active row bg/fill/tertiary-subtle, circle ringed in
 * border/control with an 8px (Size/5) bg/fill/brand dot · Incompleted row
 * bg/fill/ghost, ringed circle · Error danger fill. Focus/Base on the row.
 * Text: label Label/Strong/Small in text/body (text/secondary when disabled); description Body/Small in
 * text/secondary. Figma's vertical Error item puts a 32px icon in the 24px circle; code uses a 16px icon.
 */
export type ProgressStepperPosition = "horizontal" | "vertical";
export type ProgressStepType = "completed" | "active" | "incomplete" | "danger";

interface StepContextValue {
  position: ProgressStepperPosition;
  number: number;
  isLast: boolean;
}
const StepContext = React.createContext<StepContextValue>({ position: "horizontal", number: 1, isLast: true });

const stateText: Record<ProgressStepType, string> = {
  completed: "Completed",
  active: "Current step",
  incomplete: "Not started",
  danger: "Needs attention",
};

export interface ProgressStepProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "onClick" | "type"> {
  /** Figma "Type": `completed`, `active` (the current step; only one), `incomplete` (default) or `danger` (a step with a problem to fix). */
  type?: ProgressStepType;
  /** Short step name, one or two words ("Shipping"). */
  label: React.ReactNode;
  /** Figma "Description": an optional second line under the label (a summary, or what to fix on a `danger` step). */
  description?: React.ReactNode;
  /** Figma State "Disabled": the step can't be visited yet or any more. */
  disabled?: boolean;
  /** Makes the step a button that goes to it. Offer it on completed steps so people can go back. */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Makes the step a link to this URL. */
  href?: string;
}

/** One step of a ProgressStepper (Figma Progress Stepper Item). Use it only inside ProgressStepper. */
const ProgressStep = React.forwardRef<HTMLLIElement, ProgressStepProps>(
  ({ type = "incomplete", label, description, disabled = false, onClick, href, className, ...props }, ref) => {
    const { position, number, isLast } = React.useContext(StepContext);
    const vertical = position === "vertical";
    const interactive = !disabled && (onClick != null || href != null);
    const isDanger = type === "danger";

    const circle = cn(
      "flex shrink-0 items-center justify-center rounded-control-full type-label-strong-small transition-[background-color,border-color,box-shadow] duration-150",
      vertical ? "size-size-12 [&_svg]:size-size-9" : "size-size-14 [&_svg]:size-size-11",
      type === "completed" &&
        (disabled
          ? "bg-fill-success-disabled text-inverse"
          : "bg-fill-success text-inverse group-hover:bg-fill-success-hover group-active:bg-fill-success-pressed"),
      isDanger &&
        (disabled
          ? "bg-fill-danger-disabled text-inverse"
          : "bg-fill-danger text-inverse group-hover:bg-fill-danger-hover group-active:bg-fill-danger-pressed"),
      !vertical &&
        type === "active" &&
        (disabled
          ? "border border-control-disabled text-on-neutral-disabled"
          : "bg-fill-brand-subtle text-brand group-hover:bg-fill-brand-subtle-hover group-active:bg-fill-brand-subtle-pressed"),
      !vertical &&
        type === "incomplete" &&
        (disabled
          ? "border border-control-disabled text-on-neutral-disabled"
          : "bg-fill-neutral text-on-neutral group-hover:bg-fill-neutral-hover group-active:bg-fill-neutral-pressed"),
      vertical &&
        (type === "active" || type === "incomplete") &&
        (disabled
          ? "border border-control-disabled"
          : "border border-control group-hover:border-control-hover group-active:border-control-pressed"),
      !vertical && (isDanger ? "group-focus-visible:shadow-focus-danger" : "group-focus-visible:shadow-focus-base")
    );

    const marker =
      type === "completed" ? (
        <Check aria-hidden="true" />
      ) : isDanger ? (
        <CircleAlert aria-hidden="true" />
      ) : vertical ? (
        type === "active" ? (
          <span aria-hidden="true" className={cn("size-size-5 rounded-control-full", disabled ? "bg-fill-brand-disabled" : "bg-fill-brand")} />
        ) : null
      ) : (
        <span aria-hidden="true">{number}</span>
      );

    const row = vertical
      ? cn(
          "flex w-full items-center gap-gap-7 rounded-control-lg px-gap-7 py-gap-5 text-left no-underline outline-none transition-[background-color,box-shadow] duration-150",
          type === "active" && "bg-fill-tertiary-subtle",
          type === "active" && interactive && "hover:bg-fill-tertiary-subtle-hover active:bg-fill-tertiary-subtle-pressed",
          type === "incomplete" && "bg-fill-ghost",
          type === "incomplete" && interactive && "hover:bg-fill-ghost-hover active:bg-fill-ghost-pressed",
          isDanger ? "focus-visible:bg-fill-danger-ghost focus-visible:shadow-focus-danger" : "focus-visible:shadow-focus-base"
        )
      : "flex items-center gap-gap-7 rounded-control-full text-left no-underline outline-none";

    const inner = (
      <>
        <span className={circle}>{marker}</span>
        <span className="flex min-w-0 flex-col">
          <span className={cn("type-label-strong-small", disabled ? "text-secondary" : "text-body")}>{label}</span>
          {description != null && <span className="type-body-small text-secondary">{description}</span>}
          <span className="sr-only">, {stateText[type]}</span>
        </span>
      </>
    );

    const current = type === "active" ? ("step" as const) : undefined;
    const body =
      href != null && !disabled ? (
        <a href={href} aria-current={current} className={cn("group", row)}>
          {inner}
        </a>
      ) : onClick != null && !disabled ? (
        <button type="button" onClick={onClick} aria-current={current} className={cn("group", row)}>
          {inner}
        </button>
      ) : (
        <div aria-current={current} aria-disabled={disabled || undefined} className={row}>
          {inner}
        </div>
      );

    return (
      <li ref={ref} className={cn("relative flex items-center", vertical ? "w-full" : "shrink-0 gap-gap-9", className)} {...props}>
        {body}
        {!vertical && !isLast && <span aria-hidden="true" className="h-px w-size-20 shrink-0 bg-border-default" />}
      </li>
    );
  }
);
ProgressStep.displayName = "ProgressStep";

export interface ProgressStepperProps extends React.OlHTMLAttributes<HTMLOListElement> {
  /** Figma "Position": `horizontal` (default; scrolls sideways when it doesn't fit) or `vertical` (side panels and narrow screens). */
  position?: ProgressStepperPosition;
  /** Figma "Size": `small`, the only size. */
  size?: "small";
  /** Accessible name of the list. Default "Progress". */
  "aria-label"?: string;
  /** ProgressStep elements, in order. Keep to 3–7 steps. */
  children?: React.ReactNode;
}

/** The steps of a multi-step flow (Figma Progress Stepper). Use Breadcrumbs for site hierarchy. */
const ProgressStepper = React.forwardRef<HTMLOListElement, ProgressStepperProps>(
  ({ position = "horizontal", size: _size = "small", className, children, "aria-label": ariaLabel = "Progress", ...props }, ref) => {
    void _size;
    const steps = React.Children.toArray(children).filter(React.isValidElement);
    return (
      <ol
        ref={ref}
        aria-label={ariaLabel}
        className={cn(
          position === "vertical" ? "flex flex-col gap-gap-3" : "relative flex items-center gap-gap-9 overflow-x-auto p-gap-3",
          className
        )}
        {...props}
      >
        {steps.map((step, i) => (
          <StepContext.Provider key={step.key ?? i} value={{ position, number: i + 1, isLast: i === steps.length - 1 }}>
            {step}
          </StepContext.Provider>
        ))}
      </ol>
    );
  }
);
ProgressStepper.displayName = "ProgressStepper";

export { ProgressStepper, ProgressStep };
