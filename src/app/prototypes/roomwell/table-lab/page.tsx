"use client";

/**
 * Table lab: the three Roomwell tables (houses, tickets, tenants) side by side, with the open table decisions as
 * switches, so the team can see them together before the Table component and its rule change.
 * Each table shows its measured row and header height: consistent tables have the same numbers.
 * Not a product screen: the floating "Lab" panel changes the options and the theme.
 */

import * as React from "react";
import Link from "next/link";
import { Moon, MoreHorizontal, Settings2, Sun, X } from "@/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  IconButton,
  LinkButton,
  SegmentedControl,
  SegmentedControlItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  Typography,
} from "@/components";
import { cn } from "@/lib/utils";
import { BASE, COMPLIANCE_STATUS, gbp, HOUSES, houseById, letCount, monthlyRent, PRIORITY_STATUS, TICKETS } from "../data";
import { Page } from "../shell";
import { CopyDecisions } from "../../tidewater/lab-copy";

/** How a clickable name looks: the kit's 28px ghost button, plain text, or the whole row. */
type Names = "button" | "text" | "row";
/** Where numbers sit: right (now), left, or money right and counts left. */
type Numbers = "right" | "left" | "money";
/** The sort arrow: before the label on number columns (now), after the label always, or after and only when sorted. */
type Arrow = "before" | "after" | "quiet";
/** Sortable headers sit 2px higher than plain ones (now), or on the same line. */
type Header = "now" | "aligned";
/** Spare width: all in the name column (now), or the name column takes half and the rest spread out. */
type Space = "name" | "half";

interface Options {
  names: Names;
  numbers: Numbers;
  arrow: Arrow;
  header: Header;
  space: Space;
}

const NOW: Options = { names: "button", numbers: "right", arrow: "before", header: "now", space: "name" };
const RECOMMENDED: Options = { names: "text", numbers: "money", arrow: "quiet", header: "aligned", space: "name" };

/** Short labels for the segments (the panel is narrow); the hint under each says which one the kit does now. */
const LABELS = {
  names: { button: "Button", text: "Text", row: "Row" },
  numbers: { right: "Right", left: "Left", money: "Mixed" },
  arrow: { before: "Before", after: "After", quiet: "Sorted" },
  header: { now: "Baseline", aligned: "Centred" },
  space: { name: "Name", half: "Spread" },
} as const;

/* ---------- Pieces the options change ---------- */

/** A text-height name link: no box, so it can't make the row taller or sit off its description. */
const textLink =
  "block max-w-full truncate rounded-control-sm text-left text-body hover:underline focus-visible:outline-none focus-visible:shadow-focus-base";

function headClass(o: Options, opts: { numeric?: boolean; sorted?: boolean } = {}) {
  return cn(
    // A flex button is centred by the cell like plain text; inline-flex sits on the text baseline, 2px high.
    o.header === "aligned" && "[&>button]:flex [&>button]:max-w-full",
    o.header === "aligned" && opts.numeric && "[&>button]:ml-auto",
    o.arrow !== "before" && "[&>button]:flex-row",
    o.arrow === "quiet" && !opts.sorted && "[&>button_svg]:opacity-0 [&>button:focus-visible_svg]:opacity-100 [&>button:hover_svg]:opacity-100"
  );
}

/** Is this column right-aligned under the current option? */
function right(o: Options, kind: "money" | "count") {
  return o.numbers === "right" || (o.numbers === "money" && kind === "money");
}

function useRowHeights(deps: unknown[]) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [m, setM] = React.useState("");
  React.useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const measure = () => {
      const rows = [...root.querySelectorAll("tbody tr")].map((r) => Math.round(r.getBoundingClientRect().height));
      const head = root.querySelector("thead tr")?.getBoundingClientRect().height ?? 0;
      const heads = [...root.querySelectorAll("thead th")]
        .filter((th) => (th as HTMLElement).offsetParent && th.textContent?.trim() && !th.querySelector(".sr-only"))
        .map((th) => {
          const text = th.querySelector("button span") ?? th.querySelector("span") ?? th;
          return Math.round(text.getBoundingClientRect().top - th.getBoundingClientRect().top);
        });
      const tops = new Set(heads);
      setM(`Rows ${[...new Set(rows)].join(" / ")}px · header ${Math.round(head)}px · header text ${tops.size === 1 ? "on one line" : `${Math.max(...heads) - Math.min(...heads)}px apart`}`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return { ref, m };
}

function LabCard({ title, description, o, children }: { title: string; description: string; o: Options; children: React.ReactNode }) {
  const { ref, m } = useRowHeights([o]);
  return (
    <section className="flex min-w-0 flex-col gap-gap-5">
      <Typography as="p" variant="caption-medium" tone="subtle" aria-live="polite">
        {m}
      </Typography>
      <div ref={ref} className="min-w-0">
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </CardHeader>
          {children}
        </Card>
      </div>
    </section>
  );
}

/* ---------- Tables ---------- */

function HousesTable({ o }: { o: Options }) {
  const rows = HOUSES.slice(0, 5);
  const [selected, setSelected] = React.useState<string[]>([]);
  const rowLink = o.names === "row";
  return (
    <LabCard title="Houses" description="Checkbox, a link name, two numbers, a status and a More menu." o={o}>
      <Table className="table-fixed" size="medium">
        <TableHeader>
          <TableRow>
            <TableHead className="w-size-17">
              <Checkbox aria-label="Select all houses" checked={selected.length === rows.length ? true : selected.length ? "indeterminate" : false} onCheckedChange={(c) => setSelected(c === true ? rows.map((h) => h.id) : [])} />
            </TableHead>
            <TableHead className={cn(o.space === "half" && "w-1/2", headClass(o, { sorted: true }))} sort="ascending" onSort={() => {}}>
              House
            </TableHead>
            <TableHead numeric={right(o, "count")} className={cn("hidden w-size-25 lg:table-cell", headClass(o, { numeric: right(o, "count") }))} sort="none" onSort={() => {}}>
              Rooms let
            </TableHead>
            <TableHead numeric={right(o, "money")} className={cn("hidden w-size-26 lg:table-cell", headClass(o, { numeric: right(o, "money") }))} sort="none" onSort={() => {}}>
              Rent a month
            </TableHead>
            <TableHead className="hidden w-size-26 sm:table-cell">Compliance</TableHead>
            <TableHead className="w-size-19">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((h) => (
            <TableRow key={h.id} selected={selected.includes(h.id)} className={cn(rowLink && "relative cursor-pointer")}>
              <TableCell className={cn(rowLink && "relative z-10")}>
                <Checkbox aria-label={`Select ${h.address}`} checked={selected.includes(h.id)} onCheckedChange={(c) => setSelected((s) => (c === true ? [...s, h.id] : s.filter((x) => x !== h.id)))} />
              </TableCell>
              <TableCell description={`${h.area} · ${h.contract}`}>
                {o.names === "button" ? (
                  <LinkButton variant="secondary" asChild className="-ml-gap-5 max-w-full">
                    <Link href={`${BASE}/houses/${h.id}`}>
                      <span className="truncate">{h.address}</span>
                    </Link>
                  </LinkButton>
                ) : (
                  // Whole row: the link's ::after covers the row, so a click anywhere opens the house.
                  <Link href={`${BASE}/houses/${h.id}`} className={cn(textLink, rowLink && "after:absolute after:inset-0")}>
                    {h.address}
                  </Link>
                )}
              </TableCell>
              <TableCell numeric={right(o, "count")} className={cn("hidden lg:table-cell", !right(o, "count") && "tabular-nums")}>
                {letCount(h)} of {h.rooms.length}
              </TableCell>
              <TableCell numeric={right(o, "money")} className={cn("hidden lg:table-cell", !right(o, "money") && "tabular-nums")}>
                {gbp(monthlyRent(h))}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge status={COMPLIANCE_STATUS[h.compliance]}>{h.compliance}</Badge>
              </TableCell>
              <TableCell className={cn(rowLink && "relative z-10")}>
                <IconButton size="small" icon={<MoreHorizontal />} aria-label={`More for ${h.address}`} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </LabCard>
  );
}

function TicketsTable({ o }: { o: Options }) {
  const rows = TICKETS.slice(0, 3);
  const [open, setOpen] = React.useState<string | null>(rows[0].id);
  const rowLink = o.names === "row";
  return (
    <LabCard title="Maintenance tickets" description="A name that opens a side panel, a status and a text column." o={o}>
      <Table className="table-fixed" size="medium">
        <TableHeader>
          <TableRow>
            <TableHead className={cn(o.space === "half" && "w-1/2")}>Ticket</TableHead>
            <TableHead className="hidden w-size-26 sm:table-cell">Priority</TableHead>
            <TableHead className="w-size-25">Stage</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((t) => (
            <TableRow key={t.id} selected={t.id === open} className={cn(rowLink && "relative cursor-pointer")}>
              <TableCell description={`${t.id} · ${houseById(t.houseId)?.address}`}>
                {o.names === "button" ? (
                  <Button variant="secondary" appearance="ghost" size="small" className="-ml-gap-5 min-w-0 max-w-full justify-start overflow-hidden" onClick={() => setOpen(t.id)}>
                    <span className="min-w-0 truncate">{t.title}</span>
                  </Button>
                ) : (
                  // stand-in: Table name action
                  // eslint-disable-next-line no-restricted-syntax -- stand-in: Table name action
                  <button type="button" className={cn(textLink, "w-full", rowLink && "after:absolute after:inset-0")} aria-current={t.id === open ? "true" : undefined} onClick={() => setOpen(t.id)}>
                    {t.title}
                  </button>
                )}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge status={PRIORITY_STATUS[t.priority]}>{t.priority}</Badge>
              </TableCell>
              <TableCell>{t.stage}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </LabCard>
  );
}

function TenantsTable({ o }: { o: Options }) {
  const tenants = HOUSES[0].rooms.filter((r) => r.tenant);
  const RENT = { Paid: "positive", Due: "info", Overdue: "negative" } as const;
  return (
    <LabCard title="Tenants" description="An avatar before a plain name (TableCell leading), a date and a status: the reference height." o={o}>
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className={cn(o.space === "half" && "w-1/2")}>Tenant</TableHead>
            <TableHead className="hidden w-size-27 sm:table-cell">Contract ends</TableHead>
            <TableHead className="w-size-25">Rent</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tenants.map((r) => (
            <TableRow key={r.tenant}>
              <TableCell leading={<Avatar size="small" name={r.tenant} alt="" />} description={r.name}>
                {r.tenant}
              </TableCell>
              <TableCell className="hidden sm:table-cell">{r.contractEnds}</TableCell>
              <TableCell>
                <Badge status={RENT[r.rentStatus ?? "Paid"]}>{r.rentStatus}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </LabCard>
  );
}

/* ---------- Lab controls ---------- */

function Choice<K extends keyof Options>({ name, label, o, set, hint }: { name: K; label: string; o: Options; set: (p: Partial<Options>) => void; hint: string }) {
  const items = Object.entries(LABELS[name]) as [Options[K], string][];
  return (
    <div className="flex flex-col gap-gap-4">
      <Typography variant="caption-medium" tone="subtle">
        {label}
      </Typography>
      <SegmentedControl aria-label={label} size="small" variant="full-width" value={o[name]} onValueChange={(v) => set({ [name]: v } as Partial<Options>)}>
        {items.map(([v, l]) => (
          <SegmentedControlItem key={v} value={v}>
            {l}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <Typography as="p" variant="caption-medium" tone="subtle">
        {hint}
      </Typography>
    </div>
  );
}

function LabPanel({ o, set }: { o: Options; set: (p: Partial<Options>) => void }) {
  const [open, setOpen] = React.useState(true);
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    return () => root.removeAttribute("data-theme");
  }, [dark]);

  if (!open)
    return (
      <div className="fixed bottom-gap-9 right-gap-9 z-40">
        <Button variant="inverse" size="small" prefixIcon={<Settings2 />} onClick={() => setOpen(true)}>
          Lab
        </Button>
      </div>
    );
  const isNow = (Object.keys(NOW) as (keyof Options)[]).every((k) => o[k] === NOW[k]);
  return (
    <aside
      aria-label="Table lab controls"
      className="fixed bottom-gap-9 left-gap-9 right-gap-9 z-40 max-h-screen overflow-y-auto rounded-container-lg bg-surface p-gap-9 shadow-elevation-high sm:left-auto sm:w-full sm:max-w-xs"
    >
      <div className="flex flex-col gap-gap-9">
        <div className="flex items-center justify-between gap-gap-5">
          <Typography as="h2" variant="label-strong-small" tone="strong">
            Table lab
          </Typography>
          <div className="flex items-center gap-gap-2">
            <Tooltip content={dark ? "Light mode" : "Dark mode"}>
              <IconButton size="small" icon={dark ? <Sun /> : <Moon />} aria-label={dark ? "Light mode" : "Dark mode"} onClick={() => setDark(!dark)} />
            </Tooltip>
            <Tooltip content="Hide controls">
              <IconButton size="small" icon={<X />} aria-label="Hide controls" onClick={() => setOpen(false)} />
            </Tooltip>
          </div>
        </div>
        <Choice name="names" label="Clickable names" o={o} set={set} hint="Now: Button. Its 28px box makes rows with a link 8px taller than rows with plain text, and the name sits off its description. Row: a click anywhere on the row opens it." />
        <Choice name="numbers" label="Numbers" o={o} set={set} hint="Now: Right. Mixed: money right-aligned so the digits line up, short counts ('5 of 6') on the left like text." />
        <Choice name="arrow" label="Sort arrow" o={o} set={set} hint="Now: Before, on number columns. Sorted: the arrow after the label, only on the sorted column, and on hover or focus for the others." />
        <Choice name="header" label="Header text" o={o} set={set} hint="Now: Baseline. Sortable headers are buttons that sit on the text baseline, 2px above plain headers." />
        <Choice name="space" label="Spare width goes to" o={o} set={set} hint="Now: Name. On a wide screen the name column takes the gap; Spread gives the name half and shares the rest." />
        <div className="flex flex-wrap gap-gap-5">
          <Button size="small" variant="secondary" appearance="border" onClick={() => set(isNow ? RECOMMENDED : NOW)}>
            {isNow ? "Show recommended" : "Show the kit as it is now"}
          </Button>
          <CopyDecisions
            text={[
              "Table lab decisions",
              `- Clickable names: ${LABELS.names[o.names]}`,
              `- Numbers: ${LABELS.numbers[o.numbers]}`,
              `- Sort arrow: ${LABELS.arrow[o.arrow]}`,
              `- Header text: ${LABELS.header[o.header]}`,
              `- Spare width goes to: ${LABELS.space[o.space]}`,
            ].join("\n")}
          />
        </div>
      </div>
    </aside>
  );
}

/* ---------- Page ---------- */

export default function TableLabPage() {
  const [o, setO] = React.useState<Options>(RECOMMENDED);
  const set = (p: Partial<Options>) => setO((prev) => ({ ...prev, ...p }));
  return (
    <>
      <Page
        title="Table lab"
        description="The houses, tickets and tenants tables together. Consistent tables have the same row height and a header on one line: the numbers above each table show it."
      >
        <div className="flex flex-col gap-gap-14">
          <HousesTable o={o} />
          <TicketsTable o={o} />
          <TenantsTable o={o} />
        </div>
      </Page>
      <LabPanel o={o} set={set} />
    </>
  );
}
