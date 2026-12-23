"use client";

/**
 * Enrichment waterfall — finding work emails by asking data sources in order and stopping at the first verified one.
 * First block of the Sales CRM series (docs/CRM-BLOCKS.md). The detail it is built around: the order of the sources
 * decides the bill, so switching the order reruns the same six leads and shows what changed.
 */

import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  SegmentedControl,
  SegmentedControlItem,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
} from "@omostical/studio-kit";
import { AlertTriangle, Check, Minus, RotateCcw } from "@omostical/studio-kit/icons";
import { cn } from "@/lib/utils";
import { ComponentFrame } from "../../ComponentFrame";
import { type CellState, duration, LEADS, type LeadRun, ORDERS, type OrderId, runAt, SOURCES } from "./waterfall";

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** The three answers a source can give, drawn the same way in the grid and in the key under it. */
const ANSWERS = {
  verified: { label: "Verified", icon: Check, tile: "bg-status-success-subtle text-on-status-success-subtle" },
  bounced: { label: "Failed verification", icon: AlertTriangle, tile: "bg-status-warning-subtle text-on-status-warning-subtle" },
  none: { label: "No match", icon: Minus, tile: "text-secondary" },
} as const;

function AnswerMark({ answer }: { answer: keyof typeof ANSWERS }) {
  const { icon: Icon, tile } = ANSWERS[answer];
  return (
    <span aria-hidden className={cn("inline-flex size-size-12 shrink-0 items-center justify-center rounded-control-md [&_svg]:size-size-9", tile)}>
      <Icon />
    </span>
  );
}

function SourceCell({ state }: { state: CellState }) {
  if (state === "waiting") return <span className="sr-only">Waiting</span>;
  if (state === "skipped") return <span className="sr-only">Not asked</span>;
  if (state === "asking") {
    return (
      <span className="inline-flex size-size-12 items-center justify-center align-middle">
        <Spinner decorative size="small" />
        <span className="sr-only">Asking</span>
      </span>
    );
  }
  return (
    <span className="inline-flex align-middle">
      <AnswerMark answer={state} />
      <span className="sr-only">{ANSWERS[state].label}</span>
    </span>
  );
}

/** The last column: the address and who it came from, or how far the search has got. */
function result({ lead, match, done, lookups, credits, cells }: LeadRun) {
  const charge = credits === 0 ? "no charge" : plural(credits, "credit");
  if (match) return { value: lead.email, detail: `${match.name}, ${charge}`, found: true };
  if (done) return { value: "No email found", detail: `${plural(lookups, "source")} asked, ${charge}`, found: false };
  const asking = cells.find((c) => c.state === "asking");
  return { value: "–", detail: asking ? `Asking ${asking.source.name}` : "Waiting", found: false };
}

/** What the other order would have cost, in one sentence. */
function comparison(orderId: OrderId) {
  const otherId: OrderId = orderId === "cheapest" ? "coverage" : "cheapest";
  const mine = runAt(orderId, duration(orderId));
  const other = runAt(otherId, duration(otherId));
  const credits = other.credits - mine.credits;
  const lookups = other.lookups - mine.lookups;
  const amount = (n: number, noun: string) => `${Math.abs(n)} ${n > 0 ? "more" : "fewer"} ${Math.abs(n) === 1 ? noun : `${noun}s`}`;
  return `${ORDERS[otherId].label} finds ${other.found === mine.found ? "the same " : ""}${other.found} emails with ${amount(credits, "credit")} and ${amount(lookups, "lookup")}.`;
}

export default function EnrichmentWaterfallPage() {
  const [orderId, setOrderId] = React.useState<OrderId>("cheapest");
  const [elapsed, setElapsed] = React.useState(0);
  /** Changes on every start, so running again restarts the clock. */
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    const end = duration(orderId);
    const started = performance.now();
    const id = window.setInterval(() => {
      const t = Math.min(end, (performance.now() - started) / 1000);
      setElapsed(t);
      if (t >= end) window.clearInterval(id);
    }, 100);
    return () => window.clearInterval(id);
  }, [orderId, attempt]);

  const start = (next: OrderId) => {
    setOrderId(next);
    setElapsed(0);
    setAttempt((n) => n + 1);
  };

  const run = runAt(orderId, elapsed);

  return (
    <ComponentFrame
      title="Enrichment waterfall"
      description="Finds work emails by asking one data source after another, and stops paying at the first verified address."
    >
      <Card className="mx-auto max-w-3xl">
        <CardHeader>
          <div className="flex w-full flex-wrap items-start justify-between gap-gap-7">
            <div className="flex min-w-0 flex-col gap-gap-2">
              <div className="flex items-center gap-gap-5">
                <CardTitle>Find work emails</CardTitle>
                <Badge size="small" status={run.done ? "positive" : "info"}>
                  {run.done ? "Finished" : "Running"}
                </Badge>
              </div>
              <CardDescription>You pay only when a source returns an address.</CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-gap-5">
              <SegmentedControl aria-label="Source order" size="small" value={orderId} onValueChange={(v) => start(v as OrderId)}>
                {(Object.keys(ORDERS) as OrderId[]).map((id) => (
                  <SegmentedControlItem key={id} value={id}>
                    {ORDERS[id].label}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
              <Button variant="secondary" appearance="border" size="small" prefixIcon={<RotateCcw />} disabled={!run.done} onClick={() => start(orderId)}>
                Run again
              </Button>
            </div>
          </div>
        </CardHeader>

        <Table className="table-fixed" aria-label="Work email lookups by lead and source">
          <TableHeader>
            <TableRow>
              <TableHead>Lead</TableHead>
              {ORDERS[orderId].sources.map((id) => (
                <TableHead key={id} className="hidden h-size-18 w-size-22 px-gap-2 text-center sm:table-cell">
                  {SOURCES[id].name}
                  <span className="block type-meta">{plural(SOURCES[id].credits, "credit")}</span>
                </TableHead>
              ))}
              <TableHead>Work email</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {run.leads.map((row) => {
              const { value, detail, found } = result(row);
              return (
                <TableRow key={row.lead.name}>
                  <TableCell description={`${row.lead.role}, ${row.lead.company}`}>{row.lead.name}</TableCell>
                  {row.cells.map(({ source, state }) => (
                    <TableCell key={source.id} className="hidden px-gap-2 text-center sm:table-cell">
                      <SourceCell state={state} />
                    </TableCell>
                  ))}
                  <TableCell description={detail} className={cn(found && "[&:not(:first-child)]:text-primary")}>
                    {value}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        <div className="flex flex-col gap-gap-9 px-gap-9">
          <ul aria-label="Key" className="m-0 hidden list-none flex-wrap gap-x-gap-9 gap-y-gap-3 p-0 sm:flex">
            {(Object.keys(ANSWERS) as (keyof typeof ANSWERS)[]).map((answer) => (
              <li key={answer} className="flex items-center gap-gap-3">
                <AnswerMark answer={answer} />
                <Typography variant="meta">{ANSWERS[answer].label}</Typography>
              </li>
            ))}
          </ul>

          <dl className="m-0 flex gap-gap-14">
              {[
                { label: "Found", value: `${run.found} of ${LEADS.length}` },
                { label: "Lookups", value: run.lookups },
                { label: "Credits", value: run.credits },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-gap-2">
                  <dt>
                    <Typography variant="meta">{stat.label}</Typography>
                  </dt>
                  <dd className="m-0">
                    <Typography variant="metric" numeric>
                      {stat.value}
                    </Typography>
                  </dd>
                </div>
              ))}
          </dl>

          {/* Reserves its line while running, so the card doesn't grow when the sentence arrives. */}
          <Typography as="p" variant="description" aria-live="polite" className="min-h-size-11">
            {run.done ? comparison(orderId) : "Looking up six leads."}
          </Typography>
        </div>
      </Card>
    </ComponentFrame>
  );
}
