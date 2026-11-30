import { avatarMeta } from "@/components/Avatar/Avatar.meta";
import { badgeMeta } from "@/components/Badge/Badge.meta";
import { buttonMeta } from "@/components/Button/Button.meta";
import { checkboxMeta } from "@/components/Checkbox/Checkbox.meta";
import { iconButtonMeta } from "@/components/IconButton/IconButton.meta";
import { inputMeta } from "@/components/Input/Input.meta";
import { radioButtonMeta } from "@/components/RadioButton/RadioButton.meta";
import { segmentedControlMeta } from "@/components/SegmentedControl/SegmentedControl.meta";
import { tabsMeta } from "@/components/Tabs/Tabs.meta";
import { tagMeta } from "@/components/Tag/Tag.meta";
import type { ComponentMeta } from "./types";

/** Components the workbench can edit. Adding one = adding its `<Name>.meta.tsx` here. */
export const editable: ComponentMeta[] = [
  buttonMeta,
  iconButtonMeta,
  inputMeta,
  tabsMeta,
  badgeMeta,
  tagMeta,
  checkboxMeta,
  radioButtonMeta,
  segmentedControlMeta,
  avatarMeta,
] as unknown as ComponentMeta[];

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
