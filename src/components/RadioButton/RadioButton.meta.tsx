import { RadioGroup } from "../RadioGroup";
import { RadioButton } from "./RadioButton";
import type { ComponentMeta } from "@/workbench/types";

type Size = "small" | "large";

/**
 * Workbench metadata for RadioButton. Current values come from the `size` map of controlVariants in
 * RadioButton.tsx. The dot inside has its own size map (dotVariants), which the workbench doesn't edit yet.
 */
export const radioButtonMeta: ComponentMeta<Size> = {
  id: "radiobutton",
  name: "RadioButton",
  file: "src/components/RadioButton/RadioButton.tsx",
  figma: "StudioKIT 2.0 › Radio Button",
  description: "One pick-one option, always inside a RadioGroup (Radix Radio Group).",
  parts: [
    {
      id: "option",
      label: "Option",
      file: "src/components/RadioButton/RadioButton.tsx",
      source: "custom",
      description: "Control, label and description in a row.",
      preview: () => <span className="type-label-small text-static-text-strong">Monthly</span>,
    },
    {
      id: "control",
      label: "Control",
      parent: "option",
      file: "src/components/RadioButton/RadioButton.tsx",
      source: "radix",
      description: "The circle (Radix RadioGroup.Item): its size. Colours follow selected and unselected.",
      preview: ({ size, className }) => (
        <RadioGroup aria-label="Control preview" defaultValue="a">
          <RadioButton value="a" size={size as Size} className={className} aria-label="Selected" tabIndex={-1} />
        </RadioGroup>
      ),
    },
    {
      id: "dot",
      label: "Dot",
      parent: "control",
      file: "src/components/RadioButton/RadioButton.tsx",
      source: "radix",
      description: "The filled dot when selected (Radix RadioGroup.Indicator). Sized by dotVariants; not editable here yet.",
      preview: () => <span className="block size-size-6 rounded-control-full bg-dynamic-fill-primary-default" />,
    },
  ],
  controls: [{ id: "size", label: "Size", part: "control", folder: "Layout", scale: "controlSize" }],
  sizes: ["small", "large"],
  defaultSize: "large",
  matrix: { variants: ["primary", "danger"], appearances: ["unselected", "selected"] },
  render: ({ size, variant, appearance, className, state }) => (
    <RadioGroup aria-label="Billing period" defaultValue={appearance === "selected" ? "monthly" : undefined}>
      <RadioButton
        value="monthly"
        size={size}
        variant={variant as "primary" | "danger"}
        label="Monthly"
        disabled={state === "disabled"}
        className={className}
        tabIndex={-1}
      />
    </RadioGroup>
  ),
  states: ["disabled"],
  outline: {
    option: "[&_label]:outline-2 [&_label]:outline-offset-2 [&_label]:outline-dashed [&_label]:outline-dynamic-stroke-primary-default",
    control: "[&_button]:outline-2 [&_button]:outline-offset-4 [&_button]:outline-dashed [&_button]:outline-dynamic-stroke-primary-default",
  },
  partAt: (target) => (target.closest("button") ? "control" : "option"),
};
