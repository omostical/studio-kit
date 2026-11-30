"use client";

import * as React from "react";
import type { Primitive, SemanticToken, TokenIndex } from "./server/tokens";
import { contrastRatio, type Swatch } from "./ui";

export type { Primitive, SemanticToken, TokenIndex };

/** Token edits: semantic token CSS variable → mode ("Light", "Dark", "Desktop") → primitive CSS variable. */
export type TokenEdits = Record<string, Record<string, string>>;

export type ColorState = "default" | "hover" | "pressed" | "disabled";

export function useTokenIndex() {
  const [index, setIndex] = React.useState<TokenIndex | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const load = React.useCallback(() => {
    setError(null);
    fetch("/workbench/api/tokens")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setIndex)
      .catch((e: Error) => setError(e.message));
  }, []);
  React.useEffect(load, [load]);
  return { index, error, retry: load };
}

/** The mode a token's value is edited in: colours follow the canvas theme; sizes edit Desktop. */
export const modeFor = (token: SemanticToken, colourMode: "Light" | "Dark") => (token.kind === "color" ? colourMode : "Desktop");

const lastSegment = (path: string) => path.split("/").pop() ?? path;

/**
 * The scale a dimension token can be re-pointed along: the primitive family it already uses
 * (Radius, Space). Raw values (Components/Forms are plain numbers) use Space.
 */
export function dimensionOptions(index: TokenIndex, token: SemanticToken) {
  const mv = token.modes.Desktop;
  const refFamily = mv?.ref ? index.primitives.find((p) => p.cssVar === mv.ref)?.family : undefined;
  const family = refFamily ?? "Space";
  const options = index.primitives
    .filter((p) => p.family === family && typeof p.value === "number")
    .sort((a, b) => Number(a.value) - Number(b.value));
  const defaultVar = mv?.ref ?? options.find((p) => p.value === mv?.literal)?.cssVar ?? options[0]?.cssVar;
  return {
    family,
    defaultVar,
    steps: options.map((p) => ({ name: lastSegment(p.path), cssVar: p.cssVar, className: "" })),
  };
}

/** Palette for a mode: every Colors/<Mode>/* primitive, grouped by hue (alpha variants as their own group). */
export function paletteFor(index: TokenIndex, mode: "Light" | "Dark"): Swatch[] {
  return index.primitives
    .filter((p) => p.path.startsWith(`Colors/${mode}/`))
    .map((p) => {
      const [, , hue, ...rest] = p.path.split("/");
      const alpha = rest[0] === "Opacity";
      return { cssVar: p.cssVar, name: [hue, ...rest].join("/"), group: alpha ? `${hue} alpha` : hue };
    });
}

const STATE_PREFIX: Record<ColorState, string> = { default: "", hover: "hover:", pressed: "active:", disabled: "disabled:" };
const ROLES = [
  { prefix: "bg", label: "Fill", part: "container" },
  { prefix: "border", label: "Border", part: "container" },
  { prefix: "text", label: "Text", part: "label" },
] as const;

/** Reads the colour tokens (fill, border, text) for one state out of a component's colour classes. */
export function colorTokensFrom(classes: string, state: ColorState) {
  const list = classes.split(/\s+/);
  const mod = STATE_PREFIX[state];
  return ROLES.flatMap((role) => {
    const hit = list.find((c) => {
      if (!c.startsWith(`${mod}${role.prefix}-`)) return false;
      const rest = c.slice(mod.length + role.prefix.length + 1);
      return (mod !== "" || !c.includes(":")) && /^(static|dynamic|semantic|non-semantic)-/.test(rest);
    });
    if (!hit) return [];
    return [{ role: role.label, part: role.part, cssVar: "--" + hit.slice(mod.length + role.prefix.length + 1) }];
  });
}

/** Inline style for the preview: each edited token points at its new primitive, for the modes on show. */
export function previewStyle(index: TokenIndex | null, edits: TokenEdits, colourMode: "Light" | "Dark") {
  const style: Record<string, string> = {};
  if (!index) return style;
  for (const [cssVar, modes] of Object.entries(edits)) {
    const token = index.tokens[cssVar];
    if (!token) continue;
    const prim = modes[modeFor(token, colourMode)];
    if (prim) style[cssVar] = `var(${prim})`;
  }
  return style;
}

export const countEdits = (edits: TokenEdits) => Object.values(edits).reduce((n, m) => n + Object.keys(m).length, 0);

export function primitiveName(index: TokenIndex | null, cssVar?: string) {
  const p = index?.primitives.find((x) => x.cssVar === cssVar);
  return p ? p.path : cssVar ?? "";
}

export function primitiveValue(index: TokenIndex | null, cssVar?: string) {
  const v = index?.primitives.find((x) => x.cssVar === cssVar)?.value;
  return typeof v === "string" ? v : undefined;
}

/** Contrast between two primitives (text on fill), or null when either is translucent or unknown. */
export function contrastFor(index: TokenIndex, textVar?: string, fillVar?: string) {
  return contrastRatio(primitiveValue(index, textVar), primitiveValue(index, fillVar));
}
