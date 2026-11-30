import { Avatar, type AvatarSize, type AvatarType } from "./Avatar";
import type { ComponentMeta } from "@/workbench/types";

/**
 * Workbench metadata for Avatar. Current values come from the `size` map of avatarVariants in Avatar.tsx. The
 * corner radius of square avatars is picked per size in code (`radius()`), so it isn't editable here yet.
 */
export const avatarMeta: ComponentMeta<AvatarSize> = {
  id: "avatar",
  name: "Avatar",
  file: "src/components/Avatar/Avatar.tsx",
  figma: "StudioKIT 2.0 › Avatar",
  description: "Photo, initials or icon for a person (rounded) or an organisation (square).",
  parts: [
    {
      id: "container",
      label: "Container",
      file: "src/components/Avatar/Avatar.tsx",
      source: "custom",
      description: "The circle or square: its size. Square radius comes from radius() in code.",
      preview: ({ size, className }) => <Avatar size={size as AvatarSize} className={className} alt="" />,
    },
    {
      id: "initials",
      label: "Initials",
      parent: "container",
      file: "src/components/Avatar/Avatar.tsx",
      source: "custom",
      description: "One or two letters from the name, in a Figma text style.",
      preview: ({ classes }) => <span className={`${classes.textStyle} text-static-text-strong`}>AL</span>,
    },
    {
      id: "icon",
      label: "Icon",
      parent: "container",
      file: "src/components/Avatar/Avatar.tsx",
      source: "custom",
      description: "Fallback icon when there is no photo or name: a person (rounded) or a building (square).",
      preview: ({ size, className }) => <Avatar size={size as AvatarSize} variant="icon" className={className} alt="" />,
    },
  ],
  controls: [
    { id: "size", label: "Size", part: "container", folder: "Layout", scale: "boxSize" },
    { id: "textStyle", label: "Text style", part: "initials", folder: "Type", scale: "textStyle" },
    { id: "iconSize", label: "Icon size", part: "icon", folder: "Icon", scale: "childIconSize" },
  ],
  sizes: ["xsmall", "small", "medium", "large", "xlarge", "xxlarge"],
  defaultSize: "medium",
  matrix: { variants: ["initials", "icon"], appearances: ["rounded", "square"] },
  render: ({ size, variant, appearance, className }) => (
    <Avatar
      size={size}
      type={appearance as AvatarType}
      variant={variant as "initials" | "icon"}
      name={appearance === "square" ? "Northwind" : "Ada Lovelace"}
      className={className}
    />
  ),
  states: [],
  outline: {
    container: "[&>span]:outline-2 [&>span]:outline-offset-4 [&>span]:outline-dashed [&>span]:outline-dynamic-stroke-primary-default",
    icon: "[&_svg]:outline-2 [&_svg]:outline-offset-2 [&_svg]:outline-dashed [&_svg]:outline-dynamic-stroke-primary-default",
  },
  partAt: (target) => (target.closest("svg") ? "icon" : "container"),
};
