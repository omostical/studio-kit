"use client";

/**
 * Stable batch 8 review: Action Bar and Select Tile, code vs Figma (StudioKIT 2.0). Unlike batch 7, every option is
 * rendered live side by side, and each component opens with a preview that combines the current choices, so the
 * choices can be judged as working UI. The option renders are page-local looks built from kit components and
 * tokens; they exist only to compare options and are replaced by the real components once decided. Not a product
 * screen. "Copy decisions" copies the choices to paste back.
 */

import * as React from "react";
import { Check, Download, Image as ImageIcon, MoreHorizontal, Share, Trash2, Users, X, Building2 } from "@omostical/studio-kit/icons";
import { ActionBar, Badge, SelectTile, SelectTileGroup, Button, DropdownMenuItem, IconButton, RadioButton, RadioGroup, Switch, Typography } from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

type Choices = Record<string, string>;

interface Option {
  value: string;
  label: string;
}

interface Difference {
  id: string;
  component: "Action Bar" | "Select Tile";
  title: string;
  figma: string;
  code: string;
  options: Option[];
  recommended: string;
  why: string;
}

const FIGMA = { value: "figma", label: "Match Figma" };
const CODE = { value: "code", label: "Keep code" };

const DIFFERENCES: Difference[] = [
  /* ---------- Action Bar ---------- */
  {
    id: "AB-1",
    component: "Action Bar",
    title: "Padding",
    figma: "16px above and below, 20px at the sides (Gap/9, Gap/11): the bar is 60px high.",
    code: "4px on every side (Gap/3): the bar is 36px high, the buttons nearly touch its edge.",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "The bar floats over a busy table; the extra room makes it read as its own surface, and it matches Figma.",
  },
  {
    id: "AB-2",
    component: "Action Bar",
    title: "Shadow",
    figma: "Elevation/Medium (outline + 8px blur).",
    code: "Elevation/High (outline + 40px blur), the shadow Modals use.",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "The bar doesn't block the page like a Modal; Medium lifts it without making it the loudest thing on screen.",
  },
  {
    id: "AB-3",
    component: "Action Bar",
    title: "Clear and More buttons",
    figma: "The × and ··· are Border Icon Buttons, like the actions between them.",
    code: "The × and ··· are Ghost Icon Buttons; the actions are Border.",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "One style for every control in the bar; the ghost × read as a label next to the count.",
  },
  {
    id: "AB-4",
    component: "Action Bar",
    title: "Between the count and the actions",
    figma: "No line: 16px between × and the count, then 56px (Gap/19) before the actions.",
    code: "A vertical divider, with 4px between every item.",
    options: [FIGMA, CODE, { value: "space-24", label: "No line, 24px (Gap/12)" }],
    recommended: "figma",
    why: "Space alone groups the selection and its actions, as in Figma. At 375px the bar scrolls sideways either way.",
  },
  {
    id: "AB-5",
    component: "Action Bar",
    title: "Count colour",
    figma: "\"2 selected\" in Label/Strong/Small, text/body.",
    code: "Label/Strong/Small, text/primary.",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Same rule as the Filter Button label (FB-4): the actions carry the emphasis, the count is information.",
  },
  /* ---------- Select Tile ---------- */
  {
    id: "ST-1",
    component: "Select Tile",
    title: "Layout",
    figma: "One row, 64px: the 20px entity before the title, description under the title, suffix at the far right.",
    code: "A card: entity and marker on a top row, then title (suffix at its end) and description.",
    options: [FIGMA, CODE, { value: "both", label: "Both: a layout prop, row by default" }],
    recommended: "figma",
    why: "Figma only has the row; it's compact and lines tiles up in one column on phones. The card shape fits plan pickers with prices, so a prop keeps it if you want both.",
  },
  {
    id: "ST-2",
    component: "Select Tile",
    title: "Selected marker",
    figma: "No marker: only the border turns brand.",
    code: "A round check (square for multiple) in the top-right corner.",
    options: [{ value: "end", label: "Marker at the right end" }, FIGMA, CODE],
    recommended: "end",
    why: "Selection can't be colour alone (AGENTS.md rule 5), so keep a marker; in the row layout it sits where Figma's suffix does.",
  },
  {
    id: "ST-3",
    component: "Select Tile",
    title: "Suffix",
    figma: "The suffix example is a Switch.",
    code: "A price or Badge, as text at the end of the title row.",
    options: [CODE, FIGMA],
    recommended: "code",
    why: "A Switch inside a tile that is itself a radio puts one control in another: two things to press, and screen readers can't name it.",
  },
  {
    id: "ST-4",
    component: "Select Tile",
    title: "Corners",
    figma: "10px (Corner Radius/Container/md).",
    code: "12px (Container/lg).",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Tiles sit inside forms and Cards; 10px nests under the Card's 12px.",
  },
  {
    id: "ST-5",
    component: "Select Tile",
    title: "Padding",
    figma: "12px above and below, 16px at the sides (Gap/7, Gap/9).",
    code: "16px on every side (Gap/9).",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Goes with the row layout; with the card layout 16px all round reads better.",
  },
  {
    id: "ST-6",
    component: "Select Tile",
    title: "Selected edge",
    figma: "1px border/brand-strong, field background, Forms/Active shadow.",
    code: "2px: border/brand-strong plus a 1px inner ring, surface background.",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "With the marker carrying the state, a 1px edge is enough and matches the Inputs.",
  },
  {
    id: "ST-7",
    component: "Select Tile",
    title: "Edge at rest and disabled",
    figma: "Rest border/control; disabled border/control-disabled with greyed text.",
    code: "Rest border/default; disabled is the whole tile at 50% opacity.",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "A tile is a control, so it takes the control borders like Checkbox and Input; opacity also fades the marker and entity unevenly.",
  },
  {
    id: "ST-8",
    component: "Select Tile",
    title: "Entity colour",
    figma: "Icon - Strong (text/primary).",
    code: "text/secondary.",
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "The icon names the option; at 20px a lighter grey reads as disabled.",
  },
];

const COMPONENTS = ["Action Bar", "Select Tile"] as const;

/** What the team chose on 2026-12-20, applied to ActionBar and SelectTile; both are now stable. */
const DECIDED: Choices = { "AB-1": "figma", "AB-2": "figma", "AB-3": "figma", "AB-4": "space-24", "AB-5": "figma", "ST-1": "code", "ST-2": "figma", "ST-3": "code", "ST-4": "figma", "ST-5": "figma", "ST-6": "figma", "ST-7": "figma", "ST-8": "figma" };

/* ---------- Action Bar look ---------- */

/** The Action Bar with each choice applied, built from kit Buttons and tokens. For comparing options only. */
function ActionBarLook({ c }: { c: Choices }) {
  const border = c["AB-3"] === "figma";
  const between = c["AB-4"];
  return (
    <div
      role="toolbar"
      aria-label="Selection actions (preview)"
      className={cn(
        "flex w-fit max-w-full items-center overflow-x-auto rounded-container-lg bg-surface-overlay",
        c["AB-1"] === "figma" ? "px-gap-11 py-gap-9" : "p-gap-3",
        c["AB-2"] === "figma" ? "shadow-elevation-medium" : "shadow-elevation-high",
        between === "code" ? "gap-gap-3" : between === "figma" ? "gap-gap-19" : "gap-gap-12"
      )}
    >
      <div className={cn("flex shrink-0 items-center", between === "code" ? "gap-gap-3" : "gap-gap-9")}>
        <IconButton size="small" appearance={border ? "border" : "ghost"} icon={<X />} aria-label="Clear selection" />
        <span className={cn("whitespace-nowrap type-label-strong-small", between === "code" && "px-gap-3", c["AB-5"] === "figma" ? "text-body" : "text-primary")}>
          2 selected
        </span>
      </div>
      {between === "code" && <span aria-hidden="true" className="mx-gap-2 h-size-11 shrink-0 border-l border-default" />}
      <div className={cn("flex shrink-0 items-center", between === "code" ? "gap-gap-3" : "gap-gap-5")}>
        <Button size="small" variant="secondary" appearance="border" prefixIcon={<Share />}>
          Export
        </Button>
        <Button size="small" variant="secondary" appearance="border" prefixIcon={<Download />}>
          Download
        </Button>
        <Button size="small" variant="danger" appearance="border" prefixIcon={<Trash2 />}>
          Delete
        </Button>
        <IconButton size="small" appearance={border ? "border" : "ghost"} icon={<MoreHorizontal />} aria-label="More actions" />
      </div>
    </div>
  );
}

/* ---------- Select Tile look ---------- */

const PLANS = [
  { value: "team", title: "Team", description: "Up to 10 people, 100 GB", price: "$48 / mo", icon: <Users /> },
  { value: "business", title: "Business", description: "Up to 50 people, 1 TB, SSO", price: "$120 / mo", icon: <Building2 />, badge: true },
  { value: "enterprise", title: "Enterprise", description: "Talk to sales for a quote", price: "Custom", icon: <ImageIcon />, disabled: true },
];

/** A Select Tile group with each choice applied: real radios, styled from tokens. For comparing options only. */
function SelectTileLook({ c, name }: { c: Choices; name: string }) {
  const [value, setValue] = React.useState("business");
  const row = c["ST-1"] !== "code";
  const marker = c["ST-2"];
  const figmaEdge = c["ST-6"] === "figma";
  const controlEdges = c["ST-7"] === "figma";
  const showMarker = marker !== "figma";
  const markerAtEnd = marker === "end" || (marker === "code" && row);
  return (
    <fieldset className="m-0 flex w-full min-w-0 flex-col gap-gap-5 border-0 p-0">
      <legend className="sr-only">Choose a plan (preview)</legend>
      <div className={cn("grid w-full gap-gap-5", row ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3")}>
        {PLANS.map((p) => {
          const selected = value === p.value;
          const disabled = !!p.disabled;
          const suffix =
            c["ST-3"] === "figma" ? (
              <span aria-hidden="true" className="pointer-events-none inline-flex">
                <Switch size="large" tabIndex={-1} aria-hidden="true" />
              </span>
            ) : p.badge ? (
              <Badge status="info" size="small">
                Popular
              </Badge>
            ) : (
              <span className="whitespace-nowrap type-label-small text-secondary">{p.price}</span>
            );
          const markerEl = showMarker && (
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex size-size-11 shrink-0 items-center justify-center rounded-control-full border",
                selected ? "border-transparent bg-fill-brand" : controlEdges && disabled ? "border-control-disabled bg-field" : "border-control bg-field"
              )}
            >
              {selected && (marker === "code" ? <Check strokeWidth={2} className="size-size-7 text-on-brand" /> : <span className="size-size-5 rounded-control-full bg-field" />)}
            </span>
          );
          const entity = (
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex shrink-0 [&_svg]:size-size-11",
                controlEdges && disabled ? "text-control-disabled" : c["ST-8"] === "figma" ? "text-primary" : "text-secondary"
              )}
            >
              {p.icon}
            </span>
          );
          const titleCls = cn("type-label-strong-small", controlEdges && disabled ? "text-control-disabled" : "text-primary");
          const descCls = cn("type-body-small", controlEdges && disabled ? "text-control-disabled" : "text-secondary");
          return (
            <label
              key={p.value}
              className={cn(
                "relative flex cursor-pointer border transition-[border-color,box-shadow] duration-150 has-[input:focus-visible]:shadow-focus-base",
                c["ST-4"] === "figma" ? "rounded-container-md" : "rounded-container-lg",
                c["ST-5"] === "figma" ? "px-gap-9 py-gap-7" : "p-gap-9",
                row ? "items-center gap-gap-5" : "flex-col gap-gap-7",
                selected
                  ? figmaEdge
                    ? "border-brand-strong bg-field shadow-forms-active"
                    : "border-brand-strong bg-surface ring-1 ring-inset ring-border-brand-strong"
                  : cn("bg-surface", controlEdges ? (disabled ? "border-control-disabled" : "border-control hover:border-control-hover") : "border-default hover:border-control-hover"),
                disabled && "pointer-events-none",
                disabled && !controlEdges && "opacity-50"
              )}
            >
              {/* eslint-disable-next-line no-restricted-syntax -- review-only look: SelectTile's own radio, restyled per option to compare them; not a gap */}
              <input
                type="radio"
                name={name}
                value={p.value}
                checked={selected}
                disabled={disabled}
                onChange={() => setValue(p.value)}
                className="sr-only"
              />
              {row ? (
                <>
                  <span className="flex min-w-0 flex-1 items-start gap-gap-3">
                    {entity}
                    <span className="flex min-w-0 flex-col gap-gap-3">
                      <span className={titleCls}>{p.title}</span>
                      <span className={descCls}>{p.description}</span>
                    </span>
                  </span>
                  {suffix}
                  {markerAtEnd && markerEl}
                </>
              ) : (
                <>
                  <span className="flex items-start justify-between gap-gap-5">
                    {entity}
                    {showMarker && !markerAtEnd ? markerEl : null}
                    {marker === "end" && markerEl}
                  </span>
                  <span className="flex flex-col gap-gap-2">
                    <span className="flex items-start justify-between gap-gap-5">
                      <span className={titleCls}>{p.title}</span>
                      {suffix}
                    </span>
                    <span className={descCls}>{p.description}</span>
                  </span>
                </>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function Look({ component, c, name }: { component: (typeof COMPONENTS)[number]; c: Choices; name: string }) {
  return component === "Action Bar" ? <ActionBarLook c={c} /> : <SelectTileLook c={c} name={name} />;
}

/* ---------- Page ---------- */

function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-size-20 min-w-0 items-center justify-center rounded-container-md bg-surface-muted p-gap-9", className)}>
      {children}
    </div>
  );
}

export default function StableBatch8Review() {
  const [choices, setChoices] = React.useState<Choices>(() => Object.fromEntries(DIFFERENCES.map((d) => [d.id, DECIDED[d.id] ?? d.recommended])));
  const all = (v: "figma" | "code") => Object.fromEntries(DIFFERENCES.map((d) => [d.id, d.options.some((o) => o.value === v) ? v : d.recommended]));

  const decisions = [
    "Stable batch 8 decisions",
    ...COMPONENTS.flatMap((component) => [
      `${component}:`,
      ...DIFFERENCES.filter((d) => d.component === component).map(
        (d) => `- ${d.id} ${d.title}: ${d.options.find((o) => o.value === choices[d.id])?.label}`
      ),
    ]),
  ].join("\n");

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-gap-14 px-gap-9 py-gap-14">
      <header className="flex flex-col gap-gap-5">
        <Typography variant="title-small" as="h1">
          Stable batch 8: Action Bar and Select Tile
        </Typography>
        <Typography variant="body-medium" tone="subtle">
          Every difference between code and StudioKIT 2.0, with each option rendered live. Decided on 2026-12-20 and
          applied: both components are now stable. The choices show the decisions; &ldquo;Code today&rdquo; is the code
          before them, and the real components below show the result.
        </Typography>
        <div>
          <CopyDecisions text={decisions} />
        </div>
      </header>

      {COMPONENTS.map((component) => {
        const diffs = DIFFERENCES.filter((d) => d.component === component);
        const slug = component === "Action Bar" ? "ab" : "st";
        return (
          <section key={component} className="flex flex-col gap-gap-9">
            <Typography variant="subtitle-small" as="h2">
              {component}
            </Typography>

            <article className="flex flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
              <Typography variant="label-strong-medium" as="h3">
                Side by side
              </Typography>
              <div className="flex flex-col gap-gap-9">
                {[
                  { key: "choice", label: "Decided", c: choices },
                  { key: "figma", label: "All Figma", c: all("figma") },
                  { key: "code", label: "Code before", c: all("code") },
                ].map((v) => (
                  <div key={v.key} className="flex min-w-0 flex-col gap-gap-5">
                    <span className="type-label-strong-small text-secondary">{v.label}</span>
                    <Stage>
                      <Look component={component} c={v.c} name={`${slug}-${v.key}`} />
                    </Stage>
                  </div>
                ))}
              </div>
              {component === "Action Bar" && (
                <div className="flex min-w-0 flex-col gap-gap-5">
                  <span className="type-label-strong-small text-secondary">The real component, after the decisions (in place)</span>
                  <Stage>
                    <ActionBar
                      count={2}
                      floating={false}
                      onClear={() => {}}
                      moreActions={<DropdownMenuItem>Duplicate</DropdownMenuItem>}
                    >
                      <Button size="small" variant="secondary" appearance="border" prefixIcon={<Share />}>
                        Export
                      </Button>
                      <Button size="small" variant="secondary" appearance="border" prefixIcon={<Download />}>
                        Download
                      </Button>
                      <Button size="small" variant="danger" appearance="border" prefixIcon={<Trash2 />}>
                        Delete
                      </Button>
                    </ActionBar>
                  </Stage>
                </div>
              )}
              {component === "Select Tile" && (
                <div className="flex min-w-0 flex-col gap-gap-5">
                  <span className="type-label-strong-small text-secondary">The real component, after the decisions</span>
                  <Stage>
                    <SelectTileGroup label="Choose a plan" hideLabel defaultValue="business" className="w-full">
                      {PLANS.map((p) => (
                        <SelectTile
                          key={p.value}
                          value={p.value}
                          title={p.title}
                          description={p.description}
                          entity={p.icon}
                          disabled={p.disabled}
                          suffix={p.badge ? <Badge status="info" size="small">Popular</Badge> : p.price}
                        />
                      ))}
                    </SelectTileGroup>
                  </Stage>
                </div>
              )}
            </article>

            {diffs.map((d) => (
              <article key={d.id} className="flex flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
                <Typography variant="label-strong-medium" as="h3">
                  {d.id} · {d.title}
                </Typography>
                <div className="grid grid-cols-1 gap-gap-9">
                  {d.options.map((o) => {
                    const active = choices[d.id] === o.value;
                    return (
                      <div key={o.value} className="flex min-w-0 flex-col gap-gap-5">
                        <span className={cn("type-label-strong-small", active ? "text-brand" : "text-secondary")}>
                          {o.label}
                          {active ? " (chosen)" : ""}
                        </span>
                        <Stage className={cn("border", active ? "border-brand" : "border-transparent")}>
                          <Look component={component} c={{ ...choices, [d.id]: o.value }} name={`${d.id}-${o.value}`} />
                        </Stage>
                      </div>
                    );
                  })}
                </div>
                <dl className="m-0 grid gap-gap-5 md:grid-cols-2">
                  <div className="flex flex-col gap-gap-2">
                    <dt className="type-label-strong-small text-secondary">Figma</dt>
                    <dd className="m-0 type-body-medium text-body">{d.figma}</dd>
                  </div>
                  <div className="flex flex-col gap-gap-2">
                    <dt className="type-label-strong-small text-secondary">Code</dt>
                    <dd className="m-0 type-body-medium text-body">{d.code}</dd>
                  </div>
                </dl>
                <p className="m-0 type-body-medium text-secondary">
                  <span className="type-label-strong-small text-primary">Recommendation: </span>
                  {d.options.find((o) => o.value === d.recommended)?.label}. {d.why}
                </p>
                <RadioGroup
                  label="Decision"
                  orientation="horizontal"
                  value={choices[d.id]}
                  onValueChange={(v) => setChoices((prev) => ({ ...prev, [d.id]: v }))}
                >
                  {d.options.map((o) => (
                    <RadioButton key={o.value} value={o.value} label={o.label} />
                  ))}
                </RadioGroup>
              </article>
            ))}
          </section>
        );
      })}
    </main>
  );
}
