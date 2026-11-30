import { LayoutGrid, List, Rows3 } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "./SegmentedControl";
import type { ComponentMeta } from "@/workbench/types";

type Size = "small" | "medium" | "large";

/**
 * Workbench metadata for SegmentedControl. Current values come from the `size` map of trackVariants in
 * SegmentedControl.tsx. The items' radius, text style and padding live in itemVariants (a second map and its
 * compound variants), which the workbench doesn't edit yet.
 */
export const segmentedControlMeta: ComponentMeta<Size> = {
  id: "segmentedcontrol",
  name: "SegmentedControl",
  file: "src/components/SegmentedControl/SegmentedControl.tsx",
  figma: "StudioKIT 2.0 › Segmented Control",
  description: "2–5 options that switch a view (Radix Radio Group). Items' padding and text style aren't editable yet.",
  parts: [
    {
      id: "track",
      label: "Track",
      file: "src/components/SegmentedControl/SegmentedControl.tsx",
      source: "radix",
      description: "The grey track (Radix RadioGroup.Root): height, corner radius and the gap between items.",
      preview: ({ size, className }) => (
        <SegmentedControl size={size as Size} className={className} aria-label="Track preview" defaultValue="a">
          <SegmentedControlItem value="a" tabIndex={-1}>
            {" "}
          </SegmentedControlItem>
        </SegmentedControl>
      ),
    },
    {
      id: "item",
      label: "Item",
      parent: "track",
      file: "src/components/SegmentedControl/SegmentedControl.tsx",
      source: "radix",
      description: "One option (Radix RadioGroup.Item). Its radius, padding and text style come from itemVariants.",
      preview: () => <span className="type-label-strong-small text-static-text-strong">List</span>,
    },
  ],
  controls: [
    { id: "height", label: "Height", part: "track", folder: "Layout", scale: "formsHeight" },
    { id: "gap", label: "Gap", part: "track", folder: "Layout", scale: "gap" },
    { id: "radius", label: "Roundness", part: "track", folder: "Shape", scale: "controlRadius" },
  ],
  sizes: ["small", "medium", "large"],
  defaultSize: "medium",
  matrix: { variants: ["regular"], appearances: ["text", "icon"] },
  render: ({ size, appearance, className, state }) => (
    <SegmentedControl size={size} className={className} aria-label="View" defaultValue="list" disabled={state === "disabled"}>
      {appearance === "icon" ? (
        <>
          <SegmentedControlItem value="list" icon={<List />} aria-label="List view" tabIndex={-1} />
          <SegmentedControlItem value="grid" icon={<LayoutGrid />} aria-label="Grid view" tabIndex={-1} />
          <SegmentedControlItem value="rows" icon={<Rows3 />} aria-label="Compact view" tabIndex={-1} />
        </>
      ) : (
        <>
          <SegmentedControlItem value="list" tabIndex={-1}>
            List
          </SegmentedControlItem>
          <SegmentedControlItem value="grid" tabIndex={-1}>
            Grid
          </SegmentedControlItem>
          <SegmentedControlItem value="rows" tabIndex={-1}>
            Compact
          </SegmentedControlItem>
        </>
      )}
    </SegmentedControl>
  ),
  states: ["disabled"],
  outline: {
    track: "[&>div]:outline-2 [&>div]:outline-offset-4 [&>div]:outline-dashed [&>div]:outline-dynamic-stroke-primary-default",
    item: "[&_button]:outline-2 [&_button]:outline-offset-2 [&_button]:outline-dashed [&_button]:outline-dynamic-stroke-primary-default",
  },
  partAt: (target) => (target.closest("button") ? "item" : "track"),
};
