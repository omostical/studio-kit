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
  /** The values in the component's source today, per size. */
  defaults: Record<Size, SizeValues>;
  /** Render one preview instance. `className` carries the edited classes for the current size. */
  render: (props: { size: Size; variant: string; appearance: string; className: string; state?: "disabled" | "loading" }) => React.ReactNode;
  /** Variant × appearance grid for the preview matrix. */
  matrix: { variants: readonly string[]; appearances: readonly string[] };
  /** The colour classes for one variant × appearance; the panel reads the colour tokens out of them. */
  colorClasses?: (variant: string, appearance: string) => string;
  /** Which part a click on the rendered element belongs to. */
  partAt: (target: Element, root: Element) => string;
}
