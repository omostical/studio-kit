"use client";

/**
 * Table lab: the three Roomwell tables (houses, tickets, tenants) built with the kit's Table as decided, plus the
 * edge cases to check before the rule is final: long and missing values, loading, empty, error, totals, group rows,
 * two row actions and selection. Each table shows its measured row and header height.
 * Not a product screen: the floating "Lab" panel switches the cases and the theme.
 */

import * as React from "react";
import Link from "next/link";
import { Mail, Moon, MoreHorizontal, Settings2, Sun, X } from "@/icons";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  IconButton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableLink,
  TableRow,
  Tag,
  Tooltip,
  Typography,
} from "@/components";
import { BASE, COMPLIANCE_STATUS, gbp, HOUSES, type House, houseById, letCount, monthlyRent, PRIORITY_STATUS, TICKETS } from "../data";
import { Page } from "../shell";
import { CopyDecisions } from "../../tidewater/lab-copy";

interface Cases {
  long: boolean;
  loading: boolean;
  empty: boolean;
  error: boolean;
  totals: boolean;
  groups: boolean;
  twoActions: boolean;
  selected: boolean;
}

const CASE_LABELS: Record<keyof Cases, string> = {
  long: "Long and missing values",
  loading: "Loading",
  empty: "Empty (no results)",
  error: "Error",
  totals: "Totals row",
  groups: "Group rows",
  twoActions: "Two row actions",
  selected: "Some rows selected",
};

const NO_CASES: Cases = { long: false, loading: false, empty: false, error: false, totals: false, groups: false, twoActions: false, selected: false };

const DECISIONS = [
  "Table lab decisions (built into Table)",
  "- Clickable names: Text (TableLink, text height, 28px click area)",
  '- Numbers: Left; align="end" only for amounts compared down a column (totals, balances)',
  "- Sort arrow: after the label, on the sorted column; on hover, focus and touch screens for the others",
  "- Header text: Centred (every header on one line)",
  "- Spare width goes to: Spread (name column sm:w-1/2)",
  "- Rows: small 40, medium 56, large 64, whatever is in them",
  "- Missing value: en dash in text/tertiary",
];

/* ---------- Measuring ---------- */

function useRowHeights(deps: unknown[]) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [m, setM] = React.useState("");
  React.useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const measure = () => {
      const rows = [...root.querySelectorAll("tbody tr:not([data-lab-extra])")].map((r) => Math.round(r.getBoundingClientRect().height));
      const head = root.querySelector("thead tr")?.getBoundingClientRect().height ?? 0;
      const heads = [...root.querySelectorAll("thead th")]
        .filter((th) => (th as HTMLElement).offsetParent && th.textContent?.trim() && !th.querySelector(".sr-only"))
        .map((th) => {
          const text = th.querySelector("button span") ?? th.querySelector("span") ?? th;
          return Math.round(text.getBoundingClientRect().top - th.getBoundingClientRect().top);
        });
      const one = new Set(heads).size <= 1;
      setM(`Rows ${[...new Set(rows)].join(" / ") || "–"}px · header ${Math.round(head)}px · header text ${one ? "on one line" : `${Math.max(...heads) - Math.min(...heads)}px apart`}`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return { ref, m };
}

function LabCard({ id, title, description, cases, children }: { id: string; title: string; description: string; cases: Cases; children: React.ReactNode }) {
  const { ref, m } = useRowHeights([cases]);
  return (
    <section className="flex min-w-0 flex-col gap-gap-5">
      <Typography as="p" variant="caption-medium" tone="subtle" aria-live="polite">
        {m}
      </Typography>
      {cases.error && (
        <Alert
          status="error"
          title={`${title} didn't refresh`}
          description="The list below is from 2 minutes ago. Check your connection, then try again."
          actionLabel="Try again"
          onAction={() => {}}
        />
      )}
      <div ref={ref} className="min-w-0">
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle id={id}>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </CardHeader>
          {children}
        </Card>
      </div>
    </section>
  );
}

/** Loading: skeleton rows the same height as real rows. */
function SkeletonRows({ columns, rows = 3 }: { columns: string[]; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, i) => (
        <TableRow key={i} aria-hidden>
          {columns.map((cls, c) => (
            <TableCell key={c} className={cls}>
              <span className="block h-size-9 w-2/3 animate-pulse rounded-control-sm bg-surface-muted" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}

/** Empty: one row across every column, one sentence and one action. */
function EmptyRow({ colSpan, text, action }: { colSpan: number; text: string; action: string }) {
  return (
    <TableRow data-lab-extra className="[tbody_&]:hover:bg-surface">
      <TableCell colSpan={colSpan} className="py-gap-12">
        <div className="flex flex-col items-start gap-gap-5">
          <Typography as="p" variant="body-medium">
            {text}
          </Typography>
          <Button size="small" variant="secondary" appearance="border">
            {action}
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

/* ---------- Houses ---------- */

const LONG = " and the annexe above the old corner shop";

function HousesTable({ cases }: { cases: Cases }) {
  const rows = HOUSES.slice(0, 5);
  const [selected, setSelected] = React.useState<string[]>([]);
  React.useEffect(() => setSelected(cases.selected ? rows.slice(1, 3).map((h) => h.id) : []), [cases.selected]); // eslint-disable-line react-hooks/exhaustive-deps
  const groups: [string, House[]][] = cases.groups
    ? [
        ["Hyde Park", rows.filter((h) => h.area.startsWith("Hyde Park"))],
        ["Elsewhere", rows.filter((h) => !h.area.startsWith("Hyde Park"))],
      ]
    : [["", rows]];
  const cols = ["w-size-17", "", "hidden lg:table-cell", "hidden lg:table-cell", "hidden sm:table-cell", ""];

  const row = (h: House, i: number) => {
    const long = cases.long && i === 0;
    const name = long ? h.address + LONG : h.address;
    const link = (
      <TableLink asChild>
        <Link href={`${BASE}/houses/${h.id}`}>{name}</Link>
      </TableLink>
    );
    return (
      <TableRow key={h.id} selected={selected.includes(h.id)}>
        <TableCell>
          <Checkbox aria-label={`Select ${h.address}`} checked={selected.includes(h.id)} onCheckedChange={(c) => setSelected((s) => (c === true ? [...s, h.id] : s.filter((x) => x !== h.id)))} />
        </TableCell>
        <TableCell description={`${h.area} · ${h.contract}`}>
          {/* A name that may be cut gets its full text in a Tooltip (on hover and on keyboard focus). */}
          {long ? <Tooltip content={name}>{link}</Tooltip> : link}
        </TableCell>
        <TableCell numeric className="hidden lg:table-cell">
          {cases.long && i === 1 ? null : `${letCount(h)} of ${h.rooms.length}`}
        </TableCell>
        <TableCell numeric className="hidden lg:table-cell">
          {cases.long && i === 2 ? null : gbp(monthlyRent(h))}
        </TableCell>
        <TableCell className="hidden sm:table-cell">
          <Badge status={COMPLIANCE_STATUS[h.compliance]}>{h.compliance}</Badge>
        </TableCell>
        <TableCell>
          <div className="flex items-center gap-gap-3">
            {cases.twoActions && (
              <Tooltip content="Message tenants">
                <IconButton size="small" icon={<Mail />} aria-label={`Message tenants at ${h.address}`} />
              </Tooltip>
            )}
            <Tooltip content="More">
              <IconButton size="small" icon={<MoreHorizontal />} aria-label={`More for ${h.address}`} />
            </Tooltip>
          </div>
        </TableCell>
      </TableRow>
    );
  };

  return (
    <LabCard id="lab-houses" title="Houses" description="Checkbox, a link name, two numbers, a status and row actions." cases={cases}>
      {cases.selected && selected.length > 0 && (
        // Bulk actions sit above the table, never in the header row.
        <div data-card-part="content" className="flex flex-wrap items-center justify-between gap-gap-5">
          <Typography variant="body-small" tone="subtle">
            {selected.length} selected
          </Typography>
          <div className="flex gap-gap-5">
            <Button size="small" variant="secondary" appearance="border" onClick={() => setSelected([])}>
              Clear selection
            </Button>
            <Button size="small" variant="secondary" appearance="border" prefixIcon={<Mail />}>
              Message tenants
            </Button>
          </div>
        </div>
      )}
      <Table className="table-fixed" aria-labelledby="lab-houses" aria-busy={cases.loading || undefined}>
        <TableHeader>
          <TableRow>
            <TableHead className="w-size-17">
              <Checkbox
                aria-label="Select all houses"
                checked={selected.length === rows.length ? true : selected.length ? "indeterminate" : false}
                onCheckedChange={(c) => setSelected(c === true ? rows.map((h) => h.id) : [])}
              />
            </TableHead>
            <TableHead className="sm:w-1/2" sort="ascending" onSort={() => {}}>
              House
            </TableHead>
            <TableHead numeric className="hidden w-size-25 lg:table-cell" sort="none" onSort={() => {}}>
              Rooms let
            </TableHead>
            <TableHead numeric className="hidden w-size-26 lg:table-cell" sort="none" onSort={() => {}}>
              Rent a month
            </TableHead>
            <TableHead className="hidden w-size-26 sm:table-cell">Compliance</TableHead>
            <TableHead className={cases.twoActions ? "w-size-23" : "w-size-19"}>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cases.loading ? (
            <SkeletonRows columns={cols} />
          ) : cases.empty ? (
            <EmptyRow colSpan={6} text="No houses match. Try another address or remove a filter." action="Clear search and filters" />
          ) : (
            groups.map(([label, hs]) => (
              <React.Fragment key={label || "all"}>
                {label && (
                  // stand-in: Table group row
                  <TableRow data-lab-extra className="[tbody_&]:hover:bg-surface">
                    <TableCell colSpan={6} className="h-size-15 py-gap-0 type-caption-strong-medium">
                      {label} · {hs.length}
                    </TableCell>
                  </TableRow>
                )}
                {hs.map((h) => row(h, rows.indexOf(h)))}
              </React.Fragment>
            ))
          )}
          {cases.totals && !cases.loading && !cases.empty && (
            // stand-in: Table Footer
            <TableRow data-lab-extra className="border-t border-default [tbody_&]:hover:bg-surface">
              <TableCell>
                <span className="sr-only">Totals</span>
              </TableCell>
              <TableCell className="font-medium text-body">Total, {rows.length} houses</TableCell>
              <TableCell numeric className="hidden font-medium text-body lg:table-cell">
                {rows.reduce((s, h) => s + letCount(h), 0)} of {rows.reduce((s, h) => s + h.rooms.length, 0)}
              </TableCell>
              <TableCell numeric className="hidden font-medium text-body lg:table-cell">
                {gbp(rows.reduce((s, h) => s + monthlyRent(h), 0))}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <span className="sr-only">No total</span>
              </TableCell>
              <TableCell>
                <span className="sr-only">No total</span>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </LabCard>
  );
}

/* ---------- Tickets ---------- */

function TicketsTable({ cases }: { cases: Cases }) {
  const rows = TICKETS.slice(0, 3);
  const [open, setOpen] = React.useState<string | null>(rows[0].id);
  return (
    <LabCard id="lab-tickets" title="Maintenance tickets" description="A name that opens a side panel, tags, a status and a text column." cases={cases}>
      <Table className="table-fixed" aria-labelledby="lab-tickets" aria-busy={cases.loading || undefined}>
        <TableHeader>
          <TableRow>
            <TableHead className="sm:w-1/2">Ticket</TableHead>
            <TableHead className="hidden w-size-27 lg:table-cell">Trade</TableHead>
            <TableHead className="hidden w-size-26 sm:table-cell">Priority</TableHead>
            <TableHead className="w-size-25">Stage</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cases.loading ? (
            <SkeletonRows columns={["", "hidden lg:table-cell", "hidden sm:table-cell", ""]} />
          ) : cases.empty ? (
            <EmptyRow colSpan={4} text="No open tickets. Tenants report repairs by text or email; they land here." action="Log a repair" />
          ) : (
            rows.map((t, i) => {
              const long = cases.long && i === 1;
              return (
                <TableRow key={t.id} selected={t.id === open}>
                  <TableCell
                    description={long ? `${t.id} · ${houseById(t.houseId)?.address} · reported by the tenant in Room 4, who also mentioned the boiler` : `${t.id} · ${houseById(t.houseId)?.address}`}
                  >
                    <TableLink aria-current={t.id === open ? "true" : undefined} onClick={() => setOpen(t.id)}>
                      {long ? `${t.title}, and the cupboard door below it is coming off its hinges` : t.title}
                    </TableLink>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {/* Two or more tags: the first, then a counter with the rest in a Tooltip; the row stays one line. */}
                    {cases.long && i === 0 ? (
                      <span className="flex items-center gap-gap-3">
                        <Tag color="blue">Plumbing</Tag>
                        <Tooltip content="Heating, Gas safety">
                          <Tag color="blue" emphasis="border" tabIndex={0} aria-label="2 more: Heating, Gas safety">
                            +2
                          </Tag>
                        </Tooltip>
                      </span>
                    ) : (
                      <Tag color="blue">{i === 2 ? "Fire safety" : "Plumbing"}</Tag>
                    )}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge status={PRIORITY_STATUS[t.priority]}>{t.priority}</Badge>
                  </TableCell>
                  <TableCell>{cases.long && i === 2 ? null : t.stage}</TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </LabCard>
  );
}

/* ---------- Tenants ---------- */

function TenantsTable({ cases }: { cases: Cases }) {
  const tenants = HOUSES[0].rooms.filter((r) => r.tenant);
  const RENT = { Paid: "positive", Due: "info", Overdue: "negative" } as const;
  return (
    <LabCard id="lab-tenants" title="Tenants" description="An avatar before a plain name (TableCell leading), a date and a status: the reference height." cases={cases}>
      <Table className="table-fixed" aria-labelledby="lab-tenants" aria-busy={cases.loading || undefined}>
        <TableHeader>
          <TableRow>
            <TableHead className="sm:w-1/2">Tenant</TableHead>
            <TableHead className="hidden w-size-27 sm:table-cell">Contract ends</TableHead>
            <TableHead className="w-size-25">Rent</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cases.loading ? (
            <SkeletonRows columns={["", "hidden sm:table-cell", ""]} />
          ) : cases.empty ? (
            <EmptyRow colSpan={3} text="No tenants yet. Add one when a room is let." action="Add a tenant" />
          ) : (
            tenants.map((r, i) => (
              <TableRow key={r.tenant}>
                <TableCell leading={<Avatar size="small" name={r.tenant} alt="" />} description={r.name}>
                  {cases.long && i === 0 ? `${r.tenant}-Okonkwo-Fairweather (guarantor: parent)` : r.tenant}
                </TableCell>
                <TableCell className="hidden sm:table-cell">{cases.long && i === 1 ? null : r.contractEnds}</TableCell>
                <TableCell>
                  <Badge status={RENT[r.rentStatus ?? "Paid"]}>{r.rentStatus}</Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </LabCard>
  );
}

/* ---------- Lab controls ---------- */

function LabPanel({ cases, set }: { cases: Cases; set: (p: Partial<Cases>) => void }) {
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
  const on = (Object.keys(cases) as (keyof Cases)[]).filter((k) => cases[k]);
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
        <Typography as="p" variant="caption-medium" tone="subtle">
          Your picks are built into Table: text names, numbers left, the arrow when sorted, centred headers, spread columns. Switch on the edge cases to check them.
        </Typography>
        <div className="flex flex-col gap-gap-7">
          {(Object.keys(CASE_LABELS) as (keyof Cases)[]).map((k) => (
            <Switch
              key={k}
              size="small"
              labelPosition="left"
              label={CASE_LABELS[k]}
              checked={cases[k]}
              // Loading and empty can't show at once.
              onCheckedChange={(v) => set({ [k]: v, ...(k === "loading" && v ? { empty: false } : {}), ...(k === "empty" && v ? { loading: false } : {}) })}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-gap-5">
          <Button size="small" variant="secondary" appearance="border" onClick={() => set(NO_CASES)}>
            Clear cases
          </Button>
          <CopyDecisions text={[...DECISIONS, `- Checked with: ${on.length ? on.map((k) => CASE_LABELS[k]).join(", ") : "typical content"}`].join("\n")} />
        </div>
      </div>
    </aside>
  );
}

/* ---------- Page ---------- */

export default function TableLabPage() {
  const [cases, setCases] = React.useState<Cases>(NO_CASES);
  const set = (p: Partial<Cases>) => setCases((prev) => ({ ...prev, ...p }));
  return (
    <>
      <Page
        title="Table lab"
        description="The houses, tickets and tenants tables, built with the kit's Table as decided. Consistent tables have the same row height and a header on one line: the line above each table shows it."
      >
        <div className="flex flex-col gap-gap-14">
          <HousesTable cases={cases} />
          <TicketsTable cases={cases} />
          <TenantsTable cases={cases} />
        </div>
      </Page>
      <LabPanel cases={cases} set={set} />
    </>
  );
}
