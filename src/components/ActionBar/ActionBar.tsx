"use client";

import * as React from "react";
import { MoreHorizontal, X } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "../IconButton";
import { Tooltip } from "../Tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../DropdownMenu";

/**
 * ActionBar — Figma: StudioKIT 2.0 › Action Bar (9711:2016). Description: docs/figma-descriptions/action-bar.md
 *
 * A floating bar of actions for the items people have selected (table rows, files, cards).
 * Figma property → prop:  Type=Default · Show/hide More Actions → moreActions.
 * Anatomy: clear button (×) · "3 selected" count · 2–5 actions (Buttons, small) · optional "More actions" menu.
 * Surface bg/surface-overlay, Shadow/Elevation/High, Corner Radius/Container/lg, 4px (Gap/3) padding on every side,
 * 4px between items. `floating` (default) pins it to the bottom centre of the viewport, above the content.
 * Not rendered while `count` is 0. The count is a polite live region, so selection changes are announced.
 */
export interface ActionBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** How many items are selected. The bar hides at 0. */
  count: number;
  /** What the count says. Defaults to "`count` selected". Pass e.g. `(n) => \`${n} files selected\``. */
  countLabel?: (count: number) => string;
  /** Clears the selection (the × button). */
  onClear?: () => void;
  /** Accessible name of the clear button. Default "Clear selection". */
  clearLabel?: string;
  /** Figma Actions: 2–5 small Buttons for the selection ("Export", "Archive", "Delete"). Put Danger last. */
  children?: React.ReactNode;
  /** Figma "More Actions": DropdownMenuItems shown behind a "More actions" button. */
  moreActions?: React.ReactNode;
  /** Pin the bar to the bottom centre of the viewport (default). `false` renders it in place, e.g. in a card. */
  floating?: boolean;
  /** Names the toolbar for screen readers. Default "Selection actions". */
  label?: string;
}

/** Floating toolbar for the current selection (Figma Action Bar): count, clear, actions and a More menu. */
const ActionBar = React.forwardRef<HTMLDivElement, ActionBarProps>(
  (
    { className, count, countLabel, onClear, clearLabel = "Clear selection", children, moreActions, floating = true, label = "Selection actions", ...props },
    ref
  ) => {
    const text = countLabel ? countLabel(count) : `${count} selected`;
    return (
      <>
        {/* Announce selection changes even while the bar is hidden (count 0). */}
        <span role="status" aria-live="polite" className="sr-only">
          {count > 0 ? text : ""}
        </span>
        {count > 0 && (
          <div
            ref={ref}
            role="toolbar"
            aria-label={label}
            className={cn(
              "flex w-fit max-w-full items-center gap-gap-3 overflow-x-auto rounded-container-lg bg-surface-overlay p-gap-3 text-primary shadow-elevation-high",
              floating && "fixed bottom-gap-12 left-1/2 z-40 -translate-x-1/2",
              className
            )}
            {...props}
          >
            {onClear && (
              <Tooltip content={clearLabel}>
                <IconButton size="small" icon={<X />} aria-label={clearLabel} onClick={onClear} />
              </Tooltip>
            )}
            <span aria-hidden="true" className="shrink-0 whitespace-nowrap px-gap-3 type-label-strong-small text-primary">
              {text}
            </span>
            {children != null && (
              <>
                <span aria-hidden="true" className="mx-gap-2 h-size-11 shrink-0 border-l border-default" />
                <div className="flex shrink-0 items-center gap-gap-3">{children}</div>
              </>
            )}
            {moreActions != null && (
              <DropdownMenu>
                <Tooltip content="More actions">
                  <DropdownMenuTrigger asChild>
                    <IconButton size="small" icon={<MoreHorizontal />} aria-label="More actions" />
                  </DropdownMenuTrigger>
                </Tooltip>
                <DropdownMenuContent align="end" side="top">
                  {moreActions}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        )}
      </>
    );
  }
);
ActionBar.displayName = "ActionBar";

export { ActionBar };
