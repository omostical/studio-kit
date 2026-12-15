"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/Tag";
import { CanvasFrame } from "@/workbench/Canvas";
import { Breakdown } from "@/workbench/Breakdown";
import { LivePreview, PropsPanel } from "@/workbench/PropsPanel";
import { defaultsOf, type Playground, type PropValues } from "@/workbench/props";
import type { Theme } from "@/workbench/Sidebar";
import type { ComponentMeta } from "@/workbench/types";
import { ChoiceRow, PanelCard, Segmented } from "@/workbench/ui";

type View = "properties" | "states" | "anatomy";
const VIEWS: { value: View; label: string }[] = [
  { value: "properties", label: "Properties" },
  { value: "states", label: "States" },
  { value: "anatomy", label: "Anatomy" },
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Every variant × style, then each state and size, read-only (the workbench's Style view without the editing). */
function StatesGrid({ meta, size }: { meta: ComponentMeta; size: string }) {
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
                    {meta.render({ size, variant: v, appearance: a, className: "" })}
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
              {meta.render({ size, ...first, className: "" })}
              <figcaption className="type-caption-medium text-secondary">Default</figcaption>
            </figure>
            {states.map((state) => (
              <figure key={state} className="grid justify-items-start gap-gap-5">
                {meta.render({ size, ...first, className: "", state })}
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

/**
 * A component on the docs site, in the workbench's look: the dotted canvas with a view switch and a controls panel.
 * Properties: one live instance driven by the panel. States: every variant, style, state and size. Anatomy: the
 * parts as a tree (click one to read about it). Editing sizes and colours stays in the workbench.
 */
export function ComponentCanvas({ meta, playground }: { meta: ComponentMeta; playground: Playground }) {
  const [view, setView] = React.useState<View>("properties");
  const [theme, setTheme] = React.useState<Theme>("light");
  const [panelOpen, setPanelOpen] = React.useState(true);
  const [dots, setDots] = React.useState(true);
  const [values, setValues] = React.useState<PropValues>(() => defaultsOf(playground.props));
  const [size, setSize] = React.useState(meta.sizes.includes("medium") ? "medium" : meta.sizes[0]);
  const [part, setPart] = React.useState("all");

  // The canvas starts in the site's theme and follows the site's light/dark switch; its own moon button still flips it.
  React.useEffect(() => {
    const root = document.documentElement;
    const sync = () => setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const selected = part === "all" ? null : meta.parts.find((p) => p.id === part);

  const panel =
    view === "properties" ? (
      <PropsPanel
        playground={playground}
        values={values}
        onChange={setValues}
        canvasTheme={theme}
        onCanvasThemeChange={setTheme}
        dots={dots}
        onDotsChange={setDots}
        note="These controls change only this preview. To change the component itself, open it in the workbench."
      />
    ) : view === "states" ? (
      <PanelCard className="w-full lg:w-80" aria-label="States controls">
        <h3 className="type-label-strong-medium text-primary">{meta.name} states</h3>
        <ChoiceRow label="Size" options={meta.sizes} value={size} onChange={setSize} />
        <p className="type-caption-medium text-secondary">Every variant and style at this size. Switch the canvas to dark with the moon in the toolbar.</p>
      </PanelCard>
    ) : (
      <PanelCard className="w-full lg:w-80" aria-label="Part details">
        <h3 className="type-label-strong-medium text-primary">{selected ? selected.label : meta.name}</h3>
        <p className="type-body-small text-body">{selected ? selected.description : meta.description}</p>
        <dl className="grid gap-gap-5">
          <div className="grid gap-gap-2">
            <dt className="type-caption-strong-medium text-secondary">File</dt>
            <dd className="break-all font-code type-caption-medium text-primary">{selected ? selected.file : meta.file}</dd>
          </div>
          {selected && (
            <div className="grid justify-items-start gap-gap-2">
              <dt className="type-caption-strong-medium text-secondary">Built on</dt>
              <dd>
                <Tag size="small" emphasis="border" rounded color={selected.source === "radix" ? "teal" : "brand"}>
                  {selected.source === "radix" ? "Radix" : "Custom"}
                </Tag>
              </dd>
            </div>
          )}
        </dl>
        <p className="type-caption-medium text-secondary">
          {meta.parts.length} parts. Click a card in the tree to read about it; to change sizes and colours, open the workbench.
        </p>
      </PanelCard>
    );

  return (
    <CanvasFrame
      className="flex-none md:m-0 lg:h-[44rem]"
      fit={view !== "anatomy"}
      toolbarStart={<Segmented label="View" hideLabel value={view} onChange={setView} options={VIEWS} />}
      previewStyle={{}}
      theme={theme}
      onThemeChange={setTheme}
      dots={dots}
      onDotsChange={setDots}
      panelOpen={panelOpen}
      onTogglePanel={() => setPanelOpen((o) => !o)}
      panel={panel}
    >
      {view === "properties" ? (
        <LivePreview playground={playground} values={values} />
      ) : view === "states" ? (
        <StatesGrid meta={meta} size={size} />
      ) : (
        <Breakdown meta={meta} size={size} values={null} className="" part={part} onSelect={setPart} />
      )}
    </CanvasFrame>
  );
}
