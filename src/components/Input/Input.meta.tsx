import { User } from "lucide-react";
import { Input } from "./Input";
import { fieldBoxVariants, type FieldAppearance, type FieldSize } from "../_shared/field";
import type { ComponentMeta } from "@/workbench/types";

/**
 * Workbench metadata for Input. Its size map is the shared field box in _shared/field.tsx, so edits here also
 * change Select (the save dialog shows that file).
 */
export const inputMeta: ComponentMeta<FieldSize> = {
  id: "input",
  name: "Input",
  file: "src/components/_shared/field.tsx",
  figma: "StudioKIT 2.0 › Input inside Form Field (557:51656)",
  description: "Single-line text field. Its box is shared with Select, so size edits change both.",
  parts: [
    {
      id: "field",
      label: "Form field",
      file: "src/components/_shared/field.tsx",
      source: "custom",
      description: "Label, helper text and error around the box (FieldShell).",
      preview: () => <span className="type-label-strong-small text-static-text-strong">Name</span>,
    },
    {
      id: "container",
      label: "Box",
      parent: "field",
      file: "src/components/_shared/field.tsx",
      source: "custom",
      description: "The field box: height, padding, gap, corner radius. Shared with Select.",
      preview: ({ size, className }) => (
        <div className="w-40">
          <Input size={size as FieldSize} className={className} aria-label="Empty field preview" tabIndex={-1} />
        </div>
      ),
    },
    {
      id: "text",
      label: "Text",
      parent: "container",
      file: "src/components/Input/Input.tsx",
      source: "custom",
      description: "The typed value and placeholder, in a Figma text style.",
      preview: ({ classes }) => <span className={`${classes.textStyle} text-static-text-strong`}>Ada Lovelace</span>,
    },
    {
      id: "icon",
      label: "Prefix / suffix",
      parent: "container",
      file: "src/components/_shared/field.tsx",
      source: "custom",
      description: "Optional icon or short text before or after the value (FieldAffix).",
      preview: ({ classes }) => (
        <span className={`flex text-static-text-subtle ${classes.iconSize}`}>
          <User aria-hidden />
        </span>
      ),
    },
  ],
  controls: [
    { id: "height", label: "Height", part: "container", folder: "Layout", scale: "formsHeight" },
    { id: "paddingX", label: "Padding X", part: "container", folder: "Layout", scale: "paddingX" },
    { id: "gap", label: "Gap", part: "container", folder: "Layout", scale: "gap" },
    { id: "radius", label: "Roundness", part: "container", folder: "Shape", scale: "controlRadius" },
    { id: "textStyle", label: "Text style", part: "text", folder: "Type", scale: "textStyle" },
    { id: "iconSize", label: "Icon size", part: "icon", folder: "Icon", scale: "iconSize" },
  ],
  sizes: ["small", "medium", "large"],
  defaultSize: "medium",
  matrix: { variants: ["primary", "danger"], appearances: ["border", "ghost"] },
  render: ({ size, variant, appearance, className, state }) => (
    <div className="w-64">
      <Input
        size={size}
        appearance={appearance as FieldAppearance}
        className={className}
        label="Name"
        defaultValue="Ada Lovelace"
        prefix={<User aria-hidden />}
        error={variant === "danger" ? "Enter at least 2 letters." : undefined}
        helperText={variant === "danger" ? undefined : "As on your passport."}
        disabled={state === "disabled"}
        tabIndex={-1}
      />
    </div>
  ),
  states: ["disabled"],
  outline: {
    field: "[&_label]:outline-2 [&_label]:outline-offset-2 [&_label]:outline-dashed [&_label]:outline-dynamic-stroke-primary-default",
    container:
      "[&_div:has(>input)]:outline-2 [&_div:has(>input)]:outline-offset-4 [&_div:has(>input)]:outline-dashed [&_div:has(>input)]:outline-dynamic-stroke-primary-default",
    text: "[&_input]:outline-2 [&_input]:outline-offset-2 [&_input]:outline-dashed [&_input]:outline-dynamic-stroke-primary-default",
    icon: "[&_svg]:outline-2 [&_svg]:outline-offset-2 [&_svg]:outline-dashed [&_svg]:outline-dynamic-stroke-primary-default",
  },
  colorClasses: (variant, appearance) =>
    fieldBoxVariants({ appearance: appearance as FieldAppearance, variant: variant as "primary" | "danger", disabled: false }),
  partAt: (target) => {
    if (target.closest("svg")) return "icon";
    if (target.closest("input")) return "text";
    if (target.closest("div:has(> input)")) return "container";
    return "field";
  },
};
