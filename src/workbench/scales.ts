/**
 * Token scales the workbench controls snap to. Each step names a token, the CSS variable that holds its value,
 * and the full utility class a component uses for it.
 *
 * Every class is written out in full (no string building) so Tailwind generates it for the live preview and
 * `npm run lint:tokens` can check it.
 */

export interface ScaleStep {
  /** Step name shown in the panel ("lg", "7", "label-strong-small"). */
  name: string;
  /** CSS variable that holds the value, read at runtime for the px readout. Absent for composite text styles. */
  cssVar?: string;
  /** Utility class the component uses for this step. */
  className: string;
  /**
   * Classes from another token family with the same value, read as this step (Badge large is `h-size-13`, the
   * same 28px as Control XLarge). A size that keeps its value keeps its class; an edited one gets `className`.
   */
  aliases?: string[];
}

export interface Scale {
  id: string;
  /** Figma collection path, for the panel's tooltip. */
  figma: string;
  steps: ScaleStep[];
}

export type ScaleId =
  | "formsHeight"
  | "formsSize"
  | "paddingX"
  | "gap"
  | "controlRadius"
  | "iconSize"
  | "textStyle"
  | "regularTabHeight"
  | "pillTabHeight"
  | "controlHeight"
  | "sizeHeight"
  | "controlSize"
  | "boxSize"
  | "childIconSize";

export const scales: Record<ScaleId, Scale> = {
  formsHeight: {
    id: "formsHeight",
    figma: "Components/Forms",
    steps: [
      { name: "xsmall", cssVar: "--components-forms-xsmall", className: "h-forms-xsmall" },
      { name: "small", cssVar: "--components-forms-small", className: "h-forms-small" },
      { name: "medium", cssVar: "--components-forms-medium", className: "h-forms-medium" },
      { name: "large", cssVar: "--components-forms-large", className: "h-forms-large" },
    ],
  },
  formsSize: {
    id: "formsSize",
    figma: "Components/Forms",
    steps: [
      { name: "xsmall", cssVar: "--components-forms-xsmall", className: "size-forms-xsmall" },
      { name: "small", cssVar: "--components-forms-small", className: "size-forms-small" },
      { name: "medium", cssVar: "--components-forms-medium", className: "size-forms-medium" },
      { name: "large", cssVar: "--components-forms-large", className: "size-forms-large" },
    ],
  },
  paddingX: {
    id: "paddingX",
    figma: "Gap",
    steps: [
      { name: "0", cssVar: "--gap-0", className: "px-gap-0" },
      { name: "1", cssVar: "--gap-1", className: "px-gap-1" },
      { name: "2", cssVar: "--gap-2", className: "px-gap-2" },
      { name: "3", cssVar: "--gap-3", className: "px-gap-3" },
      { name: "4", cssVar: "--gap-4", className: "px-gap-4" },
      { name: "5", cssVar: "--gap-5", className: "px-gap-5" },
      { name: "6", cssVar: "--gap-6", className: "px-gap-6" },
      { name: "7", cssVar: "--gap-7", className: "px-gap-7" },
      { name: "8", cssVar: "--gap-8", className: "px-gap-8" },
      { name: "9", cssVar: "--gap-9", className: "px-gap-9" },
      { name: "10", cssVar: "--gap-10", className: "px-gap-10" },
      { name: "11", cssVar: "--gap-11", className: "px-gap-11" },
      { name: "12", cssVar: "--gap-12", className: "px-gap-12" },
      { name: "13", cssVar: "--gap-13", className: "px-gap-13" },
      { name: "14", cssVar: "--gap-14", className: "px-gap-14" },
    ],
  },
  gap: {
    id: "gap",
    figma: "Gap",
    steps: [
      { name: "0", cssVar: "--gap-0", className: "gap-gap-0" },
      { name: "1", cssVar: "--gap-1", className: "gap-gap-1" },
      { name: "2", cssVar: "--gap-2", className: "gap-gap-2" },
      { name: "3", cssVar: "--gap-3", className: "gap-gap-3" },
      { name: "4", cssVar: "--gap-4", className: "gap-gap-4" },
      { name: "5", cssVar: "--gap-5", className: "gap-gap-5" },
      { name: "6", cssVar: "--gap-6", className: "gap-gap-6" },
      { name: "7", cssVar: "--gap-7", className: "gap-gap-7" },
      { name: "8", cssVar: "--gap-8", className: "gap-gap-8" },
      { name: "9", cssVar: "--gap-9", className: "gap-gap-9" },
    ],
  },
  controlRadius: {
    id: "controlRadius",
    figma: "Corner Radius/Control",
    steps: [
      { name: "none", cssVar: "--corner-radius-control-none", className: "rounded-control-none" },
      { name: "sm", cssVar: "--corner-radius-control-sm", className: "rounded-control-sm" },
      { name: "md", cssVar: "--corner-radius-control-md", className: "rounded-control-md" },
      { name: "lg", cssVar: "--corner-radius-control-lg", className: "rounded-control-lg" },
      { name: "xl", cssVar: "--corner-radius-control-xl", className: "rounded-control-xl" },
      { name: "full", cssVar: "--corner-radius-control-full", className: "rounded-control-full" },
    ],
  },
  iconSize: {
    id: "iconSize",
    figma: "Size",
    steps: [
      { name: "7", cssVar: "--size-7", className: "[&_svg]:size-size-7" },
      { name: "8", cssVar: "--size-8", className: "[&_svg]:size-size-8" },
      { name: "9", cssVar: "--size-9", className: "[&_svg]:size-size-9" },
      { name: "10", cssVar: "--size-10", className: "[&_svg]:size-size-10" },
      { name: "11", cssVar: "--size-11", className: "[&_svg]:size-size-11" },
      { name: "12", cssVar: "--size-12", className: "[&_svg]:size-size-12" },
      { name: "13", cssVar: "--size-13", className: "[&_svg]:size-size-13" },
    ],
  },
  // Tabs: Regular and Pill tabs have different heights at the same size, so each height is scoped to its variant.
  regularTabHeight: {
    id: "regularTabHeight",
    figma: "Size",
    steps: [
      { name: "12", cssVar: "--size-12", className: "data-[variant=regular]:h-size-12" },
      { name: "13", cssVar: "--size-13", className: "data-[variant=regular]:h-size-13" },
      { name: "14", cssVar: "--size-14", className: "data-[variant=regular]:h-size-14" },
      { name: "15", cssVar: "--size-15", className: "data-[variant=regular]:h-size-15" },
      { name: "16", cssVar: "--size-16", className: "data-[variant=regular]:h-size-16" },
      { name: "17", cssVar: "--size-17", className: "data-[variant=regular]:h-size-17" },
      { name: "18", cssVar: "--size-18", className: "data-[variant=regular]:h-size-18" },
      { name: "19", cssVar: "--size-19", className: "data-[variant=regular]:h-size-19" },
    ],
  },
  pillTabHeight: {
    id: "pillTabHeight",
    figma: "Size",
    steps: [
      { name: "12", cssVar: "--size-12", className: "data-[variant=pill]:h-size-12" },
      { name: "13", cssVar: "--size-13", className: "data-[variant=pill]:h-size-13" },
      { name: "14", cssVar: "--size-14", className: "data-[variant=pill]:h-size-14" },
      { name: "15", cssVar: "--size-15", className: "data-[variant=pill]:h-size-15" },
      { name: "16", cssVar: "--size-16", className: "data-[variant=pill]:h-size-16" },
      { name: "17", cssVar: "--size-17", className: "data-[variant=pill]:h-size-17" },
      { name: "18", cssVar: "--size-18", className: "data-[variant=pill]:h-size-18" },
      { name: "19", cssVar: "--size-19", className: "data-[variant=pill]:h-size-19" },
    ],
  },
  // Component heights on the Control scale (Badge). Badge large is written h-size-13 (28px), read as xlarge.
  controlHeight: {
    id: "controlHeight",
    figma: "Components/Control",
    steps: [
      { name: "xsmall", cssVar: "--components-control-xsmall", className: "h-control-xsmall" },
      { name: "small", cssVar: "--components-control-small", className: "h-control-small" },
      { name: "medium", cssVar: "--components-control-medium", className: "h-control-medium" },
      { name: "large", cssVar: "--components-control-large", className: "h-control-large" },
      { name: "xlarge", cssVar: "--components-control-xlarge", className: "h-control-xlarge", aliases: ["h-size-13"] },
      { name: "xxlarge", cssVar: "--components-control-xxlarge", className: "h-control-xxlarge" },
    ],
  },
  // Heights on the Size scale (Tag).
  sizeHeight: {
    id: "sizeHeight",
    figma: "Size",
    steps: [
      { name: "9", cssVar: "--size-9", className: "h-size-9" },
      { name: "10", cssVar: "--size-10", className: "h-size-10" },
      { name: "11", cssVar: "--size-11", className: "h-size-11" },
      { name: "12", cssVar: "--size-12", className: "h-size-12" },
      { name: "13", cssVar: "--size-13", className: "h-size-13" },
      { name: "14", cssVar: "--size-14", className: "h-size-14" },
      { name: "15", cssVar: "--size-15", className: "h-size-15" },
      { name: "16", cssVar: "--size-16", className: "h-size-16" },
      { name: "17", cssVar: "--size-17", className: "h-size-17" },
      { name: "18", cssVar: "--size-18", className: "h-size-18" },
      { name: "19", cssVar: "--size-19", className: "h-size-19" },
      { name: "20", cssVar: "--size-20", className: "h-size-20" },
      { name: "21", cssVar: "--size-21", className: "h-size-21" },
      { name: "22", cssVar: "--size-22", className: "h-size-22" },
      { name: "23", cssVar: "--size-23", className: "h-size-23" },
      { name: "24", cssVar: "--size-24", className: "h-size-24" },
    ],
  },
  // Square controls on the Control scale (Checkbox box, RadioButton circle).
  controlSize: {
    id: "controlSize",
    figma: "Components/Control",
    steps: [
      { name: "xsmall", cssVar: "--components-control-xsmall", className: "size-control-xsmall" },
      { name: "small", cssVar: "--components-control-small", className: "size-control-small" },
      { name: "medium", cssVar: "--components-control-medium", className: "size-control-medium" },
      { name: "large", cssVar: "--components-control-large", className: "size-control-large" },
      { name: "xlarge", cssVar: "--components-control-xlarge", className: "size-control-xlarge" },
      { name: "xxlarge", cssVar: "--components-control-xxlarge", className: "size-control-xxlarge" },
    ],
  },
  // Square boxes on the Size scale (Avatar).
  boxSize: {
    id: "boxSize",
    figma: "Size",
    steps: [
      { name: "9", cssVar: "--size-9", className: "size-size-9" },
      { name: "10", cssVar: "--size-10", className: "size-size-10" },
      { name: "11", cssVar: "--size-11", className: "size-size-11" },
      { name: "12", cssVar: "--size-12", className: "size-size-12" },
      { name: "13", cssVar: "--size-13", className: "size-size-13" },
      { name: "14", cssVar: "--size-14", className: "size-size-14" },
      { name: "15", cssVar: "--size-15", className: "size-size-15" },
      { name: "16", cssVar: "--size-16", className: "size-size-16" },
      { name: "17", cssVar: "--size-17", className: "size-size-17" },
      { name: "18", cssVar: "--size-18", className: "size-size-18" },
      { name: "19", cssVar: "--size-19", className: "size-size-19" },
      { name: "20", cssVar: "--size-20", className: "size-size-20" },
      { name: "21", cssVar: "--size-21", className: "size-size-21" },
      { name: "22", cssVar: "--size-22", className: "size-size-22" },
      { name: "23", cssVar: "--size-23", className: "size-size-23" },
      { name: "24", cssVar: "--size-24", className: "size-size-24" },
    ],
  },
  // Icons that are direct children (Avatar's fallback icon: [&>svg]).
  childIconSize: {
    id: "childIconSize",
    figma: "Size",
    steps: [
      { name: "5", cssVar: "--size-5", className: "[&>svg]:size-size-5" },
      { name: "6", cssVar: "--size-6", className: "[&>svg]:size-size-6" },
      { name: "7", cssVar: "--size-7", className: "[&>svg]:size-size-7" },
      { name: "8", cssVar: "--size-8", className: "[&>svg]:size-size-8" },
      { name: "9", cssVar: "--size-9", className: "[&>svg]:size-size-9" },
      { name: "10", cssVar: "--size-10", className: "[&>svg]:size-size-10" },
      { name: "11", cssVar: "--size-11", className: "[&>svg]:size-size-11" },
      { name: "12", cssVar: "--size-12", className: "[&>svg]:size-size-12" },
      { name: "13", cssVar: "--size-13", className: "[&>svg]:size-size-13" },
      { name: "14", cssVar: "--size-14", className: "[&>svg]:size-size-14" },
      { name: "15", cssVar: "--size-15", className: "[&>svg]:size-size-15" },
      { name: "16", cssVar: "--size-16", className: "[&>svg]:size-size-16" },
    ],
  },
  textStyle: {
    id: "textStyle",
    figma: "Text styles",
    steps: [
      { name: "caption-strong-small", className: "type-caption-strong-small" },
      { name: "caption-strong-medium", className: "type-caption-strong-medium" },
      { name: "label-small", className: "type-label-small" },
      { name: "label-medium", className: "type-label-medium" },
      { name: "label-large", className: "type-label-large" },
      { name: "label-strong-small", className: "type-label-strong-small" },
      { name: "label-strong-medium", className: "type-label-strong-medium" },
      { name: "label-strong-large", className: "type-label-strong-large" },
      { name: "subtitle-small", className: "type-subtitle-small" },
      { name: "subtitle-medium", className: "type-subtitle-medium" },
      { name: "subtitle-large", className: "type-subtitle-large" },
      { name: "body-strong-small", className: "type-body-strong-small" },
      { name: "body-strong-medium", className: "type-body-strong-medium" },
    ],
  },
};

export function stepIndex(scale: Pick<Scale, "steps">, name: string) {
  return Math.max(0, scale.steps.findIndex((s) => s.name === name));
}

export function stepClass(scaleId: ScaleId, name: string) {
  const scale = scales[scaleId];
  return scale.steps[stepIndex(scale, name)].className;
}
