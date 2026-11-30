import { Checkbox } from "./Checkbox";
import type { ComponentMeta } from "@/workbench/types";

type Size = "small" | "large";
const STATE = { unchecked: false, checked: true, indeterminate: "indeterminate" } as const;

/** Workbench metadata for Checkbox. Current values come from the `size` map of boxVariants in Checkbox.tsx. */
export const checkboxMeta: ComponentMeta<Size> = {
  id: "checkbox",
  name: "Checkbox",
  file: "src/components/Checkbox/Checkbox.tsx",
  figma: "StudioKIT 2.0 › Checkbox",
  description: "Turns one option on or off, or picks several from a list. Use Switch for settings that apply at once.",
  parts: [
    {
      id: "field",
      label: "Checkbox",
      file: "src/components/Checkbox/Checkbox.tsx",
      source: "custom",
      description: "Box, label and description in a row. A button with role=checkbox, not a native input.",
      preview: () => <span className="type-label-small text-static-text-strong">Email me</span>,
    },
    {
      id: "box",
      label: "Box",
      parent: "field",
      file: "src/components/Checkbox/Checkbox.tsx",
      source: "custom",
      description: "The square: size and corner radius. Colours follow its state (unchecked, checked, indeterminate).",
      preview: ({ size, className }) => <Checkbox size={size as Size} className={className} aria-label="Box preview" tabIndex={-1} />,
    },
    {
      id: "check",
      label: "Check mark",
      parent: "box",
      file: "src/components/Checkbox/Checkbox.tsx",
      source: "custom",
      description: "The tick or dash drawn inside the box when it is checked or indeterminate.",
      preview: ({ size, className }) => <Checkbox size={size as Size} className={className} checked aria-label="Check mark preview" tabIndex={-1} />,
    },
  ],
  controls: [
    { id: "size", label: "Size", part: "box", folder: "Layout", scale: "controlSize" },
    { id: "radius", label: "Roundness", part: "box", folder: "Shape", scale: "controlRadius" },
    { id: "iconSize", label: "Mark size", part: "check", folder: "Icon", scale: "iconSize" },
  ],
  sizes: ["small", "large"],
  defaultSize: "large",
  matrix: { variants: ["primary", "danger"], appearances: ["unchecked", "checked", "indeterminate"] },
  render: ({ size, variant, appearance, className, state }) => (
    <Checkbox
      size={size}
      variant={variant as "primary" | "danger"}
      checked={STATE[appearance as keyof typeof STATE] ?? false}
      label="Email me"
      disabled={state === "disabled"}
      className={className}
      tabIndex={-1}
    />
  ),
  states: ["disabled"],
  outline: {
    field: "[&>div]:outline-2 [&>div]:outline-offset-4 [&>div]:outline-dashed [&>div]:outline-dynamic-stroke-primary-default",
    box: "[&_button]:outline-2 [&_button]:outline-offset-4 [&_button]:outline-dashed [&_button]:outline-dynamic-stroke-primary-default",
    check: "[&_svg]:outline-2 [&_svg]:outline-offset-2 [&_svg]:outline-dashed [&_svg]:outline-dynamic-stroke-primary-default",
  },
  partAt: (target) => (target.closest("svg") ? "check" : target.closest("button") ? "box" : "field"),
};
