import { ArrowRight, Plus } from "lucide-react";
import { Button, type ButtonAppearance, type ButtonVariant } from "./Button";
import { controlColors } from "../_shared/controlColors";
import type { ComponentMeta } from "@/workbench/types";

type Size = "xsmall" | "small" | "medium" | "large";

/**
 * Workbench metadata for Button. The workbench sidebar, controls panel and (later) the breakdown view read this.
 * `defaults` mirrors the `size` map in Button.tsx; keep them in step until Save-to-code writes both.
 */
export const buttonMeta: ComponentMeta<Size> = {
  id: "button",
  name: "Button",
  file: "src/components/Button/Button.tsx",
  figma: "StudioKIT 2.0 › Button (557:14433)",
  description: "Triggers an action. One Primary per section.",
  parts: [
    {
      id: "container",
      label: "Container",
      file: "src/components/Button/Button.tsx",
      source: "custom",
      description: "The button box: height, padding, gap, corner radius.",
    },
    {
      id: "label",
      label: "Label",
      file: "src/components/Button/Button.tsx",
      source: "custom",
      description: "The text, in a Figma text style.",
    },
    {
      id: "icon",
      label: "Icon",
      file: "src/components/Button/Button.tsx",
      source: "custom",
      description: "Prefix and suffix icons (lucide-react).",
    },
  ],
  controls: [
    { id: "height", label: "Height", part: "container", folder: "Layout", scale: "formsHeight" },
    { id: "paddingX", label: "Padding X", part: "container", folder: "Layout", scale: "paddingX" },
    { id: "gap", label: "Gap", part: "container", folder: "Layout", scale: "gap" },
    { id: "radius", label: "Roundness", part: "container", folder: "Shape", scale: "controlRadius" },
    { id: "textStyle", label: "Text style", part: "label", folder: "Type", scale: "textStyle" },
    { id: "iconSize", label: "Icon size", part: "icon", folder: "Icon", scale: "iconSize" },
  ],
  sizes: ["xsmall", "small", "medium", "large"],
  defaultSize: "medium",
  defaults: {
    xsmall: { height: "xsmall", paddingX: "5", gap: "3", radius: "md", textStyle: "caption-strong-medium", iconSize: "9" },
    small: { height: "small", paddingX: "6", gap: "3", radius: "lg", textStyle: "label-strong-small", iconSize: "9" },
    medium: { height: "medium", paddingX: "7", gap: "4", radius: "lg", textStyle: "label-strong-small", iconSize: "11" },
    large: { height: "large", paddingX: "9", gap: "4", radius: "xl", textStyle: "label-strong-medium", iconSize: "11" },
  },
  matrix: {
    variants: ["primary", "secondary", "danger", "success", "inverse"],
    appearances: ["filled", "border", "ghost"],
  },
  render: ({ size, variant, appearance, className, state }) => (
    <Button
      size={size}
      variant={variant as ButtonVariant}
      appearance={appearance as ButtonAppearance}
      className={className}
      prefixIcon={<Plus aria-hidden />}
      suffixIcon={<ArrowRight aria-hidden />}
      disabled={state === "disabled"}
      loading={state === "loading"}
      tabIndex={-1}
    >
      Button
    </Button>
  ),
  colorClasses: (variant, appearance) => controlColors[variant as ButtonVariant][appearance as ButtonAppearance],
  partAt: (target, root) => {
    if (target.closest("svg")) return "icon";
    if (target !== root && target.closest("span")) return "label";
    return "container";
  },
};
