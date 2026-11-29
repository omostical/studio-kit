"use client";

import * as React from "react";
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  CloudUpload,
  Copy,
  Info,
  Layers,
  MoveVertical,
  Palette,
  Ruler,
  RotateCcw,
  Scaling,
  Square,
  SquareRoundCorner,
  SeparatorVertical,
  Type,
} from "lucide-react";
import { Alert } from "@/components/Alert";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { IconButton } from "@/components/IconButton";
import { Select, SelectItem } from "@/components/Select";
import { Tooltip } from "@/components/Tooltip";
import { scales, stepIndex } from "./scales";
import {
  colorTokensFrom,
  contrastFor,
  dimensionOptions,
  paletteFor,
  type ColorState,
  type TokenEdits,
  type TokenIndex,
} from "./tokens";
import type { ComponentMeta, SizeValues } from "./types";
import { ColorRow, CountBadge, Folder, PanelCard, Segmented, SelectRow, SliderRow } from "./ui";

const SIZE_LABEL: Record<string, string> = { xsmall: "XS", small: "S", medium: "M", large: "L" };
const SIZE_NAME: Record<string, string> = { xsmall: "Extra small", small: "Small", medium: "Medium", large: "Large" };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Row icons, by the scale a control edits (CJ's small glyph before each label). */
const SCALE_ICON: Partial<Record<string, React.ReactNode>> = {
  formsHeight: <MoveVertical />,
  regularTabHeight: <MoveVertical />,
  pillTabHeight: <MoveVertical />,
  formsSize: <Square />,
  paddingX: <ArrowLeftRight />,
  gap: <SeparatorVertical />,
  controlRadius: <SquareRoundCorner />,
  iconSize: <Scaling />,
  textStyle: <Type />,
};

export type EditMode = "component" | "token";
export interface ColorTarget {
  variant: string;
  appearance: string;
}

/** "Corner Radius/Control/lg · 4 components" with the names on hover. */
function UsedBy({ path, usedBy }: { path: string; usedBy: string[] }) {
  return (
    <span title={usedBy.length ? `Used by ${usedBy.join(", ")}` : undefined}>
      {path} · {usedBy.length} {usedBy.length === 1 ? "component" : "components"}
    </span>
  );
}

export function Panel({
  meta,
  size,
  onSizeChange,
  part,
  onPartChange,
  values,
  defaults,
  onValueChange,
  editMode,
  onEditModeChange,
  index,
  indexError,
  onRetryIndex,
  tokenEdits,
  onTokenEdit,
  colourMode,
  colorTarget,
  onColorTargetChange,
  changes,
  onResetAll,
  copyText,
  onSave,
  unsyncedCount,
  onOpenFigmaSync,
  versions,
}: {
  meta: ComponentMeta;
  size: string;
  onSizeChange: (size: string) => void;
  part: string;
  onPartChange: (part: string) => void;
  values: SizeValues;
  /** The current size's values as they are in the source file. */
  defaults: SizeValues;
  onValueChange: (controlId: string, step: string) => void;
  editMode: EditMode;
  onEditModeChange: (mode: EditMode) => void;
  index: TokenIndex | null;
  indexError: string | null;
  onRetryIndex: () => void;
  tokenEdits: TokenEdits;
  /** Point a token at a primitive in one mode; `defaultVar` lets the edit clear itself when set back. */
  onTokenEdit: (cssVar: string, mode: string, primitive: string, defaultVar: string) => void;
  colourMode: "Light" | "Dark";
  colorTarget: ColorTarget;
  onColorTargetChange: (t: ColorTarget) => void;
  changes: number;
  onResetAll: () => void;
  copyText: string;
  /** Opens the review dialog. */
  onSave: () => void;
  /** Token changes in tokens/figma that Figma doesn't have yet. */
  unsyncedCount: number;
  /** Opens the "not in Figma" dialog. */
  onOpenFigmaSync: () => void;
  /** The version picker, rendered under the header. */
  versions?: React.ReactNode;
}) {
  const [copied, setCopied] = React.useState(false);
  const [showVersions, setShowVersions] = React.useState(false);
  const versionsId = React.useId();
  const [colorState, setColorState] = React.useState<ColorState>("default");
  const partId = React.useId();
  const current = meta.parts.find((p) => p.id === part);
  const controls = meta.controls.filter((c) => part === "all" || c.part === part);
  const folders = [...new Set(controls.map((c) => c.folder))];
  const tokenMode = editMode === "token";
  const showColour = !!meta.colorClasses && (part === "all" || part === "container" || part === "label");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the button just doesn't confirm.
    }
  };

  // ── One control, in either mode ────────────────────────────────────────────
  const renderControl = (c: ComponentMeta["controls"][number]) => {
    const scale = scales[c.scale];
    const componentDefault = defaults[c.id];

    if (!tokenMode) {
      if (c.scale === "textStyle") {
        return (
          <SelectRow
            key={c.id}
            label={c.label}
            icon={SCALE_ICON[c.scale]}
            options={scale.steps.map((s) => ({ value: s.name }))}
            value={values[c.id]}
            defaultValue={componentDefault}
            onChange={(v) => onValueChange(c.id, v)}
          />
        );
      }
      return (
        <SliderRow
          key={c.id}
          label={c.label}
          icon={SCALE_ICON[c.scale]}
          scale={scale}
          value={values[c.id]}
          defaultValue={componentDefault}
          onChange={(v) => onValueChange(c.id, v)}
        />
      );
    }

    // Token mode: edit the token this size currently uses.
    const step = scale.steps[stepIndex(scale, values[c.id])];
    if (!step.cssVar) {
      return (
        <SelectRow
          key={c.id}
          label={c.label}
          icon={SCALE_ICON[c.scale]}
          options={[{ value: values[c.id] }]}
          value={values[c.id]}
          onChange={() => {}}
          disabled
          caption={`Not a Figma variable; edit it under Component.`}
        />
      );
    }
    const token = index?.tokens[step.cssVar];
    if (!index || !token) return null;
    const { steps, defaultVar } = dimensionOptions(index, token);
    const currentVar = tokenEdits[token.cssVar]?.Desktop ?? defaultVar;
    const nameOf = (v?: string) => steps.find((s) => s.cssVar === v)?.name ?? "";
    return (
      <SliderRow
        key={c.id}
        label={c.label}
        icon={SCALE_ICON[c.scale]}
        scale={{ steps }}
        value={nameOf(currentVar)}
        defaultValue={nameOf(defaultVar)}
        onChange={(name) => {
          const next = steps.find((s) => s.name === name);
          if (next?.cssVar && defaultVar) onTokenEdit(token.cssVar, "Desktop", next.cssVar, defaultVar);
        }}
        caption={<UsedBy path={token.path} usedBy={token.usedBy} />}
      />
    );
  };

  // ── Colour folder (always token edits) ─────────────────────────────────────
  const renderColour = () => {
    if (!tokenMode) {
      return (
        <div className="grid gap-gap-2">
          <div className="flex items-center justify-between gap-gap-5">
            <span className="flex items-center gap-gap-4 pl-gap-2 type-label-small text-static-text-strong">
              <span aria-hidden className="flex text-static-text-subtle [&_svg]:size-size-9">
                <Palette />
              </span>
              Fill, border, text
            </span>
            <Button size="xsmall" variant="secondary" appearance="border" onClick={() => onEditModeChange("token")}>
              Edit as tokens
            </Button>
          </div>
          <p className="pl-gap-2 type-caption-small text-static-text-subtle">Shared tokens: a change reaches every component that uses them.</p>
        </div>
      );
    }
    if (!index) return null;
    const roles = colorTokensFrom(meta.colorClasses!(colorTarget.variant, colorTarget.appearance), colorState).filter(
      (r) => part === "all" || r.part === part
    );
    const palette = paletteFor(index, colourMode);
    const resolved = (cssVar: string) => tokenEdits[cssVar]?.[colourMode] ?? index.tokens[cssVar]?.modes[colourMode]?.ref;
    const fill = roles.find((r) => r.role === "Fill");

    return (
      <>
        <SelectRow
          label="Variant"
          options={meta.matrix.variants.map((v) => ({ value: v, label: cap(v) }))}
          value={colorTarget.variant}
          onChange={(variant) => onColorTargetChange({ ...colorTarget, variant })}
        />
        <Segmented
          label="Style"
          value={colorTarget.appearance}
          onChange={(appearance) => onColorTargetChange({ ...colorTarget, appearance })}
          options={meta.matrix.appearances.map((a) => ({ value: a, label: cap(a) }))}
        />
        <Segmented
          label="State"
          value={colorState}
          onChange={setColorState}
          options={(["default", "hover", "pressed", "disabled"] as const).map((s) => ({ value: s, label: cap(s) }))}
        />
        {roles.length === 0 && <p className="pl-gap-2 type-caption-medium text-static-text-subtle">No colour tokens for this state.</p>}
        {roles.map((r) => {
          const token = index.tokens[r.cssVar];
          const defaultVar = token?.modes[colourMode]?.ref;
          if (!token || !defaultVar) {
            return (
              <p key={r.cssVar} className="type-caption-medium text-static-text-subtle">
                {r.role}: {token?.path ?? r.cssVar} has a raw value in {colourMode}; edit it in Figma.
              </p>
            );
          }
          const ratio = r.role === "Text" && fill ? contrastFor(index, resolved(r.cssVar), resolved(fill.cssVar)) : null;
          return (
            <ColorRow
              key={`${r.cssVar}-${colourMode}`}
              label={r.role}
              value={resolved(r.cssVar) ?? defaultVar}
              defaultValue={defaultVar}
              swatches={palette}
              onChange={(prim) => onTokenEdit(token.cssVar, colourMode, prim, defaultVar)}
              caption={<UsedBy path={token.path} usedBy={token.usedBy} />}
              badge={
                ratio != null && (
                  <Badge size="small" status={ratio >= 4.5 ? "positive" : "negative"}>
                    {ratio.toFixed(1)}:1 {ratio >= 4.5 ? "AA" : "Fails AA"}
                  </Badge>
                )
              }
            />
          );
        })}
      </>
    );
  };

  return (
    <PanelCard aria-label={`${meta.name} controls`} className="w-full shrink-0 lg:max-h-full lg:w-80 lg:self-start lg:overflow-y-auto">
      {/* Header: just the part picker, like CJ's "Thumb ⌄"; details and versions behind two small buttons. */}
      <div className="-mx-gap-2 -mt-gap-2 grid gap-gap-4">
        <div className="flex items-center gap-gap-2">
          <label htmlFor={partId} className="sr-only">
            Part to edit
          </label>
          <Select
            id={partId}
            size="small"
            appearance="ghost"
            value={part}
            onValueChange={onPartChange}
            className="type-label-strong-medium"
            wrapperClassName="mr-auto w-auto min-w-0"
          >
            <SelectItem value="all">{meta.name}</SelectItem>
            {meta.parts.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.label}
              </SelectItem>
            ))}
          </Select>
          <Tooltip content={current ? current.description : meta.description} description={current?.file ?? meta.file} size="small">
            <IconButton size="small" aria-label={`About ${current?.label ?? meta.name}`} icon={<Info />} />
          </Tooltip>
          <Tooltip content="Versions" size="small">
            <IconButton
              size="small"
              aria-label="Versions"
              aria-expanded={showVersions}
              aria-controls={versionsId}
              icon={<Bookmark />}
              className={showVersions ? "bg-static-fill-alpha-base" : undefined}
              onClick={() => setShowVersions((v) => !v)}
            />
          </Tooltip>
        </div>
        {/* Stays mounted while hidden, so the selected version survives closing it. */}
        <div id={versionsId} hidden={!showVersions} className="px-gap-2">
          {versions}
        </div>
      </div>

      <div className="grid gap-gap-4">
        <Segmented
          label="Edit"
          icon={<Layers />}
          value={editMode}
          onChange={onEditModeChange}
          options={[
            { value: "component", label: "Component" },
            { value: "token", label: "Tokens" },
          ]}
        />
        {!tokenMode && meta.file.includes("/_shared/") && (
          <p className="pl-gap-2 type-caption-small text-static-text-subtle">
            Sizes live in <span className="font-mono">{meta.file.split("/").pop()}</span>, shared with other components.
          </p>
        )}
        {tokenMode && (
          <p className="pl-gap-2 type-caption-small text-static-text-subtle">
            Edits shared tokens: every component using them changes. Colours edit {colourMode}; sizes edit Desktop.
          </p>
        )}
        <Segmented
          label="Size"
          icon={<Ruler />}
          value={size}
          onChange={onSizeChange}
          options={meta.sizes.map((s) => ({ value: s, label: SIZE_LABEL[s] ?? s, title: SIZE_NAME[s] ?? s }))}
        />
      </div>

      {tokenMode && !index && (
        <div>
          {indexError ? (
            <Alert
              status="error"
              title="Couldn't load the tokens"
              description={`The workbench reads them from tokens/figma (${indexError}). Check the dev server is running, then retry.`}
              actionLabel="Retry"
              onAction={onRetryIndex}
            />
          ) : (
            <p className="type-body-small text-static-text-subtle">Loading tokens…</p>
          )}
        </div>
      )}

      {(!tokenMode || index) && (
        <>
          {folders.map((folder) => (
            <Folder key={folder} title={folder}>
              {controls.filter((c) => c.folder === folder).map(renderControl)}
            </Folder>
          ))}
          {showColour && <Folder title="Colour">{renderColour()}</Folder>}
          {folders.length === 0 && !showColour && current && (
            <p className="pl-gap-2 type-caption-medium text-static-text-subtle">
              {current.label} has no controls of its own; it takes its size and colours from the Container. Pick Container
              or the whole {meta.name} to edit them.
            </p>
          )}
        </>
      )}

      {/* Save bar, like CJ's: reset, then one wide Save with the change count. */}
      <div className="grid gap-gap-4">
        <div className="flex items-center gap-gap-2">
          <Tooltip content="Reset all changes" size="small">
            <IconButton size="medium" aria-label="Reset all changes" icon={<RotateCcw />} onClick={onResetAll} disabled={changes === 0} />
          </Tooltip>
          <Tooltip content={copied ? "Copied" : "Copy the changes"} size="small">
            <IconButton size="medium" aria-label="Copy the changes" icon={copied ? <Check /> : <Copy />} onClick={copy} disabled={changes === 0} />
          </Tooltip>
          <Button className="ml-gap-3 flex-1" disabled={changes === 0} onClick={onSave} aria-describedby="wb-save-note" suffixIcon={<CountBadge count={changes} />}>
            Save
          </Button>
        </div>
        <p id="wb-save-note" className="sr-only">
          You review a diff before anything is written to your local files.
        </p>
        {unsyncedCount > 0 && (
          <Button size="small" variant="secondary" appearance="ghost" className="justify-self-center" prefixIcon={<CloudUpload />} onClick={onOpenFigmaSync}>
            {unsyncedCount} token {unsyncedCount === 1 ? "change" : "changes"} not in Figma
          </Button>
        )}
      </div>
    </PanelCard>
  );
}
