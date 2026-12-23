"use client";

/**
 * Motion lab: the three motion questions from the animations.dev audit that need a person.
 *
 * 1. Row hover: rows people sweep many times a day (Table, Sidebar, Notifications) now change instantly. "Fade" puts
 *    back the old 150ms fade so the two can be compared.
 * 2. Press scale: Buttons only darken when pressed today. The options add a small shrink on press.
 * 3. Motion tokens: the durations and curves the kit will use. The presets are the animations.dev course, Material 3
 *    and Carbon (productive), plus what Tailwind gives the kit today; "Slow down" plays everything at 4× so the curves
 *    can be compared.
 *
 * Decided (2026-12-18): keep the 150ms row fade, a 96% press shrink (now in Button and
 * IconButton), and Carbon's productive motion tokens.
 *
 * Values (checked 2026-12-18):
 * - Course (animations.dev): 150 / 200 / 300ms; hover `ease`; enter ease-out-quint (0.23, 1, 0.32, 1);
 *   move ease-in-out-cubic (0.645, 0.045, 0.355, 1).
 * - Material 3: short3 150 / short4 200 / medium2 300ms; standard (0.2, 0, 0, 1); enter emphasized decelerate
 *   (0.05, 0.7, 0.1, 1).
 * - Carbon productive: fast-02 110 / moderate-01 150 / moderate-02 240ms; standard (0.2, 0, 0.38, 0.9); entrance
 *   (0, 0, 0.38, 0.9).
 * - Tailwind today: 150 / 200 / 300ms; default (0.4, 0, 0.2, 1); `ease-out` (0, 0, 0.2, 1).
 */

import * as React from "react";
import { Moon, MoreHorizontal, Plus, Sun } from "@omostical/studio-kit/icons";
import {
  Button,
  IconButton,
  SegmentedControl,
  SegmentedControlItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
} from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

/* ---------- Options ---------- */

type Hover = "instant" | "fade";
type Press = "none" | "98" | "97" | "96";
type TokenSet = "course" | "material" | "carbon" | "tailwind";

interface Motion {
  name: string;
  fast: number;
  base: number;
  slow: number;
  standard: string;
  enter: string;
  move: string;
}

const SETS: Record<TokenSet, Motion> = {
  course: {
    name: "animations.dev course",
    fast: 150,
    base: 200,
    slow: 300,
    standard: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    enter: "cubic-bezier(0.23, 1, 0.32, 1)",
    move: "cubic-bezier(0.645, 0.045, 0.355, 1)",
  },
  material: {
    name: "Material 3",
    fast: 150,
    base: 200,
    slow: 300,
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    enter: "cubic-bezier(0.05, 0.7, 0.1, 1)",
    move: "cubic-bezier(0.2, 0, 0, 1)",
  },
  carbon: {
    name: "Carbon (productive)",
    fast: 110,
    base: 150,
    slow: 240,
    standard: "cubic-bezier(0.2, 0, 0.38, 0.9)",
    enter: "cubic-bezier(0, 0, 0.38, 0.9)",
    move: "cubic-bezier(0.2, 0, 0.38, 0.9)",
  },
  tailwind: {
    name: "Tailwind today",
    fast: 150,
    base: 200,
    slow: 300,
    standard: "cubic-bezier(0.4, 0, 0.2, 1)",
    enter: "cubic-bezier(0, 0, 0.2, 1)",
    move: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
};

/** Press shrink per option. Tailwind's scale-* takes a percentage. */
const PRESS: Record<Press, string> = {
  none: "motion-safe:active:scale-100",
  "98": "motion-safe:active:scale-98",
  "97": "motion-safe:active:scale-97",
  "96": "motion-safe:active:scale-96",
};

const ORDERS = [
  { id: "1042", customer: "Harbour Coffee", status: "Paid", total: "£1,240.00" },
  { id: "1041", customer: "Northwind Studio", status: "Pending", total: "£86.50" },
  { id: "1040", customer: "Juniper & Co", status: "Paid", total: "£412.00" },
  { id: "1039", customer: "Atlas Freight", status: "Refunded", total: "£2,050.00" },
  { id: "1038", customer: "Quayside Books", status: "Paid", total: "£64.20" },
  { id: "1037", customer: "Fernhill Dental", status: "Pending", total: "£930.00" },
];

/* ---------- Pieces ---------- */

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-col gap-gap-3">
      <Typography as="p" variant="caption-medium" tone="subtle">
        {label}
      </Typography>
      <SegmentedControl aria-label={label} size="small" variant="full-width" value={value} onValueChange={(v) => onChange(v as T)}>
        {options.map(([v, text]) => (
          <SegmentedControlItem key={v} value={v}>
            {text}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  );
}

function Panel({ title, about, children }: { title: string; about: string; children: React.ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
      <div className="flex flex-col gap-gap-3">
        <Typography as="h2" variant="subtitle-small">
          {title}
        </Typography>
        <Typography as="p" variant="body-medium" tone="subtle">
          {about}
        </Typography>
      </div>
      {children}
    </section>
  );
}

/** One demo of a token pair: a Play button flips `on`, and the child animates with the given style. */
function Demo({ label, values, children }: { label: string; values: string; children: (on: boolean) => React.ReactNode }) {
  const [on, setOn] = React.useState(false);
  return (
    <div className="flex min-w-0 flex-col gap-gap-5 rounded-container-md bg-surface-section p-gap-7">
      <div className="flex items-center justify-between gap-gap-5">
        <div className="flex min-w-0 flex-col">
          <Typography as="p" variant="label-strong-small" className="truncate">
            {label}
          </Typography>
          <Typography as="p" variant="caption-medium" tone="subtle" className="truncate">
            {values}
          </Typography>
        </div>
        <Button size="small" variant="secondary" appearance="border" onClick={() => setOn((v) => !v)}>
          Play
        </Button>
      </div>
      {/* token-lint-ignore: fixed demo stage height so the demos line up */}
      <div className="relative h-[72px] overflow-hidden rounded-control-lg bg-surface">{children(on)}</div>
    </div>
  );
}

/* ---------- Page ---------- */

export default function MotionLab() {
  const [hover, setHover] = React.useState<Hover>("fade");
  const [press, setPress] = React.useState<Press>("96");
  const [set, setSet] = React.useState<TokenSet>("carbon");
  const [slow, setSlow] = React.useState(false);
  const [dark, setDark] = React.useState(false);

  const m = SETS[set];
  const k = slow ? 4 : 1;
  const ms = (n: number) => `${n * k}ms`;

  const decisions = [
    "Motion lab decisions",
    `- Row hover (plan 004): ${hover === "instant" ? "instant" : "150ms fade (as today)"}`,
    `- Button press (plan 010): ${press === "none" ? "no shrink, pressed colour only" : `shrink to ${press}% on press, 150ms, not under reduced motion`}`,
    `- Motion tokens (plan 006): ${m.name}`,
    `  Duration/Fast ${m.fast}ms · Duration/Base ${m.base}ms · Duration/Slow ${m.slow}ms`,
    `  Easing/Standard ${m.standard}`,
    `  Easing/Enter ${m.enter}`,
    `  Easing/Move ${m.move}`,
  ].join("\n");

  return (
    <main data-theme={dark ? "dark" : undefined} className="min-h-screen bg-canvas text-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <div className="flex flex-col gap-gap-3">
          <Typography as="h1" variant="title-small">
            Motion lab
          </Typography>
          <Typography as="p" variant="body-large" tone="subtle">
            Three motion choices from the animations audit. Try each one, then copy your decisions.
          </Typography>
        </div>

        <div className="flex flex-wrap items-center gap-gap-5">
          <CopyDecisions text={decisions} />
          <Button size="small" variant="secondary" appearance="ghost" prefixIcon={dark ? <Sun /> : <Moon />} onClick={() => setDark((d) => !d)}>
            {dark ? "Light" : "Dark"}
          </Button>
        </div>

        <Panel
          title="1. Row hover"
          about="Rows keep their 150ms fade (decided 2026-12-18). Instant shows the option that was turned down."
        >
          <div className="max-w-sm">
            <Choice label="Hover" value={hover} options={[["instant", "Instant"], ["fade", "150ms fade (kept)"]]} onChange={setHover} />
          </div>
          <div className="min-w-0">
            <Table size="small" className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead numeric>Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ORDERS.map((o) => (
                  <TableRow key={o.id} className={cn(hover === "instant" && "transition-none")}>
                    <TableCell>#{o.id}</TableCell>
                    <TableCell>{o.customer}</TableCell>
                    <TableCell className="hidden sm:table-cell">{o.status}</TableCell>
                    <TableCell numeric>{o.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Panel>

        <Panel title="2. Button press" about="Buttons only darken when pressed today. Press and hold each one: a good shrink is felt more than seen.">
          <div className="max-w-md">
            <Choice
              label="Shrink on press"
              value={press}
              options={[
                ["none", "None"],
                ["98", "98%"],
                ["97", "97%"],
                ["96", "96%"],
              ]}
              onChange={setPress}
            />
          </div>
          <div className="flex flex-wrap items-center gap-gap-5">
            {(["large", "medium", "small"] as const).map((size) => (
              <Button key={size} size={size} prefixIcon={<Plus />} className={cn("transition-[background-color,border-color,color,box-shadow,transform]", PRESS[press])}>
                New order
              </Button>
            ))}
            <Button variant="secondary" appearance="border" className={cn("transition-[background-color,border-color,color,box-shadow,transform]", PRESS[press])}>
              Export
            </Button>
            <Button variant="danger" className={cn("transition-[background-color,border-color,color,box-shadow,transform]", PRESS[press])}>
              Delete
            </Button>
            <IconButton icon={<MoreHorizontal />} aria-label="More actions" className={cn("transition-[background-color,border-color,color,box-shadow,transform]", PRESS[press])} />
          </div>
        </Panel>

        <Panel
          title="3. Motion tokens"
          about="Three durations and three curves for the whole kit. Play each demo with each set; slow it down to see the curves."
        >
          <div className="grid gap-gap-7 sm:grid-cols-2">
            <Choice
              label="Set"
              value={set}
              options={[
                ["course", "Course"],
                ["material", "Material"],
                ["carbon", "Carbon"],
                ["tailwind", "Today"],
              ]}
              onChange={setSet}
            />
            <Choice label="Speed" value={slow ? "slow" : "real"} options={[["real", "Real speed"], ["slow", "Slow down 4×"]]} onChange={(v) => setSlow(v === "slow")} />
          </div>

          <div className="grid gap-gap-7 lg:grid-cols-3">
            <Demo label="Enter and exit (menus, popups)" values={`${m.base}ms in, ${m.fast}ms out · ${m.enter}`}>
              {(on) => (
                <div
                  className="absolute left-gap-7 top-gap-5 flex h-size-15 w-1/2 items-center rounded-container-md bg-surface-overlay px-gap-7 shadow-elevation-medium motion-reduce:transition-none"
                  style={{
                    opacity: on ? 1 : 0,
                    transform: on ? "scale(1)" : "scale(0.95)",
                    transformOrigin: "top left",
                    transitionProperty: "opacity, transform",
                    transitionDuration: on ? ms(m.base) : ms(m.fast),
                    transitionTimingFunction: m.enter,
                  }}
                >
                  <Typography as="span" variant="label-small">
                    Menu
                  </Typography>
                </div>
              )}
            </Demo>
            <Demo label="Move on screen (tab indicator)" values={`${m.base}ms · ${m.move}`}>
              {(on) => (
                <div
                  className="absolute bottom-gap-7 left-gap-7 h-size-3 w-1/3 rounded-control-full bg-fill-brand motion-reduce:transition-none"
                  style={{
                    transform: on ? "translateX(170%)" : "translateX(0)",
                    transitionProperty: "transform",
                    transitionDuration: ms(m.base),
                    transitionTimingFunction: m.move,
                  }}
                />
              )}
            </Demo>
            <Demo label="Panel (modal, side panel)" values={`${m.slow}ms in, ${m.base}ms out · ${m.enter}`}>
              {(on) => (
                <div
                  className="absolute bottom-gap-3 right-gap-3 top-gap-3 w-1/2 rounded-container-md bg-surface-overlay shadow-elevation-high motion-reduce:transition-none"
                  style={{
                    transform: on ? "translateX(0)" : "translateX(calc(100% + 8px))",
                    transitionProperty: "transform",
                    transitionDuration: on ? ms(m.slow) : ms(m.base),
                    transitionTimingFunction: m.enter,
                  }}
                />
              )}
            </Demo>
          </div>

          <div className="flex flex-col gap-gap-3">
            <Typography as="p" variant="label-strong-small">
              Hover ({m.fast}ms · {m.standard})
            </Typography>
            <div className="flex flex-wrap gap-gap-5">
              {["Overview", "Orders", "Customers", "Reports"].map((label) => (
                <span
                  key={label}
                  className="rounded-control-lg px-gap-7 py-gap-4 type-label-small hover:bg-fill-ghost-hover motion-reduce:transition-none"
                  style={{ transitionProperty: "background-color", transitionDuration: ms(m.fast), transitionTimingFunction: m.standard }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </main>
  );
}
