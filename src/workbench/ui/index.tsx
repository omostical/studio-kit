"use client";

/**
 * Workbench panel kit — the controls panel's own small components, styled after CJ's tuning panel:
 * a white card, compact rows, primary-filled sliders, collapsible folders and a Save bar with a change count.
 * Styled with Studio Kit tokens so it follows the workbench theme.
 */
import * as React from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/IconButton";
import { Tooltip } from "@/components/Tooltip";
import type { Scale } from "../scales";
import { stepIndex } from "../scales";

// ── PanelCard ────────────────────────────────────────────────────────────────
export function PanelCard({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <aside
      className={cn(
        "flex flex-col overflow-hidden rounded-container-lg border border-static-stroke-subtle bg-static-fill-foreground shadow-elevation-medium",
        className
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

// ── Folder ───────────────────────────────────────────────────────────────────
export function Folder({ title, defaultOpen = true, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  return (
    <section className="border-t border-static-stroke-subtle px-gap-9 py-gap-5">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex h-forms-small w-full items-center justify-between rounded-control-md type-caption-strong-medium text-static-text-subtle outline-none focus-visible:shadow-focus-base"
        >
          {title}
          <ChevronDown aria-hidden className={cn("size-size-9 transition-transform duration-150", !open && "-rotate-90")} />
        </button>
      </h3>
      <div id={id} hidden={!open} className="grid gap-gap-5 pb-gap-3">
        {children}
      </div>
    </section>
  );
}

// ── Row shell ────────────────────────────────────────────────────────────────
function RowReset({ label, onReset }: { label: string; onReset: () => void }) {
  return (
    <Tooltip content={`Reset ${label.toLowerCase()}`} size="small">
      <IconButton size="xsmall" aria-label={`Reset ${label.toLowerCase()}`} icon={<RotateCcw />} onClick={onReset} />
    </Tooltip>
  );
}

/** Reads a token's current value (e.g. "8px") from the page, so the readout follows the active mode. */
function useCssVar(name?: string) {
  const [value, setValue] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (!name) return;
    setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim() || null);
  }, [name]);
  return value;
}

/** "9999px" (the pill radius) reads as noise; the step name "full" says it. */
const isHuge = (px: string) => parseFloat(px) >= 999;

// ── SliderRow: snaps to a token scale ────────────────────────────────────────
export function SliderRow({
  label,
  scale,
  value,
  defaultValue,
  onChange,
}: {
  label: string;
  scale: Scale;
  value: string;
  defaultValue: string;
  onChange: (step: string) => void;
}) {
  const id = React.useId();
  const index = stepIndex(scale, value);
  const max = scale.steps.length - 1;
  const pct = max === 0 ? 0 : (index / max) * 100;
  const step = scale.steps[index];
  const px = useCssVar(step.cssVar);
  const changed = value !== defaultValue;

  return (
    <div className="grid grid-cols-[5.5rem_1fr_5.75rem_1.5rem] items-center gap-gap-4">
      <label htmlFor={id} className="flex items-center gap-gap-3 truncate type-label-small text-static-text-base">
        {changed && <span aria-hidden className="size-size-3 shrink-0 rounded-control-full bg-dynamic-fill-primary-default" />}
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={max}
        step={1}
        value={index}
        aria-valuetext={px ? `${step.name}, ${px}` : step.name}
        onChange={(e) => onChange(scale.steps[Number(e.target.value)].name)}
        style={{
          background: `linear-gradient(to right, var(--dynamic-fill-primary-default) ${pct}%, var(--static-fill-alpha-base) ${pct}%)`,
        }}
        className={cn(
          "h-size-5 w-full cursor-pointer appearance-none rounded-control-full outline-none",
          "focus-visible:shadow-focus-base",
          "[&::-webkit-slider-thumb]:size-size-9 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-control-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-static-stroke-base [&::-webkit-slider-thumb]:bg-static-fill-foreground [&::-webkit-slider-thumb]:shadow-elevation-low",
          "[&::-moz-range-thumb]:size-size-9 [&::-moz-range-thumb]:rounded-control-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-static-stroke-base [&::-moz-range-thumb]:bg-static-fill-foreground [&::-moz-range-thumb]:shadow-elevation-low"
        )}
      />
      <span className="justify-self-end truncate rounded-control-md bg-static-fill-alpha-subtle px-gap-4 py-gap-1 font-mono type-caption-medium text-static-text-strong">
        {step.name}
        {px && !isHuge(px) && <span className="text-static-text-subtle"> · {px}</span>}
      </span>
      {changed ? <RowReset label={label} onReset={() => onChange(defaultValue)} /> : <span />}
    </div>
  );
}

// ── SelectRow: pick a step by name (text styles) ─────────────────────────────
export function SelectRow({
  label,
  scale,
  value,
  defaultValue,
  onChange,
}: {
  label: string;
  scale: Scale;
  value: string;
  defaultValue: string;
  onChange: (step: string) => void;
}) {
  const id = React.useId();
  const changed = value !== defaultValue;
  return (
    <div className="grid grid-cols-[5.5rem_1fr_5.75rem_1.5rem] items-center gap-gap-4">
      <label htmlFor={id} className="flex items-center gap-gap-3 truncate type-label-small text-static-text-base">
        {changed && <span aria-hidden className="size-size-3 shrink-0 rounded-control-full bg-dynamic-fill-primary-default" />}
        {label}
      </label>
      <div className="relative col-span-2">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-forms-small w-full cursor-pointer appearance-none truncate rounded-control-md bg-static-fill-alpha-subtle pl-gap-5 pr-gap-12 font-mono type-caption-medium text-static-text-strong outline-none focus-visible:shadow-focus-base"
        >
          {scale.steps.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-gap-4 top-1/2 size-size-9 -translate-y-1/2 text-static-text-subtle" />
      </div>
      {changed ? <RowReset label={label} onReset={() => onChange(defaultValue)} /> : <span />}
    </div>
  );
}

// ── Segmented: one choice from a few (radio group) ───────────────────────────
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  hideLabel = false,
  className,
}: {
  label: string;
  options: readonly { value: T; label: React.ReactNode; title?: string }[];
  value: T;
  onChange: (value: T) => void;
  hideLabel?: boolean;
  className?: string;
}) {
  const labelId = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const move = (from: number, delta: number) => {
    const next = (from + delta + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className={cn("flex items-center justify-between gap-gap-5", className)}>
      <span id={labelId} className={cn("type-label-small text-static-text-base", hideLabel && "sr-only")}>
        {label}
      </span>
      <div role="radiogroup" aria-labelledby={labelId} className="flex flex-1 gap-gap-1 rounded-control-lg bg-static-fill-alpha-subtle p-gap-1">
        {options.map((o, i) => {
          const selected = o.value === value;
          return (
            <button
              key={o.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={o.title}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(o.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                  e.preventDefault();
                  move(i, 1);
                } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                  e.preventDefault();
                  move(i, -1);
                }
              }}
              className={cn(
                "flex h-forms-xsmall flex-1 items-center justify-center gap-gap-2 rounded-control-md px-gap-4 type-caption-strong-medium outline-none transition-colors duration-150 focus-visible:shadow-focus-base [&_svg]:size-size-9",
                selected
                  ? "bg-static-fill-foreground text-static-text-strong shadow-elevation-low"
                  : "text-static-text-subtle hover:text-static-text-strong"
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── CountBadge (inside the Save button) ──────────────────────────────────────
export function CountBadge({ count }: { count: number }) {
  return (
    <span className="inline-flex h-size-9 min-w-size-9 items-center justify-center rounded-control-full bg-static-fill-alpha-strong px-gap-2 type-caption-strong-small">
      {count}
    </span>
  );
}
