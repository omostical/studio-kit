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
type Size = "small" | "medium";

interface Options {
  position: Position;
  reveal: Reveal;
  look: Look;
  size: Size;
}

const PRESETS: { id: string; name: string; about: string; o: Options }[] = [
  {
    id: "today",
    name: "Today",
    about: "The × sits inside the toast, top right, and is always shown.",
    o: { position: "inside", reveal: "always", look: "plain", size: "medium" },
  },
  {
    id: "shopify",
    name: "Corner, top right (Shopify)",
    about: "A round × on the top-right corner, half outside the toast. Shows on hover or focus.",
    o: { position: "top-right", reveal: "hover", look: "ring", size: "small" },
  },
  {
    id: "affect",
    name: "Corner, top left (affectUI)",
    about: "A round × over the top-left corner, away from the action. Shows on hover or focus.",
    o: { position: "top-left", reveal: "hover", look: "ring", size: "medium" },
  },
  {
    id: "chosen",
    name: "Your pick (2026-12-17)",
    about: "Top-right corner like Shopify, at Shopify's size, a white circle with a soft shadow. Shows on hover or focus.",
    o: { position: "top-right", reveal: "hover", look: "plain", size: "small" },
  },
];

/**
 * Corner button sizes. Shopify's Banner (measured 2026-12-17): a 20px circle, a 2px white ring, a × about 6px across;
 * it overhangs the corner by about 6px. Small matches that: 20px circle, 12px icon (Nucleo's × fills 10/18 of it,
 * so ~7px), drawn 2px thick (1.5 at 18px would thin to 1px), 6px over the corner. The hit area is padded to 24px.
 * Medium is the first try: 24px with the 16px icon (a ~9px ×), 8px over the corner.
 */
const SIZE: Record<Size, { button: string; icon: string; offset: string; side: Record<"top-left" | "top-right", string>; stroke: number }> = {
  small: { button: "size-size-11", icon: "size-size-7", offset: "-top-gap-4", side: { "top-left": "-left-gap-4", "top-right": "-right-gap-4" }, stroke: 2 },
  medium: { button: "size-size-12", icon: "size-size-9", offset: "-top-gap-5", side: { "top-left": "-left-gap-5", "top-right": "-right-gap-5" }, stroke: 1.5 },
};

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
        // stand-in: Toast corner close — the lab draws it so every size and position can be switched.
        // eslint-disable-next-line no-restricted-syntax -- stand-in: Toast corner close
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className={cn(
            "absolute inline-flex items-center justify-center rounded-control-full bg-surface-overlay text-secondary outline-none",
            "transition-colors hover:text-primary focus-visible:shadow-focus-base",
            // A bigger invisible hit area than the circle, so the small one is still easy to hit (24px).
            "after:absolute after:-inset-gap-2 after:rounded-control-full",
            SIZE[o.size].button,
            SIZE[o.size].offset,
            SIZE[o.size].side[o.position as "top-left" | "top-right"],
            o.look === "ring" ? "shadow-default" : "shadow-elevation-medium",
            REVEAL[o.reveal]
          )}
        >
          <X aria-hidden="true" className={SIZE[o.size].icon} strokeWidth={SIZE[o.size].stroke} />
        </button>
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
  const [preset, setPreset] = React.useState("chosen");
  const [o, setO] = React.useState<Options>(PRESETS[3].o);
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
    ...(o.position === "inside"
      ? []
      : [
          `- Look: ${o.look === "ring" ? "white circle with a hairline ring (Shadow/default)" : "white circle with a soft shadow (Elevation/Medium)"}`,
          `- Size: ${o.size === "small" ? "20px circle, 12px icon (Shopify), 6px over the corner" : "24px circle, 16px icon, 8px over the corner"}`,
        ]),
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
              <Choice
                label="Corner button size"
                value={o.size}
                options={[["small", "20px (Shopify)"], ["medium", "24px"]]}
                onChange={set("size")}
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
