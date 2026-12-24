import * as React from "react";
import { cn } from "@/lib/utils";
import { Avatar, type AvatarSize } from "../Avatar/Avatar";
import { Thumbnail, type ThumbnailSize, type ThumbnailType } from "../Thumbnail/Thumbnail";

/**
 * Entity — Figma: StudioKIT 2.0 › Entity (1699:2520). A person or object in a list, table cell or menu: the small
 * graphic on the left (icon, avatar, thumbnail, flag, payment method or logo) and, when given, its name with one
 * short line of detail.
 *
 * Figma property → prop: Type → type · Size (16·20·24·32px) → size (xsmall · small · medium · large) · Swap Icon →
 * icon · Logo Type → src. The graphic alone is the Figma component; `title` and `description` add the text the
 * catalog describes ("avatar, title and secondary text"), laid out like a list row: 8px to the text, 12px after a
 * 32px graphic; title Label/Small, description Caption/Medium in text/secondary.
 * Icons are 16px up to 24, and 24px at 32. Icon tones as in Figma: strong text/primary, base text/body, subtle
 * text/secondary, danger text/danger. Payment artwork has 4px corners at every size; flags 2px corners and a
 * border/default hairline, so white flags keep their edge.
 */

export type EntityType =
  | "icon-subtle"
  | "icon-base"
  | "icon-strong"
  | "icon-danger"
  | "avatar"
  | "thumbnail"
  | "flag"
  | "payment"
  | "logo";
export type EntitySize = "xsmall" | "small" | "medium" | "large";

const boxSize: Record<EntitySize, string> = {
  xsmall: "size-size-9",
  small: "size-size-11",
  medium: "size-size-12",
  large: "size-size-14",
};
const iconTone: Record<string, string> = {
  "icon-subtle": "text-secondary",
  "icon-base": "text-body",
  "icon-strong": "text-primary",
  "icon-danger": "text-danger",
};
const avatarSize: Partial<Record<EntitySize, AvatarSize>> = { small: "xsmall", medium: "small", large: "medium" };
const thumbnailSize: Record<EntitySize, ThumbnailSize> = { xsmall: "xsmall", small: "small", medium: "medium", large: "large" };

export interface EntityProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /**
   * Figma "Type". `icon-*` shows `icon` in a tone (strong, base, subtle, danger); `avatar` a person from `name`/`src`;
   * `thumbnail` a file or object (`thumbnailType`, `icon`, `src`); `flag`, `payment` and `logo` show the image in `src`.
   */
  type?: EntityType;
  /** Figma "Size": xsmall 16 · small 20 · medium 24 · large 32px (default). Use large beside two lines of text. */
  size?: EntitySize;
  /** Figma "Swap Icon": the icon for `icon-*` types, or a thumbnail's icon. */
  icon?: React.ReactNode;
  /** The person's name for `avatar` (initials and colour when there's no photo). */
  name?: string;
  /** Image: the avatar photo, a thumbnail preview, or the flag, payment or logo artwork. */
  src?: string;
  /** For `type="avatar"`: show the presence dot (Figma Avatar Status). Also say the status in text, or set `statusLabel`. */
  status?: boolean;
  /** What the dot means, for screen readers ("Online"). */
  statusLabel?: string;
  /** For `type="thumbnail"`: the Thumbnail type (`pdf`, `spreadsheet`, `picture`, `icon` …). Default `icon`. */
  thumbnailType?: ThumbnailType;
  /** The name shown beside the graphic ("Ben Thornton", "Visa ending 4242"). */
  title?: React.ReactNode;
  /** One short line under the title: an email, role, size or date. Keep it short; it truncates. */
  description?: React.ReactNode;
  /**
   * Accessible name of the graphic when no `title` is shown ("France", "Visa"). An avatar falls back to `name`.
   * With a title beside it the graphic is decorative.
   */
  alt?: string;
}

/** A person or object: a small graphic, and optionally its name and one line of detail. */
const Entity = React.forwardRef<HTMLSpanElement, EntityProps>(
  ({ type = "icon-strong", size = "large", icon, name, src, status, statusLabel, thumbnailType = "icon", title, description, alt, className, ...props }, ref) => {
    // With a title beside it the graphic is decorative; on its own it takes `alt` (an avatar falls back to `name`).
    const label = title != null ? "" : (alt ?? (type === "avatar" ? name : undefined) ?? "");
    const decorative = label === "";

    let graphic: React.ReactNode;
    if (type.startsWith("icon-")) {
      graphic = (
        <span
          aria-hidden={decorative || undefined}
          role={decorative ? undefined : "img"}
          aria-label={decorative ? undefined : label}
          className={cn(
            "flex shrink-0 items-center justify-center",
            boxSize[size],
            iconTone[type],
            size === "large" ? "[&_svg]:size-size-12" : "[&_svg]:size-size-9"
          )}
        >
          {icon}
        </span>
      );
    } else if (type === "avatar" && size !== "xsmall") {
      graphic = (
        <Avatar size={avatarSize[size]} name={name} src={src} alt={label} status={status} statusLabel={statusLabel} className="shrink-0" />
      );
    } else if (type === "avatar") {
      // Avatar starts at 20px; Figma's 16px avatar is a plain round photo (or the first letter).
      graphic = src ? (
        // eslint-disable-next-line @next/next/no-img-element -- a 16px avatar photo; next/image adds nothing here
        <img src={src} alt={label} className={cn("shrink-0 rounded-control-full border border-default object-cover", boxSize.xsmall)} />
      ) : (
        <Avatar size="xsmall" name={name} alt={label} className="size-size-9 shrink-0" />
      );
    } else if (type === "thumbnail") {
      graphic = (
        <Thumbnail
          type={src ? "image" : thumbnailType}
          size={thumbnailSize[size]}
          src={src}
          icon={icon}
          alt={label || undefined}
          className="shrink-0"
        />
      );
    } else {
      graphic = (
        <span className={cn("flex shrink-0 items-center justify-center", boxSize[size])}>
          {src != null && (
            // eslint-disable-next-line @next/next/no-img-element -- small artwork (flag, card brand, logo)
            <img
              src={src}
              alt={label}
              className={cn(
                "max-h-full w-full",
                type === "logo" && "h-full object-contain",
                type === "payment" && "rounded-control-sm object-cover",
                // token-lint-ignore: Figma flags have 1px corners; no corner-radius token is below 4px (radius-50 is a primitive)
                type === "flag" && "rounded-[2px] border border-default object-cover"
              )}
            />
          )}
        </span>
      );
    }

    if (title == null) {
      return (
        <span ref={ref} className={cn("inline-flex shrink-0", className)} {...props}>
          {graphic}
        </span>
      );
    }
    return (
      <span
        ref={ref}
        className={cn("flex min-w-0 items-center", size === "large" ? "gap-gap-7" : "gap-gap-5", className)}
        {...props}
      >
        {graphic}
        <span className="flex min-w-0 flex-col">
          {/* A link or button as the title keeps its focus ring, which `truncate` would cut off. */}
          <span className="truncate type-label-small text-primary has-focus-visible:overflow-visible">{title}</span>
          {description != null && <span className="truncate type-caption-medium text-secondary">{description}</span>}
        </span>
      </span>
    );
  }
);
Entity.displayName = "Entity";

export { Entity };
