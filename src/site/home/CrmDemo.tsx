"use client";

/**
 * The home page's showcase: a small, working sales CRM built only from Canter components. Deals move between
 * stages, a deal opens, and the Leads view runs the enrichment waterfall from the Sales CRM series
 * (docs/CRM-BLOCKS.md). The strip under it names the components in the current view and outlines them in place.
 *
 * It is a window inside a page, so it can't use AppShell (that one owns the whole viewport, the skip link and `main`).
 */

import * as React from "react";
import Link from "next/link";
import {
  Avatar,
  AvatarGroup,
  Badge,
  BreadcrumbItem,
  Breadcrumbs,
  Button,
  Chip,
  DropdownMenuItem,
  Entity,
  KanbanCard,
  LinkButton,
  ProgressTracker,
  SegmentedControl,
  SegmentedControlItem,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  Spinner,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
} from "@omostical/studio-kit";
import { AlertTriangle, ArrowRight, Check, LayoutGrid, Minus, RotateCcw, UserPlus, Users } from "@omostical/studio-kit/icons";
import {
  type CellState,
  duration,
  LEADS,
  ORDERS,
  type OrderId,
  runAt,
  SOURCES,
} from "@/app/prototypes/crm/enrichment-waterfall/waterfall";
import { cn } from "@/lib/utils";
import { type Deal, DEALS, pounds, type StageIndex, STAGES, totals } from "./crmData";

// ─── Naming the parts ────────────────────────────────────────────────────────

const PART_NAMES = {
  sidebar: "Sidebar",
  "stat-card": "Stat Card",
  "kanban-card": "Kanban Card",
  badge: "Badge",
  "avatar-group": "Avatar Group",
  "segmented-control": "Segmented Control",
  button: "Button",
  table: "Table",
  breadcrumbs: "Breadcrumbs",
  "progress-tracker": "Progress Tracker",
  entity: "Entity",
} as const;
type PartSlug = keyof typeof PART_NAMES;

type View = "pipeline" | "leads" | "deal";
const PARTS_IN: Record<View, PartSlug[]> = {
  pipeline: ["sidebar", "stat-card", "kanban-card", "badge", "avatar-group"],
  leads: ["sidebar", "segmented-control", "button", "badge", "table", "stat-card"],
  deal: ["sidebar", "breadcrumbs", "progress-tracker", "table", "entity", "badge", "button"],
};

const ShownPart = React.createContext<PartSlug | null>(null);

/** Marks where a component is used, so the strip can outline it. `inset` draws the line inside, for clipped edges. */
function Part({ is, inset = false, className, children }: { is: PartSlug; inset?: boolean; className?: string; children: React.ReactNode }) {
  const shown = React.useContext(ShownPart) === is;
  return (
    <div
      className={cn(
        "rounded-container-md outline-2 transition-[outline-color] duration-fast",
        inset ? "-outline-offset-2" : "outline-offset-2",
        shown ? "outline-border-brand" : "outline-transparent",
        className
      )}
    >
      {children}
    </div>
  );
}

// ─── Pipeline ────────────────────────────────────────────────────────────────

const TEAM = [...new Set(DEALS.map((d) => d.owner))];

function ViewTitle({ children, end }: { children: string; end?: React.ReactNode }) {
  return (
    <div className="flex min-h-size-14 flex-wrap items-center justify-between gap-gap-7">
      <Typography as="h3" variant="dialog-title">
        {children}
      </Typography>
      {end}
    </div>
  );
}

function Pipeline({ deals, onOpen, onMove }: { deals: Deal[]; onOpen: (id: string) => void; onMove: (id: string, stage: StageIndex) => void }) {
  const t = totals(deals);
  return (
    <>
      <ViewTitle
        end={
          <Part is="avatar-group">
            <AvatarGroup size="small" aria-label={`${TEAM.length} people on this pipeline`}>
              {TEAM.map((name) => (
                <Avatar key={name} name={name} />
              ))}
            </AvatarGroup>
          </Part>
        }
      >
        Pipeline
      </ViewTitle>

      <Part is="stat-card">
        <div className="grid grid-cols-2 gap-gap-7 sm:grid-cols-3">
          <StatCard container={false} label={`Open, ${t.openCount} deals`} value={pounds(t.open)} />
          <StatCard container={false} label="Forecast" value={pounds(t.forecast)} />
          <StatCard container={false} label={`Won, ${t.wonCount} ${t.wonCount === 1 ? "deal" : "deals"}`} value={pounds(t.won)} className="hidden sm:flex" />
        </div>
      </Part>

      <div className="-mx-gap-9 overflow-x-auto px-gap-9 pb-gap-5 sm:-mx-gap-12 sm:px-gap-12">
        <div className="grid min-w-4xl grid-cols-4 gap-gap-7 sm:min-w-3xl">
          {STAGES.map((stage, i) => {
            const inStage = deals.filter((d) => d.stage === i);
            return (
              <section key={stage} aria-label={stage} className="flex min-w-0 flex-col gap-gap-5">
                <div className="flex items-baseline justify-between gap-gap-5 px-gap-3">
                  <Typography as="h4" variant="card-title">
                    {stage}
                  </Typography>
                  <Typography variant="meta" numeric>
                    {pounds(inStage.reduce((n, d) => n + d.value, 0))}
                  </Typography>
                </div>
                <div className="flex min-h-size-28 flex-1 flex-col gap-gap-5 rounded-container-lg bg-surface-muted p-gap-3">
                  {inStage.map((d) => (
                    <Part key={d.id} is="kanban-card">
                      <KanbanCard
                        titleAs="h5"
                        title={d.company}
                        owner={{ name: d.owner }}
                        date={`${pounds(d.value)}, ${d.stage === 3 ? "won" : "closes"} ${d.close}`}
                        badges={
                          d.stage < 3 && !d.buyer.onDeal ? (
                            <Part is="badge">
                              <Badge size="small" status="notice">
                                No buyer yet
                              </Badge>
                            </Part>
                          ) : undefined
                        }
                        onOpen={() => onOpen(d.id)}
                        menu={STAGES.map((name, to) =>
                          to === d.stage ? null : (
                            <DropdownMenuItem key={name} onSelect={() => onMove(d.id, to as StageIndex)}>
                              Move to {name}
                            </DropdownMenuItem>
                          )
                        )}
                      />
                    </Part>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ─── One deal ────────────────────────────────────────────────────────────────

function DealView({
  deal,
  onBack,
  onMove,
  onAddBuyer,
}: {
  deal: Deal;
  onBack: () => void;
  onMove: (id: string, stage: StageIndex) => void;
  onAddBuyer: (id: string) => void;
}) {
  const { champion, buyer } = deal;
  const won = deal.stage === 3;
  const next = STAGES[Math.min(3, deal.stage + 1)];
  return (
    <>
      <div className="flex flex-col gap-gap-5">
        <Part is="breadcrumbs" className="w-fit">
          <Breadcrumbs aria-label="Deal breadcrumb">
            <BreadcrumbItem asChild>
              <button type="button" onClick={onBack}>
                Pipeline
              </button>
            </BreadcrumbItem>
            <BreadcrumbItem>{deal.company}</BreadcrumbItem>
          </Breadcrumbs>
        </Part>
        <ViewTitle
          end={
            <Typography variant="text-sm" tone="subtle">
              {pounds(deal.value)}, {won ? "won" : "closes"} {deal.close}
            </Typography>
          }
        >
          {deal.company}
        </ViewTitle>
      </div>

      <Part is="progress-tracker">
        <ProgressTracker label="Deal stage" stages={[...STAGES]} current={deal.stage + 1} status={won ? "completed" : "in-progress"} />
      </Part>

      <Part is="table">
        <Table aria-label={`People on the ${deal.company} deal`} className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>Person</TableHead>
              <TableHead>Part in the deal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>
                <Part is="entity" className="w-fit max-w-full">
                  <Entity type="avatar" name={champion.name} title={champion.name} description={champion.role} />
                </Part>
              </TableCell>
              <TableCell>
                <Part is="badge" className="w-fit">
                  <Badge size="small" status="info">
                    Champion
                  </Badge>
                </Part>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <Part is="entity" className="w-fit max-w-full">
                  {buyer.onDeal ? (
                    <Entity type="avatar" name={buyer.name} title={buyer.name} description={buyer.role} />
                  ) : (
                    <Entity type="icon-subtle" icon={<UserPlus />} title="Empty seat" description="Who signs the contract?" />
                  )}
                </Part>
              </TableCell>
              <TableCell>
                <Part is="badge" className="w-fit">
                  <Badge size="small" status={buyer.onDeal ? "positive" : "notice"}>
                    {buyer.onDeal ? "Economic buyer" : "No buyer yet"}
                  </Badge>
                </Part>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Part>

      <div className="flex flex-col gap-gap-9 rounded-container-lg bg-surface-muted p-gap-9 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 gap-gap-7">
          <Avatar variant="orb" size="medium" name="Sales assistant" alt="" className="shrink-0" />
          <div className="flex min-w-0 flex-col gap-gap-2" aria-live="polite">
            <Typography as="h4" variant="card-title">
              {won ? "This one is closed" : buyer.onDeal ? "Ready for the next stage" : `${buyer.name} signs contracts here`}
            </Typography>
            <Typography variant="description">
              {won
                ? `${buyer.name} signed. Introduce ${champion.name} to onboarding.`
                : buyer.onDeal
                  ? `${champion.name} and ${buyer.name} are both on the deal.`
                  : `${buyer.role} at ${deal.company}. Deals without a buyer tend to stall after the demo.`}
            </Typography>
          </div>
        </div>
        {!won && (
          <Part is="button" className="w-fit shrink-0">
            {buyer.onDeal ? (
              <Button size="small" onClick={() => onMove(deal.id, (deal.stage + 1) as StageIndex)}>
                Move to {next}
              </Button>
            ) : (
              <Button size="small" prefixIcon={<UserPlus />} onClick={() => onAddBuyer(deal.id)}>
                Add to deal
              </Button>
            )}
          </Part>
        )}
      </div>
    </>
  );
}

// ─── Leads ───────────────────────────────────────────────────────────────────

const ANSWERS = {
  verified: { label: "Verified", icon: Check, tile: "bg-status-success-subtle text-on-status-success-subtle" },
  bounced: { label: "Failed verification", icon: AlertTriangle, tile: "bg-status-warning-subtle text-on-status-warning-subtle" },
  none: { label: "No match", icon: Minus, tile: "text-secondary" },
} as const;

function Answer({ state }: { state: CellState }) {
  if (state === "waiting") return <span className="sr-only">Waiting</span>;
  if (state === "skipped") return <span className="sr-only">Not asked</span>;
  if (state === "asking")
    return (
      <span className="inline-flex align-middle">
        <Spinner size="small" label="Asking" />
      </span>
    );
  const { icon: Icon, label, tile } = ANSWERS[state];
  return (
    <span className="inline-flex align-middle">
      <span aria-hidden="true" className={cn("inline-flex size-size-12 items-center justify-center rounded-control-md [&_svg]:size-size-9", tile)}>
        <Icon />
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

function Leads() {
  const [order, setOrder] = React.useState<OrderId>("cheapest");
  const [elapsed, setElapsed] = React.useState(0);
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    const end = duration(order);
    const started = performance.now();
    const id = window.setInterval(() => {
      const t = Math.min(end, (performance.now() - started) / 1000);
      setElapsed(t);
      if (t >= end) window.clearInterval(id);
    }, 100);
    return () => window.clearInterval(id);
  }, [order, attempt]);

  const start = (next: OrderId) => {
    setOrder(next);
    setElapsed(0);
    setAttempt((n) => n + 1);
  };
  const run = runAt(order, elapsed);

  return (
    <>
      <ViewTitle
        end={
          <div className="flex flex-wrap items-center gap-gap-5">
            <Part is="segmented-control">
              <SegmentedControl size="small" aria-label="Source order" value={order} onValueChange={(v) => start(v as OrderId)}>
                <SegmentedControlItem value="cheapest">Cheapest</SegmentedControlItem>
                <SegmentedControlItem value="coverage">Best coverage</SegmentedControlItem>
              </SegmentedControl>
            </Part>
            <Part is="button">
              <Button size="small" variant="secondary" appearance="border" prefixIcon={<RotateCcw />} disabled={!run.done} onClick={() => start(order)}>
                Run again
              </Button>
            </Part>
          </div>
        }
      >
        Find work emails
      </ViewTitle>

      <Part is="table">
        <Table aria-label="Work email lookups by lead and source" className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>Lead</TableHead>
              {ORDERS[order].sources.map((id) => (
                <TableHead key={id} className="hidden w-size-24 px-gap-2 text-center lg:table-cell">
                  {SOURCES[id].name}
                </TableHead>
              ))}
              <TableHead>Work email</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {run.leads.map(({ lead, cells, match, done }) => (
              <TableRow key={lead.name}>
                <TableCell description={`${lead.role}, ${lead.company}`}>{lead.name}</TableCell>
                {cells.map(({ source, state }) => (
                  <TableCell key={source.id} className="hidden px-gap-2 text-center lg:table-cell">
                    <Answer state={state} />
                  </TableCell>
                ))}
                <TableCell description={match ? `From ${match.name}` : done ? "Every source asked" : "Looking"}>
                  {match ? lead.email : done ? "No email found" : "–"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Part>

      <div className="flex flex-wrap items-center justify-between gap-gap-9">
        <Part is="stat-card" className="min-w-0 flex-1">
          <div className="grid grid-cols-3 gap-gap-7">
            <StatCard container={false} label="Found" value={`${run.found} of ${LEADS.length}`} />
            <StatCard container={false} label="Lookups" value={run.lookups} />
            <StatCard container={false} label="Credits" value={run.credits} />
          </div>
        </Part>
        <Part is="badge">
          <Badge size="small" status={run.done ? "positive" : "info"} role="status">
            {run.done ? "Finished" : "Running"}
          </Badge>
        </Part>
      </div>
    </>
  );
}

// ─── The window ──────────────────────────────────────────────────────────────

// The macOS close, minimise and zoom buttons: a picture of another system's controls, so no token should cover them.
// token-lint-ignore: macOS window button colours, drawn as they look on a Mac in both themes
const WINDOW_BUTTONS = ["#ff5f57", "#febc2e", "#28c840"];

/** Decoration only: it says "this is an app" and does nothing, so it's hidden from screen readers. */
function WindowBar() {
  return (
    <div aria-hidden="true" className="flex h-size-14 shrink-0 items-center gap-gap-5 px-gap-9">
      {WINDOW_BUTTONS.map((color) => (
        <span key={color} className="size-size-7 rounded-control-full" style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

export function CrmDemo() {
  const [deals, setDeals] = React.useState(DEALS);
  const [view, setView] = React.useState<View>("pipeline");
  const [openId, setOpenId] = React.useState(DEALS[0].id);
  const [shown, setShown] = React.useState<PartSlug | null>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  const deal = deals.find((d) => d.id === openId) ?? deals[0];
  const change = (id: string, patch: (d: Deal) => Deal) => setDeals((list) => list.map((d) => (d.id === id ? patch(d) : d)));
  const move = (id: string, stage: StageIndex) => change(id, (d) => ({ ...d, stage, close: stage === 3 ? "today" : (DEALS.find((x) => x.id === id && x.stage < 3)?.close ?? "in January") }));

  const go = (next: View, id?: string) => {
    if (id) setOpenId(id);
    setView(next);
    // Keep the outline only if the next view uses that component too.
    setShown((s) => (s && PARTS_IN[next].includes(s) ? s : null));
    panelRef.current?.scrollTo({ top: 0 });
    // The control that was pressed may be gone, so the new view takes the focus.
    panelRef.current?.focus({ preventScroll: true });
  };

  return (
    <section aria-labelledby="crm-title" className="flex flex-col gap-gap-9">
      <h2 id="crm-title" className="sr-only">
        A sales CRM built with Canter
      </h2>
      <ShownPart.Provider value={shown}>
        {/* Corners: the window is one step rounder than the buttons above it, and the panel inside matches them (8px). */}
        <div className="flex h-156 flex-col overflow-hidden rounded-container-lg bg-canvas shadow-elevation-high">
          <WindowBar />
          <div className="flex min-h-0 flex-1">
            <Part is="sidebar" inset className="h-full shrink-0">
              <Sidebar aria-label="CRM example" divider={false} className="bg-canvas">
                <SidebarHeader logo={<Avatar type="square" size="medium" name="Fernway" alt="" />} title="Fernway" />
                <SidebarContent aria-label="CRM example pages">
                  <div className="flex flex-col gap-gap-2">
                    <SidebarItem
                      label="Pipeline"
                      icon={<LayoutGrid />}
                      active={view === "pipeline"}
                      badge={<Typography variant="meta">{totals(deals).openCount}</Typography>}
                      onClick={() => go("pipeline")}
                    />
                    <SidebarItem
                      label="Leads"
                      icon={<Users />}
                      active={view === "leads"}
                      badge={<Typography variant="meta">{LEADS.length}</Typography>}
                      onClick={() => go("leads")}
                    />
                  </div>
                  <SidebarGroup label="Open deals">
                    {deals
                      .filter((d) => d.stage < 3)
                      .map((d) => (
                        <SidebarItem
                          key={d.id}
                          label={d.company}
                          icon={<Avatar type="square" size="xsmall" name={d.company} alt="" />}
                          active={view === "deal" && deal.id === d.id}
                          onClick={() => go("deal", d.id)}
                        />
                      ))}
                  </SidebarGroup>
                </SidebarContent>
              </Sidebar>
            </Part>
            <div className="min-w-0 flex-1 pb-gap-4 pr-gap-4">
              <div
                ref={panelRef}
                role="group"
                aria-label={view === "deal" ? deal.company : view === "leads" ? "Leads" : "Pipeline"}
                tabIndex={-1}
                className="flex h-full flex-col gap-gap-11 overflow-y-auto rounded-container-sm bg-surface p-gap-9 shadow-default outline-none sm:p-gap-12"
              >
                {view === "pipeline" && <Pipeline deals={deals} onOpen={(id) => go("deal", id)} onMove={move} />}
                {view === "leads" && <Leads />}
                {view === "deal" && (
                  <DealView
                    deal={deal}
                    onBack={() => go("pipeline")}
                    onMove={move}
                    onAddBuyer={(id) => change(id, (d) => ({ ...d, buyer: { ...d.buyer, onDeal: true } }))}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </ShownPart.Provider>

      <div className="flex flex-wrap items-center gap-x-gap-9 gap-y-gap-7">
        <Typography variant="description" id="crm-parts">
          A sales CRM, built with the kit. Move a deal, or pick a component to see where it&rsquo;s used:
        </Typography>
        <div role="group" aria-labelledby="crm-parts" className="flex flex-wrap items-center gap-gap-3">
          {PARTS_IN[view].map((slug) => (
            <Chip key={slug} size="small" appearance="border" pressed={shown === slug} onPressedChange={(on) => setShown(on ? slug : null)}>
              {PART_NAMES[slug]}
            </Chip>
          ))}
        </div>
        {shown && (
          <LinkButton asChild size="small" suffixIcon={<ArrowRight />}>
            <Link href={`/components/${shown}`}>{PART_NAMES[shown]} docs</Link>
          </LinkButton>
        )}
      </div>
    </section>
  );
}
