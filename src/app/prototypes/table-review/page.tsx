"use client";

/**
 * Table review: today's Table beside the one built for Roomwell on 2026-12-05 (pull request 24), which never reached
 * main. Each difference is one choice with every option rendered live. Decided on 2026-12-24 and built into Table. "Now"
 * is the real component; the other tables are page-local and drawn from tokens, to compare options only. Not a
 * product screen.
 */

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "@omostical/studio-kit/icons";
import {
  Badge,
  type BadgeProps,
  Button,
  RadioButton,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableLink,
  TableRow,
  Typography,
} from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

type Choices = Record<string, string>;

interface Difference {
  id: string;
  title: string;
  options: { value: string; label: string }[];
  recommended: string;
  why: string;
}

const DIFFERENCES: Difference[] = [
  {
    id: "T-1",
    title: "Height of a two-line row",
    options: [
      { value: "today", label: "Before: 48px" },
      { value: "roomwell", label: "Roomwell: 56px" },
    ],
    recommended: "roomwell",
    why: "At 48px the two lines sit close to the dividers. 56px gives them air and shows about one row in seven fewer. One-line rows in a small table stay at 40px either way.",
  },
  {
    id: "T-2",
    title: "Space between columns",
    options: [
      { value: "today", label: "Before: 32px" },
      { value: "roomwell", label: "Roomwell: 24px" },
    ],
    recommended: "roomwell",
    why: "Each column gets 8px back for its text, so fewer names are cut off. The outer edges stay at 16px, in line with the card title.",
  },
  {
    id: "T-3",
    title: "Where numbers sit",
    options: [
      { value: "today", label: "Before: all on the right" },
      { value: "roomwell", label: "Roomwell: only amounts on the right" },
    ],
    recommended: "roomwell",
    why: "Money is compared digit by digit, so it belongs on the right. A count like 3 or 12 reads more easily under its own heading.",
  },
  {
    id: "T-4",
    title: "Sort arrows",
    options: [
      { value: "today", label: "Before: always shown" },
      { value: "roomwell", label: "Roomwell: on the sorted column only" },
    ],
    recommended: "roomwell",
    why: "The one arrow you see tells you how the table is sorted. The others appear when you hover or tab to them, and always on touch screens.",
  },
  {
    id: "T-5",
    title: "A name you can click",
    options: [
      { value: "today", label: "Before: a ghost Button" },
      { value: "roomwell", label: "Roomwell: a plain text link" },
    ],
    recommended: "roomwell",
    why: "The Button's padding pushes the name out of line with the text under it, and its 28px height crowds the row. The link needs a new part, TableLink.",
  },
  {
    id: "T-6",
    title: "Status badge",
    options: [
      { value: "today", label: "Before: medium, round" },
      { value: "small", label: "Small, round" },
      { value: "roomwell", label: "Roomwell: small, square" },
    ],
    recommended: "small",
    why: "Small is quieter in a long list, and newer screens already choose it. Keeping it round means a status looks the same inside and outside a table.",
  },
  {
    id: "T-7",
    title: "End of the table in a Card",
    options: [
      { value: "today", label: "Before: a line, then an empty strip" },
      { value: "roomwell", label: "Roomwell: ends at the card's edge" },
    ],
    recommended: "roomwell",
    why: "The card's edge already closes the table, so the last line and the 16px under it look like a missing row.",
  },
  {
    id: "T-8",
    title: "A missing value",
    options: [
      { value: "today", label: "Before: blank" },
      { value: "roomwell", label: "Roomwell: a dash" },
    ],
    recommended: "roomwell",
    why: "A blank cell can look like something failed to load. Screen readers hear “No value” instead of the dash.",
  },
  {
    id: "T-9",
    title: "Pointing at a selected row",
    options: [
      { value: "today", label: "Before: turns grey" },
      { value: "roomwell", label: "Roomwell: stays blue" },
    ],
    recommended: "roomwell",
    why: "A selected row shouldn't look unselected while you point at it. The first row here is drawn as if the pointer were on it.",
  },
];

const all = (value: string): Choices => Object.fromEntries(DIFFERENCES.map((d) => [d.id, value]));
const BEFORE = all("today");
const ROOMWELL = all("roomwell");
/** What the team chose on 2026-12-24: every recommendation. */
const DECIDED: Choices = Object.fromEntries(DIFFERENCES.map((d) => [d.id, d.recommended]));

/* ---------- Data ---------- */

interface Deal {
  name: string;
  company: string;
  stage: string;
  status: BadgeProps["status"];
  contacts: number | null;
  value: number;
}

const DEALS: Deal[] = [
  { name: "Annual plan renewal", company: "Kestrel Analytics", stage: "Won", status: "positive", contacts: 12, value: 42000 },
  { name: "Warehouse rollout", company: "Fieldpoint Logistics", stage: "Proposal", status: "info", contacts: 3, value: 36500 },
  { name: "Design team seats", company: "Juniper Labs", stage: "At risk", status: "notice", contacts: null, value: 8900 },
  { name: "Support add-on", company: "Harbor Media", stage: "Lost", status: "negative", contacts: 1, value: 1250 },
];

type SortKey = "name" | "contacts" | "value";
type Direction = "ascending" | "descending";

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

function useDeals() {
  const [sort, setSort] = React.useState<{ key: SortKey; direction: Direction }>({ key: "value", direction: "descending" });
  const [selected, setSelected] = React.useState(DEALS[0].name);
  const deals = [...DEALS].sort((a, b) => {
    const order = sort.key === "name" ? a.name.localeCompare(b.name) : (a[sort.key] ?? -1) - (b[sort.key] ?? -1);
    return sort.direction === "ascending" ? order : -order;
  });
  return {
    deals,
    selected,
    select: setSelected,
    sortOf: (key: SortKey): Direction | "none" => (sort.key === key ? sort.direction : "none"),
    toggle: (key: SortKey) =>
      setSort((s) => ({ key, direction: s.key === key && s.direction === "descending" ? "ascending" : "descending" })),
  };
}

const STAGE_WIDTH = "w-size-24";
const CONTACTS_WIDTH = "hidden w-size-25 sm:table-cell";
const VALUE_WIDTH = "w-size-24";

function Frame({ children, flush }: { children: React.ReactNode; flush: boolean }) {
  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-gap-7 overflow-hidden rounded-container-lg bg-surface pt-gap-9 shadow-default", !flush && "pb-gap-9")}>
      <span className="px-gap-9 type-card-title text-primary">Open deals</span>
      {children}
    </div>
  );
}

/* ---------- Now: the real component ---------- */

function RealTable() {
  const t = useDeals();
  return (
    <Frame flush>
      <Table className="table-fixed" aria-label="Open deals, the Table now">
        <TableHeader>
          <TableRow>
            <TableHead sort={t.sortOf("name")} onSort={() => t.toggle("name")}>
              Deal
            </TableHead>
            <TableHead className={STAGE_WIDTH}>Stage</TableHead>
            <TableHead numeric align="start" className={CONTACTS_WIDTH} sort={t.sortOf("contacts")} onSort={() => t.toggle("contacts")}>
              Contacts
            </TableHead>
            <TableHead numeric className={VALUE_WIDTH} sort={t.sortOf("value")} onSort={() => t.toggle("value")}>
              Value
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {t.deals.map((d) => (
            <TableRow key={d.name} selected={t.selected === d.name}>
              <TableCell description={d.company}>
                <TableLink onClick={() => t.select(d.name)}>{d.name}</TableLink>
              </TableCell>
              <TableCell>
                <Badge status={d.status}>{d.stage}</Badge>
              </TableCell>
              <TableCell numeric align="start" className="hidden sm:table-cell">
                {d.contacts}
              </TableCell>
              <TableCell numeric>{gbp(d.value)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Frame>
  );
}

/* ---------- The options, for comparing only ---------- */

function LookHead({
  c,
  children,
  end,
  edge,
  className,
  sort,
  onSort,
}: {
  c: Choices;
  children: string;
  end?: boolean;
  edge?: "first" | "last";
  className?: string;
  sort?: Direction | "none";
  onSort?: () => void;
}) {
  const Icon = sort === "ascending" ? ArrowUp : sort === "descending" ? ArrowDown : ArrowUpDown;
  const quiet = c["T-4"] === "roomwell";
  return (
    <th
      scope="col"
      aria-sort={sort}
      className={cn("h-size-15 whitespace-nowrap align-middle type-caption-strong-medium text-secondary", cellX(c, edge), end ? "text-right" : "text-left", className)}
    >
      {sort ? (
        // eslint-disable-next-line no-restricted-syntax -- review-only look: TableHead's own sort button, restyled per option to compare; not a gap
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "group/sort inline-flex items-center gap-gap-3 rounded-control-sm align-middle focus-visible:shadow-focus-base focus-visible:outline-none",
            end && (!quiet || c["T-3"] === "today") && "flex-row-reverse"
          )}
        >
          {children}
          <Icon
            aria-hidden
            className={cn(
              "size-size-9 shrink-0 text-secondary",
              quiet &&
                sort === "none" &&
                "opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100 pointer-coarse:opacity-100"
            )}
          />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

function cellX(c: Choices, edge?: "first" | "last") {
  if (c["T-2"] === "today") return "px-gap-9";
  return edge === "first" ? "pl-gap-9 pr-gap-7" : edge === "last" ? "pl-gap-7 pr-gap-9" : "px-gap-7";
}

function LookTable({ c, label, pointed }: { c: Choices; label: string; pointed?: boolean }) {
  const t = useDeals();
  const countsEnd = c["T-3"] === "today";
  const flush = c["T-7"] === "roomwell";
  const badge: Pick<BadgeProps, "size" | "shape"> =
    c["T-6"] === "today" ? { size: "medium" } : { size: "small", shape: c["T-6"] === "roomwell" ? "square" : "round" };
  const cell = (edge?: "first" | "last") =>
    cn("whitespace-nowrap align-middle", c["T-1"] === "today" ? "h-size-18" : "h-size-19", cellX(c, edge));

  return (
    <Frame flush={flush}>
      <table aria-label={label} className="w-full table-fixed border-collapse text-left text-body">
        <thead className="border-b border-default">
          <tr>
            <LookHead c={c} edge="first" sort={t.sortOf("name")} onSort={() => t.toggle("name")}>
              Deal
            </LookHead>
            <LookHead c={c} className={STAGE_WIDTH}>
              Stage
            </LookHead>
            <LookHead c={c} end={countsEnd} className={CONTACTS_WIDTH} sort={t.sortOf("contacts")} onSort={() => t.toggle("contacts")}>
              Contacts
            </LookHead>
            <LookHead c={c} end edge="last" className={VALUE_WIDTH} sort={t.sortOf("value")} onSort={() => t.toggle("value")}>
              Value
            </LookHead>
          </tr>
        </thead>
        <tbody>
          {t.deals.map((d, i) => {
            const selected = t.selected === d.name;
            const hovered = pointed && i === 0;
            const greys = c["T-9"] === "today";
            return (
              <tr
                key={d.name}
                aria-selected={selected || undefined}
                className={cn(
                  "border-default transition-colors",
                  !(flush && i === t.deals.length - 1) && "border-b",
                  selected ? "bg-fill-brand-subtle" : "hover:bg-fill-ghost-hover",
                  selected && greys && "hover:bg-fill-ghost-hover",
                  selected && greys && hovered && "bg-fill-ghost-hover"
                )}
              >
                <td className={cn(cell("first"), "type-label-small")}>
                  {c["T-5"] === "today" ? (
                    <Button variant="secondary" appearance="ghost" size="small" onClick={() => t.select(d.name)}>
                      {d.name}
                    </Button>
                  ) : (
                    // eslint-disable-next-line no-restricted-syntax -- review-only look: drawn beside the Button to compare; TableLink is the real one
                    <button
                      type="button"
                      onClick={() => t.select(d.name)}
                      className="block w-full min-w-0 truncate rounded-control-sm text-left hover:underline focus-visible:shadow-focus-base focus-visible:outline-none"
                    >
                      {d.name}
                    </button>
                  )}
                  <span className={cn("block truncate type-body-small text-secondary", c["T-5"] !== "today" && "mt-gap-2")}>{d.company}</span>
                </td>
                <td className={cn(cell(), "text-secondary type-label-small")}>
                  <Badge status={d.status} {...badge}>
                    {d.stage}
                  </Badge>
                </td>
                <td className={cn(cell(), "hidden type-number-small text-secondary tabular-nums sm:table-cell", countsEnd && "text-right")}>
                  {d.contacts ??
                    (c["T-8"] === "roomwell" && (
                      <span className="relative">
                        <span aria-hidden="true">–</span>
                        <span className="sr-only">No value</span>
                      </span>
                    ))}
                </td>
                <td className={cn(cell("last"), "text-right type-number-small text-secondary tabular-nums")}>{gbp(d.value)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Frame>
  );
}

/* ---------- Page ---------- */

function Pane({ label, active, children }: { label: string; active?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-gap-5">
      <span className={cn("type-text-sm-medium", active ? "text-brand" : "text-secondary")}>
        {label}
        {active ? " (chosen)" : ""}
      </span>
      {children}
    </div>
  );
}

export default function TableReview() {
  const [choices, setChoices] = React.useState<Choices>(DECIDED);
  const decisions = [
    "Table review decisions",
    ...DIFFERENCES.map((d) => `- ${d.id} ${d.title}: ${d.options.find((o) => o.value === choices[d.id])?.label}`),
  ].join("\n");

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-gap-14 px-gap-9 py-gap-14">
      <header className="flex flex-col items-start gap-gap-7">
        <Typography variant="page-title">Table: before, Roomwell and now</Typography>
        <Typography variant="description" className="max-w-2xl">
          Decided on 24 December 2026 and built into the Table. Every table works: sort a column, point at a row, or
          click a name to select it.
        </Typography>
        <CopyDecisions text={decisions} />
      </header>

      <section aria-labelledby="whole" className="flex flex-col gap-gap-9">
        <Typography variant="section-title" id="whole">
          The whole table
        </Typography>
        <div className="grid grid-cols-1 items-start gap-gap-9 lg:grid-cols-2">
          <Pane label="Now (the real component)">
            <RealTable />
          </Pane>
          <Pane label="Before">
            <LookTable c={BEFORE} label="Open deals, before" />
          </Pane>
          <Pane label="Roomwell">
            <LookTable c={ROOMWELL} label="Open deals, Roomwell" />
          </Pane>
          <Pane label="Your choices">
            <LookTable c={choices} label="Open deals, your choices" />
          </Pane>
        </div>
      </section>

      <section aria-labelledby="differences" className="flex flex-col gap-gap-14">
        <Typography variant="section-title" id="differences">
          One difference at a time
        </Typography>
        {DIFFERENCES.map((d) => (
          <article key={d.id} aria-labelledby={d.id} className="flex flex-col gap-gap-9 border-t border-default pt-gap-9">
            <div className="flex max-w-2xl flex-col gap-gap-3">
              <Typography variant="card-title" id={d.id}>
                {d.id} · {d.title}
              </Typography>
              <Typography variant="description">
                Chosen: {d.options.find((o) => o.value === d.recommended)?.label}. {d.why}
              </Typography>
            </div>
            <RadioGroup
              label="Decision"
              orientation="horizontal"
              value={choices[d.id]}
              onValueChange={(v) => setChoices((prev) => ({ ...prev, [d.id]: v }))}
            >
              {d.options.map((o) => (
                <RadioButton key={o.value} value={o.value} label={o.label} />
              ))}
            </RadioGroup>
            <div className="grid grid-cols-1 items-start gap-gap-9 lg:grid-cols-2">
              {d.options.map((o) => (
                <Pane key={o.value} label={o.label} active={choices[d.id] === o.value}>
                  <LookTable c={{ ...ROOMWELL, [d.id]: o.value }} label={`${d.title}, ${o.label}`} pointed={d.id === "T-9"} />
                </Pane>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
