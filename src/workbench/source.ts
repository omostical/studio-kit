"use client";

import * as React from "react";
import { scales, type ScaleStep } from "./scales";
import type { TokenEdits } from "./tokens";
import type { ComponentMeta, SizeValues } from "./types";
import type { SaveRequest, SaveResult } from "./server/save";

export type { SaveResult };

/** The component's size map as it is in the source file now (from /workbench/api/component/<id>). */
export function useComponentSource(id: string) {
  const [state, setState] = React.useState<{ id: string; sizes: Record<string, string> } | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const load = React.useCallback(() => {
    setError(null);
    fetch(`/workbench/api/component/${id}`)
      .then(async (r) => {
        const body = await r.json();
        if (!r.ok) throw new Error(body.error ?? `HTTP ${r.status}`);
        setState({ id, sizes: body.sizes });
      })
      .catch((e: Error) => setError(e.message));
  }, [id]);
  React.useEffect(load, [load]);
  return { sizes: state?.id === id ? state.sizes : null, error, reload: load };
}

/** A class list uses this step: its own class, or one of its aliases. */
const matchesStep = (step: ScaleStep, list: string[]) => list.includes(step.className) || !!step.aliases?.some((a) => list.includes(a));

/** Which step each control is on, read from a size's class string. */
export function deriveValues(meta: ComponentMeta, classes: string): SizeValues {
  const list = classes.split(/\s+/);
  return Object.fromEntries(
    meta.controls.map((c) => {
      const steps = scales[c.scale].steps;
      return [c.id, (steps.find((s) => matchesStep(s, list)) ?? steps[0]).name];
    })
  );
}

export function deriveAll(meta: ComponentMeta, sizes: Record<string, string>) {
  return Object.fromEntries(meta.sizes.map((s) => [s, deriveValues(meta, sizes[s] ?? "")])) as Record<string, SizeValues>;
}

/** The size's class string with each control's class swapped for its new step; other classes stay put. */
export function applyValues(meta: ComponentMeta, classes: string, values: SizeValues) {
  const list = classes.split(/\s+/).filter(Boolean);
  for (const c of meta.controls) {
    const steps = scales[c.scale].steps;
    const step = steps.find((s) => s.name === values[c.id]);
    if (!step) continue;
    // Unchanged: keep the class as written (it may be an alias from another token family).
    if (matchesStep(step, list)) continue;
    const i = list.findIndex((cls) => steps.some((s) => s.className === cls || s.aliases?.includes(cls)));
    if (i === -1) list.push(step.className);
    else list[i] = step.className;
  }
  return list.join(" ");
}

/** What to send to the save route: the sizes that changed, and every token edit. */
export function buildSaveRequest(
  meta: ComponentMeta,
  source: Record<string, string>,
  values: Record<string, SizeValues>,
  edits: TokenEdits,
  dryRun: boolean
): SaveRequest {
  const sizes: Record<string, string> = {};
  for (const s of meta.sizes) {
    const next = applyValues(meta, source[s] ?? "", values[s]);
    if (next !== source[s]) sizes[s] = next;
  }
  const tokens = Object.entries(edits).flatMap(([cssVar, modes]) =>
    Object.entries(modes).map(([mode, primitive]) => ({ cssVar, mode, primitive }))
  );
  return { dryRun, component: { id: meta.id, sizes }, tokens };
}

/** A save of token edits only (from a foundation page). */
export function buildTokenSaveRequest(edits: TokenEdits, dryRun: boolean): SaveRequest {
  const tokens = Object.entries(edits).flatMap(([cssVar, modes]) =>
    Object.entries(modes).map(([mode, primitive]) => ({ cssVar, mode, primitive }))
  );
  return { dryRun, tokens };
}

export async function postSave(req: SaveRequest): Promise<SaveResult> {
  const r = await fetch("/workbench/api/save", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(req),
  });
  const body = await r.json();
  if (!r.ok) throw new Error(body.error ?? `HTTP ${r.status}`);
  return body;
}
