"use client";

/**
 * Account monitoring — a campaign's enriched company list (Figma: LG new_Nov 26 › Dashboard pack › "14 · Full table",
 * node 89:31821). App shell with sidebar and top bar, a campaign header with its export actions, and a wide data
 * grid whose first two columns stay pinned while the AI-enriched columns (violet headers) scroll sideways.
 */

import * as React from "react";
import {
  BarChart3,
  Bell,
  Building2,
  ChevronDown,
  Download,
  Globe,
  Home,
  Mail,
  MessageSquare,
  RefreshCw,
  Rows3,
  Sparkles,
  Users,
} from "@/icons";
import {
  AppShell,
  Avatar,
  Badge,
  type BadgeStatus,
  BreadcrumbItem,
  Breadcrumbs,
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  LinkButton,
  Search,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProgressCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  ToastProvider,
  Tooltip,
  Typography,
  useToast,
} from "@/components";
import { cn } from "@/lib/utils";

/* ---------- Data ---------- */

type ExportStatus = "Needs export" | "Exported" | "Error";

interface Company {
  initials: string;
  name: string;
  status: ExportStatus;
  /** [amount and round, month] */
  funding?: [string, string];
  /** [role, when] */
  hire?: [string, string];
  /** Headcount change over 12 months, in percent. */
  headcount: number;
  /** [open roles, of which sales roles] */
  jobs?: [string, string?];
  signals: number;
  industry: string;
  employees: string;
  hq: string;
  website: string;
}

const companies: Company[] = [
  {
    initials: "CA",
    name: "Columbia Advisory Group",
    status: "Needs export",
    hire: ["Managing Director", "2w ago"],
    headcount: 6,
    jobs: ["3 open"],
    signals: 2,
    industry: "Management consulting",
    employees: "51–200",
    hq: "Dallas, TX",
    website: "columbiaadvisory.com",
  },
  {
    initials: "CQ",
    name: "ComplianceQuest",
    status: "Exported",
    funding: ["$45M Series B", "Oct 26"],
    hire: ["VP of Sales", "3w ago"],
    headcount: 22,
    jobs: ["14 open", "5 SDR"],
    signals: 7,
    industry: "Computer software",
    employees: "201–500",
    hq: "Tampa, FL",
    website: "compliancequest.com",
  },
  {
    initials: "KA",
    name: "Kestrel Analytics",
    status: "Needs export",
    funding: ["$60M Series C", "Aug 26"],
    hire: ["Chief Revenue Officer", "2w ago"],
    headcount: 18,
    jobs: ["16 open", "6 SDR"],
    signals: 8,
    industry: "Information technology",
    employees: "201–500",
    hq: "Raleigh, NC",
    website: "kestrelanalytics.com",
  },
  {
    initials: "JL",
    name: "Juniper Labs",
    status: "Needs export",
    funding: ["$18M Series A", "Nov 26"],
    hire: ["Head of RevOps", "1w ago"],
    headcount: 31,
    jobs: ["11 open", "3 AE"],
    signals: 6,
    industry: "Computer software",
    employees: "51–200",
    hq: "Boston, MA",
    website: "juniperlabs.io",
  },
  {
    initials: "ED",
    name: "Elevate Dental",
    status: "Needs export",
    funding: ["$30M PE round", "Sep 26"],
    hire: ["Chief Operating Officer", "4w ago"],
    headcount: 14,
    jobs: ["9 open"],
    signals: 5,
    industry: "Hospital and health care",
    employees: "501–1,000",
    hq: "Austin, TX",
    website: "elevatedental.com",
  },
  {
    initials: "FL",
    name: "Fieldpoint Logistics",
    status: "Exported",
    hire: ["VP of Operations", "6w ago"],
    headcount: 11,
    jobs: ["7 open"],
    signals: 4,
    industry: "Logistics and supply chain",
    employees: "201–500",
    hq: "Memphis, TN",
    website: "fieldpointlogistics.com",
  },
  {
    initials: "CP",
    name: "Cuhaci & Peterson",
    status: "Needs export",
    hire: ["Head of Design", "1w ago"],
    headcount: 9,
    jobs: ["6 open"],
    signals: 3,
    industry: "Architecture and planning",
    employees: "201–500",
    hq: "Orlando, FL",
    website: "c-p.com",
  },
  {
    initials: "CH",
    name: "CoverHound",
    status: "Needs export",
    funding: ["$8M Series A", "Jun 26"],
    headcount: 3,
    jobs: ["2 open"],
    signals: 2,
    industry: "Insurance",
    employees: "51–200",
    hq: "San Francisco, CA",
    website: "coverhound.com",
  },
  {
    initials: "HM",
    name: "Harbor Media",
    status: "Needs export",
    hire: ["Head of Growth", "3w ago"],
    headcount: 7,
    jobs: ["2 open"],
    signals: 2,
    industry: "Marketing and advertising",
    employees: "11–50",
    hq: "Chicago, IL",
    website: "harbormedia.co",
  },
  {
    initials: "C3",
    name: "CR3 Partners",
    status: "Needs export",
    hire: ["Chief Financial Officer", "5w ago"],
    headcount: -4,
    signals: 1,
    industry: "Management consulting",
    employees: "51–200",
    hq: "Dallas, TX",
    website: "cr3partners.com",
  },
  {
    initials: "IR",
    name: "Ironclad Roofing",
    status: "Needs export",
    headcount: 2,
    jobs: ["4 open"],
    signals: 1,
    industry: "Construction",
    employees: "51–200",
    hq: "Phoenix, AZ",
    website: "ironcladroofing.com",
  },
  {
    initials: "DG",
    name: "Dahlin Group",
    status: "Error",
    headcount: 0,
    jobs: ["1 open"],
    signals: 0,
    industry: "Architecture and planning",
    employees: "51–200",
    hq: "Pleasanton, CA",
    website: "dahlingroup.com",
  },
  {
    initials: "GR",
    name: "Granite Ridge Capital",
    status: "Needs export",
    headcount: -2,
    signals: 0,
    industry: "Financial services",
    employees: "11–50",
    hq: "Denver, CO",
    website: "graniteridge.com",
  },
  {
    initials: "LH",
    name: "Lumen Health",
    status: "Needs export",
    funding: ["$22M Series B", "Jul 26"],
    hire: ["VP of Marketing", "4w ago"],
    headcount: 12,
    jobs: ["8 open", "2 SDR"],
    signals: 5,
    industry: "Hospital and health care",
    employees: "501–1,000",
    hq: "Nashville, TN",
    website: "lumenhealth.com",
  },
  {
    initials: "NS",
    name: "Northgate Systems",
    status: "Exported",
    hire: ["Head of IT", "2w ago"],
    headcount: 1,
    jobs: ["3 open"],
    signals: 2,
    industry: "IT services",
    employees: "201–500",
    hq: "Columbus, OH",
    website: "northgate.io",
  },
  {
    initials: "BL",
    name: "Brightlane",
    status: "Needs export",
    funding: ["$40M Series B", "Sep 26"],
    hire: ["VP of Sales", "3w ago"],
    headcount: 24,
    jobs: ["12 open", "4 SDR"],
    signals: 7,
    industry: "Financial services",
    employees: "201–500",
    hq: "New York, NY",
    website: "brightlane.com",
  },
  {
    initials: "PL",
    name: "Pinewood Labs",
    status: "Needs export",
    headcount: -6,
    signals: 0,
    industry: "Biotechnology",
    employees: "51–200",
    hq: "San Diego, CA",
    website: "pinewoodlabs.co",
  },
  {
    initials: "VF",
    name: "Verda Foods",
    status: "Needs export",
    hire: ["Head of Supply Chain", "5w ago"],
    headcount: 5,
    jobs: ["5 open"],
    signals: 2,
    industry: "Food and beverages",
    employees: "1,001–5,000",
    hq: "Minneapolis, MN",
    website: "verdafoods.com",
  },
];

const exportStatus: Record<ExportStatus, BadgeStatus> = {
  "Needs export": "neutral",
  Exported: "positive",
  Error: "negative",
};

const nav = [
  { group: null, items: [{ label: "Home", icon: <Home /> }] },
  {
    group: "Data",
    items: [
      { label: "Records", icon: <Rows3 /> },
      { label: "Campaigns", icon: <Mail /> },
    ],
  },
  {
    group: "Workflow",
    items: [
      { label: "Sequences", icon: <MessageSquare /> },
      { label: "Automations", icon: <RefreshCw /> },
      { label: "Reporting", icon: <BarChart3 /> },
    ],
  },
];

/* ---------- Table styling ---------- */

// Every cell draws its own right and bottom line: the table uses separate borders so the sticky header and the
// pinned columns keep their lines while the grid scrolls under them.
const cellLine = "border-b border-r border-default";
const headBase = cn(
  cellLine,
  "sticky top-0 z-10 h-size-15 whitespace-nowrap px-gap-7 type-caption-strong-medium",
);
const headPlain =
  "bg-surface bg-linear-to-r from-bg-surface-muted to-bg-surface-muted text-body [&_svg]:text-secondary";
const headAi = "bg-category-violet-subtle text-category-violet-on-subtle";
const cellBase = cn(
  cellLine,
  "h-size-16 whitespace-nowrap px-gap-7 type-body-small",
);
// Pinned cells are opaque; the row's hover and selected tints are painted on top of them.
const pinned = cn(
  "sticky z-[1] bg-surface", // token-lint-ignore: one layer above scrolling cells, below the sticky header (z-10); no layer-order token yet (GAPS "Layer order")
  "[tr:hover_&]:bg-linear-to-r [tr:hover_&]:from-bg-fill-ghost-hover [tr:hover_&]:to-bg-fill-ghost-hover",
  "[tr[data-selected=true]_&]:bg-linear-to-r [tr[data-selected=true]_&]:from-bg-fill-brand-subtle [tr[data-selected=true]_&]:to-bg-fill-brand-subtle",
);
const pinnedEdge = "border-r-2";
// Header corner: pinned and sticky to the top, so it sits above both the header row and the pinned body cells.
const pinnedHead = "z-20";
const desktopOnly = "hidden sm:table-cell";

/** Header label with its icon. `minWidth` keeps the Figma column width (cell width minus 12px padding each side). */
function HeadLabel({
  icon,
  minWidth,
  children,
}: {
  icon: React.ReactNode;
  minWidth?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-gap-4 [&_svg]:size-size-9 [&_svg]:shrink-0",
        minWidth,
      )}
    >
      <span aria-hidden className="flex">
        {icon}
      </span>
      {children}
    </span>
  );
}

function Empty() {
  return <span className="text-secondary">—</span>;
}

/** Value plus quiet metadata on one line ("VP of Sales  3w ago"), as in the Figma cells. */
function Pair({ value, meta }: { value: string; meta?: string }) {
  return (
    <span className="inline-flex items-baseline gap-gap-4">
      <span className="text-primary">{value}</span>
      {meta && (
        <span className="type-caption-medium text-secondary">{meta}</span>
      )}
    </span>
  );
}

const sparkPaths = {
  up: "1,11 6,10 11,11 16,8 21,9 26,7 31,8 36,5 41,4 47,1",
  flat: "1,9 6,4 11,6 16,11 21,7 26,10 31,4 36,6 41,8 47,5",
  down: "1,3 6,2 11,4 16,3 21,6 26,7 31,9 36,8 41,11 47,12",
} as const;

/** Headcount change: a sparkline (stand-in) plus the signed figure, so the trend never relies on colour alone. */
function Headcount({ change }: { change: number }) {
  const trend = change > 3 ? "up" : change < 0 ? "down" : "flat";
  const tone =
    trend === "up"
      ? "text-status-success"
      : trend === "down"
        ? "text-status-danger"
        : "text-secondary";
  const label =
    change > 0 ? `+${change}%` : change < 0 ? `−${Math.abs(change)}%` : "0%";
  return (
    <span className={cn("inline-flex items-center gap-gap-5", tone)}>
      {/* stand-in: Sparkline */}
      <svg
        aria-hidden
        viewBox="0 0 48 14"
        className="h-size-8 w-size-18 shrink-0 overflow-visible"
      >
        <polyline
          points={sparkPaths[trend]}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="tabular-nums">{label}</span>
    </span>
  );
}

/* ---------- Page ---------- */

export default function AccountMonitoringPage() {
  return (
    <ToastProvider>
      <AccountMonitoring />
    </ToastProvider>
  );
}

function AccountMonitoring() {
  const { show } = useToast();
  const searchRef = React.useRef<HTMLInputElement>(null);
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [signalsSort, setSignalsSort] = React.useState<
    "none" | "descending" | "ascending"
  >("none");
  const [active, setActive] = React.useState("Campaigns");
  const [workspace, setWorkspace] = React.useState("acme");

  // ⌘K / Ctrl+K focuses the search, as its hint promises.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const found = q
      ? companies.filter((c) =>
          [c.name, c.industry, c.hq, c.website].some((v) =>
            v.toLowerCase().includes(q),
          ),
        )
      : companies;
    if (signalsSort === "none") return found;
    return [...found].sort((a, b) =>
      signalsSort === "descending"
        ? b.signals - a.signals
        : a.signals - b.signals,
    );
  }, [query, signalsSort]);

  const allSelected =
    rows.length > 0 && rows.every((r) => selected.has(r.name));
  const someSelected = rows.some((r) => selected.has(r.name));

  const toggle = (name: string, on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (on) next.add(name);
      else next.delete(name);
      return next;
    });

  const toggleAll = (on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      for (const r of rows) {
        if (on) next.add(r.name);
        else next.delete(r.name);
      }
      return next;
    });

  const cycleSort = () =>
    setSignalsSort((s) =>
      s === "none" ? "descending" : s === "descending" ? "ascending" : "none",
    );

  return (
    // App shell. Project settings (.agents/rules/screens.md): content area "flat" (the LG Figma frame has straight
    // edges), content width "full" (a wide data grid).
    <AppShell
      contentArea="flat"
      width="full"
      sidebar={
        <Sidebar>
          <SidebarHeader
            logo={
              <Avatar type="square" size="medium" name="Acme Corp" alt="" />
            }
            title="Acme Corp"
            description="LeadGenius · Growth plan"
            menu={
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={workspace}
                  onValueChange={setWorkspace}
                >
                  <DropdownMenuRadioItem value="acme">
                    Acme Corp
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="northwind">
                    Northwind Partners
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Workspace settings</DropdownMenuItem>
              </DropdownMenuContent>
            }
          />
          <SidebarContent>
            {nav.map((section) => {
              const items = section.items.map((item) => (
                <SidebarItem
                  key={item.label}
                  label={item.label}
                  icon={item.icon}
                  href="#"
                  active={item.label === active}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(item.label);
                  }}
                />
              ));
              return section.group ? (
                <SidebarGroup key={section.group} label={section.group}>
                  {items}
                </SidebarGroup>
              ) : (
                <div key="top" className="flex flex-col gap-gap-2">
                  {items}
                </div>
              );
            })}
          </SidebarContent>
          <SidebarFooter>
            <SidebarProgressCard
              title="Setup plan"
              value={25}
              valueText="1 of 4"
              description="Enrich and clean your CRM"
              href="#"
            />
            <div className="flex items-center justify-between gap-gap-5 px-gap-3 py-gap-5">
              <Typography variant="body-small" tone="subtle">
                14 days left in trial
              </Typography>
              <Button
                size="small"
                onClick={() =>
                  show({
                    title: "Plans open in a new tab in the real app",
                    status: "info",
                  })
                }
              >
                Upgrade
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
      }
      header={
        <>
          <Search
            ref={searchRef}
            size="small"
            label="Search companies, contacts"
            placeholder="Search companies, contacts…"
            shortcut="⌘K"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            searchClassName="max-w-xs"
          />
          <div className="ml-auto flex shrink-0 items-center gap-gap-7">
            <Tooltip content="Notifications">
              <IconButton
                size="small"
                icon={<Bell />}
                aria-label="Notifications"
              />
            </Tooltip>
            <Avatar size="small" name="Mark Ellis" alt="" />
            <span className="hidden type-caption-strong-medium text-primary sm:inline">
              Mark Ellis
            </span>
          </div>
        </>
      }
    >
      <div className="flex min-w-0 flex-col gap-gap-9">
        <Breadcrumbs separator="slash">
          <BreadcrumbItem href="#">Campaigns</BreadcrumbItem>
          <BreadcrumbItem currentPage>Account Monitoring – SMB</BreadcrumbItem>
        </Breadcrumbs>

        {/* Campaign header */}
        <div className="flex flex-col gap-gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-col gap-gap-3">
            <div className="flex flex-wrap items-center gap-gap-6">
              <Typography as="h1" variant="subtitle-medium" tone="strong">
                Account Monitoring – SMB
              </Typography>
              <Badge status="notice" size="small">
                Needs export
              </Badge>
            </div>
            <ul className="m-0 flex list-none flex-wrap items-center gap-x-gap-5 gap-y-gap-2 p-0 type-body-small text-secondary">
              {[
                "88,035 companies",
                "Enrich company data",
                "From q1-smb-accounts.csv",
                "Syncs to Salesforce",
              ].map((item, i) => (
                <li key={item} className="flex items-center gap-gap-5">
                  {i > 0 && <span aria-hidden>·</span>}
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-gap-7">
            <Button
              size="small"
              variant="secondary"
              appearance="border"
              onClick={() =>
                show({
                  title: "Add data opens the import flow in the real app",
                })
              }
            >
              Add data
            </Button>
            <Button
              size="small"
              variant="secondary"
              appearance="border"
              onClick={() =>
                show({ title: "Criteria and mapping opens in the real app" })
              }
            >
              Criteria and mapping
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="small" suffixIcon={<ChevronDown />}>
                  Export 88,010
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  icon={<Mail />}
                  description="Every company that isn't exported yet"
                  onSelect={() =>
                    show({
                      title: "Exporting 88,010 companies to Salesforce",
                      status: "positive",
                    })
                  }
                >
                  Export all to Salesforce
                </DropdownMenuItem>
                <DropdownMenuItem
                  icon={<Mail />}
                  disabled={selected.size === 0}
                  description={
                    selected.size === 0
                      ? "Select rows in the table first"
                      : undefined
                  }
                  onSelect={() =>
                    show({
                      title: `Exporting ${selected.size} selected ${selected.size === 1 ? "company" : "companies"} to Salesforce`,
                      status: "positive",
                    })
                  }
                >
                  Export{" "}
                  {selected.size > 0 ? `${selected.size} selected` : "selected"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  icon={<Download />}
                  onSelect={() =>
                    show({ title: "Preparing q1-smb-accounts-enriched.csv" })
                  }
                >
                  Download CSV
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Data grid */}
        <section
          aria-label="Companies"
          className="flex flex-col overflow-hidden rounded-container-md border border-default bg-surface lg:min-h-0 lg:flex-1"
        >
          <div className="min-h-0 flex-1 [&>div]:h-full">
            <Table
              size="small"
              aria-label="Companies in Account Monitoring – SMB"
              className="border-separate border-spacing-0"
            >
              <TableHeader className="border-b-0">
                <TableRow className="border-b-0">
                  <TableHead
                    className={cn(
                      headBase,
                      headPlain,
                      pinned,
                      pinnedHead,
                      "left-0 w-size-16 px-0 text-center",
                    )}
                  >
                    <div className="flex w-size-16 justify-center">
                      <Checkbox
                        size="small"
                        aria-label="Select all companies"
                        checked={
                          allSelected
                            ? true
                            : someSelected
                              ? "indeterminate"
                              : false
                        }
                        onCheckedChange={(c) => toggleAll(c === true)}
                      />
                    </div>
                  </TableHead>
                  <TableHead
                    className={cn(
                      headBase,
                      headPlain,
                      pinned,
                      pinnedHead,
                      pinnedEdge,
                      "left-size-16",
                    )}
                  >
                    <HeadLabel icon={<Building2 />}>Company</HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headPlain, desktopOnly)}>
                    <HeadLabel icon={<Mail />} minWidth="sm:min-w-size-25">
                      Export status
                    </HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headAi, desktopOnly)}>
                    <HeadLabel icon={<Sparkles />} minWidth="sm:min-w-size-28">
                      Funding
                    </HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headAi, desktopOnly)}>
                    <HeadLabel icon={<Sparkles />} minWidth="sm:min-w-size-28">
                      Key hires
                    </HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headAi)}>
                    <HeadLabel icon={<Sparkles />} minWidth="sm:min-w-size-27">
                      <span>
                        Headcount
                        <span className="hidden sm:inline">, 12 mo</span>
                      </span>
                    </HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headAi, desktopOnly)}>
                    <HeadLabel icon={<Sparkles />} minWidth="sm:min-w-size-26">
                      Jobs advertised
                    </HeadLabel>
                  </TableHead>
                  <TableHead
                    sort={signalsSort}
                    onSort={cycleSort}
                    className={cn(
                      headBase,
                      headAi,
                      desktopOnly,
                      "[&_button]:gap-gap-4 [&_button>svg:last-child]:text-category-violet-on-subtle",
                    )}
                  >
                    <HeadLabel icon={<Sparkles />} minWidth="sm:min-w-size-23">
                      Signals
                    </HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headPlain, desktopOnly)}>
                    <HeadLabel icon={<Building2 />} minWidth="sm:min-w-size-28">
                      Industry
                    </HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headPlain, desktopOnly)}>
                    <HeadLabel icon={<Users />} minWidth="sm:min-w-size-24">
                      Employees
                    </HeadLabel>
                  </TableHead>
                  <TableHead className={cn(headBase, headPlain, desktopOnly)}>
                    <HeadLabel icon={<Building2 />} minWidth="sm:min-w-size-27">
                      Headquarters
                    </HeadLabel>
                  </TableHead>
                  <TableHead
                    className={cn(
                      headBase,
                      headPlain,
                      desktopOnly,
                      "border-r-0",
                    )}
                  >
                    <HeadLabel icon={<Globe />} minWidth="sm:min-w-size-28">
                      Website
                    </HeadLabel>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((c) => {
                  const isSelected = selected.has(c.name);
                  return (
                    <TableRow
                      key={c.name}
                      selected={isSelected}
                      className="border-b-0"
                    >
                      <TableCell
                        className={cn(
                          cellBase,
                          pinned,
                          "left-0 w-size-16 px-0 text-center",
                        )}
                      >
                        <div className="flex w-size-16 justify-center">
                          <Checkbox
                            size="small"
                            aria-label={`Select ${c.name}`}
                            checked={isSelected}
                            onCheckedChange={(v) => toggle(c.name, v === true)}
                          />
                        </div>
                      </TableCell>
                      <TableCell
                        className={cn(
                          cellBase,
                          pinned,
                          pinnedEdge,
                          "left-size-16",
                        )}
                      >
                        <div className="flex items-center gap-gap-5">
                          <Avatar
                            type="square"
                            size="xsmall"
                            initials={c.initials}
                            alt=""
                          />
                          <div className="flex min-w-0 max-w-size-25 flex-col sm:max-w-none">
                            <span className="truncate type-caption-strong-medium text-primary">
                              {c.name}
                            </span>
                            <span className="truncate type-caption-medium text-secondary sm:hidden">
                              {c.status}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className={cn(cellBase, desktopOnly)}>
                        <Badge status={exportStatus[c.status]} size="small">
                          {c.status}
                        </Badge>
                      </TableCell>
                      <TableCell className={cn(cellBase, desktopOnly)}>
                        {c.funding ? (
                          <Pair value={c.funding[0]} meta={c.funding[1]} />
                        ) : (
                          <Empty />
                        )}
                      </TableCell>
                      <TableCell className={cn(cellBase, desktopOnly)}>
                        {c.hire ? (
                          <Pair value={c.hire[0]} meta={c.hire[1]} />
                        ) : (
                          <Empty />
                        )}
                      </TableCell>
                      <TableCell className={cellBase}>
                        <Headcount change={c.headcount} />
                      </TableCell>
                      <TableCell className={cn(cellBase, desktopOnly)}>
                        {c.jobs ? (
                          <Pair value={c.jobs[0]} meta={c.jobs[1]} />
                        ) : (
                          <Empty />
                        )}
                      </TableCell>
                      <TableCell className={cn(cellBase, desktopOnly)}>
                        <Tag
                          color="violet"
                          size="small"
                          rounded
                          aria-label={`${c.signals} ${c.signals === 1 ? "signal" : "signals"}`}
                          className="min-w-size-11 justify-center"
                        >
                          {c.signals}
                        </Tag>
                      </TableCell>
                      <TableCell
                        className={cn(cellBase, desktopOnly, "text-body")}
                      >
                        {c.industry}
                      </TableCell>
                      <TableCell
                        className={cn(cellBase, desktopOnly, "text-body")}
                      >
                        {c.employees}
                      </TableCell>
                      <TableCell
                        className={cn(cellBase, desktopOnly, "text-body")}
                      >
                        {c.hq}
                      </TableCell>
                      <TableCell
                        className={cn(cellBase, desktopOnly, "border-r-0")}
                      >
                        <LinkButton asChild className="type-body-small">
                          <a
                            href={`https://${c.website}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {c.website}
                          </a>
                        </LinkButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {rows.length === 0 && (
                  <TableRow className="border-b-0 hover:bg-transparent">
                    <TableCell
                      colSpan={12}
                      className="h-auto border-0 py-gap-16 text-center"
                    >
                      <div className="sticky left-0 mx-auto flex max-w-sm flex-col items-center gap-gap-7">
                        <Typography variant="body-medium" tone="subtle">
                          No companies match “{query}”. Search looks at names,
                          industries, headquarters and websites.
                        </Typography>
                        <Button
                          size="small"
                          variant="secondary"
                          appearance="border"
                          onClick={() => setQuery("")}
                        >
                          Clear search
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <footer className="flex h-size-17 shrink-0 items-center justify-between gap-gap-5 border-t border-default px-gap-9 type-body-small text-secondary">
            <span>
              {query ? (
                `${rows.length} of 88,035 companies match “${query}”`
              ) : (
                <>
                  Showing 1–50 of 88,035 companies
                  <span className="hidden sm:inline">
                    {" "}
                    · more load as you scroll
                  </span>
                </>
              )}
            </span>
            <span className="hidden sm:inline">
              12 of 38 columns · scroll right for more
            </span>
          </footer>
        </section>
      </div>
    </AppShell>
  );
}
