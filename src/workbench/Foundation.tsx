"use client";

import * as React from "react";
import { ArrowLeftRight, Info, Layers, MoveVertical, Palette, SquareRoundCorner } from "lucide-react";
import { Alert } from "@/components/Alert";
import { Badge } from "@/components/Badge";
import { IconButton } from "@/components/IconButton";
import { Tooltip } from "@/components/Tooltip";
import { backgroundFor, colourGroups, effectStyles, lastSegment, textStyles, tokensIn, type Foundation } from "./foundations";
import { editable } from "./registry";
import { contrastFor, dimensionOptions, paletteFor, type SemanticToken, type TokenEdits, type TokenIndex } from "./tokens";
import { ColorRow, Folder, PanelCard, SaveBar, SelectRow, SliderRow } from "./ui";

type Mode = "Light" | "Dark";

// ── Resolving a token's current value (with unsaved edits) ───────────────────
function currentDimension(index: TokenIndex, token: SemanticToken, edits: TokenEdits) {
  const { steps, defaultVar } = dimensionOptions(index, token);
  const cssVar = edits[token.cssVar]?.Desktop ?? defaultVar;
  const prim = index.primitives.find((p) => p.cssVar === cssVar);
  return { steps, defaultVar, cssVar, prim };
}

const currentColour = (token: SemanticToken, edits: TokenEdits, mode: Mode) => edits[token.cssVar]?.[mode] ?? token.modes[mode]?.ref;

const byPath = (index: TokenIndex) => new Map(Object.values(index.tokens).map((t) => [t.path, t]));

/** Contrast badge for text on its fill. Disabled text is exempt from WCAG contrast, so it gets a neutral badge. */
function contrastBadge(ratio: number | null, path = "") {
  if (ratio == null) return null;
  if (lastSegment(path) === "Disabled") {
    return (
      <Badge size="small" status="neutral">
        {ratio.toFixed(1)}:1 disabled
      </Badge>
    );
  }
  return (
    <Badge size="small" status={ratio >= 4.5 ? "positive" : "negative"}>
      {ratio.toFixed(1)}:1 {ratio >= 4.5 ? "AA" : "Fails AA"}
    </Badge>
  );
}

const ICON: Record<string, React.ReactNode> = {
  radius: <SquareRoundCorner />,
  spacing: <ArrowLeftRight />,
  colour: <Palette />,
};

/** Foundations with more than two groups (Spacing) show one at a time, picked in the panel. */
function shownGroups(foundation: Foundation, group: string) {
  const groups = foundation.groups ?? [];
  if (groups.length <= 2) return groups;
  return [groups.find((g) => g.prefix === group) ?? groups[0]];
}

// ── Canvas content ───────────────────────────────────────────────────────────
function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="grid w-full max-w-3xl gap-gap-7 rounded-container-lg border border-static-stroke-subtle bg-static-fill-foreground p-gap-11 shadow-default">
      <header className="grid gap-gap-2">
        <h2 className="type-label-strong-medium text-static-text-strong">{title}</h2>
        {description && <p className="type-body-small text-static-text-subtle">{description}</p>}
      </header>
      {children}
    </section>
  );
}

/** Every editable component in its default look, so a foundation edit shows where it lands. */
function InUse() {
  return (
    <Section title="In use" description="The editable components, with your unsaved changes applied.">
      <div className="flex flex-wrap items-start gap-gap-11" inert>
        {editable.map((m) => (
          <div key={m.id} className="grid gap-gap-4">
            <span className="type-caption-medium text-static-text-subtle">{m.name}</span>
            {m.render({ size: m.defaultSize, variant: m.matrix.variants[0], appearance: m.matrix.appearances[0], className: "" })}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function FoundationStage({
  foundation,
  index,
  tokenEdits,
  colourMode,
  colourGroup,
}: {
  foundation: Foundation;
  index: TokenIndex | null;
  tokenEdits: TokenEdits;
  colourMode: Mode;
  colourGroup: string;
}) {
  if (foundation.kind === "type") {
    return (
      <>
        {textStyles().map((g) => (
          <Section key={g.title} title={g.title}>
            <ul className="grid gap-gap-9">
              {g.items.map((t) => (
                <li key={t.name} className="grid gap-gap-2 border-b border-static-stroke-subtle pb-gap-7 last:border-0 last:pb-0">
                  <span className={`${t.className} text-static-text-strong`}>
                    {g.title === "Number" ? "1,234,567.89" : "The quick brown fox jumps over the lazy dog"}
                  </span>
                  <span className="font-mono type-caption-small text-static-text-subtle">
                    {t.name} · {t.className} · {t.details.join(" / ")}
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        ))}
      </>
    );
  }

  if (foundation.kind === "elevation") {
    return (
      <>
        {effectStyles().map((g) => (
          <Section key={g.title} title={g.title}>
            <ul className="flex flex-wrap gap-gap-12 p-gap-5">
              {g.items.map((e) => (
                <li key={e.name} className="grid justify-items-center gap-gap-5">
                  <div className={`size-size-20 rounded-container-md bg-static-fill-container ${e.className}`} />
                  <span className="font-mono type-caption-small text-static-text-subtle">{e.className.replace("shadow-", "")}</span>
                </li>
              ))}
            </ul>
          </Section>
        ))}
      </>
    );
  }

  if (foundation.kind === "none") {
    return (
      <Section title="No motion tokens yet" description={foundation.description}>
        <p className="type-body-medium text-static-text-base">
          Add a <span className="font-mono">Motion</span> collection to StudioKIT 2.0 in Figma (for example Duration/Fast,
          Duration/Base, Duration/Slow and Easing/Standard, Easing/Enter, Easing/Exit), export the tokens, and this page
          will list them for editing like Radius and Spacing.
        </p>
      </Section>
    );
  }

  if (!index) return <p className="type-body-medium text-static-text-subtle">Loading tokens…</p>;

  if (foundation.kind === "dimension") {
    const radius = foundation.id === "radius";
    return (
      <>
        {shownGroups(foundation, colourGroup).map((g) => {
          const tokens = tokensIn(index, g.prefix);
          const heights = g.prefix.startsWith("Components/");
          return (
            <Section key={g.prefix} title={g.title}>
              <ul className={radius || heights ? "flex flex-wrap items-end gap-gap-11" : "grid gap-gap-4"}>
                {tokens.map((t) => {
                  const { prim } = currentDimension(index, t, tokenEdits);
                  const value = prim ? (Number(prim.value) >= 999 ? "full" : `${prim.value}px`) : "";
                  const label = (
                    <span className="font-mono type-caption-small text-static-text-subtle">
                      {lastSegment(t.path)} · {value}
                    </span>
                  );
                  return radius ? (
                    <li key={t.cssVar} className="grid justify-items-center gap-gap-4">
                      <div
                        className="size-size-20 border-2 border-dynamic-stroke-primary-default bg-semantic-fill-info"
                        style={{ borderRadius: `var(${t.cssVar})` }}
                      />
                      {label}
                    </li>
                  ) : heights ? (
                    // Form heights and control sizes are heights, so draw them standing up.
                    <li key={t.cssVar} className="grid justify-items-center gap-gap-4">
                      <div className="w-size-16 rounded-control-md bg-dynamic-fill-primary-default" style={{ height: `var(${t.cssVar})` }} />
                      {label}
                    </li>
                  ) : (
                    <li key={t.cssVar} className="grid grid-cols-[6rem_1fr] items-center gap-gap-5">
                      {label}
                      <div className="h-size-5 rounded-control-sm bg-dynamic-fill-primary-default" style={{ width: `var(${t.cssVar})` }} />
                    </li>
                  );
                })}
              </ul>
            </Section>
          );
        })}
        <InUse />
      </>
    );
  }

  // Colour: the chosen group as swatches; text colours as text on their fill, with contrast.
  const paths = byPath(index);
  const tokens = tokensIn(index, colourGroup + "/").filter((t) => t.kind === "color");
  return (
    <>
      <Section title={colourGroup} description={`${colourMode} theme. Switch it with the canvas theme button.`}>
        <ul className="grid grid-cols-2 gap-gap-7 sm:grid-cols-3">
          {tokens.map((t) => {
            const bgPath = backgroundFor(t.path);
            const bg = bgPath ? paths.get(bgPath) : undefined;
            const ratio = bg ? contrastFor(index, currentColour(t, tokenEdits, colourMode), currentColour(bg, tokenEdits, colourMode)) : null;
            return (
              <li key={t.cssVar} className="grid gap-gap-3">
                {bg ? (
                  <div
                    className="flex h-size-20 items-center justify-center rounded-container-sm border border-static-stroke-subtle type-label-strong-large"
                    style={{ background: `var(${bg.cssVar})`, color: `var(${t.cssVar})` }}
                  >
                    Aa
                  </div>
                ) : (
                  <div className="h-size-20 rounded-container-sm border border-static-stroke-subtle" style={{ background: `var(${t.cssVar})` }} />
                )}
                <span className="flex flex-wrap items-center gap-gap-3 type-label-small text-static-text-strong">
                  {lastSegment(t.path)}
                  {contrastBadge(ratio, t.path)}
                </span>
                <span className="truncate font-mono type-caption-small text-static-text-subtle">
                  {(currentColour(t, tokenEdits, colourMode) ?? "").replace(/^--colors-/, "")}
                </span>
              </li>
            );
          })}
        </ul>
      </Section>
      <InUse />
    </>
  );
}

// ── Panel ────────────────────────────────────────────────────────────────────
export function FoundationPanel({
  foundation,
  index,
  indexError,
  onRetryIndex,
  tokenEdits,
  onTokenEdit,
  colourMode,
  colourGroup,
  onColourGroupChange,
  changes,
  onReset,
  onSave,
  unsyncedCount,
  onOpenFigmaSync,
}: {
  foundation: Foundation;
  index: TokenIndex | null;
  indexError: string | null;
  onRetryIndex: () => void;
  tokenEdits: TokenEdits;
  onTokenEdit: (cssVar: string, mode: string, primitive: string, defaultVar: string) => void;
  colourMode: Mode;
  /** The group on show: a colour path ("Static/Text") or, for Spacing, a token prefix ("Gap/"). */
  colourGroup: string;
  onColourGroupChange: (g: string) => void;
  changes: number;
  onReset: () => void;
  onSave: () => void;
  unsyncedCount: number;
  onOpenFigmaSync: () => void;
}) {
  const editableKind = foundation.kind === "dimension" || foundation.kind === "color";

  const body = () => {
    if (!editableKind) {
      return (
        <p className="pl-gap-2 type-body-small text-static-text-base">
          {foundation.kind === "none"
            ? "Nothing to edit until motion variables exist in Figma."
            : "These are Figma styles, not variables, so the workbench shows them but can't edit them. Change them in StudioKIT 2.0, then re-export (see tokens/README.md)."}
        </p>
      );
    }
    if (!index) {
      return indexError ? (
        <Alert
          status="error"
          title="Couldn't load the tokens"
          description={`The workbench reads them from tokens/figma (${indexError}). Check the dev server is running, then retry.`}
          actionLabel="Retry"
          onAction={onRetryIndex}
        />
      ) : (
        <p className="pl-gap-2 type-caption-medium text-static-text-subtle">Loading tokens…</p>
      );
    }

    if (foundation.kind === "dimension") {
      const many = foundation.groups!.length > 2;
      return (
        <>
          {many && (
            <SelectRow
              label="Group"
              icon={<Layers />}
              options={foundation.groups!.map((g) => ({ value: g.prefix, label: g.title }))}
              value={shownGroups(foundation, colourGroup)[0].prefix}
              onChange={onColourGroupChange}
            />
          )}
          {shownGroups(foundation, colourGroup).map((g) => (
        <Folder key={g.prefix} title={g.title}>
          {tokensIn(index, g.prefix).map((t) => {
            const { steps, defaultVar, cssVar } = currentDimension(index, t, tokenEdits);
            const nameOf = (v?: string) => steps.find((s) => s.cssVar === v)?.name ?? "";
            return (
              <SliderRow
                key={t.cssVar}
                label={lastSegment(t.path)}
                icon={foundation.id === "radius" ? <SquareRoundCorner /> : g.prefix.startsWith("Components") ? <MoveVertical /> : <ArrowLeftRight />}
                scale={{ steps }}
                value={nameOf(cssVar)}
                defaultValue={nameOf(defaultVar)}
                onChange={(name) => {
                  const next = steps.find((s) => s.name === name);
                  if (next?.cssVar && defaultVar) onTokenEdit(t.cssVar, "Desktop", next.cssVar, defaultVar);
                }}
                caption={t.usedBy.length ? `${t.usedBy.length} ${t.usedBy.length === 1 ? "component" : "components"}` : undefined}
              />
            );
          })}
        </Folder>
          ))}
        </>
      );
    }

    // Colour
    const groups = colourGroups(index);
    const paths = byPath(index);
    const palette = paletteFor(index, colourMode);
    return (
      <>
        <SelectRow
          label="Group"
          icon={<Layers />}
          options={groups.map((g) => ({ value: g.path, label: `${g.path} (${g.count})` }))}
          value={colourGroup}
          onChange={onColourGroupChange}
        />
        <Folder title={`${colourGroup} · ${colourMode}`}>
          {tokensIn(index, colourGroup + "/")
            .filter((t) => t.kind === "color")
            .map((t) => {
              const defaultVar = t.modes[colourMode]?.ref;
              if (!defaultVar) {
                return (
                  <p key={t.cssVar} className="pl-gap-2 type-caption-medium text-static-text-subtle">
                    {lastSegment(t.path)} has a raw value in {colourMode}; edit it in Figma.
                  </p>
                );
              }
              const bgPath = backgroundFor(t.path);
              const bg = bgPath ? paths.get(bgPath) : undefined;
              const ratio = bg ? contrastFor(index, currentColour(t, tokenEdits, colourMode), currentColour(bg, tokenEdits, colourMode)) : null;
              return (
                <ColorRow
                  key={`${t.cssVar}-${colourMode}`}
                  label={lastSegment(t.path)}
                  value={currentColour(t, tokenEdits, colourMode) ?? defaultVar}
                  defaultValue={defaultVar}
                  swatches={palette}
                  onChange={(prim) => onTokenEdit(t.cssVar, colourMode, prim, defaultVar)}
                  caption={bg ? `on ${bg.path}` : undefined}
                  badge={contrastBadge(ratio, t.path)}
                />
              );
            })}
        </Folder>
      </>
    );
  };

  return (
    <PanelCard aria-label={`${foundation.name} controls`} className="w-full shrink-0 lg:max-h-full lg:w-80 lg:self-start lg:overflow-y-auto">
      <div className="-mx-gap-2 -mt-gap-2 flex items-center gap-gap-2 pl-gap-4">
        <span aria-hidden className="flex text-static-text-subtle [&_svg]:size-size-9">
          {ICON[foundation.id]}
        </span>
        <h2 className="mr-auto type-label-strong-medium text-static-text-strong">{foundation.name}</h2>
        <Tooltip content={foundation.description} size="small">
          <IconButton size="small" aria-label={`About ${foundation.name}`} icon={<Info />} />
        </Tooltip>
      </div>
      {editableKind && (
        <p className="-mt-gap-5 pl-gap-2 type-caption-small text-static-text-subtle">
          Edits shared tokens: every component using them changes.
        </p>
      )}
      {body()}
      {editableKind && (
        <SaveBar changes={changes} onReset={onReset} onSave={onSave} unsyncedCount={unsyncedCount} onOpenFigmaSync={onOpenFigmaSync} />
      )}
    </PanelCard>
  );
}
