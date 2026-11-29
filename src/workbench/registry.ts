import { buttonMeta } from "@/components/Button/Button.meta";
import { iconButtonMeta } from "@/components/IconButton/IconButton.meta";
import { inputMeta } from "@/components/Input/Input.meta";
import { tabsMeta } from "@/components/Tabs/Tabs.meta";
import type { ComponentMeta } from "./types";

/** Components the workbench can edit. Adding one = adding its `<Name>.meta.tsx` here. */
export const editable: ComponentMeta[] = [buttonMeta, iconButtonMeta, inputMeta, tabsMeta] as unknown as ComponentMeta[];

/** Every component in the kit, for the sidebar. Ones without metadata show as "Soon". */
export const allComponents = [
  "Accordion",
  "Alert",
  "Avatar",
  "AvatarGroup",
  "Badge",
  "Breadcrumbs",
  "Button",
  "Card",
  "Checkbox",
  "CheckboxGroup",
  "Chip",
  "Divider",
  "DropdownMenu",
  "IconButton",
  "Input",
  "LinkButton",
  "Modal",
  "Notifications",
  "Pagination",
  "Popup",
  "ProgressBar",
  "ProgressStepper",
  "RadioButton",
  "RadioGroup",
  "Search",
  "SegmentedControl",
  "Select",
  "SidePanel",
  "Slider",
  "SplitButton",
  "StatusModal",
  "Switch",
  "SystemAlert",
  "Table",
  "Tabs",
  "Tag",
  "TextArea",
  "Thumbnail",
  "Toast",
  "Tooltip",
  "Typography",
];
