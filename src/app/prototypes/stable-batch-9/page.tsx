"use client";

/**
 * Stable batch 9 review: Command Menu and App Shell, the code-only components already used in a lab or a screen.
 * There is no Figma spec to compare with, so each difference is a choice the code made on its own (from the command
 * menu lab and the affectUI App Shell reference) that a designer confirms here. Every option is rendered live side
 * by side; the menus open the real CommandMenu, and the frames are page-local looks drawn from tokens to compare
 * options only. Not a product screen. "Copy decisions" copies the choices to paste back.
 */

import * as React from "react";
import { BarChart3, CreditCard, Home, Settings, UserPlus, Users } from "@omostical/studio-kit/icons";
import {
  Button,
  CommandMenu,
  CommandMenuContent,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuItem,
  RadioButton,
  RadioGroup,
  Shortcut,
  Typography,
} from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

type Choices = Record<string, string>;
type Area = "Process" | "Command Menu" | "App Shell";

interface Option {
  value: string;
  label: string;
}

interface Difference {
  id: string;
  component: Area;
  title: string;
  today: string;
  options: Option[];
  recommended: string;
  why: string;
}

const KEEP = { value: "code", label: "Keep code" };

const DIFFERENCES: Difference[] = [
  {
    id: "P-1",
    component: "Process",
    title: "Stable without a Figma design",
    today: "Checklist point 1 is \"matches Figma\"; these two have no Figma design yet, so they can't pass it.",
    options: [
      { value: "review", label: "A decided review stands in for Figma; check again once it's designed" },
      { value: "wait", label: "Wait for Figma" },
    ],
    recommended: "review",
    why: "Both were shaped in a lab or from a reference you chose, and are in use. I'd add the rule to .agents/rules/components.md so the next code-only component follows it.",
  },
  /* ---------- Command Menu ---------- */
  {
    id: "CM-1",
    component: "Command Menu",
    title: "Where it opens",
    today: "12% from the top of the screen, so the field stays put while results grow below it.",
    options: [KEEP, { value: "centre", label: "Centred, like a Modal" }],
    recommended: "code",
    why: "Centred, the search field jumps up and down as the result list changes length; launchers (Spotlight, Linear, Raycast) anchor near the top.",
  },
  {
    id: "CM-2",
    component: "Command Menu",
    title: "Behind it",
    today: "The Modal scrim (bg/scrim) dims the page; the panel has Elevation/High.",
    options: [KEEP, { value: "none", label: "No scrim, shadow only" }],
    recommended: "code",
    why: "The menu takes the keyboard until it closes, like a Modal; the scrim says so, and the page behind can't be clicked.",
  },
  {
    id: "CM-3",
    component: "Command Menu",
    title: "Extras from the reference",
    today: "Search, groups, keyboard and a key-hint footer. Scope chips, filter tabs and a hover preview are logged in GAPS.md.",
    options: [
      { value: "later", label: "Promote now; add them later as new props" },
      { value: "first", label: "Build them before stable" },
    ],
    recommended: "later",
    why: "They would be new props (an extend change), so stable doesn't block them, and no screen needs them yet.",
  },
  /* ---------- App Shell ---------- */
  {
    id: "AS-1",
    component: "App Shell",
    title: "Inset: space around the page",
    today: "8px (Gap/5) between the white page and the window's top, right and bottom.",
    options: [KEEP, { value: "12", label: "12px (Gap/7)" }],
    recommended: "code",
    why: "8px reads as one frame with the sidebar; 12px starts to look like a card floating on the canvas.",
  },
  {
    id: "AS-2",
    component: "App Shell",
    title: "Inset: page corners",
    today: "16px (Corner Radius/Container/xl).",
    options: [KEEP, { value: "12", label: "12px (Container/lg), like a Card" }],
    recommended: "code",
    why: "The page holds Cards with 12px corners; a larger outer radius keeps the nesting readable.",
  },
  {
    id: "AS-3",
    component: "App Shell",
    title: "Inset: page edge",
    today: "A border/default hairline.",
    options: [KEEP, { value: "shadow", label: "Shadow/Default, like a Card" }],
    recommended: "code",
    why: "The page sits flat on the canvas, not above it; a shadow would make the whole screen look like a floating card.",
  },
  {
    id: "AS-4",
    component: "App Shell",
    title: "Header row when the page scrolls",
    today: "Scrolls away with the page from 768px; sticks to the top on phones.",
    options: [
      { value: "sticky", label: "Stays at the top at every size" },
      KEEP,
    ],
    recommended: "sticky",
    why: "The header holds search, notifications and the account menu; on long tables people reach for them most at the bottom.",
  },
  {
    id: "AS-5",
    component: "App Shell",
    title: "Phone sidebar: behind the drawer",
    today: "The drawer lies over the page with nothing behind it; a tap outside or Escape closes it.",
    options: [
      { value: "scrim", label: "Dim the page with the scrim" },
      KEEP,
    ],
    recommended: "scrim",
    why: "Without a scrim the page behind looks usable, but the first tap only closes the drawer; the scrim shows it's an overlay, like SidePanel.",
  },
];

const AREAS: Area[] = ["Process", "Command Menu", "App Shell"];

/** What the team chose on 2026-12-21, applied: both components are now stable. */
const DECIDED: Choices = { "P-1": "review", "CM-1": "code", "CM-2": "code", "CM-3": "later", "AS-1": "code", "AS-2": "code", "AS-3": "code", "AS-4": "sticky", "AS-5": "scrim" };

/* ---------- Command Menu ---------- */

const PAGES = [
  { label: "Home", icon: <Home />, description: "Overview" },
  { label: "Reports", icon: <BarChart3 />, description: "Revenue, usage" },
  { label: "Billing", icon: <CreditCard />, description: "Plan, invoices" },
  { label: "Team members", icon: <Users /> },
  { label: "Settings", icon: <Settings />, shortcut: ["⌘", ","] },
];

/** Opens the real CommandMenu with one option applied (CM-1 position). */
function MenuButton({ c, label }: { c: Choices; label: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <CommandMenu open={open} onOpenChange={setOpen} hotkey={false}>
      <Button variant="secondary" appearance="border" size="small" onClick={() => setOpen(true)}>
        {label}
      </Button>
      <CommandMenuContent
        className={c["CM-1"] === "centre" ? "top-1/2 -translate-y-1/2" : undefined}
        footer={
          <>
            <span className="flex items-center gap-gap-3">
              <Shortcut keys={["↑"]} />
              <Shortcut keys={["↓"]} /> to move
            </span>
            <span className="flex items-center gap-gap-3">
              <Shortcut keys={["↵"]} /> to open
            </span>
          </>
        }
      >
        <CommandMenuGroup heading="Pages">
          {PAGES.map((p) => (
            <CommandMenuItem key={p.label} icon={p.icon} description={p.description} shortcut={p.shortcut}>
              {p.label}
            </CommandMenuItem>
          ))}
        </CommandMenuGroup>
        <CommandMenuGroup heading="Actions">
          <CommandMenuItem icon={<UserPlus />}>Invite people</CommandMenuItem>
        </CommandMenuGroup>
        <CommandMenuEmpty>No pages or actions match.</CommandMenuEmpty>
      </CommandMenuContent>
    </CommandMenu>
  );
}

/** A small screen with the menu drawn on it: where it opens, and what's behind it. For comparing options only. */
function MenuLook({ c }: { c: Choices }) {
  const centre = c["CM-1"] === "centre";
  return (
    <div className="flex w-full flex-col items-center gap-gap-7">
      <div
        aria-hidden="true"
        className={cn(
          "relative flex h-size-28 w-full max-w-sm flex-col overflow-hidden rounded-container-md border border-default bg-surface p-gap-5",
          centre ? "justify-center" : "justify-start"
        )}
      >
        <div className="flex flex-col gap-gap-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="h-gap-5 w-full rounded-control-sm bg-fill-ghost-hover" />
          ))}
        </div>
        {c["CM-2"] !== "none" && <span className="absolute inset-0 bg-scrim" />}
        <div
          className={cn(
            "absolute left-1/2 flex w-3/5 -translate-x-1/2 flex-col gap-gap-2 rounded-container-sm bg-surface-overlay p-gap-3",
            c["CM-2"] === "none" ? "shadow-elevation-high" : "shadow-elevation-medium",
            centre ? "top-1/2 -translate-y-1/2" : "top-gap-9"
          )}
        >
          <span className="h-gap-7 rounded-control-sm border border-default" />
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("h-gap-5 rounded-control-sm", i === 0 ? "bg-fill-ghost-hover" : "bg-surface")} />
          ))}
        </div>
      </div>
      {c["CM-2"] !== "none" ? <MenuButton c={c} label="Open the real menu" /> : (
        <span className="type-caption-medium text-secondary">The real menu always has the scrim today.</span>
      )}
    </div>
  );
}

/* ---------- App Shell ---------- */

/** A small app screen drawn from tokens with each App Shell option applied. For comparing options only. */
function ShellLook({ c, phone }: { c: Choices; phone?: boolean }) {
  const nav = ["Home", "Reports", "Billing", "Team"];
  const sticky = c["AS-4"] === "sticky";
  if (phone) {
    return (
      <div aria-hidden="true" className="relative flex h-size-28 w-size-26 flex-col overflow-hidden rounded-container-md border border-default bg-surface">
        <div className="flex items-center gap-gap-3 border-b border-subtle px-gap-5 py-gap-3">
          <span className="size-size-7 rounded-control-sm border border-control" />
          <span className="h-gap-5 w-1/3 rounded-control-sm bg-fill-ghost-hover" />
        </div>
        <div className="flex flex-col gap-gap-3 p-gap-5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-gap-5 rounded-control-sm bg-fill-ghost-hover" />
          ))}
        </div>
        {c["AS-5"] === "scrim" && <span className="absolute inset-0 bg-scrim" />}
        <div className="absolute inset-y-0 left-0 flex w-3/4 flex-col gap-gap-3 bg-canvas p-gap-5 shadow-elevation-high">
          {nav.map((n) => (
            <span key={n} className="type-caption-medium text-body">
              {n}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="flex h-size-28 w-full max-w-lg overflow-hidden rounded-container-md border border-default bg-canvas">
      <div className="flex w-1/4 flex-col gap-gap-3 p-gap-5">
        <span className="type-caption-strong-small text-primary">Harbour</span>
        {nav.map((n, i) => (
          <span key={n} className={cn("rounded-control-sm px-gap-3 type-caption-medium", i === 0 ? "bg-fill-ghost-hover text-primary" : "text-secondary")}>
            {n}
          </span>
        ))}
      </div>
      <div className={cn("flex min-w-0 flex-1", c["AS-1"] === "12" ? "py-gap-7 pr-gap-7" : "py-gap-5 pr-gap-5")}>
        <div
          className={cn(
            "relative flex min-w-0 flex-1 flex-col overflow-hidden bg-surface",
            c["AS-2"] === "12" ? "rounded-container-lg" : "rounded-container-xl",
            c["AS-3"] === "shadow" ? "shadow-default" : "border border-default"
          )}
        >
          <div
            className={cn(
              "flex items-center justify-end gap-gap-3 px-gap-7 py-gap-3",
              sticky && "border-b border-subtle"
            )}
          >
            <span className="h-gap-5 w-1/3 rounded-control-sm bg-fill-ghost-hover" />
            <span className="size-size-7 rounded-control-full bg-fill-ghost-hover" />
          </div>
          <div className="flex flex-col gap-gap-3 px-gap-7 pb-gap-5">
            <span className="type-caption-strong-small text-primary">Reports</span>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-gap-5 rounded-control-sm bg-fill-ghost-hover" />
            ))}
          </div>
          <span className="absolute bottom-gap-2 right-gap-5 type-caption-medium text-secondary">
            {sticky ? "header stays on scroll" : "header scrolls away"}
          </span>
        </div>
      </div>
    </div>
  );
}

function Look({ d, c }: { d: Difference; c: Choices }) {
  if (d.component === "Command Menu") return <MenuLook c={c} />;
  if (d.component === "App Shell") return <ShellLook c={c} phone={d.id === "AS-5"} />;
  return null;
}

/* ---------- Page ---------- */

function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-size-20 min-w-0 items-center justify-center rounded-container-md bg-surface-muted p-gap-9", className)}>
      {children}
    </div>
  );
}

export default function StableBatch9Review() {
  const [choices, setChoices] = React.useState<Choices>(() => Object.fromEntries(DIFFERENCES.map((d) => [d.id, DECIDED[d.id] ?? d.recommended])));
  const today: Choices = Object.fromEntries(DIFFERENCES.map((d) => [d.id, d.options.some((o) => o.value === "code") ? "code" : d.recommended]));

  const decisions = [
    "Stable batch 9 decisions",
    ...AREAS.flatMap((area) => [
      `${area}:`,
      ...DIFFERENCES.filter((d) => d.component === area).map(
        (d) => `- ${d.id} ${d.title}: ${d.options.find((o) => o.value === choices[d.id])?.label}`
      ),
    ]),
  ].join("\n");

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-gap-14 px-gap-9 py-gap-14">
      <header className="flex flex-col gap-gap-5">
        <Typography variant="title-small" as="h1">
          Stable batch 9: Command Menu and App Shell
        </Typography>
        <Typography variant="body-medium" tone="subtle">
          Neither is designed in Figma yet, so instead of code vs Figma, these are the choices the code made on its own
          (from the command menu lab and the affectUI App Shell reference) for you to confirm. Every option is rendered
          live. Decided on 2026-12-21 and applied: both are now stable, and get checked against Figma once designed.
        </Typography>
        <div>
          <CopyDecisions text={decisions} />
        </div>
      </header>

      {AREAS.map((area) => {
        const diffs = DIFFERENCES.filter((d) => d.component === area);
        return (
          <section key={area} className="flex flex-col gap-gap-9">
            <Typography variant="subtitle-small" as="h2">
              {area}
            </Typography>

            {area !== "Process" && (
              <article className="flex flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
                <Typography variant="label-strong-medium" as="h3">
                  Side by side
                </Typography>
                <div className="grid gap-gap-9 md:grid-cols-2">
                  {[
                    { key: "choice", label: "Decided", c: choices },
                    { key: "code", label: "Code before", c: today },
                  ].map((v) => (
                    <div key={v.key} className="flex min-w-0 flex-col gap-gap-5">
                      <span className="type-label-strong-small text-secondary">{v.label}</span>
                      <Stage>
                        {area === "Command Menu" ? (
                          <MenuLook c={v.c} />
                        ) : (
                          <div className="flex w-full flex-wrap items-center justify-center gap-gap-9">
                            <ShellLook c={v.c} />
                            <ShellLook c={v.c} phone />
                          </div>
                        )}
                      </Stage>
                    </div>
                  ))}
                </div>
                {area === "App Shell" && (
                  <Typography variant="body-small" tone="subtle">
                    The real App Shell is in use in the dashboard template and Account monitoring (flat content area).
                  </Typography>
                )}
              </article>
            )}

            {diffs.map((d) => (
              <article key={d.id} className="flex flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
                <Typography variant="label-strong-medium" as="h3">
                  {d.id} · {d.title}
                </Typography>
                {d.component !== "Process" && (
                  <div className="grid grid-cols-1 gap-gap-9 md:grid-cols-2">
                    {d.options.map((o) => {
                      const active = choices[d.id] === o.value;
                      return (
                        <div key={o.value} className="flex min-w-0 flex-col gap-gap-5">
                          <span className={cn("type-label-strong-small", active ? "text-brand" : "text-secondary")}>
                            {o.label}
                            {active ? " (chosen)" : ""}
                          </span>
                          <Stage className={cn("border", active ? "border-brand" : "border-transparent")}>
                            <Look d={d} c={{ ...choices, [d.id]: o.value }} />
                          </Stage>
                        </div>
                      );
                    })}
                  </div>
                )}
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
                  orientation={d.options.some((o) => o.label.length > 30) ? "vertical" : "horizontal"}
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
