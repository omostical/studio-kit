import { Plus } from "@/icons";
import { IconButton } from "./IconButton";
import { controlColors, type ControlAppearance, type ControlVariant } from "../_shared/controlColors";
import type { ComponentMeta } from "@/workbench/types";

type Size = "xsmall" | "small" | "medium" | "large";

/** Workbench metadata for IconButton. Current values come from the `size` map in IconButton.tsx. */
export const iconButtonMeta: ComponentMeta<Size> = {
  id: "iconbutton",
  name: "IconButton",
  file: "src/components/IconButton/IconButton.tsx",
  figma: "StudioKIT 2.0 › Icon Button (557:13737)",
  description: "A square button for a well-known action (close, edit, more). Needs an aria-label.",
  parts: [
    {
      id: "container",
      label: "Container",
      file: "src/components/IconButton/IconButton.tsx",
      source: "custom",
      description: "The square box: width = height, corner radius. Colours come from _shared/controlColors.ts, as Button.",
      preview: ({ size, className }) => <IconButton size={size as Size} className={className} aria-label="Add" icon={<span />} variant="secondary" appearance="border" />,
    },
    {
      id: "icon",
      label: "Icon",
      parent: "container",
      file: "src/components/IconButton/IconButton.tsx",
      source: "custom",
      description: "The icon, from @/icons (Nucleo UI).",
      preview: ({ classes }) => (
        <span className={`flex text-static-text-strong ${classes.iconSize}`}>
          <Plus aria-hidden />
        </span>
      ),
    },
  ],
  controls: [
    { id: "size", label: "Size", part: "container", folder: "Layout", scale: "formsSize" },
    { id: "radius", label: "Roundness", part: "container", folder: "Shape", scale: "controlRadius" },
    { id: "iconSize", label: "Icon size", part: "icon", folder: "Icon", scale: "iconSize" },
  ],
  sizes: ["xsmall", "small", "medium", "large"],
  defaultSize: "medium",
  matrix: {
    variants: ["primary", "secondary", "danger", "success", "inverse"],
    appearances: ["filled", "border", "ghost"],
  },
  render: ({ size, variant, appearance, className, state }) => (
    <IconButton
      size={size}
      variant={variant as ControlVariant}
      appearance={appearance as ControlAppearance}
      className={className}
      icon={<Plus />}
      aria-label="Add"
      disabled={state === "disabled"}
      tabIndex={-1}
    />
  ),
  states: ["disabled"],
  outline: {
    container: "[&_button]:outline-2 [&_button]:outline-offset-4 [&_button]:outline-dashed [&_button]:outline-dynamic-stroke-primary-default",
    icon: "[&_svg]:outline-2 [&_svg]:outline-offset-2 [&_svg]:outline-dashed [&_svg]:outline-dynamic-stroke-primary-default",
  },
  colorClasses: (variant, appearance) => controlColors[variant as ControlVariant][appearance as ControlAppearance],
  partAt: (target) => (target.closest("svg") ? "icon" : "container"),
};
