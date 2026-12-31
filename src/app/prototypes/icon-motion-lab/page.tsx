"use client";

/**
 * Icon motion lab (plan 011): eight icons with their own motion inside the kit's real Button and IconButton.
 *
 * Direction: affectUI Message Actions (https://www.affectui.com/components/message-actions), studied 2026-12-27. Its icons
 * move when something happens, not on hover: copy blurs into a check, regenerate turns while it works.
 * Swap values: affectUI scale 0.6 + 2px blur; transitions-ds "Icon swap" scale 0.25 + 2px blur.
 *
 * Decided (2026-12-28): press (hover only where it passes the hover test in .agents/rules/motion.md), soft swap, the check
 * keeps the icon's colour, settle. Built into Button and IconButton (src/styles/icon-motion.css). The last section shows
 * all 100 icons as the kit moves them.
 */

import * as React from "react";
import * as icons from "@omostical/studio-kit/icons";
import { Bell, Check, Copy, Download, Moon, RefreshCw, Settings, Sun, Trash2 } from "@omostical/studio-kit/icons";
import {
  ActionTile,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  IconButton,
  LinkButton,
  SegmentedControl,
  SegmentedControlItem,
  Switch,
  Tooltip,
  Typography,
} from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";
import { IconSlot } from "./IconSlot";
import "./icon-motion.css";

/* ---------- Options ---------- */

type When = "press" | "hover";
type Swap = "soft" | "strong" | "fade";
type CheckColor = "same" | "green";
type End = "settle" | "overshoot";

interface Option<T extends string> {
  value: T;
  name: string;
  detail: string;
}

const WHEN: Option<When>[] = [
  { value: "press", name: "Press", detail: "Icons move when clicked. Hover only changes the colour, as in affectUI." },
  { value: "hover", name: "Press and hover", detail: "Icons also move once when the pointer arrives." },
];
const SWAP: (Option<Swap> & { scale: number; blur: string })[] = [
  { value: "soft", name: "Soft", detail: "Shrinks to 60% with a 2px blur, as in affectUI.", scale: 0.6, blur: "2px" },
  { value: "strong", name: "Strong", detail: "Shrinks to 25% with a 2px blur, as in transitions-ds.", scale: 0.25, blur: "2px" },
  { value: "fade", name: "Fade only", detail: "One icon fades into the other. No size change or blur.", scale: 1, blur: "0px" },
];
const CHECK: Option<CheckColor>[] = [
  { value: "same", name: "Icon colour", detail: "The check keeps the button's colour." },
  { value: "green", name: "Green", detail: "The check turns green until the copy icon returns." },
];
// The kit has no curve that overshoots. If this one is picked it becomes a new easing token in Figma.
const END: (Option<End> & { ease: string })[] = [
  { value: "settle", name: "Settle", detail: "Stops where it ends, with today's motion tokens.", ease: "var(--easing-move)" },
  { value: "overshoot", name: "Overshoot", detail: "Goes slightly past and comes back. Needs a new token in Figma.", ease: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
];

interface Choice {
  when: When;
  swap: Swap;
  check: CheckColor;
  end: End;
  slow: boolean;
}

const pick = <T extends string, O extends Option<T>>(options: O[], value: T) => options.find((o) => o.value === value)!;

/* ---------- Stage: applies one set of options to the icons inside it ---------- */

const CheckColorContext = React.createContext<CheckColor>("same");

function Stage({ choice, className, children }: { choice: Choice; className?: string; children: React.ReactNode }) {
  const swap = pick<Swap, (typeof SWAP)[number]>(SWAP, choice.swap);
  const vars = {
    "--icon-ease": pick<End, (typeof END)[number]>(END, choice.end).ease,
    "--icon-slow": choice.slow ? 5 : 1,
    "--swap-scale": swap.scale,
    "--swap-blur": swap.blur,
  } as React.CSSProperties;
  return (
    <CheckColorContext.Provider value={choice.check}>
      <div className={cn("icon-lab", className)} data-when={choice.when} style={vars}>
        {children}
      </div>
    </CheckColorContext.Provider>
  );
}

/* ---------- The eight icons in real buttons ---------- */

type ButtonSize = "small" | "large";

function LabButton({ label, icon, size = "small", ...props }: { label: string; icon: React.ReactNode; size?: ButtonSize } & Omit<React.ComponentProps<typeof IconButton>, "aria-label" | "icon" | "size">) {
  return (
    <Tooltip content={label}>
      <IconButton aria-label={label} icon={icon} size={size} {...props} />
    </Tooltip>
  );
}

function useCopied() {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  return [copied, () => setCopied(true)] as const;
}

function CopyIcon({ copied }: { copied: boolean }) {
  const color = React.useContext(CheckColorContext);
  return (
    <IconSlot>
      {copied ? <Check className={color === "green" ? "text-success" : undefined} /> : <Copy data-icon-motion="pop" />}
    </IconSlot>
  );
}

function CopyButton({ size }: { size?: ButtonSize }) {
  const [copied, copy] = useCopied();
  return <LabButton label={copied ? "Copied" : "Copy"} size={size} onClick={copy} icon={<CopyIcon copied={copied} />} />;
}

function RefreshButton({ size }: { size?: ButtonSize }) {
  const [turns, setTurns] = React.useState(0);
  const working = turns > 0;
  return (
    <LabButton
      label={working ? "Refreshing" : "Refresh"}
      size={size}
      aria-busy={working || undefined}
      // Stands in for real work: two turns, and it stops at the end of a turn so the arrow never jumps.
      onClick={() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        setTurns((t) => t || 2);
      }}
      icon={
        <span className={cn("grid", working && "motion-safe:animate-spin")} onAnimationIteration={() => setTurns((t) => Math.max(0, t - 1))}>
          <RefreshCw data-icon-motion="refresh" />
        </span>
      }
    />
  );
}

function ThemeButton({ size }: { size?: ButtonSize }) {
  const [night, setNight] = React.useState(false);
  return (
    <LabButton
      label={night ? "Use light theme" : "Use dark theme"}
      size={size}
      onClick={() => setNight(!night)}
      icon={<IconSlot>{night ? <Sun /> : <Moon />}</IconSlot>}
    />
  );
}

const TrashButton = ({ size }: { size?: ButtonSize }) => <LabButton label="Delete" size={size} icon={<Trash2 data-icon-motion="lid" />} />;
const BellButton = ({ size }: { size?: ButtonSize }) => <LabButton label="Notifications" size={size} icon={<Bell data-icon-motion="bell" />} />;
const DownloadButton = ({ size }: { size?: ButtonSize }) => <LabButton label="Download" size={size} icon={<Download data-icon-motion="slide-down" />} />;
const CheckButton = ({ size }: { size?: ButtonSize }) => <LabButton label="Mark as done" size={size} icon={<Check data-icon-motion="draw" />} />;
const SettingsButton = ({ size }: { size?: ButtonSize }) => <LabButton label="Settings" size={size} icon={<Settings data-icon-motion="gear" />} />;

const ALL: { name: string; motion: string; Icon: React.ComponentType<{ size?: ButtonSize }> }[] = [
  { name: "Copy", motion: "Pops, then swaps", Icon: CopyButton },
  { name: "Refresh", motion: "Turns while working", Icon: RefreshButton },
  { name: "Delete", motion: "Lid lifts", Icon: TrashButton },
  { name: "Notifications", motion: "Swings", Icon: BellButton },
  { name: "Download", motion: "Arrow drops", Icon: DownloadButton },
  { name: "Done", motion: "Draws", Icon: CheckButton },
  { name: "Settings", motion: "Turns one tooth", Icon: SettingsButton },
  { name: "Theme", motion: "Swaps", Icon: ThemeButton },
];

function LabelledButtons() {
  const [copied, copy] = useCopied();
  return (
    <div className="flex flex-wrap gap-gap-5">
      <Button size="small" variant="secondary" appearance="border" prefixIcon={<CopyIcon copied={copied} />} onClick={copy}>
        {copied ? "Copied" : "Copy link"}
      </Button>
      <Button size="small" prefixIcon={<Download data-icon-motion="slide-down" />}>Download</Button>
      <Button size="small" variant="danger" appearance="border" prefixIcon={<Trash2 data-icon-motion="lid" />}>Delete</Button>
    </div>
  );
}

/* ---------- The kit's links and tiles ---------- */

function LinksAndTiles({ slow }: { slow: boolean }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <section className="flex flex-col gap-gap-9" style={slow ? ({ "--duration-base": "750ms" } as React.CSSProperties) : undefined}>
      <div className="flex flex-col gap-gap-2">
        <Typography variant="section-title">Links and tiles</Typography>
        <Typography variant="description">Built into the kit. Press each one. In a tile the icon moves, and the arrow only when there is no icon.</Typography>
      </div>
      <Card>
        <CardContent className="flex flex-col gap-gap-9">
          <div className="flex flex-wrap items-center gap-gap-9">
            <LinkButton prefixIcon={<Download />}>Download receipt</LinkButton>
            <LinkButton prefixIcon={copied ? <Check /> : <Copy />} onClick={() => setCopied((c) => !c)}>{copied ? "Copied" : "Copy link"}</LinkButton>
            <LinkButton suffixIcon={<icons.ArrowRight />}>View all</LinkButton>
            <LinkButton suffixIcon={<icons.ArrowRight />} iconMotion="hover">Read the guide (moves on hover too)</LinkButton>
          </div>
          <div className="grid gap-gap-7 md:grid-cols-3">
            <ActionTile title="Create project" description="From a blank board." entity={<icons.Plus />} />
            <ActionTile title="Import data" description="CSV or Excel." entity={<Download />} appearance="filled" />
            <ActionTile title="Open settings" description="No icon, so the arrow moves." />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

/* ---------- Every icon, with the motion the kit gives it ---------- */

const EVERY = Object.entries(icons)
  .filter(([name]) => name !== "CloudUpload") // the old name of Upload
  .sort(([a], [b]) => a.localeCompare(b));

function EveryIcon({ slow }: { slow: boolean }) {
  return (
    <section className="flex flex-col gap-gap-9" style={slow ? ({ "--duration-base": "750ms" } as React.CSSProperties) : undefined}>
      <div className="flex flex-col gap-gap-2">
        <Typography variant="section-title">{`All ${EVERY.length} icons`}</Typography>
        <Typography variant="description">Built into the kit, with your picks. Press any icon to see its motion.</Typography>
      </div>
      <Card>
        <CardContent>
          <ul className="grid grid-cols-3 gap-gap-9 sm:grid-cols-5 md:grid-cols-7">
            {EVERY.map(([name, Icon]) => (
              <li key={name} className="flex min-w-0 flex-col items-center gap-gap-3">
                <Tooltip content={name}>
                  <IconButton aria-label={name} icon={<Icon />} size="large" />
                </Tooltip>
                <Typography variant="helper" className="max-w-full truncate" aria-hidden>{name}</Typography>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}

/* ---------- One question: a picker, and every option live side by side ---------- */

function Question<T extends string>({
  title,
  options,
  value,
  onChange,
  stage,
  columns,
  children,
}: {
  title: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  stage: (value: T) => Choice;
  columns: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-gap-9">
      <div className="flex flex-wrap items-center justify-between gap-gap-7">
        <Typography variant="section-title">{title}</Typography>
        <SegmentedControl size="small" aria-label={title} value={value} onValueChange={(v) => onChange(v as T)}>
          {options.map((o) => (
            <SegmentedControlItem key={o.value} value={o.value}>{o.name}</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <div className={cn("grid gap-gap-9", columns)}>
        {options.map((o) => (
          <Card key={o.value}>
            <CardHeader>
              <div>
                <CardTitle as="h3">{o.name}</CardTitle>
                <CardDescription>{o.detail}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Stage choice={stage(o.value)} className="flex flex-wrap gap-gap-5">{children}</Stage>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default function IconMotionLab() {
  const [dark, setDark] = React.useState(false);
  const [choice, setChoice] = React.useState<Choice>({ when: "press", swap: "soft", check: "same", end: "settle", slow: false });
  const set = (part: Partial<Choice>) => setChoice((c) => ({ ...c, ...part }));

  const decisions = [
    "Icon motion lab",
    `- When icons move: ${pick<When, Option<When>>(WHEN, choice.when).name}`,
    `- Swap: ${pick<Swap, (typeof SWAP)[number]>(SWAP, choice.swap).name}`,
    `- Check after copying: ${pick<CheckColor, Option<CheckColor>>(CHECK, choice.check).name}`,
    `- End of the motion: ${pick<End, (typeof END)[number]>(END, choice.end).name}`,
  ].join("\n");

  return (
    <main data-theme={dark ? "dark" : undefined} className="min-h-screen bg-canvas text-body">
      <div className="mx-auto flex max-w-4xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <div className="flex flex-wrap items-start justify-between gap-gap-9">
          <div className="flex max-w-xl flex-col gap-gap-3">
            <Typography variant="page-title">Icon motion lab</Typography>
            <Typography variant="description">
              Click the icons to see them move. Answer the four questions below, and this first card shows your picks together.
            </Typography>
          </div>
          <Button size="small" variant="secondary" appearance="border" prefixIcon={dark ? <Sun /> : <Moon />} onClick={() => setDark(!dark)}>
            {dark ? "Light" : "Dark"}
          </Button>
        </div>

        <section className="flex flex-col gap-gap-9">
          <div className="flex flex-wrap items-center justify-between gap-gap-7">
            <Typography variant="section-title">Your picks</Typography>
            <div className="flex flex-wrap items-center gap-gap-9">
              <Switch size="small" label="Slow motion" checked={choice.slow} onCheckedChange={(slow) => set({ slow })} />
              <CopyDecisions text={decisions} />
            </div>
          </div>
          <Card>
            <CardContent>
              <Stage choice={choice} className="flex flex-col gap-gap-11">
                <ul className="grid grid-cols-2 gap-gap-9 sm:grid-cols-4">
                  {ALL.map(({ name, motion, Icon }) => (
                    <li key={name} className="flex flex-col items-center gap-gap-5 text-center">
                      <Icon size="large" />
                      <div>
                        <Typography variant="field-label" as="p">{name}</Typography>
                        <Typography variant="helper">{motion}</Typography>
                      </div>
                    </li>
                  ))}
                </ul>
                <LabelledButtons />
              </Stage>
            </CardContent>
          </Card>
        </section>

        <Question title="When do icons move?" options={WHEN} value={choice.when} onChange={(when) => set({ when })} stage={(when) => ({ ...choice, when })} columns="md:grid-cols-2">
          {ALL.map(({ name, Icon }) => <Icon key={name} />)}
        </Question>

        <Question title="How strong is the swap?" options={SWAP} value={choice.swap} onChange={(swap) => set({ swap })} stage={(swap) => ({ ...choice, swap })} columns="md:grid-cols-3">
          <CopyButton size="large" />
          <ThemeButton size="large" />
        </Question>

        <Question title="What colour is the check after copying?" options={CHECK} value={choice.check} onChange={(check) => set({ check })} stage={(check) => ({ ...choice, check })} columns="md:grid-cols-2">
          <CopyButton size="large" />
        </Question>

        <Question title="How does the motion end?" options={END} value={choice.end} onChange={(end) => set({ end })} stage={(end) => ({ ...choice, end })} columns="md:grid-cols-2">
          <BellButton size="large" />
          <TrashButton size="large" />
          <DownloadButton size="large" />
          <SettingsButton size="large" />
          <CopyButton size="large" />
        </Question>

        <LinksAndTiles slow={choice.slow} />

        <EveryIcon slow={choice.slow} />
      </div>
    </main>
  );
}
