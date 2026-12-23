"use client";

/** Five live examples of an AI agent building with the kit. Only claim what the setup command gives other projects. */

import * as React from "react";
import {
  Badge,
  Button,
  SegmentedControl,
  SegmentedControlItem,
  Skeleton,
  SkeletonGroup,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
} from "@omostical/studio-kit";
import { Check, RotateCcw, X } from "@omostical/studio-kit/icons";
import { cn } from "@/lib/utils";

// Half of bg/surface-muted, 2% black on white: no token is this faint (GAPS.md, "Faint panel fill").
function Tile({ title, description, className, children }: { title: string; description: string; className?: string; children: React.ReactNode }) {
  return (
    <li className={cn("flex min-w-0 flex-col justify-between gap-gap-14 rounded-container-xl bg-bg-surface-muted/50 p-gap-9 sm:p-gap-12", className)}>
      <div className="flex min-h-size-28 flex-1 flex-col justify-center">{children}</div>
      <div className="flex flex-col gap-gap-3">
        <Typography as="h3" variant="section-title">
          {title}
        </Typography>
        <Typography variant="description" className="max-w-md text-pretty">
          {description}
        </Typography>
      </div>
    </li>
  );
}

const code = "font-code text-300 leading-400";

// ─── A request, start to finish ──────────────────────────────────────────────

const STEPS = ["Read the kit’s rules", "Looked up Table and Badge", "Built the screen", "Used a token for every colour"];

const RENEWALS = [
  { company: "Harbor Media", date: "4 Jan", status: "positive", label: "Confirmed" },
  { company: "Juniper Labs", date: "11 Jan", status: "notice", label: "Needs a call" },
  { company: "Elevate Dental", date: "19 Jan", status: "neutral", label: "Not contacted" },
] as const;

function Request() {
  // Starts finished, so the result is there without waiting; "Run again" plays it.
  const [step, setStep] = React.useState(STEPS.length);
  const done = step >= STEPS.length;

  React.useEffect(() => {
    if (done) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), 900);
    return () => window.clearTimeout(id);
  }, [step, done]);

  return (
    <div className="grid items-start gap-gap-12 md:grid-cols-2">
      <div className="flex min-w-0 flex-col items-start gap-gap-9">
        <p className="m-0 max-w-full rounded-container-lg bg-surface px-gap-7 py-gap-5 text-primary shadow-default">
          <span className={code}>Build a list of renewals due in January</span>
        </p>
        <ol className="m-0 flex list-none flex-col gap-gap-5 p-0">
          {STEPS.map((label, i) => (
            <li key={label} className="flex items-center gap-gap-5">
              <span className="flex size-size-9 shrink-0 items-center justify-center text-status-success [&_svg]:size-size-9">
                {i < step ? <Check aria-hidden="true" /> : i === step ? <Spinner size="small" decorative /> : null}
              </span>
              <Typography variant="text-sm" tone={i <= step ? "base" : "subtle"}>
                {label}
              </Typography>
            </li>
          ))}
        </ol>
        <Button size="small" variant="secondary" appearance="border" prefixIcon={<RotateCcw />} disabled={!done} onClick={() => setStep(0)}>
          Run again
        </Button>
        <span role="status" className="sr-only">
          {done ? "" : STEPS[step]}
        </span>
      </div>
      <div className="min-h-size-28 min-w-0 overflow-hidden rounded-container-lg bg-surface pb-gap-3 shadow-default">
        {step >= 3 ? (
          <Table size="small" aria-label="Renewals due in January">
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead className="hidden sm:table-cell">Due</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {RENEWALS.map((r) => (
                <TableRow key={r.company}>
                  <TableCell>{r.company}</TableCell>
                  <TableCell className="hidden sm:table-cell">{r.date}</TableCell>
                  <TableCell>
                    <Badge size="small" status={r.status}>
                      {r.label}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <SkeletonGroup label="Building the screen" className="flex flex-col gap-gap-11 p-gap-9">
            <Skeleton shape="text" lines={2} />
            <Skeleton shape="text" lines={3} />
          </SkeletonGroup>
        )}
      </div>
    </div>
  );
}

// ─── The same props everywhere ──────────────────────────────────────────────────────

const VARIANTS = ["primary", "secondary", "danger"] as const;
const STYLES = ["filled", "border", "ghost"] as const;
const LABEL = { primary: "Save changes", secondary: "Cancel", danger: "Delete record" } as const;

function Props() {
  const [variant, setVariant] = React.useState<(typeof VARIANTS)[number]>("primary");
  const [appearance, setAppearance] = React.useState<(typeof STYLES)[number]>("filled");
  return (
    <div className="flex flex-col items-center gap-gap-12">
      <div className="flex min-h-size-18 items-center">
        <Button variant={variant} appearance={appearance}>
          {LABEL[variant]}
        </Button>
      </div>
      <div className="flex flex-col items-center gap-gap-5">
        <SegmentedControl size="small" aria-label="Variant" value={variant} onValueChange={(v) => setVariant(v as typeof variant)}>
          {VARIANTS.map((v) => (
            <SegmentedControlItem key={v} value={v}>
              {v}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <SegmentedControl size="small" aria-label="Appearance" value={appearance} onValueChange={(v) => setAppearance(v as typeof appearance)}>
          {STYLES.map((s) => (
            <SegmentedControlItem key={s} value={s}>
              {s}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <p className={cn("m-0 text-center text-secondary", code)}>
        variant=&quot;{variant}&quot; appearance=&quot;{appearance}&quot;
      </p>
    </div>
  );
}

// ─── Tokens, checks, gaps ────────────────────────────────────────────────────

const TOKENS = [
  { use: "Main action", css: "bg-fill-brand" },
  { use: "Confirm", css: "bg-fill-success" },
  { use: "Delete", css: "bg-fill-danger" },
  { use: "Page background", css: "bg-canvas" },
];

function Tokens() {
  return (
    <ul className="m-0 flex list-none flex-col gap-gap-7 p-0">
      {TOKENS.map((t) => (
        <li key={t.css} className="flex items-center gap-gap-7">
          <span aria-hidden="true" className={cn("size-size-12 shrink-0 rounded-control-md border border-default", t.css)} />
          <Typography variant="text-sm" tone="strong" className="min-w-0 flex-1 truncate">
            {t.use}
          </Typography>
          <span className={cn("shrink-0 text-secondary", code)}>{t.css}</span>
        </li>
      ))}
    </ul>
  );
}

// token-lint-ignore: the wrong colour class is the example itself, shown as text and never applied
const WRONG = "bg-blue-500";

function Checks() {
  return (
    <div className="flex flex-col gap-gap-9">
      {[
        { ok: false, value: WRONG, note: "Raw colour. Not allowed." },
        { ok: true, value: "bg-fill-brand", note: "Token. Works in light and dark." },
      ].map(({ ok, value, note }) => (
        <div key={value} className="flex items-start gap-gap-7">
          <span
            aria-hidden="true"
            className={cn(
              "flex size-size-12 shrink-0 items-center justify-center rounded-control-md [&_svg]:size-size-9",
              ok ? "bg-status-success-subtle text-on-status-success-subtle" : "bg-status-danger-subtle text-on-status-danger-subtle"
            )}
          >
            {ok ? <Check /> : <X />}
          </span>
          <div className="flex min-w-0 flex-col gap-gap-2">
            <span className={cn("text-primary", code)}>{value}</span>
            <Typography variant="meta">{note}</Typography>
          </div>
        </div>
      ))}
    </div>
  );
}

function Gaps() {
  return (
    <div className="flex flex-col gap-gap-5 rounded-container-lg bg-surface p-gap-9 shadow-default">
      <Typography variant="meta">Agent</Typography>
      <Typography as="p" variant="text-sm" tone="strong">
        Canter has no Hover Card, so I left the contact preview out.
      </Typography>
      <Typography variant="description">Tooltip is the closest match. Use it instead?</Typography>
    </div>
  );
}

export function Workflow() {
  return (
    // Separate boxes on the page: a very faint grey and no lines, so the white examples inside stand out.
    <ul className="m-0 grid list-none gap-gap-9 p-0 md:grid-cols-2 lg:grid-cols-3">
      <Tile
        className="md:col-span-2"
        title="Ask for a screen in plain words"
        description="The agent reads the rules, picks from the components that exist and puts the screen together."
      >
        <Request />
      </Tile>
      <Tile title="Props you only learn once" description="variant, appearance and size work the same way on buttons, icon buttons and chips.">
        <Props />
      </Tile>
      <Tile title="Change a colour in one place" description="Edit one CSS variable and every component that uses it follows, in light and dark.">
        <Tokens />
      </Tile>
      <Tile title="No stray colours" description="Agents are told to use tokens only, and the kit’s own code is checked for anything else.">
        <Checks />
      </Tile>
      <Tile
        title="It tells you what’s missing"
        description="When no component fits, the agent is told to say so instead of building a lookalike."
      >
        <Gaps />
      </Tile>
    </ul>
  );
}
