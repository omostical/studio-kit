"use client";

import * as React from "react";
import { useState } from "react";
import {
  ActionBar,
  ActionTile,
  AppShell,
  Avatar,
  Badge,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartCard,
  chartColorClass,
  Checkbox,
  ComboBox,
  CommandMenu,
  CommandMenuContent,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuItem,
  CommandMenuTrigger,
  DatePicker,
  DateRangePicker,
  DropdownMenuItem,
  EmptyState,
  Entity,
  FileUpload,
  FileUploadItem,
  FilterButton,
  IconButton,
  KanbanCard,
  KanbanCardGroup,
  MediaCard,
  MultiSelect,
  Popup,
  PopupBody,
  PopupContent,
  PopupFooter,
  PopupTrigger,
  ProgressTracker,
  RadioButton,
  RadioGroup,
  SelectTile,
  SelectTileGroup,
  Shortcut,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarItem,
  Skeleton,
  SkeletonGroup,
  Spinner,
  Spreadsheet,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  Thumbnail,
  Tooltip,
  Typography,
  type ComboBoxOption,
  type DateRange,
  type SpreadsheetColumn,
} from "@omostical/studio-kit";
import {
  Bell,
  Box,
  Building2,
  CreditCard,
  Download,
  FileText,
  Globe,
  LayoutGrid,
  Plus,
  Search,
  Settings,
  User,
  UserPlus,
  Users,
} from "@omostical/studio-kit/icons";
import { PreviewFrame } from "./PreviewFrame";
import { ComponentSection, SubBlock } from "./examplesKit";

/*
 * Live examples for the components added after the first docs page: the ones built from the Figma "planned" list,
 * and the beta components that had no examples yet. Same shape as Examples.tsx: the first SubBlock of each section
 * is the big preview at the top of the component's page.
 */

const COUNTRIES: ComboBoxOption[] = [
  { value: "gh", label: "Ghana" },
  { value: "ke", label: "Kenya" },
  { value: "ng", label: "Nigeria" },
  { value: "pt", label: "Portugal" },
  { value: "es", label: "Spain" },
  { value: "gb", label: "United Kingdom" },
  { value: "us", label: "United States" },
];

const FILE_ROWS = [
  { name: "Q4 report.pdf", owner: "Ana Ruiz", size: "840 KB" },
  { name: "Brand guide.pdf", owner: "Ben Thornton", size: "2.1 MB" },
  { name: "Roadmap.xlsx", owner: "Chloé Martin", size: "96 KB" },
];

// ─── Action Bar ───────────────────────────────────────────────────────────────
function ActionBarDemo() {
  const [selected, setSelected] = useState<string[]>(["Q4 report.pdf", "Roadmap.xlsx"]);
  const toggle = (name: string, on: boolean) => setSelected((s) => (on ? [...s, name] : s.filter((n) => n !== name)));
  return (
    <div className="flex w-full max-w-xl flex-col gap-gap-9">
      <Table size="small">
        <TableHeader>
          <TableRow>
            <TableHead className="w-size-14">
              <Checkbox
                size="small"
                aria-label="Select all files"
                checked={selected.length === FILE_ROWS.length ? true : selected.length ? "indeterminate" : false}
                onCheckedChange={(c) => setSelected(c === true ? FILE_ROWS.map((r) => r.name) : [])}
              />
            </TableHead>
            <TableHead>File</TableHead>
            <TableHead className="hidden sm:table-cell">Owner</TableHead>
            <TableHead numeric>Size</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {FILE_ROWS.map((r) => (
            <TableRow key={r.name} selected={selected.includes(r.name)}>
              <TableCell>
                <Checkbox size="small" aria-label={`Select ${r.name}`} checked={selected.includes(r.name)} onCheckedChange={(c) => toggle(r.name, c === true)} />
              </TableCell>
              <TableCell>{r.name}</TableCell>
              <TableCell className="hidden sm:table-cell">{r.owner}</TableCell>
              <TableCell numeric>{r.size}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex min-h-size-16 justify-center">
        <ActionBar
          floating={false}
          count={selected.length}
          countLabel={(n) => `${n} ${n === 1 ? "file" : "files"} selected`}
          onClear={() => setSelected([])}
          moreActions={
            <>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem>Move to…</DropdownMenuItem>
              <DropdownMenuItem className="md:hidden" variant="danger">Delete</DropdownMenuItem>
            </>
          }
        >
          <Button size="small" variant="secondary" appearance="border">
            Export
          </Button>
          <Button className="max-md:hidden" size="small" variant="danger" appearance="border">
            Delete
          </Button>
        </ActionBar>
      </div>
    </div>
  );
}

// ─── Filter Button ────────────────────────────────────────────────────────────
function FilterButtonDemo() {
  const [status, setStatus] = useState<string | null>("Open");
  const [draft, setDraft] = useState(status ?? "Open");
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-gap-5">
      <Popup open={open} onOpenChange={(o) => { setOpen(o); if (o) setDraft(status ?? "Open"); }}>
        <PopupTrigger asChild>
          <FilterButton size="small" label="Status" value={status ?? undefined} onClear={() => setStatus(null)} />
        </PopupTrigger>
        <PopupContent align="start">
          <PopupBody>
            <RadioGroup label="Show items that are" value={draft} onValueChange={setDraft}>
              {["Open", "In review", "Closed"].map((s) => (
                <RadioButton key={s} value={s} label={s} />
              ))}
            </RadioGroup>
          </PopupBody>
          <PopupFooter>
            <Button size="small" variant="secondary" appearance="border" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="small" onClick={() => { setStatus(draft); setOpen(false); }}>
              Apply
            </Button>
          </PopupFooter>
        </PopupContent>
      </Popup>
      <FilterButton size="small" label="Owner" />
      <FilterButton size="small" label="Filters" count={2} />
    </div>
  );
}

// ─── Chart Card ───────────────────────────────────────────────────────────────
const WEEKS = [
  { week: "Week 1", revenue: 9.2, refunds: 0.6 },
  { week: "Week 2", revenue: 11.6, refunds: 0.4 },
  { week: "Week 3", revenue: 10.1, refunds: 0.9 },
  { week: "Week 4", revenue: 14.4, refunds: 0.5 },
];
const MAX = Math.max(...WEEKS.map((w) => w.revenue));

function RevenueChart() {
  return (
    <div className="flex flex-col gap-gap-3" aria-hidden="true">
      <div className="flex h-size-26 items-end gap-gap-7 border-b border-default">
        {WEEKS.map((w) => (
          <div key={w.week} className="flex h-full flex-1 items-end gap-gap-2">
            <div className={`flex-1 rounded-t-control-sm ${chartColorClass("brand")}`} style={{ height: `${(w.revenue / MAX) * 100}%` }} />
            <div className={`flex-1 rounded-t-control-sm ${chartColorClass("orange")}`} style={{ height: `${(w.refunds / MAX) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="flex gap-gap-7">
        {WEEKS.map((w) => (
          <span key={w.week} className="flex-1 text-center type-caption-medium text-secondary">
            {w.week.replace("Week ", "W")}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChartCardDemo() {
  return (
    <ChartCard
      className="w-full max-w-md"
      title="Revenue, last 4 weeks"
      description="Gross sales and refunds, in thousands of pounds."
      value="£45,300"
      change="Up 12% on the 4 weeks before"
      legend={[
        { label: "Revenue", color: "brand", value: "£45.3k" },
        { label: "Refunds", color: "orange", value: "£2.4k" },
      ]}
      footer="Updated 5 minutes ago"
      table={
        <Table size="small">
          <TableHeader>
            <TableRow>
              <TableHead>Week</TableHead>
              <TableHead numeric>Revenue</TableHead>
              <TableHead numeric>Refunds</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {WEEKS.map((w) => (
              <TableRow key={w.week}>
                <TableCell>{w.week}</TableCell>
                <TableCell numeric>£{w.revenue.toFixed(1)}k</TableCell>
                <TableCell numeric>£{w.refunds.toFixed(1)}k</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      }
    >
      <RevenueChart />
    </ChartCard>
  );
}

// ─── Kanban Card ──────────────────────────────────────────────────────────────
const KANBAN_MENU = (
  <>
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Move to…</DropdownMenuItem>
    <DropdownMenuItem variant="danger">Delete</DropdownMenuItem>
  </>
);

function KanbanBoard() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-gap-9 sm:grid-cols-2">
      <section aria-labelledby="kb-doing" className="flex flex-col gap-gap-5 rounded-container-lg bg-surface-section p-gap-5">
        <h4 id="kb-doing" className="m-0 px-gap-3 type-label-strong-small text-primary">In progress · 2</h4>
        <KanbanCard
          titleAs="h5"
          title="Menu redesign for the Lisbon restaurant"
          owner={{ name: "Ryan Gosling" }}
          date="Due 21 Jan 2025"
          details={[{ icon: <Globe />, label: "Lisbon, Portugal" }]}
          description="Incorporate client feedback on the multi-location menu."
          badges={
            <>
              <Badge status="neutral" size="small">Medium</Badge>
              <Tag size="small" color="purple">Required</Tag>
            </>
          }
          comments={12}
          attachments={4}
          onOpen={() => {}}
          menu={KANBAN_MENU}
        />
        <KanbanCard titleAs="h5" title="Write the launch email" owner={{ name: "Ama Owusu" }} badges={<Badge status="notice" size="small">Blocked</Badge>} comments={2} onOpen={() => {}} menu={KANBAN_MENU} />
      </section>
      <section aria-labelledby="kb-review" className="flex flex-col gap-gap-5 rounded-container-lg bg-surface-section p-gap-5">
        <h4 id="kb-review" className="m-0 px-gap-3 type-label-strong-small text-primary">In review · 6</h4>
        <KanbanCardGroup owner={{ name: "Ryan Gosling" }} age="6d" date="21 Jan 2025" moreCount={4} onShowMore={() => {}}>
          <KanbanCard compact titleAs="h5" title="Improve team workflow and reduce bottlenecks" badges={<Badge status="neutral" size="small">Medium</Badge>} comments={3} onOpen={() => {}} menu={KANBAN_MENU} />
          <KanbanCard compact titleAs="h5" title="Enhance client satisfaction" badges={<Tag size="small" color="purple">Required</Tag>} onOpen={() => {}} menu={KANBAN_MENU} />
        </KanbanCardGroup>
      </section>
    </div>
  );
}

// ─── Media Card ───────────────────────────────────────────────────────────────
const CLIP_PREVIEW = (
  <div className="flex size-full items-center justify-center">
    <Thumbnail type="video" size="xlarge" />
  </div>
);

// ─── Select Tile ──────────────────────────────────────────────────────────────
function SelectTileDemo() {
  const [plan, setPlan] = useState("team");
  return (
    <SelectTileGroup className="w-full max-w-3xl" label="Choose a plan" value={plan} onValueChange={setPlan}>
      <SelectTile value="solo" entity={<User />} title="Solo" suffix="£0" description="One person, up to 3 projects." />
      <SelectTile value="team" entity={<Users />} title="Team" suffix="£12 / seat" description="Shared projects, roles and comments." />
      <SelectTile value="business" entity={<Building2 />} title="Business" suffix={<Badge status="info" size="small">Talk to us</Badge>} description="SSO, audit log and a named contact." />
    </SelectTileGroup>
  );
}

// ─── Spreadsheet ──────────────────────────────────────────────────────────────
type Product = {
  name: string;
  sku: string;
  price: number | null;
  stock: number;
  live: boolean;
  status: string;
  tags: string[];
  owner: { name: string };
  card: { brand: string; last4: string };
  [key: string]: unknown;
};

const PRODUCT_COLUMNS: SpreadsheetColumn<Product>[] = [
  { key: "name", header: "Product", width: "large", validate: (v) => (String(v ?? "").trim() ? undefined : "Enter a product name.") },
  { key: "sku", header: "SKU", width: "small", readOnly: true },
  { key: "price", header: "Price (£)", type: "number", width: "small", validate: (v) => (v == null || Number.isNaN(Number(v)) || Number(v) < 0 ? "Enter a price of 0 or more." : undefined) },
  { key: "live", header: "Live", type: "switch", width: "small" },
  {
    key: "status",
    header: "Status",
    type: "status",
    options: [
      { value: "active", label: "Active", status: "positive" },
      { value: "draft", label: "Draft", status: "neutral" },
      { value: "archived", label: "Archived", status: "notice" },
    ],
  },
  { key: "stock", header: "Stock", type: "progress", width: "small" },
  { key: "tags", header: "Tags", type: "tags" },
  { key: "owner", header: "Owner", type: "person" },
  { key: "card", header: "Paid with", type: "payment-method" },
];

const PRODUCTS: Product[] = [
  { name: "Linen shirt", sku: "LS-014", price: 48, stock: 72, live: true, status: "active", tags: ["Summer"], owner: { name: "Ana Ruiz" }, card: { brand: "Visa", last4: "4242" } },
  { name: "Canvas tote", sku: "CT-201", price: 22, stock: 35, live: false, status: "draft", tags: ["Bags"], owner: { name: "Ben Thornton" }, card: { brand: "Amex", last4: "0005" } },
  { name: "Wool scarf", sku: "WS-090", price: 35, stock: 8, live: true, status: "archived", tags: ["Winter"], owner: { name: "Chloé Martin" }, card: { brand: "Mastercard", last4: "4444" } },
];

// Long values, to try how cells cut text off: hover or arrow onto a cut-off cell to see the whole value.
type Order = {
  item: string;
  invoice: string;
  note: string;
  cardKeep: { brand: string; last4: string };
  cardEnd: { brand: string; last4: string };
  [key: string]: unknown;
};

const ORDER_COLUMNS: SpreadsheetColumn<Order>[] = [
  { key: "item", header: "Item", width: "medium" },
  { key: "invoice", header: "Invoice file", width: "medium", truncate: "middle", readOnly: true },
  { key: "cardKeep", header: "Paid with (keeps last 4)", type: "payment-method" },
  { key: "cardEnd", header: "Paid with (cut at end)", type: "payment-method", truncate: "end" },
  { key: "note", header: "Note (wraps)", width: "large", wrap: true },
];

const ORDERS: Order[] = [
  {
    item: "Organic cotton oversized hoodie, charcoal",
    invoice: "invoice-2026-12-0042.pdf",
    note: "Gift wrap requested. Leave with the concierge if nobody answers.",
    cardKeep: { brand: "Mastercard", last4: "4444" },
    cardEnd: { brand: "Mastercard", last4: "4444" },
  },
  {
    item: "Canvas tote",
    invoice: "invoice-2026-12-0043.pdf",
    note: "—",
    cardKeep: { brand: "American Express", last4: "0005" },
    cardEnd: { brand: "American Express", last4: "0005" },
  },
  {
    item: "Merino wool scarf with tassels, forest green",
    invoice: "invoice-2026-12-0044.pdf",
    note: "Customer asked to swap the colour before dispatch.",
    cardKeep: { brand: "Visa", last4: "4242" },
    cardEnd: { brand: "Visa", last4: "4242" },
  },
];

function LongTextDemo() {
  const [rows, setRows] = useState(ORDERS);
  return (
    <Spreadsheet
      className="w-full max-w-4xl"
      aria-label="Orders"
      columns={ORDER_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.invoice}
      onCellChange={(r, key, value) => setRows((all) => all.map((row, i) => (i === r ? { ...row, [key]: value } : row)))}
    />
  );
}

function SpreadsheetDemo({ size }: { size?: "small" | "medium" }) {
  const [rows, setRows] = useState(PRODUCTS);
  return (
    <Spreadsheet
      className="w-full max-w-4xl"
      aria-label="Products"
      size={size}
      columns={PRODUCT_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.sku}
      onCellChange={(r, key, value) => setRows((all) => all.map((row, i) => (i === r ? { ...row, [key]: value } : row)))}
    />
  );
}

// ─── Form: Combo Box, Multi Select, dates ─────────────────────────────────────
function ComboBoxDemo() {
  const [value, setValue] = useState<string | null>("gh");
  return (
    <div className="w-full max-w-sm">
      <ComboBox label="Country" placeholder="Search countries" options={COUNTRIES} value={value} onValueChange={setValue} prefix={<Globe />} helperText="Where the company is registered." />
    </div>
  );
}

function MultiSelectDemo({ display, many }: { display?: "tags" | "count"; many?: boolean }) {
  const [value, setValue] = useState<string[]>(many ? COUNTRIES.slice(0, 6).map((c) => c.value) : ["gh", "ke"]);
  return (
    <div className="w-full max-w-sm">
      <MultiSelect label="Shipping countries" placeholder="Search countries" options={COUNTRIES} value={value} onValueChange={setValue} display={display} helperText="We only show products in these countries." />
    </div>
  );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function MultiSelectEmailDemo() {
  const [value, setValue] = useState<string[]>(["sam@northwind.studio"]);
  return (
    <div className="w-full max-w-sm">
      <MultiSelect
        label="Invite people"
        placeholder="Email address"
        options={[]}
        allowCustomValues
        validateCustomValue={(text) => (EMAIL.test(text) ? undefined : `“${text}” isn't a full email address. Check it has a name, an @ and a domain.`)}
        value={value}
        onValueChange={setValue}
        helperText="Press Enter or type a comma after each address."
      />
    </div>
  );
}

function DatePickerDemo() {
  const [value, setValue] = useState<Date | null>(new Date(2026, 11, 18));
  return (
    <div className="w-full max-w-xs">
      <DatePicker label="Due date" value={value} onValueChange={setValue} helperText="When the invoice must be paid." />
    </div>
  );
}

function DateRangePickerDemo() {
  const [value, setValue] = useState<DateRange | undefined>({ start: new Date(2026, 11, 1), end: new Date(2026, 11, 15) });
  return (
    <div className="w-full max-w-sm">
      <DateRangePicker label="Report period" value={value} onValueChange={setValue} helperText="Sales in this period go in the report." />
    </div>
  );
}

function CalendarDemo() {
  const [value, setValue] = useState<Date | null>(new Date(2026, 11, 18));
  return <Calendar value={value} onValueChange={setValue} helperText="Times are in London time." />;
}

// ─── Command Menu ─────────────────────────────────────────────────────────────
function CommandMenuDemo() {
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-gap-7">
      <CommandMenu>
        <CommandMenuTrigger asChild>
          <Button variant="secondary" appearance="border" prefixIcon={<Search />}>
            Search or jump to… <Shortcut keys={["⌘", "K"]} emphasis="weak" />
          </Button>
        </CommandMenuTrigger>
        <CommandMenuContent
          footer={
            <span className="flex items-center gap-gap-3">
              <Shortcut keys={["↑"]} />
              <Shortcut keys={["↓"]} /> to move, <Shortcut keys={["↵"]} /> to open
            </span>
          }
        >
          <CommandMenuGroup heading="Pages">
            <CommandMenuItem icon={<LayoutGrid />} onSelect={() => setLast("Dashboard")}>Dashboard</CommandMenuItem>
            <CommandMenuItem icon={<Box />} onSelect={() => setLast("Orders")}>Orders</CommandMenuItem>
            <CommandMenuItem icon={<CreditCard />} keywords={["billing"]} onSelect={() => setLast("Payments")}>Payments</CommandMenuItem>
          </CommandMenuGroup>
          <CommandMenuGroup heading="Actions">
            <CommandMenuItem icon={<Plus />} shortcut={["N"]} onSelect={() => setLast("New order")}>New order</CommandMenuItem>
            <CommandMenuItem icon={<UserPlus />} onSelect={() => setLast("Invite people")}>Invite people</CommandMenuItem>
            <CommandMenuItem icon={<Settings />} shortcut={["⌘", ","]} onSelect={() => setLast("Settings")}>Settings</CommandMenuItem>
          </CommandMenuGroup>
          <CommandMenuEmpty />
        </CommandMenuContent>
      </CommandMenu>
      <p className="m-0 type-body-small text-secondary" role="status">
        {last ? `Ran: ${last}` : "Nothing run yet."}
      </p>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
function AppShellDemo() {
  const [page, setPage] = useState("Overview");
  const nav = [
    { label: "Overview", icon: <LayoutGrid /> },
    { label: "Orders", icon: <Box /> },
    { label: "Customers", icon: <User /> },
  ];
  return (
    <div className="w-full max-w-4xl overflow-hidden rounded-container-lg border border-default">
      <AppShell
        className="h-[420px]"
        contentArea="inset"
        width="full"
        sidebar={
          <Sidebar>
            <SidebarHeader logo={<Avatar type="square" size="medium" name="Harbour and Co" alt="" />} title="Harbour & Co." />
            <SidebarContent>
              <div className="flex flex-col gap-gap-2">
                {nav.map((n) => (
                  <SidebarItem key={n.label} label={n.label} icon={n.icon} href="#app-shell" active={page === n.label} onClick={(e: React.MouseEvent) => { e.preventDefault(); setPage(n.label); }} />
                ))}
              </div>
            </SidebarContent>
          </Sidebar>
        }
        header={
          <div className="ml-auto flex items-center gap-gap-5">
            <Tooltip content="Notifications">
              <IconButton size="small" icon={<Bell />} aria-label="Notifications" />
            </Tooltip>
            <Avatar size="xsmall" name="Mira Patel" alt="Mira Patel" />
          </div>
        }
      >
        <Typography as="p" variant="subtitle-medium" tone="strong">
          {page}
        </Typography>
        <Card>
          <CardHeader>
            <div>
              <CardTitle as="p">Recent orders</CardTitle>
              <CardDescription>Sections go straight in as children, 32px apart.</CardDescription>
            </div>
          </CardHeader>
        </Card>
      </AppShell>
    </div>
  );
}

export function MoreExamples() {
  return (
    <>
      {/* ── Actions ──────────────────────────────────────────────────────── */}
      <ComponentSection id="action-bar" eyebrow="Actions" title="Action Bar" description="Actions for the selected items.">
        <SubBlock id="action-bar-table" title="On a table selection">
          <PreviewFrame>
            <ActionBarDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="action-bar-minimal" title="Count and clear only">
          <PreviewFrame>
            <ActionBar floating={false} count={1} onClear={() => {}}>
              <Button size="small" variant="secondary" appearance="border">Archive</Button>
            </ActionBar>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="action-tile" eyebrow="Actions" title="Action Tile" description="A large tile that starts something.">
        <SubBlock id="action-tile-set" title="Starting points">
          <PreviewFrame>
            <div className="grid w-full max-w-2xl grid-cols-1 gap-gap-7 sm:grid-cols-2">
              <ActionTile title="Create project" description="Start from a blank board or a template." entity={<Plus />} />
              <ActionTile title="Import data" description="CSV, Excel or another tool." entity={<Download />} href="#action-tile" />
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="action-tile-styles" title="Border, filled and disabled">
          <PreviewFrame>
            <div className="flex w-full max-w-sm flex-col gap-gap-5">
              <ActionTile title="Invite your team" description="Add people by email." entity={<UserPlus />} />
              <ActionTile appearance="filled" title="Read the guide" description="Ten minutes to your first project." entity={<FileText />} />
              <ActionTile title="Connect a bank" description="Available next month." entity={<CreditCard />} disabled />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="filter-button" eyebrow="Actions" title="Filter Button" description="Opens a filter and shows it's active.">
        <SubBlock id="filter-button-toolbar" title="In a table toolbar">
          <PreviewFrame>
            <FilterButtonDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="filter-button-sizes" title="Sizes and states">
          <PreviewFrame>
            <FilterButton size="small" label="Owner" />
            <FilterButton label="Owner" value="Me" />
            <FilterButton size="large" label="Owner" />
            <FilterButton label="Owner" disabled />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ── Form ─────────────────────────────────────────────────────────── */}
      <ComponentSection id="select-tile" eyebrow="Form" title="Select Tile" description="Pick between options that need explaining.">
        <SubBlock id="select-tile-single" title="Pick one">
          <PreviewFrame>
            <SelectTileDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="select-tile-multiple" title="Pick several">
          <PreviewFrame>
            <SelectTileGroup className="w-full max-w-2xl" type="multiple" columns={2} label="What will you use it for?" defaultValue={["design"]}>
              <SelectTile value="design" title="Design reviews" description="Comment on screens with your team." />
              <SelectTile value="handoff" title="Developer handoff" description="Specs, tokens and code snippets." />
              <SelectTile value="research" title="Research" description="Collect and tag interview notes." />
              <SelectTile value="docs" title="Docs" description="Coming soon." disabled />
            </SelectTileGroup>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="combo-box" eyebrow="Form" title="Combo Box" description="Type to pick from a long list.">
        <SubBlock id="combo-box-default" title="Country">
          <PreviewFrame>
            <ComboBoxDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="combo-box-error" title="Error and disabled">
          <PreviewFrame>
            <div className="flex w-full max-w-sm flex-col gap-gap-9">
              <ComboBox label="Country" options={COUNTRIES} defaultValue={null} error="Choose the country on your passport." />
              <ComboBox label="Country" options={COUNTRIES} defaultValue="gb" disabled />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="multi-select" eyebrow="Form" title="Multi Select" description="Pick several values from a long list.">
        <SubBlock id="multi-select-tags" title="Values as chips">
          <PreviewFrame>
            <MultiSelectDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="multi-select-many" title="Values that don't fit become “+N” — press it to see them all">
          <PreviewFrame>
            <MultiSelectDemo many />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="multi-select-typed" title="Typed values (allowCustomValues), each checked as it's added">
          <PreviewFrame>
            <MultiSelectEmailDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="multi-select-count" title="Values as a count">
          <PreviewFrame>
            <MultiSelectDemo display="count" />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="date-picker" eyebrow="Form" title="Date Picker" description="One date, typed or picked.">
        <SubBlock id="date-picker-default" title="Due date">
          <PreviewFrame>
            <DatePickerDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="date-picker-error" title="Error">
          <PreviewFrame>
            <div className="w-full max-w-xs">
              <DatePicker label="Due date" error="Choose a due date after the invoice date." />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="date-range-picker" eyebrow="Form" title="Date Range Picker" description="A start and end date, with presets.">
        <SubBlock id="date-range-picker-default" title="Report period">
          <PreviewFrame>
            <DateRangePickerDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="date-range-picker-no-presets" title="Without presets">
          <PreviewFrame>
            <div className="w-full max-w-sm">
              <DateRangePicker label="Stay" presets={false} />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="calendar" eyebrow="Form" title="Calendar" description="A month grid for picking a date.">
        <SubBlock id="calendar-default" title="In a box">
          <PreviewFrame>
            <CalendarDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="calendar-plain" title="Without the box, week from Monday">
          <PreviewFrame>
            <Calendar container={false} weekStartsOn={1} locale="en-GB" defaultValue={new Date(2026, 11, 18)} />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="file-upload" eyebrow="Form" title="File Upload" description="Choose or drop files, and see them upload.">
        <SubBlock id="file-upload-button" title="Button with a file list">
          <PreviewFrame>
            <div className="w-full max-w-md">
              <FileUpload label="Receipts" helperText="PDF, PNG or JPG, up to 10 MB each.">
                <FileUploadItem name="document.png" size="1.2 MB" status="uploading" description="2 seconds left" onCancel={() => {}} />
                <FileUploadItem name="Q4 report.pdf" size="840 KB" status="success" onRemove={() => {}} />
                <FileUploadItem name="photo-from-site.png" size="14 MB" status="danger" error="File exceeds size limit" errorDescription="Upload a file of 10 MB or less." onRetry={() => {}} onRemove={() => {}} />
              </FileUpload>
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="file-upload-dropzone" title="Dropzone">
          <PreviewFrame>
            <div className="w-full max-w-md">
              <FileUpload type="dropzone" label="Attachments" helperText="Up to 5 files." />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ── Feedback ─────────────────────────────────────────────────────── */}
      <ComponentSection id="progress-tracker" eyebrow="Feedback" title="Progress Tracker" description="Progress through fixed stages.">
        <SubBlock id="progress-tracker-states" title="In progress, danger and completed">
          <PreviewFrame>
            <div className="flex w-full max-w-sm flex-col gap-gap-11">
              <ProgressTracker label="Invoice INV-1042" stages={["Draft", "In review", "Approved", "Paid"]} current={2} />
              <ProgressTracker label="Invoice INV-1043" stages={["Draft", "In review", "Approved", "Paid"]} current={3} status="danger" />
              <ProgressTracker label="Invoice INV-1044" stages={["Draft", "In review", "Approved", "Paid"]} current={4} status="completed" />
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="progress-tracker-card" title="In a card">
          <PreviewFrame>
            <Card className="w-full max-w-sm">
              <CardHeader>
                <div>
                  <CardTitle as="p">Order 4821</CardTitle>
                  <CardDescription>Dispatched from Accra on 12 Dec.</CardDescription>
                </div>
                <Badge status="info" size="small">Shipped</Badge>
              </CardHeader>
              <CardContent>
                <ProgressTracker label="Order 4821" stages={["Ordered", "Packed", "Shipped", "Out for delivery", "Delivered"]} current={3} />
              </CardContent>
            </Card>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="spinner" eyebrow="Feedback" title="Spinner" description="Something is loading, for an unknown time.">
        <SubBlock id="spinner-sizes" title="Sizes">
          <PreviewFrame>
            <Spinner size="xsmall" />
            <Spinner size="small" />
            <Spinner size="medium" />
            <Spinner size="large" />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="spinner-text" title="With text">
          <PreviewFrame>
            <span className="flex items-center gap-gap-5 type-body-medium text-secondary">
              <Spinner size="small" label="Loading orders" /> Loading orders…
            </span>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="skeleton" eyebrow="Feedback" title="Skeleton" description="The shape of content that is loading.">
        <SubBlock id="skeleton-list" title="A list">
          <PreviewFrame>
            <SkeletonGroup label="Loading people" className="flex w-full max-w-sm flex-col gap-gap-9">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-gap-7">
                  <Skeleton shape="circle" size="medium" />
                  <Skeleton lines={2} className="flex-1" />
                </div>
              ))}
            </SkeletonGroup>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="skeleton-card" title="A card">
          <PreviewFrame>
            <Card className="w-full max-w-xs">
              <CardContent className="flex flex-col gap-gap-5">
                <span className="type-caption-medium text-secondary">Revenue</span>
                <SkeletonGroup label="Loading revenue">
                  <Skeleton shape="rect" className="h-size-14 w-3/4" />
                </SkeletonGroup>
              </CardContent>
            </Card>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="empty-state" eyebrow="Feedback" title="Empty State" description="Nothing here yet, and what to do.">
        <SubBlock id="empty-state-default" title="First use">
          <PreviewFrame>
            <EmptyState size="small" icon={<Box />} title="No orders yet" description="Orders show up here as soon as a customer checks out." action={<Button prefixIcon={<Plus />}>Create order</Button>} />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="empty-state-search" title="No results">
          <PreviewFrame>
            <EmptyState size="small" icon={<Search />} title="No customers match “Harbor”" description="Check the spelling or search by email." action={<Button variant="secondary" appearance="border">Clear search</Button>} />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <ComponentSection id="command-menu" eyebrow="Navigation" title="Command Menu" description="Jump to a page or run an action by typing.">
        <SubBlock id="command-menu-default" title="Open with the button">
          <PreviewFrame>
            <CommandMenuDemo />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ── Data display ─────────────────────────────────────────────────── */}
      <ComponentSection id="spreadsheet" eyebrow="Data display" title="Spreadsheet" description="Edit many values in place.">
        <SubBlock id="spreadsheet-default" title="Products">
          <PreviewFrame>
            <SpreadsheetDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="spreadsheet-small" title="Small rows">
          <PreviewFrame>
            <SpreadsheetDemo size="small" />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="spreadsheet-long-text" title="Long text: one line, cut off, full value in a tooltip">
          <PreviewFrame>
            <LongTextDemo />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="kanban-card" eyebrow="Data display" title="Kanban Card" description="Items on a board column.">
        <SubBlock id="kanban-card-board" title="Single and group">
          <PreviewFrame>
            <KanbanBoard />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="kanban-card-minimal" title="Title and status only">
          <PreviewFrame>
            <div className="w-full max-w-xs">
              <KanbanCard titleAs="h4" title="Renew the SSL certificate" badges={<Badge status="negative" size="small">Overdue</Badge>} date="Due yesterday" onOpen={() => {}} />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="entity" eyebrow="Data display" title="Entity" description="A person or object as a small graphic.">
        <SubBlock id="entity-text" title="With a name and detail">
          <PreviewFrame>
            <div className="flex flex-col gap-gap-9">
              <Entity type="avatar" name="Ben Thornton" status statusLabel="Online" title="Ben Thornton" description="Owner · ben@thorntonhale.com" />
              <Entity type="thumbnail" thumbnailType="pdf" title="Invoice INV-1042.pdf" description="248 KB · added 12 Dec" />
              <Entity type="icon-base" icon={<Building2 />} title="Harbour Coffee Ltd" description="Company · London" />
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="entity-sizes" title="Sizes">
          <PreviewFrame>
            {(["xsmall", "small", "medium", "large"] as const).map((size) => (
              <Entity key={size} type="avatar" size={size} name="Esi Mensah" />
            ))}
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="stat-card" eyebrow="Data display" title="Stat Card" description="A key number and its change.">
        <SubBlock id="stat-card-grid" title="A row of numbers">
          <PreviewFrame>
            <ul className="m-0 grid w-full max-w-4xl list-none grid-cols-1 gap-gap-9 p-0 sm:grid-cols-2 lg:grid-cols-4">
              <li className="flex"><StatCard label="Revenue" value="£48,210" change="12%" trend="up" comparison="vs last month" /></li>
              <li className="flex"><StatCard label="New customers" value="312" change="4%" trend="down" comparison="vs last month" /></li>
              <li className="flex"><StatCard label="Refund rate" value="2.1%" change="0.4 pts" trend="up" goodWhen="down" sentiment="warning" comparison="vs last month" /></li>
              <li className="flex"><StatCard label="Open tickets" value="27" change="0" trend="flat" comparison="vs last month" /></li>
            </ul>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="stat-card-loading" title="Loading">
          <PreviewFrame>
            <div className="flex w-full max-w-xs">
              <StatCard label="Revenue" value="£48,210" loading />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="shortcut" eyebrow="Data display" title="Shortcut" description="The keys of a keyboard shortcut.">
        <SubBlock id="shortcut-variants" title="Strong and weak">
          <PreviewFrame>
            <Shortcut keys={["⌘", "K"]} />
            <Shortcut keys={["⌘", "K"]} emphasis="weak" />
            <Shortcut keys={["⇧", "⌘", "P"]} />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="shortcut-hint" title="In a hint">
          <PreviewFrame>
            <p className="m-0 flex flex-wrap items-center gap-gap-3 type-body-medium text-secondary">
              Press <Shortcut keys={["↑"]} /> <Shortcut keys={["↓"]} /> to move and <Shortcut keys={["↵"]} /> to open.
            </p>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ── Layout ───────────────────────────────────────────────────────── */}
      <ComponentSection id="media-card" eyebrow="Layout" title="Media Card" description="A card led by an image or video.">
        <SubBlock id="media-card-grid" title="A grid of clips">
          <PreviewFrame>
            <ul className="m-0 grid w-full max-w-3xl list-none grid-cols-1 gap-gap-9 p-0 sm:grid-cols-3">
              {[
                { title: "Coastline drone pass", meta: "Clip · 0:42", tags: ["Drone", "4K"] },
                { title: "Market interview", meta: "Clip · 3:10", tags: ["Interview"] },
                { title: "Night traffic", meta: "Clip · 1:05", tags: ["B-roll"] },
              ].map((c, i) => (
                <li key={c.title} className="flex">
                  <MediaCard
                    className="w-full"
                    media={CLIP_PREVIEW}
                    title={c.title}
                    titleAs="h4"
                    meta={c.meta}
                    href="#media-card"
                    overlay={i === 0 ? <Badge status="info" emphasis="high" size="small">New</Badge> : undefined}
                    tags={c.tags.map((t) => <Tag key={t} size="small" color="teal">{t}</Tag>)}
                  />
                </li>
              ))}
            </ul>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="media-card-ratios" title="Ratios, and without the box">
          <PreviewFrame>
            <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-gap-9 sm:grid-cols-3">
              <MediaCard ratio="1:1" media={CLIP_PREVIEW} title="Square, 1:1" titleAs="h4" description="Products and avatars." />
              <MediaCard ratio="21:9" media={CLIP_PREVIEW} title="Cinema, 21:9" titleAs="h4" description="Wide banners." />
              <MediaCard container={false} media={CLIP_PREVIEW} title="No container" titleAs="h4" meta="On a grey background" />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="chart-card" eyebrow="Layout" title="Chart Card" description="One chart with its number, legend and table.">
        <SubBlock id="chart-card-default" title="Revenue">
          <PreviewFrame>
            <ChartCardDemo />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      <ComponentSection id="app-shell" eyebrow="Layout" title="App Shell" description="The frame of an app screen.">
        <SubBlock id="app-shell-inset" title="Inset content area">
          <PreviewFrame>
            <AppShellDemo />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>
    </>
  );
}

