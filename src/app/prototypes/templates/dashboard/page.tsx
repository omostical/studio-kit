"use client";

/**
 * Template: dashboard. Copy this folder to src/app/prototypes/<slug>/, add the screen to ../../catalog.ts, then
 * replace the data. Shows: the app shell (full-height Sidebar, white panel with the header inside it; a drawer on phones), key
 * numbers, a recent-activity table, progress towards goals, and the loading (Skeleton), empty (EmptyState) and error
 * states (use the "Preview state" select to see them).
 */

import * as React from "react";
import { contentArea, type ContentAreaStyle } from "@/app/prototypes/contentArea";
import {
  BarChart3,
  Bell,
  Box,
  CreditCard,
  Download,
  Info,
  LayoutGrid,
  LogOut,
  Menu,
  Settings,
  User,
} from "@omostical/studio-kit/icons";
import {
  Alert,
  Avatar,
  Badge,
  type BadgeStatus,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  ProgressBar,
  Search,
  Select,
  SelectItem,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  EmptyState,
  Skeleton,
  SkeletonGroup,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  Typography,
} from "@omostical/studio-kit";

/* ---------- Data ---------- */

const metrics = [
  {
    label: "Revenue",
    value: "£48,210",
    change: "+12%",
    trend: "positive" as BadgeStatus,
  },
  {
    label: "New customers",
    value: "312",
    change: "+4%",
    trend: "positive" as BadgeStatus,
  },
  {
    label: "Refund rate",
    value: "2.1%",
    change: "+0.4 pts",
    trend: "notice" as BadgeStatus,
  },
  {
    label: "Open tickets",
    value: "27",
    change: "−9",
    trend: "positive" as BadgeStatus,
  },
];

const orders = [
  {
    id: "SO-4821",
    customer: "Harbour Coffee Ltd",
    date: "29 Nov",
    total: "£1,240.00",
    status: "Paid",
  },
  {
    id: "SO-4820",
    customer: "Mira Patel",
    date: "29 Nov",
    total: "£86.50",
    status: "Paid",
  },
  {
    id: "SO-4819",
    customer: "Northwind Studio",
    date: "28 Nov",
    total: "£3,980.00",
    status: "Pending",
  },
  {
    id: "SO-4818",
    customer: "Leo Hartmann",
    date: "28 Nov",
    total: "£42.00",
    status: "Refunded",
  },
  {
    id: "SO-4817",
    customer: "Bluebell Florists",
    date: "27 Nov",
    total: "£512.75",
    status: "Failed",
  },
];

const orderStatus: Record<string, BadgeStatus> = {
  Paid: "positive",
  Pending: "notice",
  Refunded: "neutral",
  Failed: "negative",
};

const goals = [
  { label: "Quarterly revenue", value: 72, valueText: "£144k of £200k" },
  { label: "Customer onboarding", value: 45, valueText: "90 of 200 accounts" },
  { label: "Support replies within a day", value: 91, valueText: "91%" },
];

type ViewState = "ready" | "loading" | "empty" | "error";

/* ---------- Page ---------- */

export default function DashboardTemplate() {
  const [range, setRange] = React.useState("30d");
  const [state, setState] = React.useState<ViewState>("ready");
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  // Content area for this project (ask the designer: .agents/rules/screens.md, "Content area"): "inset" (rounded
  // white panel on the grey canvas) or "flat" (straight edges, edge to edge). The "Content area" select previews both.
  const [contentStyle, setContentStyle] = React.useState<ContentAreaStyle>("inset");
  const content = contentArea(contentStyle);

  return (
    // App shell (.agents/rules/screens.md): full-height sidebar, the page on the right, scrolling inside itself.
    // Content width for this project: 896px (max-w-4xl).
    <div className={`flex h-screen ${content.frame}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-gap-5 focus:top-gap-5 focus:z-50 focus:rounded-control-lg focus:bg-surface focus:px-gap-7 focus:py-gap-5 focus:shadow-focus-base"
      >
        Skip to content
      </a>
      <div
        className={
          sidebarOpen
            ? "h-full shrink-0 max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50"
            : "h-full shrink-0 max-md:hidden"
        }
      >
        <Sidebar
          id="app-sidebar"
          divider={content.sidebarDivider}
          className={content.sidebar}
          expanded={sidebarOpen}
          onExpandedChange={setSidebarOpen}
        >
          <SidebarHeader
            logo={
              <Avatar
                type="square"
                size="medium"
                name="Harbour and Co"
                alt=""
              />
            }
            title="Harbour & Co."
          />
          <SidebarContent>
            <div className="flex flex-col gap-gap-2">
              <SidebarItem
                label="Overview"
                icon={<LayoutGrid />}
                href="#"
                active
              />
              <SidebarItem label="Orders" icon={<Box />} href="#" />
              <SidebarItem label="Customers" icon={<User />} href="#" />
              <SidebarItem label="Payments" icon={<CreditCard />} href="#" />
            </div>
            <SidebarGroup label="Reports">
              <SidebarItem label="Sales" icon={<BarChart3 />} href="#" />
              <SidebarItem label="Support" icon={<Info />} href="#" />
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarItem label="Settings" icon={<Settings />} href="#" />
          </SidebarFooter>
        </Sidebar>
      </div>

      <div className={`flex min-w-0 flex-1 flex-col ${content.wrapper}`}>
        <main
          id="main"
          tabIndex={-1}
          className={`flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-surface outline-none ${content.main}`}
        >
          <header className="sticky top-0 z-30 flex items-center gap-gap-5 bg-surface px-gap-9 py-gap-5 sm:px-gap-13 md:static md:pt-gap-7">
            <Tooltip content="Open sidebar">
              <IconButton
                size="small"
                icon={<Menu />}
                aria-label="Open sidebar"
                aria-controls="app-sidebar"
                className="md:hidden"
                onClick={() => setSidebarOpen(true)}
              />
            </Tooltip>
            <div className="ml-auto flex items-center gap-gap-5">
              <Search
                size="small"
                label="Search orders and customers"
                placeholder="Search"
                wrapperClassName="hidden w-size-28 md:flex"
              />
              <Tooltip content="Notifications">
                <IconButton
                  size="small"
                  icon={<Bell />}
                  aria-label="Notifications, 2 unread"
                />
              </Tooltip>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <IconButton
                    size="small"
                    icon={<Avatar size="xsmall" name="Mira Patel" alt="" />}
                    aria-label="Account menu, Mira Patel"
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Mira Patel · Owner</DropdownMenuLabel>
                  <DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>
                  <DropdownMenuItem icon={<Settings />}>
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem icon={<LogOut />}>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <div className="px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16">
            <div className="mx-auto flex max-w-4xl flex-col gap-gap-14">
              <header className="flex flex-col gap-gap-9 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <Typography as="h1" variant="subtitle-medium" tone="strong">
                    Overview
                  </Typography>
                  <Typography
                    variant="body-medium"
                    tone="subtle"
                    className="mt-gap-3"
                  >
                    Sales and support for Harbour &amp; Co., updated 5 minutes
                    ago.
                  </Typography>
                </div>
                <div className="flex flex-wrap items-end gap-gap-5">
                  <Select
                    label="Date range"
                    value={range}
                    onValueChange={setRange}
                    wrapperClassName="w-size-28"
                  >
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                  </Select>
                  <Select
                    label="Preview state"
                    value={state}
                    onValueChange={(v) => setState(v as ViewState)}
                    wrapperClassName="w-size-28"
                  >
                    <SelectItem value="ready">Data</SelectItem>
                    <SelectItem value="loading">Loading</SelectItem>
                    <SelectItem value="empty">Empty</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                  </Select>
                  <Select
                    label="Content area"
                    value={contentStyle}
                    onValueChange={(v) => setContentStyle(v as ContentAreaStyle)}
                    wrapperClassName="w-size-28"
                  >
                    <SelectItem value="inset">Rounded (inset)</SelectItem>
                    <SelectItem value="flat">Flat</SelectItem>
                  </Select>
                  <Button prefixIcon={<Download />}>Export report</Button>
                </div>
              </header>

              {state === "error" ? (
                <Alert
                  status="error"
                  position="vertical"
                  titleAs="h2"
                  title="We couldn't load your numbers"
                  description="The reporting service didn't respond. Your data is safe — try again in a moment."
                  actionLabel="Try again"
                  onAction={() => setState("ready")}
                />
              ) : (
                <>
                  <section aria-labelledby="key-numbers">
                    <Typography
                      as="h2"
                      id="key-numbers"
                      variant="subtitle-large"
                      className="sr-only"
                    >
                      Key numbers
                    </Typography>
                    <ul className="m-0 grid list-none grid-cols-2 gap-gap-9 p-0 lg:grid-cols-4 lg:gap-gap-12">
                      {metrics.map((m) => (
                        <li key={m.label} className="flex">
                          <Card className="w-full">
                            <CardContent className="flex flex-col gap-gap-5">
                              <Typography
                                variant="caption-medium"
                                tone="subtle"
                              >
                                {m.label}
                              </Typography>
                              {state === "loading" ? (
                                <SkeletonGroup label={`Loading ${m.label}`}>
                                  <Skeleton shape="rect" className="h-size-14 w-3/4" />
                                </SkeletonGroup>
                              ) : (
                                <Typography as="p" variant="subtitle-small">
                                  {m.value}
                                </Typography>
                              )}
                              {state !== "loading" && (
                                <div className="flex flex-wrap items-center gap-gap-3">
                                  <Badge status={m.trend} size="small">
                                    {m.change}
                                  </Badge>
                                  <Typography
                                    variant="caption-medium"
                                    tone="subtle"
                                  >
                                    vs last month
                                  </Typography>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <div className="grid gap-gap-9 lg:grid-cols-3 lg:gap-gap-12">
                    <Card className="min-w-0 lg:col-span-2">
                      <CardHeader>
                        <div>
                          <CardTitle>Recent orders</CardTitle>
                          <CardDescription>
                            The last five orders across all channels.
                          </CardDescription>
                        </div>
                      </CardHeader>
                      {state === "loading" ? (
                        <CardContent>
                          <SkeletonGroup
                            label="Loading orders"
                            className="flex flex-col gap-gap-9"
                          >
                            {orders.map((o) => (
                              <div key={o.id} className="flex items-center gap-gap-9">
                                <Skeleton lines={2} className="w-1/2" />
                                <Skeleton shape="rect" className="ml-auto h-size-11 w-size-18" />
                              </div>
                            ))}
                          </SkeletonGroup>
                        </CardContent>
                      ) : state === "empty" ? (
                        <EmptyState
                          titleAs="h3"
                          icon={<Box />}
                          title="No orders yet"
                          description="Orders show up here as soon as a customer checks out."
                          action={
                            <Button variant="secondary" appearance="border">
                              Share your shop link
                            </Button>
                          }
                        />
                      ) : (
                        <Table className="table-fixed">
                          <TableHeader>
                            <TableRow>
                              <TableHead>Customer</TableHead>
                              <TableHead className="hidden w-size-24 sm:table-cell">
                                Date
                              </TableHead>
                              <TableHead className="hidden w-size-25 sm:table-cell">
                                Status
                              </TableHead>
                              <TableHead numeric className="w-size-25">
                                Total
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {orders.map((o) => (
                              <TableRow key={o.id}>
                                <TableCell
                                  description={
                                    <>
                                      {o.id}
                                      <span className="sm:hidden">
                                        {" "}
                                        · {o.status}
                                      </span>
                                    </>
                                  }
                                >
                                  <span className="block truncate">
                                    {o.customer}
                                  </span>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                  {o.date}
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                  <Badge status={orderStatus[o.status]}>
                                    {o.status}
                                  </Badge>
                                </TableCell>
                                <TableCell numeric>{o.total}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </Card>

                    <Card>
                      <CardHeader>
                        <div>
                          <CardTitle>Goals</CardTitle>
                          <CardDescription>
                            This quarter, to 31 December.
                          </CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-gap-11">
                        {state === "loading" ? (
                          <SkeletonGroup
                            label="Loading goals"
                            className="flex flex-col gap-gap-11"
                          >
                            {goals.map((g) => (
                              <div key={g.label} className="flex flex-col gap-gap-5">
                                <Skeleton className="w-2/3" />
                                <Skeleton shape="rect" className="h-size-3 w-full" />
                              </div>
                            ))}
                          </SkeletonGroup>
                        ) : (
                          goals.map((g) => (
                            <ProgressBar
                              key={g.label}
                              label={g.label}
                              value={g.value}
                              valueText={g.valueText}
                            />
                          ))
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
