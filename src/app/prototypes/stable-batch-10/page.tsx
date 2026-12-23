"use client";

/**
 * Stable batch 10 review: Skeleton and Empty State, code-only components with no Figma design. Each difference is a
 * choice the code made on its own that a designer confirms here (the review stands in for Figma, see
 * .agents/rules/components.md). Every option is rendered live side by side, and a switch swaps the loading looks for
 * the real content. The looks are page-local, drawn from tokens to compare options only. Not a product screen.
 */

import * as React from "react";
import { Search, Users } from "@omostical/studio-kit/icons";
import {
  Button,
  EmptyState,
  Entity,
  LinkButton,
  RadioButton,
  RadioGroup,
  Skeleton,
  SkeletonGroup,
  Switch,
  Typography,
} from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

type Choices = Record<string, string>;
type Area = "Skeleton" | "Empty State";

interface Difference {
  id: string;
  component: Area;
  title: string;
  today: string;
  options: { value: string; label: string }[];
  recommended: string;
  why: string;
}

const KEEP = { value: "code", label: "Keep code" };

const DIFFERENCES: Difference[] = [
  {
    id: "SK-1",
    component: "Skeleton",
    title: "Shape colour",
    today: "bg/surface-muted, a 4% tint in light. The pulse halves it at its lowest point.",
    options: [KEEP, { value: "strong", label: "One step stronger (bg/surface-hover, 8% in light)" }],
    recommended: "strong",
    why: "At 4%, fading to 2%, the shapes nearly disappear on a white Card, so the area can look empty instead of loading.",
  },
  {
    id: "SK-2",
    component: "Skeleton",
    title: "Movement",
    today: "A slow pulse. With reduced motion on, the shapes stay still.",
    options: [KEEP, { value: "shimmer", label: "A sweep (shimmer)" }, { value: "still", label: "Still" }],
    recommended: "code",
    why: "The pulse is the quietest sign that something is happening. A sweep draws the eye on a screen full of rows, and still shapes can look like a broken page.",
  },
  {
    id: "SK-3",
    component: "Skeleton",
    title: "Height of a text line",
    today: "Each line is 12px with 8px between lines, so a block is 8px shorter than the real text (13/20).",
    options: [KEEP, { value: "box", label: "Same 12px bar, inside a 20px line" }],
    recommended: "box",
    why: "A paragraph then takes exactly its real height, so the content below it doesn't move. Two-line people rows don't gain: they go from 4px too short to 4px too tall, because their second line is 12/16. Set a row height for those, as Team members does.",
  },
  {
    id: "SK-4",
    component: "Skeleton",
    title: "Ends of a text line",
    today: "4px corners (Control/sm).",
    options: [KEEP, { value: "round", label: "Fully round" }],
    recommended: "code",
    why: "4px matches the small parts of the kit; round bars look like Tags or progress bars.",
  },
  {
    id: "ES-1",
    component: "Empty State",
    title: "Icon",
    today: "The icon sits in a grey 36px tile with 8px corners.",
    options: [KEEP, { value: "border", label: "White tile with a border" }, { value: "plain", label: "Icon only, no tile" }],
    recommended: "code",
    why: "The tile gives the message a centre without looking like a button, which a bordered tile does.",
  },
  {
    id: "ES-2",
    component: "Empty State",
    title: "Title size in a Card (small)",
    today: "16/20 medium weight. The Card's own title is 13/20.",
    options: [KEEP, { value: "13", label: "13px, the same as a Card title" }],
    recommended: "13",
    why: "Today the message is larger than the title of the Card it sits in, which turns the hierarchy upside down.",
  },
  {
    id: "ES-3",
    component: "Empty State",
    title: "Space above and below in a Card (small)",
    today: "24px (Gap/12). Team members and Billing had each built their own with 40px.",
    options: [KEEP, { value: "40", label: "40px (Gap/16)" }],
    recommended: "40",
    why: "DESIGN.md names Gap/16 as the empty-state padding, and both screens chose it on their own. The large size already uses it.",
  },
  {
    id: "ES-4",
    component: "Empty State",
    title: "Button when a search finds nothing",
    today: "The guidance says usually one Primary button, with no difference between nothing yet and no results.",
    options: [
      { value: "border", label: "Border for no results, Primary for nothing yet" },
      { value: "code", label: "Keep code: Primary for both" },
    ],
    recommended: "border",
    why: "Clearing filters is a way back, not the main task. This changes the written guidance only; the button is passed in by the screen.",
  },
];

const AREAS: Area[] = ["Skeleton", "Empty State"];

/** What the team chose on 2026-12-22, applied: both components are now stable. */
const DECIDED: Choices = { "SK-1": "strong", "SK-2": "code", "SK-3": "box", "SK-4": "code", "ES-1": "code", "ES-2": "13", "ES-3": "40", "ES-4": "border" };
/** The code before the review. */
const BEFORE: Choices = Object.fromEntries(DIFFERENCES.map((d) => [d.id, "code"]));

/* ---------- Skeleton ---------- */

const PEOPLE = [
  { name: "Amara Okafor", email: "amara@northwind.co" },
  { name: "Jonas Lind", email: "jonas@northwind.co" },
  { name: "Mei Tanaka", email: "mei@northwind.co" },
];
const NOTE =
  "People you invite get an email with a link to join. They can open the projects you share with them as soon as they accept, and you can change their role at any time.";

/** One placeholder shape with the SK-1 colour and SK-2 movement applied. */
function Shape({ c, className }: { c: Choices; className: string }) {
  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden",
        c["SK-1"] === "strong" ? "bg-surface-hover" : "bg-surface-muted",
        c["SK-2"] === "code" && "motion-safe:animate-pulse",
        className
      )}
    >
      {c["SK-2"] === "shimmer" && (
        <span
          className="absolute inset-0 bg-linear-to-r from-transparent via-bg-surface to-transparent motion-reduce:hidden"
          style={{ animation: "batch10-sweep 1.6s linear infinite" }}
        />
      )}
    </span>
  );
}

function Lines({ c, widths }: { c: Choices; widths: string[] }) {
  const bar = c["SK-4"] === "round" ? "rounded-control-full" : "rounded-control-sm";
  return (
    <span className={cn("flex w-full flex-col", c["SK-3"] !== "box" && "gap-gap-5")}>
      {widths.map((w, i) => (
        <span key={i} className={cn("flex items-center", c["SK-3"] === "box" && "h-size-11")}>
          <Shape c={c} className={cn("h-size-7", bar, w)} />
        </span>
      ))}
    </span>
  );
}

/** Three people and a paragraph, loading or loaded, so the change in height is visible. For comparing options only. */
function SkeletonLook({ c, loaded }: { c: Choices; loaded: boolean }) {
  return (
    <div className="flex w-full max-w-xs flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
      {loaded ? (
        <p className="m-0 line-clamp-3 type-body-medium text-body">{NOTE}</p>
      ) : (
        <div aria-hidden="true">
          <Lines c={c} widths={["w-full", "w-full", "w-3/5"]} />
        </div>
      )}
      <div className="flex flex-col gap-gap-9 border-t border-default pt-gap-9">
        {PEOPLE.map((p, i) =>
          loaded ? (
            <Entity key={p.name} type="avatar" name={p.name} title={p.name} description={p.email} />
          ) : (
            <div key={p.name} aria-hidden="true" className="flex items-center gap-gap-7">
              <Shape c={c} className="size-size-14 rounded-control-full" />
              <Lines c={c} widths={[i === 1 ? "w-2/5" : "w-1/2", "w-3/4"]} />
            </div>
          )
        )}
      </div>
    </div>
  );
}

/** The same card built from the component as it is now. */
function RealSkeleton() {
  return (
    <SkeletonGroup
      label="Loading people"
      className="flex w-full max-w-xs flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default"
    >
      <Skeleton lines={3} />
      <div className="flex flex-col gap-gap-9 border-t border-default pt-gap-9">
        {PEOPLE.map((p) => (
          <div key={p.name} className="flex items-center gap-gap-7">
            <Skeleton shape="circle" />
            <Skeleton lines={2} />
          </div>
        ))}
      </div>
    </SkeletonGroup>
  );
}

/* ---------- Empty State ---------- */

/** A Card with an empty state in it, options applied. For comparing options only. */
function EmptyLook({ c, search }: { c: Choices; search?: boolean }) {
  const icon = c["ES-1"];
  return (
    <div className="flex w-full max-w-xs flex-col rounded-container-lg bg-surface shadow-default">
      <span className="border-b border-default p-gap-9 type-label-strong-small text-primary">Members</span>
      <div className={cn("flex flex-col items-center gap-gap-7 px-gap-9 text-center", c["ES-3"] === "40" ? "py-gap-16" : "py-gap-12")}>
        <span
          aria-hidden="true"
          className={cn(
            "flex items-center justify-center text-secondary",
            icon === "plain" ? "[&_svg]:size-size-12" : "size-size-15 rounded-container-sm [&_svg]:size-size-10",
            icon === "code" && "bg-surface-muted",
            icon === "border" && "border border-default bg-surface shadow-default"
          )}
        >
          {search ? <Search /> : <Users />}
        </span>
        <div className="flex max-w-sm flex-col gap-gap-3">
          <p className={cn("m-0 text-primary", c["ES-2"] === "13" ? "type-label-strong-small" : "type-label-strong-medium")}>
            {search ? "No members match “acme”" : "No members yet"}
          </p>
          <p className="m-0 type-body-medium text-secondary">
            {search ? "Check the spelling, or clear the search to see everyone." : "Invite the people you work with. They show up here."}
          </p>
        </div>
        {search && c["ES-4"] === "border" ? (
          <Button variant="secondary" appearance="border" size="small">
            Clear filters
          </Button>
        ) : (
          <Button size="small">{search ? "Clear filters" : "Invite people"}</Button>
        )}
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-wrap items-center justify-center gap-gap-9 rounded-container-md bg-surface-muted p-gap-9", className)}>
      {children}
    </div>
  );
}

function Look({ d, c, loaded }: { d: Difference; c: Choices; loaded: boolean }) {
  if (d.component === "Skeleton") return <SkeletonLook c={c} loaded={loaded} />;
  return <EmptyLook c={c} search={d.id === "ES-4"} />;
}

export default function StableBatch10Review() {
  const [choices, setChoices] = React.useState<Choices>(() => Object.fromEntries(DIFFERENCES.map((d) => [d.id, DECIDED[d.id] ?? d.recommended])));
  const [loaded, setLoaded] = React.useState(false);

  const decisions = [
    "Stable batch 10 decisions",
    ...AREAS.flatMap((area) => [
      `${area}:`,
      ...DIFFERENCES.filter((d) => d.component === area).map(
        (d) => `- ${d.id} ${d.title}: ${d.options.find((o) => o.value === choices[d.id])?.label}`
      ),
    ]),
  ].join("\n");

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-gap-14 px-gap-9 py-gap-14">
      <style>{"@keyframes batch10-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }"}</style>
      <header className="flex flex-col gap-gap-5">
        <Typography variant="title-small" as="h1">
          Stable batch 10: Skeleton and Empty State
        </Typography>
        <Typography variant="body-medium" tone="subtle">
          Neither is designed in Figma yet, so these are the choices the code made on its own. Every option is
          rendered live. Decided on 2026-12-22 and applied: both are now stable, and get checked against Figma once
          designed. To see them in use, pick Loading or Empty under “Preview state” in these screens.
        </Typography>
        <div className="flex flex-wrap items-center gap-gap-9">
          <CopyDecisions text={decisions} />
          <LinkButton asChild>
            <a href="/prototypes/team-members">Team members</a>
          </LinkButton>
          <LinkButton asChild>
            <a href="/prototypes/billing-settings">Billing settings</a>
          </LinkButton>
        </div>
      </header>

      {AREAS.map((area) => (
        <section key={area} className="flex flex-col gap-gap-9">
          <Typography variant="subtitle-small" as="h2">
            {area}
          </Typography>

          <article className="flex flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
            <div className="flex flex-wrap items-center justify-between gap-gap-9">
              <Typography variant="label-strong-medium" as="h3">
                Side by side
              </Typography>
              {area === "Skeleton" && <Switch label="Show loaded content" checked={loaded} onCheckedChange={setLoaded} />}
            </div>
            <div className="grid gap-gap-9 md:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-gap-5">
                <span className="type-label-strong-small text-secondary">Now (the real component)</span>
                <Stage>
                  {area === "Skeleton" ? (
                    loaded ? <SkeletonLook c={choices} loaded /> : <RealSkeleton />
                  ) : (
                    [false, true].map((search) => (
                      <div key={String(search)} className="flex w-full max-w-xs flex-col rounded-container-lg bg-surface shadow-default">
                        <span className="border-b border-default p-gap-9 type-label-strong-small text-primary">Members</span>
                        <EmptyState
                          titleAs="p"
                          icon={search ? <Search /> : <Users />}
                          title={search ? "No members match “acme”" : "No members yet"}
                          description={
                            search
                              ? "Check the spelling, or clear the search to see everyone."
                              : "Invite the people you work with. They show up here."
                          }
                          action={
                            search ? (
                              <Button variant="secondary" appearance="border" size="small">
                                Clear filters
                              </Button>
                            ) : (
                              <Button size="small">Invite people</Button>
                            )
                          }
                        />
                      </div>
                    ))
                  )}
                </Stage>
              </div>
              <div className="flex min-w-0 flex-col gap-gap-5">
                <span className="type-label-strong-small text-secondary">Code before</span>
                <Stage>
                  {area === "Skeleton" ? (
                    <SkeletonLook c={BEFORE} loaded={loaded} />
                  ) : (
                    <>
                      <EmptyLook c={BEFORE} />
                      <EmptyLook c={BEFORE} search />
                    </>
                  )}
                </Stage>
              </div>
            </div>
          </article>

          {DIFFERENCES.filter((d) => d.component === area).map((d) => (
            <article key={d.id} className="flex flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
              <Typography variant="label-strong-medium" as="h3">
                {d.id} · {d.title}
              </Typography>
              <div className={cn("grid grid-cols-1 gap-gap-9", d.options.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
                {d.options.map((o) => {
                  const active = choices[d.id] === o.value;
                  return (
                    <div key={o.value} className="flex min-w-0 flex-col gap-gap-5">
                      <span className={cn("type-label-strong-small", active ? "text-brand" : "text-secondary")}>
                        {o.label}
                        {active ? " (chosen)" : ""}
                      </span>
                      <Stage className={cn("border", active ? "border-brand" : "border-transparent")}>
                        <Look d={d} c={{ ...choices, [d.id]: o.value }} loaded={loaded} />
                      </Stage>
                    </div>
                  );
                })}
              </div>
              <dl className="m-0 flex flex-col gap-gap-2">
                <dt className="type-label-strong-small text-secondary">Code before</dt>
                <dd className="m-0 type-body-medium text-body">{d.today}</dd>
              </dl>
              <p className="m-0 type-body-medium text-secondary">
                <span className="type-label-strong-small text-primary">Recommendation: </span>
                {d.options.find((o) => o.value === d.recommended)?.label}. {d.why}
              </p>
              <RadioGroup
                label="Decision"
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
      ))}
    </main>
  );
}
