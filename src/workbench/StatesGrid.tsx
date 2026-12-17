"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { ComponentMeta } from "./types";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Every variant × style, then each state and size, read-only (the workbench's Style view without the editing). */
export function StatesGrid({ meta, size, className }: { meta: ComponentMeta; size: string; /** The edited size classes, so unsaved edits show here too. */ className: string }) {
  const states = meta.states ?? ["disabled", "loading"];
  const first = { variant: meta.matrix.variants[0], appearance: meta.matrix.appearances[0] };
  return (
    <div className="grid w-full max-w-4xl gap-gap-12">
      <section aria-labelledby="states-matrix" className="grid gap-gap-9 rounded-container-lg border border-subtle bg-surface-section p-gap-11 shadow-default">
        <h3 id="states-matrix" className="type-label-strong-small text-primary">
          Variant × Style
        </h3>
        <div className="overflow-x-auto">
          <div
            role="table"
            aria-label={`${meta.name}: variant by style`}
            className="grid w-max items-center gap-x-gap-11 gap-y-gap-7"
            style={{ gridTemplateColumns: `6rem repeat(${meta.matrix.appearances.length}, auto)` }}
          >
            <div role="row" className="contents">
              <span role="columnheader" />
              {meta.matrix.appearances.map((a) => (
                <span key={a} role="columnheader" className="type-caption-strong-medium text-secondary">
                  {cap(a)}
                </span>
              ))}
            </div>
            {meta.matrix.variants.map((v) => (
              <div key={v} role="row" className="contents">
                <span role="rowheader" className="type-caption-strong-medium text-secondary">
                  {cap(v)}
                </span>
                {meta.matrix.appearances.map((a) => (
                  // Inverse is made for dark surfaces, so show it on one.
                  <div key={a} role="cell" className={cn("flex", v === "inverse" && "rounded-control-lg bg-surface-inverse p-gap-3")}>
                    {meta.render({ size, variant: v, appearance: a, className })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {states.length > 0 && (
        <section aria-labelledby="states-states" className="grid gap-gap-9 rounded-container-lg border border-subtle bg-surface-section p-gap-11 shadow-default">
          <h3 id="states-states" className="type-label-strong-small text-primary">
            States
          </h3>
          <div className="flex flex-wrap items-end gap-gap-12">
            <figure className="grid justify-items-start gap-gap-5">
              {meta.render({ size, ...first, className })}
              <figcaption className="type-caption-medium text-secondary">Default</figcaption>
            </figure>
            {states.map((state) => (
              <figure key={state} className="grid justify-items-start gap-gap-5">
                {meta.render({ size, ...first, className, state })}
                <figcaption className="type-caption-medium text-secondary">{cap(state)}</figcaption>
              </figure>
            ))}
          </div>
          <p className="type-caption-medium text-secondary">Hover, pressed and focus: try them on the Properties view, or press Tab to see the focus ring.</p>
        </section>
      )}

      <section aria-labelledby="states-sizes" className="grid gap-gap-9 rounded-container-lg border border-subtle bg-surface-section p-gap-11 shadow-default">
        <h3 id="states-sizes" className="type-label-strong-small text-primary">
          Sizes
        </h3>
        <div className="flex flex-wrap items-end gap-gap-12">
          {meta.sizes.map((s) => (
            <figure key={s} className="grid justify-items-start gap-gap-5">
              {meta.render({ size: s, ...first, className: "" })}
              <figcaption className="type-caption-medium text-secondary">{cap(s)}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
