import { cn } from "@/lib/utils";

/*
 * One rule for every row in a list panel: Select, Combo Box, Multi Select, Dropdown Menu and Command Menu.
 * Written up for people and agents in AGENTS.md ("List rows").
 *
 *   Panel      12px corners, 4px padding.
 *   Row        8px corners, 10px side padding.
 *   One line   at least 32px tall. Label 13/20. Leading 16px icon or 20px avatar.
 *   Two lines  48px: 6px + label 13/20 + description 12/16 + 6px. Leading 16px icon or 32px avatar.
 *   Gap        8px from the leading to the text; 12px after a 32px avatar. The gap follows the leading, not the
 *              number of lines, so the text lines up in a list that mixes one- and two-line rows.
 *   Trailing   check, shortcut or chevron on the right edge, 16px from the text; the check is 16px brand.
 *   Selected   the check alone, no fill: the grey fill is for the row under the pointer or keyboard.
 */

/** The panel the rows sit in (add its own z-index, width and max height). */
export const listPanel = "rounded-container-lg bg-surface-overlay p-gap-3 shadow-elevation-medium";

/** A row: pass `twoLine` when it has a description. */
export function listRow(twoLine: boolean) {
  return cn(
    "relative flex min-h-size-14 w-full cursor-pointer select-none items-center rounded-control-lg px-gap-6 text-left outline-none",
    "gap-gap-5",
    twoLine ? "py-gap-4" : "py-gap-3"
  );
}

/** Icon or avatar before the text. Icons are 16px; an avatar keeps its own size (xsmall one line, medium two lines). */
export const listLeading =
  "flex shrink-0 items-center justify-center text-secondary [&_svg]:size-size-9 has-[[data-size=medium]]:mr-gap-3";

/** Column that holds the label and description. */
export const listText = "flex min-w-0 flex-1 flex-col";

/** First line. */
export const listLabel = "type-label-small";

/** Second line. */
export const listDescription = "type-caption-medium text-secondary";

/** Check, shortcut or chevron on the right. */
export const listTrailing = "ml-auto flex shrink-0 items-center pl-gap-9 text-secondary [&_svg]:size-size-9";

/** The check on the selected row. */
export const listCheck = "size-size-9 text-brand";
