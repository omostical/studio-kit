import { buttonMeta } from "@/components/Button/Button.meta";
import { iconButtonMeta } from "@/components/IconButton/IconButton.meta";
import { inputMeta } from "@/components/Input/Input.meta";
import { tabsMeta } from "@/components/Tabs/Tabs.meta";
import type { ComponentMeta } from "./types";

/** Components the workbench can edit. Adding one = adding its `<Name>.meta.tsx` here. */
export const editable: ComponentMeta[] = [buttonMeta, iconButtonMeta, inputMeta, tabsMeta] as unknown as ComponentMeta[];

/** Every component in the kit, for the sidebar. Ones without metadata show as "Soon". */
export const allComponents = [
  "Alert",
  "Badge",
  "Button",
  "Card",
  "Checkbox",
  "IconButton",
  "Input",
  "Modal",
  "Select",
  "Switch",
  "Table",
  "Tabs",
  "Tag",
  "Toast",
  "Tooltip",
  "Typography",
];

/** Foundations, listed now and editable once token editing lands (step 4). */
export const foundations = ["Colour", "Radius", "Spacing", "Type", "Elevation", "Motion"];
