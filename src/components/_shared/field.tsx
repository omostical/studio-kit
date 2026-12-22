import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Shared pieces of Figma's Form Field (557:51656), Field Label (4803:158547) and Helper Text (1902:22669),
 * used by Input, Select and other field-type components.
 *
 * Field box (Figma Input / Single Select): bg/field fill, no border line at rest (1px transparent),
 * Shadow/default ring; hover → Forms/Hover (the ring one step stronger); focused ("Active") → Forms/Active, a
 * neutral 1px ring (no brand colour, no glow);
 * Danger → border/danger-strong + Forms/Danger glow; disabled → bg/surface-muted.
 */
export type FieldSize = "small" | "medium" | "large";
export type FieldVariant = "primary" | "danger";
export type FieldAppearance = "border" | "ghost";

export const fieldBoxVariants = cva(
  // Hover fades; the focus ring shows at once.
  "flex w-full items-center transition-[border-color,box-shadow,background-color] duration-fast focus-within:transition-none text-primary",
  {
    variants: {
      size: {
        small: "h-forms-small px-gap-7 gap-gap-5 rounded-control-lg type-label-small [&_svg]:size-size-9",
        medium: "h-forms-medium px-gap-7 gap-gap-5 rounded-control-lg type-label-small [&_svg]:size-size-9",
        large: "h-forms-large px-gap-9 gap-gap-5 rounded-control-xl type-label-medium [&_svg]:size-size-11",
      },
      appearance: {
        // Soft ring: no visible border line; Shadow/default draws a hairline ring and a soft drop (as a Card
        // does), so a field reads quieter than a bordered button beside it. Hover: Forms/Hover, the same ring one
        // step stronger. Focus (below): Forms/Active, a neutral 1px ring with no brand colour or glow.
        border:
          "border bg-field border-transparent shadow-default hover:not-focus-within:shadow-forms-hover",
        ghost: "border border-transparent bg-transparent hover:bg-fill-ghost-hover",
      },
      variant: {
        primary:
          "focus-within:shadow-forms-active",
        danger:
          "border-danger-strong hover:border-danger-strong-hover focus-within:border-danger-strong focus-within:shadow-forms-danger",
      },
      disabled: {
        true: "cursor-not-allowed border-control-disabled bg-surface-muted text-control-disabled shadow-none hover:border-control-disabled",
        false: "",
      },
    },
    defaultVariants: { size: "medium", appearance: "border", variant: "primary", disabled: false },
  }
);

/** Prefix / suffix slot inside a field (icon or short text such as "$" or "kg"). */
export const FieldAffix = ({ children }: { children: React.ReactNode }) => (
  <span className="flex shrink-0 items-center text-secondary">{children}</span>
);

export interface FieldShellProps {
  id: string;
  label?: React.ReactNode;
  /** Mark the field as optional (Figma "Optional"). Mark optional fields, not required ones. */
  optional?: boolean;
  optionalLabel?: string;
  /** Hint under the field (Figma Helper Text). Replaced by `error` when set. */
  helperText?: React.ReactNode;
  /** Error message; also switches the field to the Danger variant. */
  error?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** Label + control + helper/error text, with the ids wired for aria-describedby. */
export function FieldShell({ id, label, optional, optionalLabel = "Optional", helperText, error, disabled, className, children }: FieldShellProps) {
  const message = error ?? helperText;
  return (
    <div className={cn("flex w-full flex-col gap-gap-4", className)}>
      {label != null && (
        <div className="flex items-baseline gap-gap-3">
          <label
            htmlFor={id}
            className={cn("type-label-strong-small", disabled ? "text-control-disabled" : "text-primary")}
          >
            {label}
          </label>
          {optional && <span className="type-label-small text-secondary">{optionalLabel}</span>}
        </div>
      )}
      {children}
      {message != null && (
        <p
          id={`${id}-message`}
          className={cn("type-body-small", error != null ? "text-status-danger" : "text-secondary")}
        >
          {message}
        </p>
      )}
    </div>
  );
}

/** Props to spread on the native control so it's linked to its message and error state. */
export const fieldAriaProps = (id: string, { error, helperText }: { error?: React.ReactNode; helperText?: React.ReactNode }) => ({
  "aria-invalid": error != null ? true : undefined,
  "aria-describedby": error != null || helperText != null ? `${id}-message` : undefined,
});

export interface FieldGroupShellProps extends Omit<FieldShellProps, "children" | "id"> {
  id: string;
  /** `fieldset` (with a legend) for native groups such as checkboxes; `div` when the control sets its own role (Radix radiogroup). */
  as?: "fieldset" | "div";
  children: (ids: { labelId: string; messageId?: string }) => React.ReactNode;
}

/**
 * Group version of FieldShell (Form Field around Radio Group / Checkbox Group): the label names the group instead
 * of one control. `as="fieldset"` renders a `<fieldset>` + `<legend>`; `as="div"` renders a label span the control
 * points at with aria-labelledby.
 */
export function FieldGroupShell({ id, as = "fieldset", label, optional, optionalLabel = "Optional", helperText, error, disabled, className, children }: FieldGroupShellProps) {
  const message = error ?? helperText;
  const labelId = `${id}-label`;
  const messageId = message != null ? `${id}-message` : undefined;
  const LabelTag = as === "fieldset" ? "legend" : "span";
  const Root = as;
  return (
    <Root
      className={cn("m-0 flex min-w-0 flex-col gap-gap-4 border-0 p-0", className)}
      aria-describedby={as === "fieldset" ? messageId : undefined}
      disabled={as === "fieldset" ? disabled : undefined}
    >
      {label != null && (
        <LabelTag id={labelId} className="flex items-baseline gap-gap-3 p-0">
          <span className={cn("type-label-strong-small", disabled ? "text-control-disabled" : "text-primary")}>{label}</span>
          {optional && <span className="type-label-small text-secondary">{optionalLabel}</span>}
        </LabelTag>
      )}
      {children({ labelId, messageId })}
      {message != null && (
        <p id={messageId} className={cn("type-body-small", error != null ? "text-status-danger" : "text-secondary")}>
          {message}
        </p>
      )}
    </Root>
  );
}
