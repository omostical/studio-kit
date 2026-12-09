import type * as React from "react";
import type { ScaleId } from "./scales";

/** Where a part comes from: a Radix primitive or Studio Kit's own code. */
export type PartSource = "radix" | "custom";

export interface ComponentPart {
  id: string;
  label: string;
  /** Repo-relative file the part is defined in. */
  file: string;
  source: PartSource;
  /** One line on what the part is. */
  description: string;
  /** Parent part in the breakdown tree; parts without one hang off the component itself. */
  parent?: string;
  /** A look the parent part can take (Slider inputs instead of min/max text): a faded card on a dashed line. */
  look?: boolean;
  /** Live preview of just this part, for its breakdown node. */
  preview: (ctx: PartPreviewContext) => React.ReactNode;
}

export interface PartPreviewContext {
  size: string;
  /** All edited size classes, as passed to the component. */
  className: string;
  /** The edited class for each control, e.g. classes.textStyle = "type-label-strong-small". */
  classes: Record<string, string>;
}

/** One tunable value. In this first version every control edits a class in the component's `cva` size map. */
export interface ComponentControl {
  id: string;
  label: string;
  part: string;
  /** Folder (section) in the panel. */
  folder: string;
  scale: ScaleId;
}

/** Control id → step name, for one size. */
export type SizeValues = Record<string, string>;

export interface ComponentMeta<Size extends string = string> {
  id: string;
  name: string;
  file: string;
  /** Figma component name and node, for reference. */
  figma: string;
  description: string;
  parts: ComponentPart[];
  controls: ComponentControl[];
  sizes: readonly Size[];
  defaultSize: Size;
  /** Render one preview instance. `className` carries the edited classes for the current size. */
  render: (props: { size: Size; variant: string; appearance: string; className: string; state?: "disabled" | "loading" }) => React.ReactNode;
  /** Variant × appearance grid for the preview matrix. */
  matrix: { variants: readonly string[]; appearances: readonly string[] };
  /** The colour classes for one variant × appearance; the panel reads the colour tokens out of them. */
  colorClasses?: (variant: string, appearance: string) => string;
  /** States shown in the grid's last row (default: disabled, loading). */
  states?: ("disabled" | "loading")[];
  /** Classes that outline each selectable part on the large preview. Literal strings so Tailwind generates them. */
  outline?: Record<string, string>;
  /** Which part a click on the rendered element belongs to. `root` is the rendered component's outer element. */
  partAt: (target: Element, root: Element) => string;
}
