import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ArrowRight } from "@/icons";
import { cn } from "@/lib/utils";

/**
 * ActionTile — Figma: StudioKIT 2.0 › Action Tile (557:85743). Description: docs/figma-descriptions/action-tile.md
 *
 * A large clickable tile that starts an action or goes somewhere ("Create project", "Import data").
 * Figma property → prop:  Style (Border · Filled) → appearance · State (Default · Hover · Pressed · Focused ·
 * Disabled) → interaction / disabled · Show/hide Entity → entity · Description → description · Icon Button →
 * indicator.
 * Border: bg/surface + border/default, hover bg/surface-hover; Filled: bg/fill/subtle, hover bg/fill/subtle-hover.
 * Corner Radius/Container/lg, 16px (Gap/9) padding, 12px (Gap/7) between entity, text and indicator.
 * Title Label/Strong/Small, description Body/Small text/secondary. Focus: Focus/Base ring.
 * The whole tile is one button (or one link with `href`, or your own element with `asChild`), so nothing else
 * interactive goes inside it. The trailing arrow is decorative.
 * The entity's icon plays its own motion on press (src/styles/icon-motion.css). The arrow nudges on hover, and plays on
 * press only when there is no entity, so one thing moves at a time. Code only, not in Figma.
 */
export type ActionTileAppearance = "border" | "filled";

export interface ActionTileProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** What happens ("Create project"). The tile's accessible name. */
  title: React.ReactNode;
  /** Figma "Description Text": one short line about it. */
  description?: React.ReactNode;
  /** Figma "Entity": an icon, Entity or Thumbnail at the start. */
  entity?: React.ReactNode;
  /** Figma "Style": `border` (default) or `filled`. */
  appearance?: ActionTileAppearance;
  /** Figma "Icon Button": the trailing arrow. Default true. */
  indicator?: boolean;
  /** Makes the tile a link to this URL. */
  href?: string;
  /** Render your own element (e.g. `next/link`) as the tile. */
  asChild?: boolean;
}

const tones: Record<ActionTileAppearance, string> = {
  border: "border border-default bg-surface hover:bg-surface-hover active:bg-surface-selected",
  filled: "border border-transparent bg-fill-subtle hover:bg-fill-subtle-hover active:bg-fill-subtle-pressed",
};

/** A large tile that starts an action or opens a place (Figma Action Tile). One button or link; nothing nested. */
const ActionTile = React.forwardRef<HTMLButtonElement, ActionTileProps>(
  ({ className, title, description, entity, appearance = "border", indicator = true, href, asChild, disabled, children, ...props }, ref) => {
    const classes = cn(
      "icon-motion group flex w-full items-center gap-gap-7 rounded-container-lg p-gap-9 text-left text-primary transition-[background-color] duration-fast",
      "cursor-pointer focus-visible:shadow-focus-base focus-visible:outline-none",
      disabled ? "pointer-events-none border border-default bg-surface opacity-50" : tones[appearance],
      className
    );
    const content = (
      <>
        {entity != null && <span aria-hidden="true" className="inline-flex shrink-0 text-secondary [&_svg]:size-size-11">{entity}</span>}
        <span className="flex min-w-0 flex-1 flex-col gap-gap-2">
          <span className="type-label-strong-small text-primary">{title}</span>
          {description != null && <span className="type-body-small text-secondary">{description}</span>}
        </span>
        {indicator && (
          <span
            aria-hidden="true"
            className="inline-flex size-forms-xsmall shrink-0 items-center justify-center rounded-control-md text-secondary transition-transform duration-fast motion-reduce:transition-none motion-safe:group-hover:translate-x-gap-2 [&_svg]:size-size-9"
          >
            <ArrowRight data-icon-motion={entity != null ? undefined : "right"} />
          </span>
        )}
      </>
    );
    if (asChild) {
      return (
        <Slot ref={ref} className={classes} aria-disabled={disabled || undefined} {...props}>
          {children}
        </Slot>
      );
    }
    if (href) {
      return (
        <a ref={ref as unknown as React.Ref<HTMLAnchorElement>} href={disabled ? undefined : href} aria-disabled={disabled || undefined} className={classes}>
          {content}
        </a>
      );
    }
    return (
      <button ref={ref} type="button" disabled={disabled} className={classes} {...props}>
        {content}
      </button>
    );
  }
);
ActionTile.displayName = "ActionTile";

export { ActionTile };
