"use client";

/**
 * Workbench panel kit — the controls panel's own small components, styled after CJ's tuning panel and DialKit:
 * a compact white card, quiet grey section labels, rows of icon + label + control, thick pill sliders whose
 * value sits in a chip you can click to type into, and a Save bar with a change count.
 * Styled with Studio Kit tokens so it follows the workbench theme.
 */
import * as React from "react";
import { Check, ChevronDown, ChevronsUpDown, CloudUpload, Copy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";
import { IconButton } from "@/components/IconButton";
import { Tooltip } from "@/components/Tooltip";
import type { Scale } from "../scales";
import { stepIndex } from "../scales";

// ── PanelCard ────────────────────────────────────────────────────────────────
export function PanelCard({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <aside
      className={cn(
        "flex flex-col gap-gap-9 rounded-container-xl border border-static-stroke-subtle bg-static-fill-foreground p-gap-7 shadow-elevation-medium",
        className
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

// ── Folder: a titled group of rows (CJ's quiet grey section labels) ───────────
export function Folder({ title, children }: { title: string; children: React.ReactNode }) {
  const id = React.useId();
  return (
    <section aria-labelledby={id} className="grid gap-gap-5">
      <h3 id={id} className="px-gap-2 type-caption-medium text-static-text-subtle">
        {title}
      </h3>
      <div className="grid gap-gap-5">{children}</div>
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

/** A token's current value (e.g. "8px") from the page, so readouts follow the active mode. */
const readVar = (name?: string) =>
  name && typeof document !== "undefined" ? getComputedStyle(document.documentElement).getPropertyValue(name).trim() || null : null;

function useCssVar(name?: string) {
  const [value, setValue] = React.useState<string | null>(null);
  React.useEffect(() => setValue(readVar(name)), [name]);
  return value;
}

/** "9999px" (the pill radius) reads as noise; the step name "full" says it. */
const isHuge = (px: string) => parseFloat(px) >= 999;

/** Second line under a row: which token it edits and who else uses it. */
function RowCaption({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return <p className="col-span-4 -mt-gap-3 truncate pl-gap-2 font-mono type-caption-small text-static-text-subtle">{children}</p>;
}

function RowLabel({ htmlFor, changed, icon, children }: { htmlFor?: string; changed: boolean; icon?: React.ReactNode; children: React.ReactNode }) {
  const Comp = htmlFor ? "label" : "span";
  return (
    <Comp htmlFor={htmlFor} className="flex min-w-0 items-center gap-gap-4 pl-gap-2 type-label-small text-static-text-strong">
      <span aria-hidden className="flex size-size-9 shrink-0 items-center justify-center text-static-text-subtle [&_svg]:size-size-9">
        {icon}
      </span>
      <span className="truncate">{children}</span>
      {changed && (
        <>
          <span aria-hidden className="size-size-3 shrink-0 rounded-control-full bg-dynamic-fill-primary-default" />
          <span className="sr-only">(changed)</span>
        </>
      )}
    </Comp>
  );
}

/** label · control · value · reset. The value and reset columns are fixed so dragging never shifts the track. */
const ROW = "grid grid-cols-[6.5rem_minmax(0,1fr)_3.25rem_1.5rem] items-center gap-x-gap-4 gap-y-gap-2";

// ── ValueChip: shows the value; click (or Enter) to type one ──────────────────
function ValueChip({
  display,
  label,
  onCommit,
  hint,
  errorId,
  onError,
}: {
  display: string;
  label: string;
  /** Applies the typed text; returns an error message when it can't be used. */
  onCommit: (text: string) => string | null;
  hint: string;
  /** Id of the row's error message, and a setter for it (the row shows it under the controls). */
  errorId: string;
  onError: (message: string | null) => void;
}) {
  const [editing, setEditing] = React.useState(false);
  const [text, setText] = React.useState("");
  const [invalid, setInvalid] = React.useState(false);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const refocus = React.useRef(false);
  React.useEffect(() => {
    if (!editing && refocus.current) {
      refocus.current = false;
      buttonRef.current?.focus();
    }
  }, [editing]);
  const chip = "h-forms-xsmall w-full rounded-control-md bg-static-fill-alpha-subtle px-gap-3 font-mono type-caption-medium tabular-nums text-static-text-strong";

  const close = (focusChip: boolean) => {
    refocus.current = focusChip;
    setInvalid(false);
    onError(null);
    setEditing(false);
  };

  if (!editing) {
    return (
      <Tooltip content="Click to type a value" description={hint} size="small">
        <button
          ref={buttonRef}
          type="button"
          aria-label={`${label}: ${display}. Type a value`}
          onClick={() => {
            setText(display);
            setEditing(true);
          }}
          className={cn(chip, "truncate text-right outline-none hover:bg-static-fill-alpha-base focus-visible:shadow-focus-base")}
        >
          {display}
        </button>
      </Tooltip>
    );
  }
  return (
    <input
      autoFocus
      aria-label={`${label}, type a value`}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? errorId : undefined}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onFocus={(e) => e.target.select()}
      // Leaving the field applies a valid value and drops an invalid one, so nobody gets stuck in it.
      onBlur={() => {
        if (!invalid && onCommit(text) === null) return close(false);
        close(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          // Without this, the same Enter press "clicks" the chip once focus returns to it and reopens the field.
          e.preventDefault();
          const error = onCommit(text);
          if (error) {
            setInvalid(true);
            onError(error);
            e.currentTarget.select(); // so the next keystrokes replace the bad value
          } else close(true);
        }
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close(true);
        }
      }}
      className={cn(chip, "text-right outline-none", invalid ? "shadow-focus-danger" : "shadow-focus-base")}
    />
  );
}

// ── SliderRow: DialKit-style pill track, snaps to a token scale ──────────────
/** Width of the handle zone at the end of the fill; the native thumb is the same width so clicks line up. */
const THUMB = "var(--size-13)";

export function SliderRow({
  label,
  icon,
  scale,
  value,
  defaultValue,
  onChange,
  caption,
}: {
  label: string;
  icon?: React.ReactNode;
  scale: Pick<Scale, "steps">;
  value: string;
  defaultValue: string;
  onChange: (step: string) => void;
  caption?: React.ReactNode;
}) {
  const id = React.useId();
  const index = stepIndex(scale, value);
  const max = scale.steps.length - 1;
  const frac = max === 0 ? 0 : index / max;
  const step = scale.steps[index];
  const px = useCssVar(step.cssVar);
  const changed = value !== defaultValue;
  const display = px && !isHuge(px) ? String(parseFloat(px)) : step.name;
  const [error, setError] = React.useState<string | null>(null);
  const errorId = React.useId();

  // Typing: a step name ("lg", "medium") or a number of px, snapped to the nearest step.
  const commit = (text: string) => {
    const t = text.trim().toLowerCase().replace(/px$/, "");
    const byName = scale.steps.find((s) => s.name.toLowerCase() === t);
    if (byName) return onChange(byName.name), null;
    const n = Number(t);
    if (!t || Number.isNaN(n)) return `Type a number or a step name (${scale.steps.map((s) => s.name).join(", ")}).`;
    let best = step;
    let bestDiff = Infinity;
    for (const s of scale.steps) {
      const v = parseFloat(readVar(s.cssVar) ?? "");
      if (Number.isNaN(v)) continue;
      const d = Math.abs(v - n);
      if (d < bestDiff) [best, bestDiff] = [s, d];
    }
    onChange(best.name);
    return null;
  };

  return (
    <div className={ROW}>
      <RowLabel htmlFor={id} changed={changed} icon={icon}>
        {label}
      </RowLabel>
      <div className="relative h-forms-xsmall rounded-control-full bg-static-fill-alpha-subtle has-[:focus-visible]:shadow-focus-base">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 flex items-center justify-end rounded-control-full bg-dynamic-fill-primary-default pr-gap-4 transition-[width] duration-150 ease-out motion-reduce:transition-none"
          style={{ width: `calc(${THUMB} + (100% - ${THUMB}) * ${frac})` }}
        >
          {/* The handle sits on the primary fill, so it takes the on-primary colour (white in both themes). */}
          <span className="h-size-9 w-gap-3 rounded-control-full bg-dynamic-text-onprimary-default shadow-elevation-low" />
        </div>
        <input
          id={id}
          type="range"
          min={0}
          max={max}
          step={1}
          value={index}
          aria-valuetext={px ? `${step.name}, ${px}` : step.name}
          onChange={(e) => onChange(scale.steps[Number(e.target.value)].name)}
          className={cn(
            "absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0",
            "[&::-webkit-slider-thumb]:h-forms-xsmall [&::-webkit-slider-thumb]:w-size-13 [&::-webkit-slider-thumb]:appearance-none",
            "[&::-moz-range-thumb]:h-forms-xsmall [&::-moz-range-thumb]:w-size-13 [&::-moz-range-thumb]:border-0"
          )}
        />
      </div>
      <ValueChip
        display={display}
        label={label}
        onCommit={commit}
        hint={`${step.name}${px && !isHuge(px) ? ` · ${px}` : ""}. Snaps to the nearest step.`}
        errorId={errorId}
        onError={setError}
      />
      {changed ? <RowReset label={label} onReset={() => onChange(defaultValue)} /> : <span />}
      <RowCaption>{caption}</RowCaption>
      <p id={errorId} role="alert" className="col-span-4 pl-gap-2 type-caption-medium text-semantic-text-negative empty:hidden">
        {error}
      </p>
    </div>
  );
}

// ── SelectRow: pick a named option (text styles, variants) ───────────────────
export function SelectRow({
  label,
  icon,
  options,
  value,
  defaultValue,
  onChange,
  caption,
  disabled,
}: {
  label: string;
  icon?: React.ReactNode;
  options: readonly { value: string; label?: string }[];
  value: string;
  defaultValue?: string;
  onChange: (value: string) => void;
  caption?: React.ReactNode;
  disabled?: boolean;
}) {
  const id = React.useId();
  const changed = defaultValue != null && value !== defaultValue;
  return (
    <div className={ROW}>
      <RowLabel htmlFor={id} changed={changed} icon={icon}>
        {label}
      </RowLabel>
      <div className="relative col-span-2">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="h-forms-xsmall w-full cursor-pointer appearance-none truncate rounded-control-md bg-static-fill-alpha-subtle pl-gap-5 pr-gap-12 type-label-small text-static-text-strong outline-none focus-visible:shadow-focus-base disabled:cursor-not-allowed disabled:text-static-text-subtle"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label ?? o.value}
            </option>
          ))}
        </select>
        <ChevronsUpDown aria-hidden className="pointer-events-none absolute right-gap-4 top-1/2 size-size-8 -translate-y-1/2 text-static-text-subtle" />
      </div>
      {changed && defaultValue != null ? <RowReset label={label} onReset={() => onChange(defaultValue)} /> : <span />}
      <RowCaption>{caption}</RowCaption>
    </div>
  );
}

// ── ColorRow: point a colour token at another palette colour ─────────────────
export interface Swatch {
  /** Primitive CSS variable. */
  cssVar: string;
  /** Short name, e.g. "Brand/600". */
  name: string;
  /** Palette group, e.g. "Brand", "Brand alpha". */
  group: string;
}

export function ColorRow({
  label,
  icon,
  value,
  defaultValue,
  swatches,
  onChange,
  caption,
  badge,
}: {
  label: string;
  icon?: React.ReactNode;
  value: string;
  defaultValue: string;
  swatches: Swatch[];
  onChange: (cssVar: string) => void;
  caption?: React.ReactNode;
  badge?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const pickerId = React.useId();
  const groupId = React.useId();
  const current = swatches.find((s) => s.cssVar === value);
  const groups = [...new Set(swatches.map((s) => s.group))];
  const [group, setGroup] = React.useState(current?.group ?? groups[0]);
  const changed = value !== defaultValue;

  return (
    <div className={ROW}>
      <RowLabel changed={changed} icon={icon}>
        {label}
      </RowLabel>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={pickerId}
        aria-label={`${label}: ${current?.name ?? value}. Change colour`}
        onClick={() => {
          setGroup(current?.group ?? groups[0]);
          setOpen((o) => !o);
        }}
        className="col-span-2 flex h-forms-xsmall min-w-0 items-center gap-gap-4 rounded-control-md bg-static-fill-alpha-subtle px-gap-2 text-left outline-none focus-visible:shadow-focus-base"
      >
        <span aria-hidden className="size-size-9 shrink-0 rounded-control-sm border border-static-stroke-base" style={{ background: `var(${value})` }} />
        <span className="flex-1 truncate font-mono type-caption-medium text-static-text-strong">{current?.name ?? value}</span>
        {badge}
      </button>
      {changed ? <RowReset label={label} onReset={() => onChange(defaultValue)} /> : <span />}
      <RowCaption>{caption}</RowCaption>
      {open && (
        <div id={pickerId} className="col-span-4 grid gap-gap-4 rounded-control-lg border border-static-stroke-subtle p-gap-4">
          <div className="flex items-center gap-gap-4">
            <label htmlFor={groupId} className="type-caption-medium text-static-text-subtle">
              Palette
            </label>
            <div className="relative flex-1">
              <select
                id={groupId}
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="h-forms-xsmall w-full cursor-pointer appearance-none rounded-control-md bg-static-fill-alpha-subtle pl-gap-4 pr-gap-11 type-caption-medium text-static-text-strong outline-none focus-visible:shadow-focus-base"
              >
                {groups.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
              <ChevronDown aria-hidden className="pointer-events-none absolute right-gap-3 top-1/2 size-size-8 -translate-y-1/2 text-static-text-subtle" />
            </div>
          </div>
          <div role="group" aria-label={`${group} colours`} className="flex flex-wrap gap-gap-2">
            {swatches
              .filter((s) => s.group === group)
              .map((s) => (
                <Tooltip key={s.cssVar} content={s.name} size="small">
                  <button
                    type="button"
                    aria-label={s.name}
                    aria-pressed={s.cssVar === value}
                    onClick={() => onChange(s.cssVar)}
                    className={cn(
                      "size-size-11 rounded-control-sm border border-static-stroke-base outline-none focus-visible:shadow-focus-base",
                      s.cssVar === value && "shadow-focus-base"
                    )}
                    style={{ background: `var(${s.cssVar})` }}
                  />
                </Tooltip>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** WCAG contrast ratio of two opaque hex colours; null when either is missing or translucent. */
export function contrastRatio(fg?: string, bg?: string) {
  const parse = (hex?: string) => {
    if (!hex || !/^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(hex)) return null;
    if (hex.length === 9 && hex.slice(7).toLowerCase() !== "ff") return null;
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  };
  const lum = (rgb: number[]) => {
    const [r, g, b] = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const a = parse(fg);
  const b = parse(bg);
  if (!a || !b) return null;
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// ── Segmented: one choice from a few (radio group) ───────────────────────────
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  hideLabel = false,
  className,
  icon,
}: {
  label: string;
  options: readonly { value: T; label: React.ReactNode; title?: string }[];
  value: T;
  onChange: (value: T) => void;
  hideLabel?: boolean;
  className?: string;
  icon?: React.ReactNode;
}) {
  const labelId = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const move = (from: number, delta: number) => {
    const next = (from + delta + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-x-gap-5 gap-y-gap-2", className)}>
      <span id={labelId} className={cn("flex items-center gap-gap-4 pl-gap-2 type-label-small text-static-text-strong", hideLabel && "sr-only")}>
        <span aria-hidden className="flex size-size-9 shrink-0 items-center justify-center text-static-text-subtle [&_svg]:size-size-9">
          {icon}
        </span>
        {label}
      </span>
      <div role="radiogroup" aria-labelledby={labelId} className={cn("flex min-w-0 gap-gap-1 rounded-control-md bg-static-fill-alpha-subtle p-gap-1", hideLabel ? "flex-1" : "ml-auto")}>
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
                "flex h-size-11 min-w-size-14 flex-1 items-center justify-center gap-gap-2 rounded-control-sm px-gap-4 type-caption-strong-medium outline-none transition-colors duration-150 focus-visible:shadow-focus-base [&_svg]:size-size-9",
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

// ── SaveBar: reset, (copy), one wide Save (n), and the "not in Figma" link ────
export function SaveBar({
  changes,
  onReset,
  onSave,
  copyText,
  unsyncedCount,
  onOpenFigmaSync,
}: {
  changes: number;
  onReset: () => void;
  /** Opens the review dialog. */
  onSave: () => void;
  /** When given, a Copy button copies it. */
  copyText?: string;
  unsyncedCount: number;
  onOpenFigmaSync: () => void;
}) {
  const [copied, setCopied] = React.useState(false);
  const noteId = React.useId();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the button just doesn't confirm.
    }
  };
  return (
    <div className="grid gap-gap-4">
      <div className="flex items-center gap-gap-2">
        <Tooltip content="Reset all changes" size="small">
          <IconButton size="medium" aria-label="Reset all changes" icon={<RotateCcw />} onClick={onReset} disabled={changes === 0} />
        </Tooltip>
        {copyText !== undefined && (
          <Tooltip content={copied ? "Copied" : "Copy the changes"} size="small">
            <IconButton size="medium" aria-label="Copy the changes" icon={copied ? <Check /> : <Copy />} onClick={copy} disabled={changes === 0} />
          </Tooltip>
        )}
        <Button className="ml-gap-3 flex-1" disabled={changes === 0} onClick={onSave} aria-describedby={noteId} suffixIcon={<CountBadge count={changes} />}>
          Save
        </Button>
      </div>
      <p id={noteId} className="sr-only">
        You review a diff before anything is written to your local files.
      </p>
      {unsyncedCount > 0 && (
        <Button size="small" variant="secondary" appearance="ghost" className="justify-self-center" prefixIcon={<CloudUpload />} onClick={onOpenFigmaSync}>
          {unsyncedCount} token {unsyncedCount === 1 ? "change" : "changes"} not in Figma
        </Button>
      )}
    </div>
  );
}
