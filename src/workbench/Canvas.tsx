"use client";

import * as React from "react";
import { Grid3x3, Maximize, Minus, Moon, PanelRightClose, PanelRightOpen, Plus, Square, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/IconButton";
import { Tooltip } from "@/components/Tooltip";
import { Breakdown } from "./Breakdown";
import type { ComponentMeta, SizeValues } from "./types";
import { Segmented } from "./ui";
import type { ColorTarget } from "./Panel";
import type { Theme } from "./Sidebar";

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/** Outlines the selected part on the hero instance. Literal classes so Tailwind generates them. */
const SELECTED_OUTLINE: Record<string, string> = {
  container: "[&_button]:outline-2 [&_button]:outline-offset-4 [&_button]:outline-dashed [&_button]:outline-dynamic-stroke-primary-default",
  label: "[&_button>span]:outline-2 [&_button>span]:outline-offset-2 [&_button>span]:outline-dashed [&_button>span]:outline-dynamic-stroke-primary-default",
  icon: "[&_button_svg]:outline-2 [&_button_svg]:outline-offset-2 [&_button_svg]:outline-dashed [&_button_svg]:outline-dynamic-stroke-primary-default",
};

function ToolButton({ label, icon, onClick, pressed }: { label: string; icon: React.ReactNode; onClick: () => void; pressed?: boolean }) {
  return (
    <Tooltip content={label} size="small">
      <IconButton size="small" aria-label={label} aria-pressed={pressed} icon={icon} onClick={onClick} />
    </Tooltip>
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
}: {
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
  const [zoom, setZoom] = React.useState(1);
  const [dots, setDots] = React.useState(true);
  const [view, setView] = React.useState<"preview" | "breakdown">("preview");
  const zi = ZOOMS.indexOf(zoom);

  const pick = (e: React.MouseEvent) => {
    const target = e.target as Element;
    const root = target.closest("button");
    if (!root) return;
    e.preventDefault();
    onPick(meta.partAt(target, root));
  };

  return (
    <div
      data-theme={theme}
      className="relative flex min-h-[40rem] flex-1 flex-col overflow-hidden rounded-container-xl bg-static-fill-background lg:m-gap-5 lg:min-h-0"
      style={dots ? { backgroundImage: "radial-gradient(var(--static-stroke-base) 1px, transparent 1px)", backgroundSize: "16px 16px" } : undefined}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-gap-5 p-gap-7">
        <Segmented
          label="View"
          hideLabel
          className="w-56 rounded-control-xl border border-static-stroke-subtle bg-static-fill-foreground p-gap-1 shadow-elevation-low"
          value={view}
          onChange={setView}
          options={[
            { value: "preview", label: "Preview" },
            { value: "breakdown", label: "Breakdown" },
          ]}
        />
        <div role="toolbar" aria-label="Canvas" className="flex items-center gap-gap-1 rounded-control-xl border border-static-stroke-subtle bg-static-fill-foreground p-gap-2 shadow-elevation-low">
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
        {/* Preview */}
        <div className="relative min-h-[28rem] flex-1 overflow-auto" style={previewStyle as React.CSSProperties}>
          <div className="mx-auto flex min-h-full w-max min-w-full origin-top flex-col items-center gap-gap-16 px-gap-9 py-gap-14" style={{ transform: `scale(${zoom})` }}>
            {view === "breakdown" ? (
              <Breakdown meta={meta} size={size} values={values} className={className} part={part} onSelect={onPick} />
            ) : (
              <>
              <figure className="grid justify-items-center gap-gap-7">
                {/* Click a part to edit it; the panel's part picker does the same from the keyboard. */}
                <div onClickCapture={pick} className={cn("cursor-pointer [&_button]:cursor-pointer", SELECTED_OUTLINE[part])}>
                  {meta.render({ size, variant: "primary", appearance: "filled", className })}
                </div>
                <figcaption className="type-caption-medium text-static-text-subtle">Click a part of the button to edit it</figcaption>
              </figure>

              <div role="group" aria-label={`${meta.name} variants`} className="grid gap-gap-9 rounded-container-lg border border-static-stroke-subtle bg-static-fill-foreground p-gap-11 shadow-default">
                <div className="grid grid-cols-[5rem_repeat(3,auto)] items-center gap-x-gap-11 gap-y-gap-7">
                  <span />
                  {meta.matrix.appearances.map((a) => (
                    <span key={a} className="type-caption-strong-medium capitalize text-static-text-subtle">
                      {a}
                    </span>
                  ))}
                  {meta.matrix.variants.map((v) => (
                    <React.Fragment key={v}>
                      <span className="type-caption-strong-medium capitalize text-static-text-subtle">{v}</span>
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
                            v === "inverse" && "bg-static-fill-inverse-background p-gap-3",
                            colorTarget?.variant === v &&
                              colorTarget.appearance === a &&
                              "outline-2 outline-offset-4 outline-dashed outline-dynamic-stroke-primary-default"
                          )}
                        >
                          {meta.render({ size, variant: v, appearance: a, className })}
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                  <span className="type-caption-strong-medium text-static-text-subtle">States</span>
                  <div className="flex">{meta.render({ size, variant: "primary", appearance: "filled", className, state: "disabled" })}</div>
                  <div className="flex">{meta.render({ size, variant: "primary", appearance: "filled", className, state: "loading" })}</div>
                  <span />
                </div>
                <p className="type-caption-medium text-static-text-subtle">Click a button to edit its colours</p>
              </div>
              </>
            )}
          </div>
        </div>

        {/* Controls panel: follows the workbench theme, not the canvas preview theme. */}
        {panelOpen && panel}
      </div>

      {/* Zoom bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-gap-7 hidden justify-center lg:flex">
        <div role="toolbar" aria-label="Zoom" className="pointer-events-auto flex items-center gap-gap-1 rounded-control-xl border border-static-stroke-subtle bg-static-fill-foreground p-gap-2 shadow-elevation-low">
          <ToolButton label="Zoom out" icon={<Minus />} onClick={() => setZoom(ZOOMS[Math.max(0, zi - 1)])} />
          <output aria-live="polite" className="w-16 text-center font-mono type-caption-medium text-static-text-base">
            {Math.round(zoom * 100)}%
          </output>
          <ToolButton label="Zoom in" icon={<Plus />} onClick={() => setZoom(ZOOMS[Math.min(ZOOMS.length - 1, zi + 1)])} />
          <ToolButton label="Reset zoom" icon={<Maximize />} onClick={() => setZoom(1)} />
        </div>
      </div>
    </div>
  );
}
