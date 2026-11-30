import { Hash } from "lucide-react";
import { Tag } from "./Tag";
import { tagColorClasses, type TagColor } from "./tagColors";
import type { ComponentMeta } from "@/workbench/types";

type Size = "small" | "medium" | "large";

/** Workbench metadata for Tag. Current values come from the `size` map in Tag.tsx; colours from tagColors.ts. */
export const tagMeta: ComponentMeta<Size> = {
  id: "tag",
  name: "Tag",
  file: "src/components/Tag/Tag.tsx",
  figma: "StudioKIT 2.0 › Tag (831:14706)",
  description: "Read-only label for categories and metadata. Colours mean categories, never status.",
  parts: [
    {
      id: "container",
      label: "Container",
      file: "src/components/Tag/Tag.tsx",
      source: "custom",
      description: "The tag: height, padding, gap. Rounded (pill) is a prop, not a size. Colours come from tagColors.ts.",
      preview: ({ size, className }) => (
        <Tag size={size as Size} className={className}>
          {" "}
        </Tag>
      ),
    },
    {
      id: "label",
      label: "Label",
      parent: "container",
      file: "src/components/Tag/Tag.tsx",
      source: "custom",
      description: "The category text, in a Figma text style.",
      preview: ({ classes }) => <span className={`${classes.textStyle} text-static-text-strong`}>Design</span>,
    },
    {
      id: "icon",
      label: "Icon",
      parent: "container",
      file: "src/components/Tag/Tag.tsx",
      source: "custom",
      description: "Optional leading icon (Figma Swap Icon).",
      preview: ({ classes }) => (
        <span className={`flex text-static-text-strong ${classes.iconSize}`}>
          <Hash aria-hidden />
        </span>
      ),
    },
  ],
  controls: [
    { id: "height", label: "Height", part: "container", folder: "Layout", scale: "sizeHeight" },
    { id: "paddingX", label: "Padding X", part: "container", folder: "Layout", scale: "paddingX" },
    { id: "gap", label: "Gap", part: "container", folder: "Layout", scale: "gap" },
    { id: "textStyle", label: "Text style", part: "label", folder: "Type", scale: "textStyle" },
    { id: "iconSize", label: "Icon size", part: "icon", folder: "Icon", scale: "iconSize" },
  ],
  sizes: ["small", "medium", "large"],
  defaultSize: "medium",
  matrix: { variants: ["brand", "green", "yellow", "red", "violet"], appearances: ["filled", "border"] },
  render: ({ size, variant, appearance, className }) => (
    <Tag size={size} color={variant as TagColor} emphasis={appearance as "filled" | "border"} icon={<Hash />} className={className}>
      Design
    </Tag>
  ),
  states: [],
  outline: {
    container: "[&>span]:outline-2 [&>span]:outline-offset-4 [&>span]:outline-dashed [&>span]:outline-dynamic-stroke-primary-default",
    icon: "[&_svg]:outline-2 [&_svg]:outline-offset-2 [&_svg]:outline-dashed [&_svg]:outline-dynamic-stroke-primary-default",
  },
  colorClasses: (variant, appearance) => tagColorClasses[variant as TagColor][appearance as "filled" | "border"],
  partAt: (target) => (target.closest("svg") ? "icon" : "container"),
};
