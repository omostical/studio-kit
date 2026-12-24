"use client";

import * as React from "react";
import { MoreHorizontal, X } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "../IconButton";
import { useExitMotion } from "../_shared/overlayMotion";
import { Tooltip } from "../Tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../DropdownMenu";

/**
 * ActionBar — Figma: StudioKIT 2.0 › Action Bar (9711:2016). Description: docs/figma-descriptions/action-bar.md
 *
 * A floating bar of actions for the items people have selected (table rows, files, cards).
 * Figma property → prop:  Type=Default · Show/hide More Actions → moreActions.
 * Anatomy: clear button (×) · "3 selected" count · 2–5 actions (Buttons, small, Border) · optional "More actions" menu.
 * Surface bg/surface-overlay, Elevation/Medium, Corner Radius/Container/lg, 16px above and below and 20px at the
 * sides (Gap/9, Gap/11). The × and ··· are Border Icon Buttons like the actions. 16px (Gap/9) between × and the count,
 * 24px (Gap/12) before the actions (space, no divider), 8px (Gap/5) between actions. Count Label/Strong/Small in
 * text/body. `floating` (default) pins it to the bottom centre of the viewport, above the content, 16px from the edges.
 * Below 768px the count is just "3 selected" and the padding and gaps are tighter. Only one action fits there: give the
 * others `className="max-md:hidden"` and repeat them in `moreActions` with `className="md:hidden"`.
 * Not rendered while `count` is 0. The count is a polite live region, so selection changes are announced.
 */
export interface ActionBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** How many items are selected. The bar hides at 0. */
  count: number;
  /** What the count says from 768px up, and to screen readers. Defaults to "`count` selected", which phones always show. Pass e.g. `(n) => \`${n} files selected\``. */
  countLabel?: (count: number) => string;
  /** Clears the selection (the × button). */
  onClear?: () => void;
  /** Accessible name of the clear button. Default "Clear selection". */
  clearLabel?: string;
  /** Figma Actions: 2–5 small Buttons for the selection ("Export", "Archive", "Delete"). Put Danger last. On phones keep one and move the rest
   * to `moreActions` (`max-md:hidden` on the Button, `md:hidden` on the item). */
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
    const visible = count > 0;
    const { mounted, state, ref: barRef } = useExitMotion<HTMLDivElement>(visible);
    // While it closes, the bar keeps the last count instead of flashing "0 selected".
    const [lastCount, setLastCount] = React.useState(count);
    if (visible && lastCount !== count) setLastCount(count);
    const shownCount = visible ? count : lastCount;
    const text = countLabel ? countLabel(shownCount) : `${shownCount} selected`;
    const setBar = React.useCallback(
      (node: HTMLDivElement | null) => {
        barRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [barRef, ref]
    );
    return (
      <>
        {/* Announce selection changes even while the bar is hidden (count 0). */}
        <span role="status" aria-live="polite" className="sr-only">
          {visible ? text : ""}
        </span>
        {mounted && (
          <div
            ref={setBar}
            data-state={state}
            inert={!visible}
            role="toolbar"
            aria-label={label}
            className={cn(
              "motion-rise motion-rise-fast flex w-fit max-w-full items-center gap-gap-9 overflow-x-auto rounded-container-lg bg-surface-overlay p-gap-9 md:gap-gap-12 md:px-gap-11 text-primary shadow-elevation-medium",
              // Auto width between the insets, capped at the content: centred, and never wider than the screen.
              floating && "fixed inset-x-gap-9 bottom-gap-12 z-40 mx-auto w-auto max-w-fit",
              className
            )}
            {...props}
          >
            <div className="flex shrink-0 items-center gap-gap-9">
              {onClear && (
                <Tooltip content={clearLabel}>
                  <IconButton size="small" appearance="border" icon={<X />} aria-label={clearLabel} onClick={onClear} />
                </Tooltip>
              )}
              <span aria-hidden="true" className="whitespace-nowrap type-label-strong-small text-body">
                <span className="md:hidden">{`${shownCount} selected`}</span>
                <span className="max-md:hidden">{text}</span>
              </span>
            </div>
            {(children != null || moreActions != null) && (
              <div className="flex shrink-0 items-center gap-gap-5">
                {children}
                {moreActions != null && (
                  <DropdownMenu>
                    <Tooltip content="More actions">
                      <DropdownMenuTrigger asChild>
                        <IconButton size="small" appearance="border" icon={<MoreHorizontal />} aria-label="More actions" />
                      </DropdownMenuTrigger>
                    </Tooltip>
                    <DropdownMenuContent align="end" side="top">
                      {moreActions}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            )}
          </div>
        )}
      </>
    );
  }
);
ActionBar.displayName = "ActionBar";

export { ActionBar };
