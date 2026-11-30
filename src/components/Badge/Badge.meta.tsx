import { Circle } from "lucide-react";
import { Badge, badgeVariants, type BadgeStatus } from "./Badge";
import type { ComponentMeta } from "@/workbench/types";

type Size = "small" | "medium" | "large";

/** Workbench metadata for Badge. Current values come from the `size` map in Badge.tsx. */
export const badgeMeta: ComponentMeta<Size> = {
  id: "badge",
  name: "Badge",
  file: "src/components/Badge/Badge.tsx",
  figma: "StudioKIT 2.0 › Status Badge",
  description: "Small read-only label for an item's status. Colours come from the Semantic tokens.",
  parts: [
    {
      id: "container",
      label: "Container",
      file: "src/components/Badge/Badge.tsx",
      source: "custom",
      description: "The pill: height, padding, gap. Shape (round or square) is a prop, not a size.",
      preview: ({ size, className }) => (
        <Badge size={size as Size} className={className}>
          {" "}
        </Badge>
      ),
    },
    {
      id: "label",
      label: "Label",
      parent: "container",
      file: "src/components/Badge/Badge.tsx",
      source: "custom",
      description: "The status text, in a Figma text style.",
      preview: ({ classes }) => <span className={`${classes.textStyle} text-static-text-strong`}>Active</span>,
    },
    {
      id: "icon",
      label: "Icon",
      parent: "container",
      file: "src/components/Badge/Badge.tsx",
      source: "custom",
      description: "Optional leading icon. The status must still read as text.",
      preview: ({ classes }) => (
        <span className={`flex text-static-text-strong ${classes.iconSize}`}>
          <Circle aria-hidden />
        </span>
      ),
    },
  ],
  controls: [
    { id: "height", label: "Height", part: "container", folder: "Layout", scale: "controlHeight" },
    { id: "paddingX", label: "Padding X", part: "container", folder: "Layout", scale: "paddingX" },
    { id: "gap", label: "Gap", part: "container", folder: "Layout", scale: "gap" },
    { id: "textStyle", label: "Text style", part: "label", folder: "Type", scale: "textStyle" },
    { id: "iconSize", label: "Icon size", part: "icon", folder: "Icon", scale: "iconSize" },
  ],
  sizes: ["small", "medium", "large"],
  defaultSize: "medium",
  matrix: { variants: ["positive", "notice", "negative", "info", "neutral"], appearances: ["low", "high"] },
  render: ({ size, variant, appearance, className }) => (
    <Badge size={size} status={variant as BadgeStatus} emphasis={appearance as "low" | "high"} icon={<Circle />} className={className}>
      {variant === "positive" ? "Active" : variant === "notice" ? "Pending" : variant === "negative" ? "Failed" : variant === "info" ? "New" : "Draft"}
    </Badge>
  ),
  states: [],
  outline: {
    container: "[&>span]:outline-2 [&>span]:outline-offset-4 [&>span]:outline-dashed [&>span]:outline-dynamic-stroke-primary-default",
    icon: "[&_svg]:outline-2 [&_svg]:outline-offset-2 [&_svg]:outline-dashed [&_svg]:outline-dynamic-stroke-primary-default",
  },
  colorClasses: (variant, appearance) => badgeVariants({ tone: `${variant}-${appearance}` as `${BadgeStatus}-${"low" | "high"}` }),
  partAt: (target) => (target.closest("svg") ? "icon" : "container"),
};
