"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { Building2, User } from "@/icons";
import { cn } from "@/lib/utils";

/**
 * Avatar — Figma: StudioKIT 2.0 › Avatar (7807:149649). Description: docs/figma-descriptions/avatar.md
 *
 * A picture, initials or icon that represents a person or organisation.
 * Figma property → prop:  Variant → variant · Type → type · Size → size · Selected → selected ·
 * Status (show/hide) → status · Initials (text) → initials.
 * Sizes: xsmall 20 · small 24 · medium 32 · large 40 · xlarge 48 · xxlarge 80 (Size/11…22).
 * Rounded: Corner Radius/Control/full. Square: Control/sm (xsmall), md (small), lg (medium and up).
 * Initials: about 40% of the avatar (Caption/Strong/Small 10 at 20 and 24, Caption/Strong/Medium 12 at 32,
 * Label/Strong/Medium 16 at 40, Label/Strong/Large 18 at 48, Subtitle/Large 32 at 80), weight 500, never bolder;
 * xsmall shows one letter. Each person gets their own soft colour: a category colour picked from the name
 * (bg/category/<hue>-subtle + text/category/<hue>-on-subtle), the same name always the same colour.
 * Photo and initials: a 1px inside hairline in border/default so pale photos and tints keep their edge.
 * Icon: bg/surface-hover + text/body. Selected: the Focus/Base effect. Status dot: bg/status/success, ringed in
 * bg/surface-overlay.
 * Orb (an AI assistant or bot): a bg/category/brand-subtle ball with four blurred bg/category/brand-strong
 * blobs that turn slowly (still under prefers-reduced-motion) and a bg/field glare. Figma adds two
 * texture images on top; code leaves them out, so the orb needs no image files.
 */
export type AvatarVariant = "image" | "initials" | "icon" | "orb";
export type AvatarType = "rounded" | "square";
export type AvatarSize = "xsmall" | "small" | "medium" | "large" | "xlarge" | "xxlarge";

const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center select-none [&>svg]:shrink-0",
  {
    variants: {
      size: {
        xsmall: "size-size-11 type-caption-strong-small [&>svg]:size-size-7",
        small: "size-size-12 type-caption-strong-small [&>svg]:size-size-8",
        medium: "size-size-14 type-caption-strong-medium [&>svg]:size-size-9",
        large: "size-size-16 type-label-strong-medium [&>svg]:size-size-11",
        xlarge: "size-size-18 type-label-strong-large [&>svg]:size-size-12",
        xxlarge: "size-size-22 type-subtitle-large [&>svg]:size-size-16",
      },
      type: { rounded: "", square: "" },
      variant: {
        image: "bg-surface-hover",
        initials: "",
        icon: "bg-surface-hover text-body",
        orb: "overflow-hidden bg-category-brand-subtle",
      },
      selected: { true: "shadow-focus-base", false: "" },
    },
    defaultVariants: { size: "medium", type: "rounded", variant: "icon", selected: false },
  }
);

/** Hues for initials: soft category colours. Red, yellow and lime are left out (they read as status). */
const initialsColors = [
  "bg-category-blue-subtle text-category-blue-on-subtle",
  "bg-category-cyan-subtle text-category-cyan-on-subtle",
  "bg-category-green-subtle text-category-green-on-subtle",
  "bg-category-indigo-subtle text-category-indigo-on-subtle",
  "bg-category-orange-subtle text-category-orange-on-subtle",
  "bg-category-pink-subtle text-category-pink-on-subtle",
  "bg-category-purple-subtle text-category-purple-on-subtle",
  "bg-category-teal-subtle text-category-teal-on-subtle",
  "bg-category-violet-subtle text-category-violet-on-subtle",
] as const;

/** The same name always gets the same colour. */
function initialsColor(seed: string) {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return initialsColors[h % initialsColors.length];
}

/** The avatar's corner radius; the photo repeats it so it clips to the same shape. */
function radius(type: AvatarType, size: AvatarSize) {
  if (type === "rounded") return "rounded-control-full";
  return size === "xsmall" ? "rounded-control-sm" : size === "small" ? "rounded-control-md" : "rounded-control-lg";
}

// Outer box = dot + ring on both sides (Figma dot sizes: 6 · 6 · 8 · 10 · 12 · 16px, Size/4…9).
const statusDot: Record<AvatarSize, string> = {
  xsmall: "size-size-5 border",
  small: "size-size-5 border",
  medium: "size-size-6 border",
  large: "size-size-7 border",
  xlarge: "size-size-9 border-2",
  xxlarge: "size-size-11 border-2 bottom-gap-2 right-gap-2",
};

/** Pixel size per Avatar size, for the orb's blur (filters take lengths, and the blur scales with the avatar). */
const sizePx: Record<AvatarSize, number> = { xsmall: 20, small: 24, medium: 32, large: 40, xlarge: 48, xxlarge: 80 };

/** Figma Avatar Variant=Orb: a glossy ball, brand blobs turning around a light glow, with a glare and a rim. */
function Orb({ size }: { size: AvatarSize }) {
  const px = sizePx[size];
  const blob = "absolute rounded-control-full bg-category-brand-strong";
  const blur = (f: number) => ({ filter: `blur(${Math.max(1, Math.round(px * f))}px)` });
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Blobs hug the top and right edges and leave a light area low on the left, as in Figma; one turn every 12s. */}
      <span className="absolute inset-0 motion-safe:animate-spin" style={{ animationDuration: "12s" }}>
        <span className={cn(blob, "-right-1/4 -top-1/4 size-full")} style={blur(0.12)} />
        <span className={cn(blob, "-bottom-1/2 -right-1/4 size-full opacity-80")} style={blur(0.12)} />
        <span className={cn(blob, "-left-1/2 -top-1/2 size-full opacity-60")} style={blur(0.14)} />
      </span>
      {/* Glow low on the left, and a small glare at the top. */}
      <span className="absolute bottom-1/4 left-gap-0 size-1/2 rounded-control-full bg-field opacity-70" style={blur(0.1)} />
      <span className="absolute left-1/4 top-gap-0 h-1/4 w-1/2 rounded-control-full bg-field opacity-40" style={blur(0.05)} />
      {/* Rim. */}
      <span className="absolute inset-0 rounded-control-full border border-bg-category-brand-strong opacity-50" />
    </span>
  );
}

/** First letter of the first and last word: "Ada Lovelace" → "AL", "ada" → "A". */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export interface AvatarProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /**
   * What the avatar shows (Figma "Variant"). Leave it out to pick automatically: the photo when `src` is set
   * (falling back if it fails to load), initials when `name` or `initials` is set, the icon otherwise. Set `orb`
   * for an AI assistant or bot (give it a `name`, e.g. "Studio assistant").
   */
  variant?: AvatarVariant;
  /** Figma "Type": `rounded` (circle) for people, `square` for organisations, teams and workspaces. */
  type?: AvatarType;
  /** Figma "Size": xsmall 20 · small 24 · medium 32 (default) · large 40 · xlarge 48 · xxlarge 80. */
  size?: AvatarSize;
  /** Figma "Selected": draws the selection ring (the Focus/Base effect). */
  selected?: boolean;
  /** Photo URL. */
  src?: string;
  /** The person's or organisation's name. Used for the initials and as the accessible name. */
  name?: string;
  /** Figma "Initials": overrides the initials taken from `name` (one or two characters). */
  initials?: string;
  /**
   * Accessible name. Defaults to `name`. Pass `alt=""` when the name is shown next to the avatar: it is then
   * decorative and hidden from screen readers.
   */
  alt?: string;
  /** Figma "Status": shows the presence dot. The dot is never the only signal: `statusLabel` is read out too. */
  status?: boolean;
  /** Text for the presence dot, read by screen readers (default "Online"). Also show it in text or a tooltip. */
  statusLabel?: string;
  /** Icon for the `icon` variant. Defaults to a person (rounded) or a building (square). */
  icon?: React.ReactNode;
}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      className,
      variant,
      type = "rounded",
      size = "medium",
      selected = false,
      src,
      name,
      initials,
      alt,
      status = false,
      statusLabel = "Online",
      icon,
      ...props
    },
    ref
  ) => {
    const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
    const text = (initials ?? (name ? initialsOf(name) : "")).slice(0, size === "xsmall" ? 1 : 2);
    const imageOk = Boolean(src) && failedSrc !== src;
    const shown: AvatarVariant =
      variant === "image" && !imageOk
        ? text
          ? "initials"
          : "icon"
        : variant ?? (imageOk ? "image" : text ? "initials" : "icon");

    const label = alt ?? name;
    const decorative = alt === "" || !label;

    return (
      <span
        ref={ref}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : status ? `${label}, ${statusLabel}` : label}
        aria-hidden={decorative && !status ? true : undefined}
        className={cn(
          avatarVariants({ size, type, variant: shown, selected }),
          shown === "initials" && initialsColor(name ?? initials ?? ""),
          radius(type, size),
          className
        )}
        data-size={size}
        {...props}
      >
        {shown === "image" && (
          // eslint-disable-next-line @next/next/no-img-element -- avatars are small external photos; next/image needs configured domains
          <img
            src={src}
            alt=""
            onError={() => setFailedSrc(src ?? null)}
            className={cn("size-full object-cover", radius(type, size))}
          />
        )}
        {shown === "initials" && <span aria-hidden="true">{text}</span>}
        {(shown === "image" || shown === "initials") && (
          <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0 ring-1 ring-inset ring-border-default", radius(type, size))} />
        )}
        {shown === "orb" && <Orb size={size} />}
        {shown === "icon" && (icon ?? (type === "square" ? <Building2 aria-hidden="true" /> : <User aria-hidden="true" />))}
        {status && (
          <>
            <span
              aria-hidden="true"
              className={cn(
                "absolute bottom-0 right-0 rounded-control-full border-bg-surface-overlay bg-status-success",
                statusDot[size]
              )}
            />
            {decorative && <span className="sr-only">{statusLabel}</span>}
          </>
        )}
      </span>
    );
  }
);
Avatar.displayName = "Avatar";

export { Avatar, avatarVariants };
