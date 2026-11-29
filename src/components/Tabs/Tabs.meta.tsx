import { Tabs, TabsList, TabsTrigger } from "./Tabs";
import type { ComponentMeta } from "@/workbench/types";

type Size = "small" | "large";
type Variant = "regular" | "pill";

function Preview({
  size,
  variant,
  fullWidth = false,
  className,
  disabled,
  labels = ["Overview", "Activity", "Settings"],
}: {
  size: Size;
  variant: Variant;
  fullWidth?: boolean;
  className: string;
  disabled?: boolean;
  labels?: string[];
}) {
  return (
    <Tabs size={size} variant={variant} fullWidth={fullWidth} defaultValue={labels[0]} className={fullWidth ? "w-80" : undefined}>
      <TabsList>
        {labels.map((l) => (
          <TabsTrigger key={l} value={l} className={className} disabled={disabled} tabIndex={-1}>
            {l}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

/**
 * Workbench metadata for Tabs. The size map is `tabsTriggerVariants` in Tabs.tsx: text style, icon gap, and a
 * height per variant (Regular and Pill tabs differ in height at the same size). The canvas matrix is
 * Variant × Full width, with a disabled row.
 */
export const tabsMeta: ComponentMeta<Size> = {
  id: "tabs",
  name: "Tabs",
  file: "src/components/Tabs/Tabs.tsx",
  figma: "StudioKIT 2.0 › Tabs (2014:13749)",
  description: "Switches between sections of content on one page. The selected underline or fill slides between tabs.",
  parts: [
    {
      id: "list",
      label: "List",
      file: "@radix-ui/react-tabs",
      source: "radix",
      description: "The tablist (Radix): arrow keys move between tabs. Gap between tabs and the Regular divider are set per variant in TabsList.",
      preview: ({ size, className }) => <Preview size={size as Size} variant="regular" className={className} labels={["One", "Two"]} />,
    },
    {
      id: "trigger",
      label: "Trigger",
      parent: "list",
      file: "src/components/Tabs/Tabs.tsx",
      source: "radix",
      description: "One tab (Radix Trigger): height per variant, gap between icon and label, text style. Colours are in tabsTriggerVariants.",
      preview: ({ size, className }) => <Preview size={size as Size} variant="pill" className={className} labels={["Tab"]} />,
    },
    {
      id: "indicator",
      label: "Indicator",
      parent: "list",
      file: "src/components/Tabs/Tabs.tsx",
      source: "custom",
      description:
        "The selected underline (Regular) or fill (Pill). It measures the selected tab and slides to it in 200 ms (none with reduced motion). Its motion isn't editable yet: there are no motion tokens.",
      preview: () => (
        <span className="flex items-center gap-gap-7">
          <span className="block h-0 w-size-16 border-b-2 border-dynamic-stroke-secondary-strong-default" />
          <span className="block h-size-14 w-size-18 rounded-control-full bg-dynamic-fill-primary-alpha-strong-default" />
        </span>
      ),
    },
  ],
  controls: [
    { id: "regularHeight", label: "Tab height", part: "trigger", folder: "Layout", scale: "regularTabHeight" },
    { id: "pillHeight", label: "Pill height", part: "trigger", folder: "Layout", scale: "pillTabHeight" },
    { id: "gap", label: "Icon gap", part: "trigger", folder: "Layout", scale: "gap" },
    { id: "textStyle", label: "Text style", part: "trigger", folder: "Type", scale: "textStyle" },
  ],
  sizes: ["small", "large"],
  defaultSize: "large",
  matrix: { variants: ["regular", "pill"], appearances: ["hug", "full width"] },
  render: ({ size, variant, appearance, className, state }) => (
    <Preview size={size} variant={variant as Variant} fullWidth={appearance === "full width"} className={className} disabled={state === "disabled"} />
  ),
  states: ["disabled"],
  outline: {
    list:
      "[&_[role=tablist]]:outline-2 [&_[role=tablist]]:outline-offset-2 [&_[role=tablist]]:outline-dashed [&_[role=tablist]]:outline-dynamic-stroke-primary-default",
    trigger:
      "[&_[role=tab]]:outline-2 [&_[role=tab]]:outline-offset-2 [&_[role=tab]]:outline-dashed [&_[role=tab]]:outline-dynamic-stroke-primary-default",
    indicator:
      "[&_[data-part=indicator]]:outline-2 [&_[data-part=indicator]]:outline-offset-2 [&_[data-part=indicator]]:outline-dashed [&_[data-part=indicator]]:outline-dynamic-stroke-primary-default",
  },
  partAt: (target) => (target.closest('[role="tab"]') ? "trigger" : "list"),
};
