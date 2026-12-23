"use client";

import * as React from "react";
import {
  CreditCard,
  FileText,
  Clock,
  Github,
  Layers,
  Pencil,
  PlayCircle,
  RefreshCw,
  RotateCcw,
  Search,
  Share2,
  Sparkles,
} from "@/icons";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardTitle,
  Typography,
} from "@/components";
import { cn } from "@/lib/utils";
import { ComponentFrame } from "../ComponentFrame";

type StepKind = "model" | "tools" | "apps";

interface Step {
  name: string;
  kind: StepKind;
  icon: React.ComponentType<{ className?: string }>;
  /** Seconds from the start of the run. */
  start: number;
  end: number;
  failed?: string;
  retryOf?: string;
}

const STEPS: Step[] = [
  {
    name: "Plan the change",
    kind: "model",
    icon: Sparkles,
    start: 0,
    end: 1.6,
  },
  { name: "Read 6 files", kind: "tools", icon: FileText, start: 1.6, end: 3.8 },
  { name: "Search Figma", kind: "apps", icon: Search, start: 1.9, end: 3.3 },
  {
    name: "Edit PricingCard",
    kind: "model",
    icon: Pencil,
    start: 4.0,
    end: 6.4,
  },
  {
    name: "Run tests",
    kind: "tools",
    icon: PlayCircle,
    start: 6.6,
    end: 8.1,
    failed: "2 failed",
  },
  {
    name: "Run tests again",
    kind: "tools",
    icon: RotateCcw,
    start: 8.1,
    end: 10.0,
    retryOf: "Run tests",
  },
  {
    name: "Open a PR on GitHub",
    kind: "apps",
    icon: Github,
    start: 10.1,
    end: 11.1,
  },
  { name: "Post to Slack", kind: "apps", icon: Share2, start: 11.1, end: 11.6 },
];

const RUN_END = 11.6;
const AXIS_END = 12;
const TICKS = [0, 3, 6, 9];
const COST = 0.17;

const KINDS: Record<StepKind, { label: string; bar: string; tile: string }> = {
  model: {
    label: "Model",
    bar: "bg-category-purple-strong",
    tile: "bg-category-purple-subtle text-category-purple-on-subtle",
  },
  tools: {
    label: "Tools",
    bar: "bg-category-cyan-strong",
    tile: "bg-category-cyan-subtle text-category-cyan-on-subtle",
  },
  apps: {
    label: "Apps",
    bar: "bg-category-orange-strong",
    tile: "bg-category-orange-subtle text-category-orange-on-subtle",
  },
};

type RunState = "running" | "completed" | "stopped";

// Bar, gridline and playhead positions come from the run's data (seconds on the axis), so they are set inline:
// no design token describes "6.6 seconds into a 12-second axis".
const pct = (seconds: number) => `${(seconds / AXIS_END) * 100}%`;
const secs = (seconds: number) => `${seconds.toFixed(1)}s`;

export default function AgentRunTimelinePage() {
  const [elapsed, setElapsed] = React.useState(0);
  const [state, setState] = React.useState<RunState>("running");

  React.useEffect(() => {
    if (state !== "running") return;
    const started = performance.now() - elapsed * 1000;
    const id = window.setInterval(() => {
      const t = (performance.now() - started) / 1000;
      if (t >= RUN_END) {
        setElapsed(RUN_END);
        setState("completed");
      } else {
        setElapsed(t);
      }
    }, 100);
    return () => window.clearInterval(id);
    // Restart the clock only when the run state changes, not on every tick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const runAgain = () => {
    setElapsed(0);
    setState("running");
  };

  const current = STEPS.filter((s) => s.start <= elapsed).at(-1);
  const started = STEPS.filter((s) => s.start <= elapsed);
  const retries = STEPS.filter((s) => s.retryOf && s.start <= elapsed).length;
  const kindTotal = (kind: StepKind) =>
    STEPS.filter((s) => s.kind === kind).reduce(
      (sum, s) => sum + Math.max(0, Math.min(elapsed, s.end) - s.start),
      0,
    );
  const cost = COST * (elapsed / RUN_END);

  const subtitle =
    state === "completed"
      ? `Finished in ${secs(RUN_END)}`
      : state === "stopped"
        ? `Stopped at ${secs(elapsed)}`
        : (current?.name ?? "Starting");

  return (
    <ComponentFrame
      title="Agent run timeline"
      description="Every step the agent took to update the pricing page, live while it runs."
    >
      <section
        className="mx-auto flex max-w-3xl flex-col gap-gap-9"
        aria-labelledby="run-title"
      >
        {state === "stopped" && (
          <Alert
            status="info"
            position="vertical"
            title="Run stopped"
            description={`You stopped the run at ${secs(elapsed)}. Steps that finished are kept; run it again to finish the rest.`}
            titleAs="h3"
          />
        )}

        <Card>
          {/* Header: icon, title and current step, status and the one action */}
          <div className="flex flex-col gap-gap-9 px-gap-9 pt-gap-11 sm:px-gap-12">
            <div className="flex flex-wrap items-start justify-between gap-gap-5">
              <div className="flex min-w-0 items-start gap-gap-7">
                <span
                  aria-hidden
                  className="flex size-size-15 shrink-0 items-center justify-center rounded-container-sm bg-surface-muted text-secondary [&_svg]:size-size-10"
                >
                  <PlayCircle />
                </span>
                <div className="min-w-0">
                  <CardTitle id="run-title" className="type-subtitle-xsmall">
                    Run 4821, update the pricing page
                  </CardTitle>
                  <Typography
                    variant="body-medium"
                    tone="subtle"
                    aria-live="polite"
                  >
                    {subtitle}
                  </Typography>
                </div>
              </div>
              <div className="flex items-center gap-gap-5">
                {state === "running" && (
                  <Badge status="info" icon={<RefreshCw />}>
                    Running
                  </Badge>
                )}
                {state === "completed" && (
                  <Badge status="positive">Completed</Badge>
                )}
                {state === "stopped" && <Badge status="neutral">Stopped</Badge>}
                {state === "running" ? (
                  <Button
                    variant="secondary"
                    appearance="border"
                    size="small"
                    onClick={() => setState("stopped")}
                  >
                    Stop
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    appearance="border"
                    size="small"
                    prefixIcon={<RotateCcw />}
                    onClick={runAgain}
                  >
                    Run again
                  </Button>
                )}
              </div>
            </div>

            <ul
              className="m-0 flex list-none flex-wrap gap-x-gap-11 gap-y-gap-2 p-0 sm:pl-gap-19"
              aria-label="Time by step type"
            >
              {(Object.keys(KINDS) as StepKind[]).map((kind) => (
                <li key={kind} className="flex items-center gap-gap-4">
                  <span
                    aria-hidden
                    className={cn(
                      "size-size-7 rounded-control-sm",
                      KINDS[kind].bar,
                    )}
                  />
                  <Typography variant="label-small" tone="subtle">
                    {KINDS[kind].label}
                  </Typography>
                  <Typography variant="number-strong-small" tone="strong">
                    {secs(kindTotal(kind))}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>

          {/* stand-in: Run Timeline */}
          <div className="flex flex-col px-gap-9 pb-gap-9 pt-gap-11 sm:px-gap-12">
            {/* Time axis */}
            <div className="flex sm:gap-gap-9" aria-hidden>
              <div className="hidden shrink-0 sm:block sm:w-1/3" />
              <div className="relative h-size-12 flex-1">
                {/* A tick label under the playhead label is hidden so the two don't overlap. */}
                {TICKS.filter((t) => Math.abs(t - elapsed) > 1.2).map((t) => (
                  <span
                    key={t}
                    className="absolute top-0 type-caption-medium text-secondary"
                    style={{ left: pct(t) }}
                  >
                    {t}s
                  </span>
                ))}
                <span
                  className="absolute top-0 -translate-x-1/2 rounded-control-md bg-fill-brand px-gap-3 type-caption-strong-medium text-on-brand"
                  style={{ left: pct(elapsed) }}
                >
                  {secs(elapsed)}
                </span>
              </div>
              <div className="hidden w-size-16 shrink-0 sm:block" />
            </div>

            <ol className="m-0 flex list-none flex-col p-0">
              {STEPS.map((step, i) => {
                const begun = step.start <= elapsed;
                const done = elapsed >= step.end;
                const shown = Math.max(
                  0,
                  Math.min(elapsed, step.end) - step.start,
                );
                const failed = Boolean(step.failed && done);
                const status = done
                  ? step.failed
                    ? "failed"
                    : "done"
                  : begun
                    ? "running"
                    : "queued";
                const Icon = step.icon;
                const duration = begun ? secs(shown) : "–";
                const durationTone = failed
                  ? "text-status-danger"
                  : status === "running"
                    ? "text-status-warning"
                    : "text-secondary";
                const next = STEPS[i + 1];
                const linksToRetry =
                  failed &&
                  next?.retryOf === step.name &&
                  next.start <= elapsed;
                const linkedFromFailure = Boolean(step.retryOf) && begun;
                return (
                  <li
                    key={step.name}
                    className="flex flex-col sm:flex-row sm:items-stretch sm:gap-gap-9"
                  >
                    <div className="flex min-w-0 items-center gap-gap-7 py-gap-3 sm:w-1/3 sm:shrink-0">
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-size-14 shrink-0 items-center justify-center rounded-container-sm [&_svg]:size-size-9",
                          KINDS[step.kind].tile,
                          !begun && "opacity-50",
                        )}
                      >
                        <Icon />
                      </span>
                      <Typography
                        variant="label-medium"
                        tone={begun ? "strong" : "subtle"}
                        className="truncate"
                      >
                        {step.name}
                      </Typography>
                      {failed && (
                        <Badge
                          status="negative"
                          size="small"
                          className="shrink-0"
                        >
                          {step.failed}
                        </Badge>
                      )}
                      <Typography
                        as="span"
                        variant="number-medium"
                        className={cn("ml-auto sm:hidden", durationTone)}
                      >
                        {duration}
                      </Typography>
                    </div>

                    <div
                      className="relative h-size-14 w-full sm:h-auto sm:w-auto sm:flex-1"
                      aria-hidden
                    >
                      {/* Elapsed time, tinted */}
                      <span
                        className="absolute inset-y-0 left-0 bg-fill-brand-ghost-hover"
                        style={{ width: pct(elapsed) }}
                      />
                      {[...TICKS, AXIS_END].map((t) => (
                        <span
                          key={t}
                          className="absolute inset-y-0 w-size-1 bg-border-subtle"
                          style={{ left: pct(t) }}
                        />
                      ))}
                      {/* Dashed link from a failed step down to its retry */}
                      {linksToRetry && (
                        <span
                          className="absolute bottom-0 top-1/2 border-l border-dashed border-status-warning"
                          style={{ left: pct(step.end) }}
                        />
                      )}
                      {linkedFromFailure && (
                        <span
                          className="absolute bottom-1/2 top-0 border-l border-dashed border-status-warning"
                          style={{ left: pct(step.start) }}
                        />
                      )}
                      {begun && (
                        <span
                          className={cn(
                            "absolute top-1/2 h-size-10 -translate-y-1/2 rounded-control-md",
                            failed
                              ? "border border-status-danger bg-status-danger-subtle"
                              : KINDS[step.kind].bar,
                            status === "running" && "opacity-70",
                          )}
                          style={{ left: pct(step.start), width: pct(shown) }}
                        />
                      )}
                      {state !== "completed" && (
                        <span
                          className="absolute inset-y-0 w-size-2 -translate-x-1/2 bg-fill-brand"
                          style={{ left: pct(elapsed) }}
                        />
                      )}
                    </div>

                    <Typography
                      as="span"
                      variant="number-medium"
                      className={cn(
                        "hidden w-size-16 shrink-0 self-center text-right sm:block",
                        durationTone,
                      )}
                    >
                      {duration}
                    </Typography>

                    <span className="sr-only">
                      {`${KINDS[step.kind].label} step. `}
                      {status === "queued" && "Queued."}
                      {status === "running" &&
                        `Running, ${secs(shown)} so far.`}
                      {status === "done" &&
                        `Done in ${secs(shown)}, from ${secs(step.start)} to ${secs(step.end)}.`}
                      {status === "failed" &&
                        `Failed after ${secs(shown)}: ${step.failed}.`}
                      {step.retryOf && ` Retry of ${step.retryOf}.`}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <dl className="m-0 flex flex-wrap gap-x-gap-14 gap-y-gap-3 border-t border-default px-gap-9 py-gap-9 sm:px-gap-12">
            {[
              { icon: Clock, value: secs(elapsed), label: "total" },
              { icon: CreditCard, value: `$${cost.toFixed(2)}`, label: "cost" },
              {
                icon: Layers,
                value: String(started.length),
                label: started.length === 1 ? "step" : "steps",
              },
              {
                icon: RotateCcw,
                value: String(retries),
                label: retries === 1 ? "retry" : "retries",
              },
            ].map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex items-center gap-gap-4 text-secondary [&_svg]:size-size-9"
              >
                <Icon aria-hidden />
                {/* dt comes first in the markup, as a description list needs; order-last shows it after the value. */}
                <dt className="order-last">
                  <Typography as="span" variant="label-medium" tone="subtle">
                    {label}
                  </Typography>
                </dt>
                <dd className="m-0">
                  <Typography
                    as="span"
                    variant="number-strong-medium"
                    tone="strong"
                  >
                    {value}
                  </Typography>
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>
    </ComponentFrame>
  );
}
