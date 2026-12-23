"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SelectTile — Figma: StudioKIT 2.0 › Select Tile (9657:159805). Description: docs/figma-descriptions/select-tile.md
 *
 * Large selectable cards for choosing between a few options that need explaining (plans, templates, account types).
 * Use RadioGroup or CheckboxGroup for simple options.
 * Figma property → prop:  Selected → the group's value · State Disabled → disabled · Show/hide Description →
 * description · Entity → entity · Suffix → suffix (a price, "Recommended" Badge).
 * Each tile is a real radio (`type="single"`) or checkbox (`type="multiple"`) input inside its label, so arrow keys,
 * Space and screen readers work as for any radio group, and the whole tile is the label.
 * Tile: bg/surface, border/control, Corner Radius/Container/md, 12px above and below and 16px at the sides (Gap/7,
 * Gap/9), 12px (Gap/7) between the entity and the text. Hover border/control-hover; selected bg/field,
 * border/brand-strong and Forms/Active (as in Figma, no check marker: the edge carries the state, and the radio or
 * checkbox announces it); focus Focus/Base; disabled border/control-disabled with text/control-disabled. Entity in
 * text/primary (Icon - Strong). Title Label/Strong/Small, description Body/Small text/secondary. Keep tiles the same
 * size and structure so they're easy to compare.
 */
type SelectTileContextValue = {
  type: "single" | "multiple";
  name: string;
  isSelected: (value: string) => boolean;
  toggle: (value: string, checked: boolean) => void;
  disabled?: boolean;
};
const SelectTileContext = React.createContext<SelectTileContextValue | null>(null);

interface SelectTileGroupBase extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  /** The question the tiles answer ("Choose a plan"). Shown as the group's legend. */
  label: React.ReactNode;
  /** Hide the legend visually (it stays the group's name). */
  hideLabel?: boolean;
  /** Form field name. */
  name?: string;
  /** Disables every tile. */
  disabled?: boolean;
  /** Tiles per row from the `sm` breakpoint. One column on phones. Default 3. */
  columns?: 1 | 2 | 3 | 4;
  /** The SelectTiles. */
  children: React.ReactNode;
}

export interface SelectTileGroupSingleProps extends SelectTileGroupBase {
  /** `single` (default): pick one, built as radios. */
  type?: "single";
  /** The selected tile's value. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called with the newly selected value. */
  onValueChange?: (value: string) => void;
}

export interface SelectTileGroupMultipleProps extends SelectTileGroupBase {
  /** `multiple`: pick any number, built as checkboxes. */
  type: "multiple";
  /** The selected tiles' values. */
  value?: string[];
  /** Initial values when uncontrolled. */
  defaultValue?: string[];
  /** Called with all selected values. */
  onValueChange?: (value: string[]) => void;
}

export type SelectTileGroupProps = SelectTileGroupSingleProps | SelectTileGroupMultipleProps;

const columnClass = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/** A labelled set of SelectTiles (Figma Select Tile): pick one (radios) or several (checkboxes). */
function SelectTileGroup(props: SelectTileGroupProps) {
  const { className, label, hideLabel, name, disabled, columns = 3, children, type = "single", value, defaultValue, onValueChange, ...rest } = props;
  const autoName = React.useId();
  const [inner, setInner] = React.useState<string | string[] | undefined>(defaultValue);
  const current = value !== undefined ? value : inner;
  const ctx: SelectTileContextValue = {
    type,
    name: name ?? autoName,
    disabled,
    isSelected: (v) => (Array.isArray(current) ? current.includes(v) : current === v),
    toggle: (v, checked) => {
      if (type === "multiple") {
        const list = Array.isArray(current) ? current : [];
        const next = checked ? [...list, v] : list.filter((x) => x !== v);
        setInner(next);
        (onValueChange as ((v: string[]) => void) | undefined)?.(next);
      } else if (checked) {
        setInner(v);
        (onValueChange as ((v: string) => void) | undefined)?.(v);
      }
    },
  };
  return (
    <SelectTileContext.Provider value={ctx}>
      <fieldset className={cn("m-0 flex min-w-0 flex-col gap-gap-7 border-0 p-0", className)} disabled={disabled} {...rest}>
        <legend className={cn("mb-gap-7 p-0 type-label-strong-small text-primary", hideLabel && "sr-only")}>{label}</legend>
        <div className={cn("grid grid-cols-1 gap-gap-7", columnClass[columns])}>{children}</div>
      </fieldset>
    </SelectTileContext.Provider>
  );
}

export interface SelectTileProps extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, "title"> {
  /** The option's value. */
  value: string;
  /** The option's name ("Team plan"). */
  title: React.ReactNode;
  /** Figma "Description": what this option gives, in a line or two. */
  description?: React.ReactNode;
  /** Figma "Entity": an icon, Entity or Thumbnail at the top. */
  entity?: React.ReactNode;
  /** Figma "Suffix": a price or a Badge at the end of the title row. */
  suffix?: React.ReactNode;
  /** Blocks this tile. */
  disabled?: boolean;
}

/** One option in a SelectTileGroup: a radio or checkbox whose label is the whole tile. */
const SelectTile = React.forwardRef<HTMLLabelElement, SelectTileProps>(
  ({ className, value, title, description, entity, suffix, disabled, children, ...props }, ref) => {
    const ctx = React.useContext(SelectTileContext);
    if (!ctx) throw new Error("SelectTile must be inside a SelectTileGroup.");
    const selected = ctx.isSelected(value);
    const isDisabled = disabled || ctx.disabled;
    const multiple = ctx.type === "multiple";
    return (
      <label
        ref={ref}
        data-selected={selected || undefined}
        className={cn(
          "relative flex cursor-pointer flex-col gap-gap-7 rounded-container-md border px-gap-9 py-gap-7 text-primary transition-[border-color,box-shadow,background-color] duration-fast",
          selected ? "border-brand-strong bg-field shadow-forms-active" : "bg-surface",
          !selected && (isDisabled ? "border-control-disabled" : "border-control hover:border-control-hover"),
          "has-[input:focus-visible]:shadow-focus-base has-[input:focus-visible]:transition-none",
          isDisabled && "pointer-events-none",
          className
        )}
        {...props}
      >
        <input
          type={multiple ? "checkbox" : "radio"}
          name={ctx.name}
          value={value}
          checked={selected}
          disabled={isDisabled}
          onChange={(e) => ctx.toggle(value, e.target.checked)}
          className="peer sr-only"
        />
        {entity != null && (
          <span
            aria-hidden="true"
            className={cn("inline-flex [&_svg]:size-size-11", isDisabled ? "text-control-disabled" : "text-primary")}
          >
            {entity}
          </span>
        )}
        <span className="flex flex-col gap-gap-2">
          <span className="flex items-start justify-between gap-gap-5">
            <span className={cn("type-label-strong-small", isDisabled ? "text-control-disabled" : "text-primary")}>{title}</span>
            {suffix != null && (
              <span className={cn("shrink-0 type-label-small", isDisabled ? "text-control-disabled" : "text-secondary")}>{suffix}</span>
            )}
          </span>
          {description != null && (
            <span className={cn("type-body-small", isDisabled ? "text-control-disabled" : "text-secondary")}>{description}</span>
          )}
        </span>
        {children}
      </label>
    );
  }
);
SelectTile.displayName = "SelectTile";

export { SelectTileGroup, SelectTile };
