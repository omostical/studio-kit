"use client";

/**
 * Command menu lab: one menu with the same content drawn several ways, to pick a direction before the CommandMenu
 * component changes. A design study, not a component: the menu here is drawn from token classes so every option
 * can be switched; the chosen direction then goes into src/components/CommandMenu.
 *
 * What the references get right (affectUI Command Menu, measured 2026-12-12):
 * one text size everywhere (the search field is 13px, like the rows); every row the same height (36px), with
 * secondary text inline after the label, never on a second line; quiet group headings that read as labels, not
 * items; shortcuts as key caps in one right-hand column; the key hints in the footer drawn the same way.
 *
 * Decided (2026-12-12), now in the CommandMenu component: 13px search, 36px rows, second text inline, 10px uppercase
 * headings, key caps on the right, icons in a 24px tile, key-cap footer with the result count. Headings and the
 * inline text use text/secondary, not tertiary: tertiary is under 4.5:1 and DESIGN.md keeps it off text people read.
 */

import * as React from "react";
import {
  BarChart3,
  Box,
  CreditCard,
  FileText,
  Info,
  LayoutGrid,
  Moon,
  Plus,
  Search as SearchIcon,
  Settings,
  Sun,
  User,
  UserPlus,
} from "@omostical/studio-kit/icons";
import { Button, SegmentedControl, SegmentedControlItem, Shortcut, Typography } from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

/* ---------- Options ---------- */

type RowHeight = "32" | "36";
type SearchSize = "13" | "16";
type Detail = "inline" | "stacked";
type Headings = "sentence" | "caps";
type Shortcuts = "keycaps" | "text" | "active";
type Leading = "icon" | "tile";
type Footer = "keycaps" | "text";

interface Options {
  row: RowHeight;
  search: SearchSize;
  detail: Detail;
  headings: Headings;
  shortcuts: Shortcuts;
  leading: Leading;
  footer: Footer;
}

const PRESETS: { id: string; name: string; about: string; o: Options }[] = [
  {
    id: "today",
    name: "Today",
    about: "What ships now: 16px search, 32px rows, a second line under Sales and Support, plain-text shortcut.",
    o: { row: "32", search: "16", detail: "stacked", headings: "sentence", shortcuts: "text", leading: "icon", footer: "text" },
  },
  {
    id: "calm",
    name: "A · Calm",
    about: "The references' lessons in Studio Kit's voice: one 13px size, even 36px rows, detail inline, key caps on the right, sentence-case headings in tertiary grey.",
    o: { row: "36", search: "13", detail: "inline", headings: "sentence", shortcuts: "keycaps", leading: "icon", footer: "keycaps" },
  },
  {
    id: "compact",
    name: "B · Compact",
    about: "Same lessons at the list-row rule's 32px, with small uppercase headings. Fits more results; denser to scan.",
    o: { row: "32", search: "13", detail: "inline", headings: "caps", shortcuts: "keycaps", leading: "icon", footer: "keycaps" },
  },
  {
    id: "guided",
    name: "C · Guided",
    about: "Our own take: icons in soft tiles, and instead of a key cap on every row, only the highlighted row says what Enter will do (Open ↵ / Run ↵). Quieter, and it teaches the keyboard.",
    o: { row: "36", search: "13", detail: "inline", headings: "sentence", shortcuts: "active", leading: "tile", footer: "keycaps" },
  },
];

/* ---------- Content ---------- */

interface Entry {
  label: string;
  icon: React.ReactNode;
  detail?: string;
  keys?: string[];
  kind: "page" | "action";
}

const GROUPS: { heading: string; items: Entry[] }[] = [
  {
    heading: "Pages",
    items: [
      { label: "Overview", icon: <LayoutGrid />, kind: "page", keys: ["G", "O"] },
      { label: "Orders", icon: <Box />, kind: "page", keys: ["G", "R"] },
      { label: "Customers", icon: <User />, kind: "page" },
      { label: "Payments", icon: <CreditCard />, kind: "page" },
      { label: "Sales", icon: <BarChart3 />, detail: "Reports", kind: "page" },
      { label: "Support", icon: <Info />, detail: "Reports", kind: "page" },
      { label: "Settings", icon: <Settings />, kind: "page", keys: ["⌘", ","] },
    ],
  },
  {
    heading: "Actions",
    items: [
      { label: "New order", icon: <Plus />, detail: "Opens a blank order", kind: "action", keys: ["N"] },
      { label: "Export report", icon: <FileText />, detail: "CSV, last 30 days", kind: "action", keys: ["E"] },
      { label: "Invite people", icon: <UserPlus />, kind: "action", keys: ["I"] },
      { label: "Switch to dark mode", icon: <Moon />, kind: "action", keys: ["⇧", "D"] },
    ],
  },
];

/* ---------- Pieces ---------- */

/** A key cap: the kit's Shortcut, one key per cap. */
function Keycap({ children }: { children: string }) {
  return <Shortcut keys={[children]} />;
}

function Menu({ o }: { o: Options }) {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState("Overview");
  const q = query.trim().toLowerCase();
  const groups = GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((i) => !q || i.label.toLowerCase().includes(q) || i.detail?.toLowerCase().includes(q)),
  })).filter((g) => g.items.length);
  const flat = groups.flatMap((g) => g.items);
  const count = flat.length;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const at = flat.findIndex((i) => i.label === active);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = flat[(at + (e.key === "ArrowDown" ? 1 : -1) + flat.length) % flat.length];
      if (next) setActive(next.label);
    }
  };

  return (
    <div className="flex w-full max-w-xl flex-col overflow-hidden rounded-container-lg bg-surface-overlay text-primary shadow-elevation-high">
      {/* Search */}
      <div className={cn("flex items-center gap-gap-5 border-b border-default px-gap-9", o.search === "16" ? "h-size-19" : "h-size-18")}>
        <SearchIcon aria-hidden="true" className="size-size-9 shrink-0 text-secondary" />
        {/* eslint-disable-next-line no-restricted-syntax -- lab: the CommandMenu's own bare search field, drawn at 13 and 16px to compare */}
        <input
          aria-label="Search pages and actions"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive("");
          }}
          onKeyDown={onKeyDown}
          placeholder="Search or jump to…"
          className={cn(
            "min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-tertiary",
            o.search === "16" ? "type-body-large" : "type-label-small"
          )}
        />
        {o.footer === "keycaps" && <Keycap>esc</Keycap>}
      </div>

      {/* Results */}
      <div className="flex flex-col p-gap-3">
        {groups.map((g, gi) => (
          <div key={g.heading} className="flex flex-col">
            <div
              className={cn(
                "px-gap-6 pb-gap-3",
                gi === 0 ? "pt-gap-5" : "pt-gap-7",
                o.headings === "caps" ? "type-caption-strong-small uppercase text-tertiary" : "type-caption-strong-medium text-tertiary"
              )}
            >
              {g.heading}
            </div>
            {g.items.map((i) => {
              const isActive = (active || flat[0]?.label) === i.label;
              const stacked = o.detail === "stacked" && i.detail;
              return (
                <div
                  key={i.label}
                  onPointerMove={() => setActive(i.label)}
                  className={cn(
                    "flex cursor-pointer items-center gap-gap-5 rounded-control-lg px-gap-6",
                    o.row === "36" ? "min-h-size-15" : "min-h-size-14",
                    stacked ? "py-gap-4" : "py-gap-3",
                    isActive && "bg-fill-ghost-hover"
                  )}
                >
                  {o.leading === "tile" ? (
                    <span className="flex size-size-12 shrink-0 items-center justify-center rounded-control-md border border-default bg-surface text-secondary [&_svg]:size-size-8">
                      {i.icon}
                    </span>
                  ) : (
                    <span className="flex shrink-0 text-secondary [&_svg]:size-size-9">{i.icon}</span>
                  )}
                  <span className={cn("flex min-w-0 flex-1", stacked ? "flex-col" : "items-baseline gap-gap-4")}>
                    <span className="truncate type-label-small text-primary">{i.label}</span>
                    {i.detail &&
                      (stacked ? (
                        <span className="truncate type-caption-medium text-secondary">{i.detail}</span>
                      ) : (
                        <span className="truncate type-label-small text-tertiary">{i.detail}</span>
                      ))}
                  </span>
                  {o.shortcuts === "active" ? (
                    isActive && (
                      <span className="flex shrink-0 items-center gap-gap-3 pl-gap-9 type-caption-medium text-secondary">
                        {i.kind === "page" ? "Open" : "Run"} <Keycap>↵</Keycap>
                      </span>
                    )
                  ) : i.keys ? (
                    o.shortcuts === "keycaps" ? (
                      <span className="flex shrink-0 items-center gap-gap-2 pl-gap-9">
                        {i.keys.map((k) => (
                          <Keycap key={k}>{k}</Keycap>
                        ))}
                      </span>
                    ) : (
                      <span className="shrink-0 pl-gap-9 type-caption-medium text-secondary">{i.keys.join(" ")}</span>
                    )
                  ) : null}
                </div>
              );
            })}
          </div>
        ))}
        {count === 0 && <p className="m-0 px-gap-9 py-gap-12 text-center type-body-medium text-secondary">No results for “{query}”. Try a page name or an action like “export”.</p>}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-gap-9 border-t border-default px-gap-9 py-gap-5 type-caption-medium text-secondary">
        {o.footer === "keycaps" ? (
          <>
            <span className="flex items-center gap-gap-3">
              <Keycap>↑</Keycap>
              <Keycap>↓</Keycap> to move
            </span>
            <span className="flex items-center gap-gap-3">
              <Keycap>↵</Keycap> to open
            </span>
            <span className="ml-auto">{count === 1 ? "1 result" : `${count} results`}</span>
          </>
        ) : (
          <>
            <span>↑ ↓ to move</span>
            <span>↵ to open</span>
            <span>esc to close</span>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Controls ---------- */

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

const DESCRIBE: Record<keyof Options, (o: Options) => string> = {
  search: (o) => `Search text: ${o.search}px`,
  row: (o) => `Row height: ${o.row}px`,
  detail: (o) => `Second text (Reports, CSV…): ${o.detail === "inline" ? "inline after the label, tertiary grey" : "on a second line"}`,
  headings: (o) => `Group headings: ${o.headings === "caps" ? "10px uppercase" : "12px sentence case"}, tertiary grey`,
  shortcuts: (o) => `Shortcuts: ${o.shortcuts === "keycaps" ? "key caps on the right" : o.shortcuts === "text" ? "plain text on the right" : "only the highlighted row shows Open ↵ / Run ↵"}`,
  leading: (o) => `Icons: ${o.leading === "tile" ? "in a 24px tile" : "plain 16px"}`,
  footer: (o) => `Footer: ${o.footer === "keycaps" ? "key caps, result count on the right" : "plain text hints"}`,
};

export default function CommandMenuLab() {
  const [preset, setPreset] = React.useState("calm");
  const [o, setO] = React.useState<Options>(PRESETS[1].o);
  const [dark, setDark] = React.useState(false);
  const set = <K extends keyof Options>(k: K) => (v: Options[K]) => {
    setO((prev) => ({ ...prev, [k]: v }));
    setPreset("custom");
  };
  const current = PRESETS.find((p) => p.id === preset);

  const decisions = [
    `Command menu — ${current ? current.name : "custom mix"}`,
    ...(Object.keys(DESCRIBE) as (keyof Options)[]).map((k) => `- ${DESCRIBE[k](o)}`),
  ].join("\n");

  return (
    <main data-theme={dark ? "dark" : undefined} className="min-h-screen bg-canvas text-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <div className="flex flex-col gap-gap-3">
          <Typography as="h1" variant="title-small">
            Command menu lab
          </Typography>
          <Typography variant="body-large" tone="subtle">
            The same menu drawn four ways. Type, hover or use ↑ ↓ in it. Pick a direction or mix the options, then copy your decisions.
          </Typography>
        </div>

        <div className="grid gap-gap-12 lg:grid-cols-[1fr_20rem]">
          <section aria-label="Preview" className="flex min-w-0 flex-col items-center gap-gap-9 rounded-container-lg bg-surface-section p-gap-9 sm:p-gap-14">
            <Menu key={JSON.stringify(o)} o={o} />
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
              <Choice label="Search text" value={o.search} options={[["13", "13px"], ["16", "16px"]]} onChange={set("search")} />
              <Choice label="Row height" value={o.row} options={[["32", "32px"], ["36", "36px"]]} onChange={set("row")} />
              <Choice label="Second text" value={o.detail} options={[["inline", "Inline"], ["stacked", "Second line"]]} onChange={set("detail")} />
              <Choice label="Group headings" value={o.headings} options={[["sentence", "Sentence"], ["caps", "UPPERCASE"]]} onChange={set("headings")} />
              <Choice label="Shortcuts" value={o.shortcuts} options={[["keycaps", "Key caps"], ["text", "Text"], ["active", "Highlight"]]} onChange={set("shortcuts")} />
              <Choice label="Icons" value={o.leading} options={[["icon", "Plain"], ["tile", "Tile"]]} onChange={set("leading")} />
              <Choice label="Footer" value={o.footer} options={[["keycaps", "Key caps"], ["text", "Text"]]} onChange={set("footer")} />
            </div>

            <div className="flex flex-wrap items-center gap-gap-5">
              <CopyDecisions text={decisions} />
              <Button size="small" variant="secondary" appearance="ghost" prefixIcon={dark ? <Sun /> : <Moon />} onClick={() => setDark((d) => !d)}>
                {dark ? "Light" : "Dark"}
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
