import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { ChevronDown, Check } from "@/icons";
import { cn } from "@/lib/utils";
import { listCheck, listRow, listText, listTrailing } from "../_shared/listRow";
import { FieldShell, fieldAriaProps, fieldBoxVariants, type FieldAppearance, type FieldSize, type FieldVariant } from "../_shared/field";

/**
 * Select — Figma: StudioKIT 2.0 › Single Select (1862:10385); list = Dropdown Menu (1490:38985) with
 * Dropdown Menu / Menu Item rows. Description: docs/figma-descriptions/single-select.md
 *
 * Same field model as Input (size · variant · appearance · label · helperText · error).
 * Menu: bg/surface-overlay, Corner Radius/Container/md, Elevation/Medium; items 32px, Label/Small,
 * hover bg/fill/ghost-hover, selected bg/fill/brand-ghost-hover.
 */
export interface SelectProps {
  /** Figma Size: small · medium · large. */
  size?: FieldSize;
  /** Figma Variant: `danger` marks the value invalid (passing `error` sets it for you). */
  variant?: FieldVariant;
  /** Figma Style: `border` (default, in forms) or `ghost` (no outline until hover; only inside a container that already shows the field). */
  appearance?: FieldAppearance;
  /** Visible label above the field. Every field needs one; a placeholder is not a label. */
  label?: React.ReactNode;
  /** Show the "Optional" marker. Mark optional fields, not required ones. */
  optional?: boolean;
  /** Hint under the field (format, constraints). Replaced by `error` when that is set. */
  helperText?: React.ReactNode;
  /** Error message under the field; also sets the Danger variant and aria-invalid. Say how to fix the problem. */
  error?: React.ReactNode;
  /** Shown when nothing is selected. Only when there's no sensible default. */
  placeholder?: string;
  /** Selected value (controlled). */
  value?: string;
  /** Initial value (uncontrolled). */
  defaultValue?: string;
  /** Called with the new value. */
  onValueChange?: (value: string) => void;
  /** Disable the field. */
  disabled?: boolean;
  /** Form field name. */
  name?: string;
  /** Id of the trigger; generated when omitted. */
  id?: string;
  children?: React.ReactNode;
  /** Classes for the trigger (field box). */
  className?: string;
  /** Classes for the outer Form Field wrapper. */
  wrapperClassName?: string;
}

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      listRow(false),
      "type-label-small text-primary data-[highlighted]:bg-fill-ghost-hover",
      "data-[disabled]:pointer-events-none data-[disabled]:text-control-disabled",
      className
    )}
    {...props}
  >
    <span className={listText}>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </span>
    <SelectPrimitive.ItemIndicator className={listTrailing}>
      <Check className={listCheck} aria-hidden />
    </SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>
));
SelectItem.displayName = "SelectItem";

/** Choose one value from a list in a form (Figma Single Select). Compose with SelectItem children. Use a Combo Box for long searchable lists. */
const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      size = "medium",
      variant,
      appearance = "border",
      label,
      optional,
      helperText,
      error,
      placeholder = "Select an option",
      value,
      defaultValue,
      onValueChange,
      disabled,
      name,
      id,
      children,
      className,
      wrapperClassName,
    },
    ref
  ) => {
    const generatedId = React.useId();
    const triggerId = id ?? generatedId;
    const resolvedVariant = error != null ? "danger" : (variant ?? "primary");
    return (
      <FieldShell
        id={triggerId}
        label={label}
        optional={optional}
        helperText={helperText}
        error={error}
        disabled={disabled}
        className={wrapperClassName}
      >
        <SelectPrimitive.Root value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled} name={name}>
          <SelectPrimitive.Trigger
            ref={ref}
            id={triggerId}
            {...fieldAriaProps(triggerId, { error, helperText })}
            className={cn(
              fieldBoxVariants({ size, appearance, variant: resolvedVariant, disabled: !!disabled }),
              "justify-between text-left outline-none focus-visible:shadow-forms-active",
              "data-[placeholder]:text-secondary [&>span]:truncate",
              className
            )}
          >
            <SelectPrimitive.Value placeholder={placeholder} />
            <SelectPrimitive.Icon asChild>
              <ChevronDown className="shrink-0 text-secondary" aria-hidden />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              position="popper"
              sideOffset={4}
              // token-lint-ignore: Radix runtime variable, so the menu is at least as wide as its trigger
              className="motion-menu relative z-50 max-h-80 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-container-lg bg-surface-overlay shadow-elevation-medium"
            >
              <SelectPrimitive.Viewport className="p-gap-3">{children}</SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
      </FieldShell>
    );
  }
);
Select.displayName = "Select";

export { Select, SelectItem };
