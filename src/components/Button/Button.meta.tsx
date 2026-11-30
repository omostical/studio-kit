import { ArrowRight, Plus } from "@/icons";
import { Button, type ButtonAppearance, type ButtonVariant } from "./Button";
import { controlColors } from "../_shared/controlColors";
import type { ComponentMeta } from "@/workbench/types";

type Size = "xsmall" | "small" | "medium" | "large";

/**
 * Workbench metadata for Button. The workbench sidebar, controls panel and breakdown view read this.
 * The current values come from Button.tsx itself (the workbench reads the `size` map from the source).
 */
export const buttonMeta: ComponentMeta<Size> = {
  id: "button",
  name: "Button",
  file: "src/components/Button/Button.tsx",
  figma: "StudioKIT 2.0 › Button (557:14433)",
  description: "Triggers an action. One Primary per section.",
  parts: [
    {
      id: "slot",
      label: "Slot",
      file: "@radix-ui/react-slot",
      source: "radix",
      description: "With asChild, Button's styles go onto its child (e.g. a Next.js Link) instead of a <button>.",
      preview: ({ size, className }) => (
        <Button asChild size={size as Size} className={className}>
          <a href="#">Link</a>
        </Button>
      ),
    },
    {
      id: "container",
      label: "Container",
      file: "src/components/Button/Button.tsx",
      source: "custom",
      description: "The button box: height, padding, gap, corner radius. Colours come from _shared/controlColors.ts.",
      preview: ({ size, className }) => (
        <Button size={size as Size} className={className}>
          <span className="invisible">Button</span>
        </Button>
      ),
    },
    {
      id: "label",
      label: "Label",
      parent: "container",
      file: "src/components/Button/Button.tsx",
      source: "custom",
      description: "The text, in a Figma text style.",
      preview: ({ classes }) => <span className={`${classes.textStyle} text-static-text-strong`}>Button</span>,
    },
    {
      id: "icon",
      label: "Icon",
      parent: "container",
      file: "src/components/Button/Button.tsx",
      source: "custom",
      description: "Prefix and suffix icons, from @/icons (Nucleo UI).",
      preview: ({ classes }) => (
        <span className={`flex gap-gap-3 text-static-text-strong ${classes.iconSize}`}>
          <Plus aria-hidden />
          <ArrowRight aria-hidden />
        </span>
      ),
    },
    {
      id: "spinner",
      label: "Spinner",
      parent: "container",
      file: "src/components/Button/Button.tsx",
      source: "custom",
      description: "Replaces the prefix icon while loading; the button is blocked and aria-busy.",
      preview: ({ size, className }) => (
        <Button size={size as Size} className={className} loading>
          Saving
        </Button>
      ),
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
  outline: {
    container: "[&_button]:outline-2 [&_button]:outline-offset-4 [&_button]:outline-dashed [&_button]:outline-dynamic-stroke-primary-default",
    label: "[&_button>span]:outline-2 [&_button>span]:outline-offset-2 [&_button>span]:outline-dashed [&_button>span]:outline-dynamic-stroke-primary-default",
    icon: "[&_button_svg]:outline-2 [&_button_svg]:outline-offset-2 [&_button_svg]:outline-dashed [&_button_svg]:outline-dynamic-stroke-primary-default",
  },
  colorClasses: (variant, appearance) => controlColors[variant as ButtonVariant][appearance as ButtonAppearance],
  partAt: (target, root) => {
    if (target.closest("svg")) return "icon";
    if (target !== root && target.closest("span")) return "label";
    return "container";
  },
};
