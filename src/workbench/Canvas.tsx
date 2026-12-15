"use client";

import * as React from "react";
import { Grid3x3, Maximize, Minus, Moon, PanelRightClose, PanelRightOpen, Plus, Square, Sun } from "@/icons";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/IconButton";
import { Tooltip } from "@/components/Tooltip";
import { Breakdown } from "./Breakdown";
import type { ComponentMeta, SizeValues } from "./types";
import { Segmented } from "./ui";
import type { ColorTarget } from "./Panel";
import type { Theme } from "./Sidebar";

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/** Properties: play with the props on one live instance. Style: tune sizes and colours, saved to code. Breakdown: the parts. */
export type View = "properties" | "style" | "breakdown";

const VIEW_LABELS: Record<View, string> = { properties: "Properties", style: "Style", breakdown: "Breakdown" };

/** The canvas's view switch. A component without a playground has no Properties; one without metadata has no Style. */
export function ViewSwitch({ value, onChange, views }: { value: View; onChange: (v: View) => void; views: readonly View[] }) {
  return <Segmented label="View" hideLabel value={value} onChange={onChange} options={views.map((v) => ({ value: v, label: VIEW_LABELS[v] }))} />;
}


function ToolButton({ label, icon, onClick, pressed }: { label: string; icon: React.ReactNode; onClick: () => void; pressed?: boolean }) {
  return (
    <Tooltip content={label} size="small">
      <IconButton size="small" aria-label={label} aria-pressed={pressed} icon={icon} onClick={onClick} />
    </Tooltip>
  );
}

/**
 * The canvas chrome shared by components and foundations: the grey dotted surface, a toolbar (whatever goes on
 * the left, plus preview theme / background / panel toggles on the right), the zoomable preview area with token
 * edits applied, the zoom bar, and the controls panel beside it.
 */
export function CanvasFrame({
  toolbarStart,
  fit = false,
  previewStyle,
  theme,
  onThemeChange,
  panelOpen,
  onTogglePanel,
  panel,
  children,
  dots: dotsProp,
  onDotsChange,
  className,
}: {
  /** Extra classes for the frame, e.g. a fixed height and no outer margin when it sits inside a page. */
  className?: string;
  toolbarStart?: React.ReactNode;
  /** Fit content to the preview's width (text pages) instead of sizing to the widest item (component grids). */
  fit?: boolean;
  /** Token edits, as CSS variables set on the preview only. */
  previewStyle: Record<string, string>;
  theme: Theme;
  onThemeChange: (t: Theme) => void;
  panelOpen: boolean;
  onTogglePanel: () => void;
  panel: React.ReactNode;
  children: React.ReactNode;
  /** The dotted background, when something outside (the Properties panel) also sets it. */
  dots?: boolean;
  onDotsChange?: (dots: boolean) => void;
}) {
  const [zoom, setZoom] = React.useState(1);
  const [ownDots, setOwnDots] = React.useState(true);
  const dots = dotsProp ?? ownDots;
  const setDots = (update: (d: boolean) => boolean) => (onDotsChange ? onDotsChange(update(dots)) : setOwnDots(update));
  const zi = ZOOMS.indexOf(zoom);

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative flex min-h-0 flex-1 flex-col overflow-hidden bg-surface md:mt-gap-5 md:mr-gap-5 md:mb-gap-5 md:rounded-container-xl md:border md:border-default",
        className
      )}
      style={dots ? { backgroundImage: "radial-gradient(var(--border-default) 1px, transparent 1px)", backgroundSize: "16px 16px" } : undefined}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-gap-5 p-gap-7">
        {toolbarStart ?? <span />}
        <div role="toolbar" aria-label="Canvas" className="flex items-center gap-gap-1 rounded-control-xl border border-subtle bg-surface-section p-gap-2 shadow-elevation-low">
          <ToolButton
            label={theme === "light" ? "Preview in dark" : "Preview in light"}
            icon={theme === "light" ? <Moon /> : <Sun />}
            onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}
          />
          <ToolButton label={dots ? "Plain background" : "Dotted background"} icon={dots ? <Square /> : <Grid3x3 />} onClick={() => setDots((d) => !d)} />
          <ToolButton
            label={panelOpen ? "Hide controls" : "Show controls"}
            icon={panelOpen ? <PanelRightClose /> : <PanelRightOpen />}
            pressed={panelOpen}
            onClick={onTogglePanel}
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-gap-7 px-gap-7 pb-gap-7 lg:flex-row">
        {/* Preview, with the zoom bar centred under it rather than under the panel */}
        <div className="relative flex min-h-[28rem] min-w-0 flex-1 flex-col">
          <div className="relative min-h-0 flex-1 overflow-auto" style={previewStyle as React.CSSProperties}>
            <div
              className={cn("mx-auto flex min-h-full origin-top flex-col items-center gap-gap-16 px-gap-9 py-gap-14", fit ? "w-full" : "w-max min-w-full")}
              style={{ transform: `scale(${zoom})` }}
            >
              {children}
            </div>
          </div>

          {/* Zoom bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-gap-3 hidden justify-center lg:flex">
            <div role="toolbar" aria-label="Zoom" className="pointer-events-auto flex items-center gap-gap-1 rounded-control-xl border border-subtle bg-surface-section p-gap-2 shadow-elevation-low">
              <ToolButton label="Zoom out" icon={<Minus />} onClick={() => setZoom(ZOOMS[Math.max(0, zi - 1)])} />
              <output aria-live="polite" className="w-16 text-center font-mono type-caption-medium text-body">
                {Math.round(zoom * 100)}%
              </output>
              <ToolButton label="Zoom in" icon={<Plus />} onClick={() => setZoom(ZOOMS[Math.min(ZOOMS.length - 1, zi + 1)])} />
              <ToolButton label="Reset zoom" icon={<Maximize />} onClick={() => setZoom(1)} />
            </div>
          </div>
        </div>

        {/* Controls panel: follows the workbench theme, not the canvas preview theme. */}
        {panelOpen && panel}
      </div>
    </div>
  );
}

export function Canvas({
  meta,
  size,
  values,
  className,
  previewStyle,
  part,
  onPick,
  colorTarget,
  onPickCell,
  theme,
  onThemeChange,
  panelOpen,
  onTogglePanel,
  panel,
  view,
  onViewChange,
  views,
  dots,
  onDotsChange,
}: {
  view: View;
  onViewChange: (v: View) => void;
  views: readonly View[];
  dots: boolean;
  onDotsChange: (dots: boolean) => void;
  meta: ComponentMeta;
  size: string;
  /** Current size's control values, for the breakdown's part previews. */
  values: SizeValues | null;
  className: string;
  /** Token edits, as CSS variables set on the preview only. */
  previewStyle: Record<string, string>;
  part: string;
  onPick: (part: string) => void;
  /** The variant × style whose colours the panel is editing (token mode), outlined in the grid. */
  colorTarget: ColorTarget | null;
  onPickCell: (variant: string, appearance: string) => void;
  theme: Theme;
  onThemeChange: (t: Theme) => void;
  panelOpen: boolean;
  onTogglePanel: () => void;
  panel: React.ReactNode;
}) {
  const pick = (e: React.MouseEvent) => {
    const target = e.target as Element;
    const root = (e.currentTarget as Element).firstElementChild;
    if (!root || !root.contains(target)) return;
    e.preventDefault();
    onPick(meta.partAt(target, root));
  };

  return (
    <CanvasFrame
      toolbarStart={<ViewSwitch value={view} onChange={onViewChange} views={views} />}
      dots={dots}
      onDotsChange={onDotsChange}
      previewStyle={previewStyle}
      theme={theme}
      onThemeChange={onThemeChange}
      panelOpen={panelOpen}
      onTogglePanel={onTogglePanel}
      panel={panel}
    >
      {view === "breakdown" ? (
        <Breakdown meta={meta} size={size} values={values} className={className} part={part} onSelect={onPick} />
      ) : (
        <>
          <figure className="grid justify-items-center gap-gap-7">
            {/* Click a part to edit it; the panel's part picker does the same from the keyboard. */}
            <div onClickCapture={pick} className={cn("cursor-pointer [&_*]:cursor-pointer", meta.outline?.[part])}>
              {meta.render({ size, variant: meta.matrix.variants[0], appearance: meta.matrix.appearances[0], className })}
            </div>
            <figcaption className="type-caption-medium text-secondary">Click a part to edit it</figcaption>
          </figure>

          <div role="group" aria-label={`${meta.name} variants`} className="grid gap-gap-9 rounded-container-lg border border-subtle bg-surface-section p-gap-11 shadow-default">
            <div
              className="grid items-center gap-x-gap-11 gap-y-gap-7"
              style={{ gridTemplateColumns: `5rem repeat(${meta.matrix.appearances.length}, auto)` }}
            >
              <span />
              {meta.matrix.appearances.map((a) => (
                <span key={a} className="type-caption-strong-medium capitalize text-secondary">
                  {a}
                </span>
              ))}
              {meta.matrix.variants.map((v) => (
                <React.Fragment key={v}>
                  <span className="type-caption-strong-medium capitalize text-secondary">{v}</span>
                  {meta.matrix.appearances.map((a) => (
                    // Inverse is made for dark surfaces, so show it on one. Clicking a cell edits its colours.
                    <div
                      key={a}
                      onClickCapture={(e) => {
                        e.preventDefault();
                        onPickCell(v, a);
                      }}
                      className={cn(
                        "flex cursor-pointer rounded-control-lg [&_button]:cursor-pointer",
                        v === "inverse" && "bg-surface-inverse p-gap-3",
                        colorTarget?.variant === v &&
                          colorTarget.appearance === a &&
                          "outline-2 outline-offset-4 outline-dashed outline-border-brand"
                      )}
                    >
                      {meta.render({ size, variant: v, appearance: a, className })}
                    </div>
                  ))}
                </React.Fragment>
              ))}
              {/* States row, unless the component has none (Badge, Tag, Avatar). */}
              {(meta.states ?? ["disabled", "loading"]).length > 0 && (
                <>
                  <span className="type-caption-strong-medium text-secondary">States</span>
                  {meta.matrix.appearances.map((a, i) => {
                    const state = (meta.states ?? ["disabled", "loading"])[i];
                    return (
                      <div key={a} className="flex">
                        {state && meta.render({ size, variant: meta.matrix.variants[0], appearance: meta.matrix.appearances[0], className, state })}
                      </div>
                    );
                  })}
                </>
              )}
            </div>
            {meta.colorClasses && <p className="type-caption-medium text-secondary">Click an item to edit its colours</p>}
          </div>
        </>
      )}
    </CanvasFrame>
  );
}
