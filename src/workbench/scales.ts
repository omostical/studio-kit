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
  | "pillTabHeight";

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
