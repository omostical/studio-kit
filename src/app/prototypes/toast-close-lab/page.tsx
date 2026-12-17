"use client";

/**
 * Toast close lab: where the close (×) button sits and when it shows, to pick a direction before the Toast
 * component changes. A design study, not a component: the toasts are the real Toast, and the lab draws its own close
 * button over them (with `dismissible={false}`) so every option can be switched.
 *
 * References (measured 2026-12-17):
 * - affectUI Toaster: a 22px round button, white with a hairline ring and a soft drop, sitting over the toast's
 *   top-left corner (8px outside it). Hidden until the toast is hovered; it fades in (160ms) and grows from 80%.
 * - Shopify Polaris Banner: a round × with a ring in the page colour, sitting on the banner's top-right corner.
 *
 * Whatever is chosen, the button still shows when it (or the toast) has keyboard focus, and always on touch screens,
 * where there is no hover.
 */

import * as React from "react";
import { Moon, Sun, X } from "@omostical/studio-kit/icons";
import { Button, IconButton, SegmentedControl, SegmentedControlItem, Toast, Typography, type ToastStatus } from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

/* ---------- Options ---------- */

type Position = "inside" | "top-right" | "top-left";
type Reveal = "always" | "hover";
type Look = "ring" | "plain";

interface Options {
  position: Position;
  reveal: Reveal;
  look: Look;
}

const PRESETS: { id: string; name: string; about: string; o: Options }[] = [
  {
    id: "today",
    name: "Today",
    about: "The × sits inside the toast, top right, and is always shown.",
    o: { position: "inside", reveal: "always", look: "plain" },
  },
  {
    id: "shopify",
    name: "Corner, top right (Shopify)",
    about: "A round × on the top-right corner, half outside the toast. Shows on hover or focus.",
    o: { position: "top-right", reveal: "hover", look: "ring" },
  },
  {
    id: "affect",
    name: "Corner, top left (affectUI)",
    about: "A round × over the top-left corner, away from the action. Shows on hover or focus.",
    o: { position: "top-left", reveal: "hover", look: "ring" },
  },
];

/* ---------- The toast with the lab's close button ---------- */

interface Sample {
  id: string;
  status: ToastStatus;
  emphasis: "high" | "low";
  title: string;
  description?: string;
  actionLabel?: string;
}

const SAMPLES: Sample[] = [
  { id: "sent", status: "neutral", emphasis: "high", title: "Invoice INV-2041 sent to Harbour Coffee" },
  { id: "saved", status: "positive", emphasis: "high", title: "Draft saved", actionLabel: "Undo" },
  { id: "failed", status: "error", emphasis: "high", title: "Couldn't upload brief.pdf", actionLabel: "Retry" },
  {
    id: "export",
    status: "info",
    emphasis: "low",
    title: "Your export is ready",
    description: "Q3 sales by region, 2,481 rows. The link works for 7 days.",
    actionLabel: "Download",
  },
];

/** How the lab's × shows: always, or only on hover / keyboard focus (always on touch screens). */
const REVEAL: Record<Reveal, string> = {
  always: "",
  hover:
    "opacity-0 scale-90 transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none " +
    "group-hover/toast:opacity-100 group-hover/toast:scale-100 group-focus-within/toast:opacity-100 group-focus-within/toast:scale-100 " +
    "pointer-coarse:opacity-100 pointer-coarse:scale-100",
};

function LabToast({ sample, o, onDismiss }: { sample: Sample; o: Options; onDismiss: () => void }) {
  const isHigh = sample.emphasis === "high";
  const inside = o.position === "inside";
  // Today's look is the real Toast with its own ×.
  if (inside && o.reveal === "always")
    return (
      // token-lint-ignore: the Toast's own 400px max width, the same box as the other options
      <div className="w-full max-w-[400px]">
        <Toast
          status={sample.status}
          emphasis={sample.emphasis}
          title={sample.title}
          description={sample.description}
          actionLabel={sample.actionLabel}
          onDismiss={onDismiss}
        />
      </div>
    );
  return (
    // token-lint-ignore: the Toast's own 400px max width, so the corner button sits on the toast's corner
    <div className="group/toast relative w-full max-w-[400px]">
      <Toast
        status={sample.status}
        emphasis={sample.emphasis}
        title={sample.title}
        description={sample.description}
        actionLabel={sample.actionLabel}
        // The lab draws the ×; inside, the toast keeps room for it where the Toast puts its own.
        dismissible={false}
        className={cn(inside && "pr-gap-17")}
      />
      {inside ? (
        <IconButton
          size="small"
          variant={isHigh ? "inverse" : "secondary"}
          appearance="ghost"
          icon={<X />}
          aria-label="Dismiss"
          onClick={onDismiss}
          className={cn("absolute right-gap-5", isHigh ? "top-gap-5" : "top-gap-7", REVEAL[o.reveal])}
        />
      ) : (
        <IconButton
          size="xsmall"
          variant="secondary"
          appearance={o.look === "ring" ? "filled" : "ghost"}
          icon={<X />}
          aria-label="Dismiss"
          onClick={onDismiss}
          className={cn(
            "absolute -top-gap-5 rounded-control-full",
            o.position === "top-left" ? "-left-gap-5" : "-right-gap-5",
            o.look === "ring"
              ? "bg-surface-overlay text-secondary shadow-default hover:bg-surface-overlay hover:text-primary"
              : "bg-surface-overlay text-secondary shadow-elevation-medium hover:bg-surface-overlay hover:text-primary",
            REVEAL[o.reveal]
          )}
        />
      )}
    </div>
  );
}

/* ---------- Live toasts (stand-in timing for the lab; the real one is ToastProvider) ---------- */

function LiveToast({ sample, o, onDone }: { sample: Sample; o: Options; onDone: () => void }) {
  const [paused, setPaused] = React.useState(false);
  const done = React.useRef(onDone);
  React.useEffect(() => {
    done.current = onDone;
  });
  React.useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => done.current(), 5000);
    return () => clearTimeout(t);
  }, [paused]);
  return (
    <div
      className="pointer-events-auto flex w-full justify-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <LabToast sample={sample} o={o} onDismiss={onDone} />
    </div>
  );
}

/* ---------- Controls ---------- */

function Choice<T extends string>({ label, value, options, onChange, disabled }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void; disabled?: boolean }) {
  return (
    <div className="flex flex-col gap-gap-3">
      <Typography as="p" variant="caption-medium" tone="subtle">
        {label}
      </Typography>
      <SegmentedControl aria-label={label} size="small" variant="full-width" value={value} onValueChange={(v) => onChange(v as T)} disabled={disabled}>
        {options.map(([v, text]) => (
          <SegmentedControlItem key={v} value={v}>
            {text}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  );
}

const POSITION_TEXT: Record<Position, string> = {
  inside: "inside the toast, top right (today)",
  "top-right": "round button on the top-right corner, half outside (Shopify)",
  "top-left": "round button over the top-left corner, half outside (affectUI)",
};

export default function ToastCloseLab() {
  const [preset, setPreset] = React.useState("affect");
  const [o, setO] = React.useState<Options>(PRESETS[2].o);
  const [dark, setDark] = React.useState(false);
  const [gone, setGone] = React.useState<string[]>([]);
  const [live, setLive] = React.useState<{ key: number; sample: Sample }[]>([]);
  const nextKey = React.useRef(1);

  const set = <K extends keyof Options>(k: K) => (v: Options[K]) => {
    setO((prev) => ({ ...prev, [k]: v }));
    setPreset("custom");
  };
  const current = PRESETS.find((p) => p.id === preset);

  const decisions = [
    `Toast close button — ${current ? current.name : "custom mix"}`,
    `- Position: ${POSITION_TEXT[o.position]}`,
    `- Shown: ${o.reveal === "always" ? "always" : "on hover or keyboard focus; always on touch screens"}`,
    ...(o.position === "inside" ? [] : [`- Look: ${o.look === "ring" ? "white circle with a hairline ring (Shadow/default)" : "white circle with a soft shadow (Elevation/Medium)"}`]),
  ].join("\n");

  const showLive = () => {
    const sample = SAMPLES[(nextKey.current - 1) % SAMPLES.length];
    const key = nextKey.current++;
    setLive((all) => [...all, { key, sample }]);
  };

  return (
    <main data-theme={dark ? "dark" : undefined} className="min-h-screen bg-canvas text-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <div className="flex flex-col gap-gap-3">
          <Typography as="h1" variant="title-small">
            Toast close lab
          </Typography>
          <Typography variant="body-large" tone="subtle">
            Where the × sits and when it shows. Hover a toast, or Tab to it, to bring out the ×. Show live toasts to feel it with the 5-second timer, then copy
            your decisions.
          </Typography>
        </div>

        <div className="grid gap-gap-12 lg:grid-cols-[1fr_20rem]">
          <section aria-label="Preview" className="flex min-w-0 flex-col items-center gap-gap-11 rounded-container-lg bg-surface-section px-gap-9 py-gap-14 sm:px-gap-14">
            {SAMPLES.filter((s) => !gone.includes(s.id)).map((s) => (
              <LabToast key={s.id} sample={s} o={o} onDismiss={() => setGone((g) => [...g, s.id])} />
            ))}
            {gone.length === SAMPLES.length && (
              <Typography as="p" variant="body-medium" tone="subtle">
                All dismissed.
              </Typography>
            )}
            {gone.length > 0 && (
              <Button size="small" variant="secondary" appearance="border" onClick={() => setGone([])}>
                Bring them back
              </Button>
            )}
          </section>

          <aside aria-label="Lab controls" className="flex flex-col gap-gap-11 rounded-container-lg bg-surface p-gap-9 shadow-elevation-medium">
            <div className="flex flex-col gap-gap-5">
              <Typography as="h2" variant="label-strong-small">
                Direction
              </Typography>
              <div className="flex flex-col gap-gap-3">
                {PRESETS.map((p) => (
                  <Button
                    key={p.id}
                    size="small"
                    variant="secondary"
                    appearance={preset === p.id ? "filled" : "border"}
                    aria-pressed={preset === p.id}
                    className="justify-start"
                    onClick={() => {
                      setPreset(p.id);
                      setO(p.o);
                    }}
                  >
                    {p.name}
                  </Button>
                ))}
              </div>
              <Typography as="p" variant="body-small" tone="subtle">
                {current ? current.about : "A custom mix of the options below."}
              </Typography>
            </div>

            <div className="flex flex-col gap-gap-9">
              <Typography as="h2" variant="label-strong-small">
                Options
              </Typography>
              <Choice
                label="Position"
                value={o.position}
                options={[
                  ["inside", "Inside"],
                  ["top-right", "Corner ↗"],
                  ["top-left", "Corner ↖"],
                ]}
                onChange={set("position")}
              />
              <Choice label="Shown" value={o.reveal} options={[["always", "Always"], ["hover", "On hover"]]} onChange={set("reveal")} />
              <Choice
                label="Corner button look"
                value={o.look}
                options={[["ring", "Hairline ring"], ["plain", "Soft shadow"]]}
                onChange={set("look")}
                disabled={o.position === "inside"}
              />
              <Typography as="p" variant="body-small" tone="subtle">
                &ldquo;On hover&rdquo; still shows the × while the toast has keyboard focus, and always on touch screens.
              </Typography>
            </div>

            <div className="flex flex-wrap items-center gap-gap-5">
              <Button size="small" onClick={showLive}>
                Show a live toast
              </Button>
              <CopyDecisions text={decisions} />
              <Button size="small" variant="secondary" appearance="ghost" prefixIcon={dark ? <Sun /> : <Moon />} onClick={() => setDark((d) => !d)}>
                {dark ? "Light" : "Dark"}
              </Button>
            </div>
          </aside>
        </div>
      </div>

      <section
        aria-label="Messages"
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-gap-9 bottom-gap-12 z-50 flex flex-col items-center gap-gap-7"
      >
        {live.map(({ key, sample }) => (
          <LiveToast key={key} sample={sample} o={o} onDone={() => setLive((all) => all.filter((t) => t.key !== key))} />
        ))}
      </section>
    </main>
  );
}
