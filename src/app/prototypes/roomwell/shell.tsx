"use client";

/**
 * Roomwell app shell, modelled on Tidewater's PanelFrame (.agents/rules/screens.md "App shell"): grey page,
 * full-height Sidebar with a SidebarHeader, a white panel that scrolls inside itself and holds the header.
 * Content width for this project: 896px (max-w-4xl), padding outside the cap.
 *
 * The shell also owns the agent's proposals, so the Inbox count in the sidebar follows approvals made on any screen.
 */

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Building2, Inbox, Info, LogOut, Menu, Settings, Sparkle, User, Wrench } from "@/icons";
import {
  Avatar,
  BreadcrumbItem,
  Breadcrumbs,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  NotificationGroupLabel,
  NotificationItem,
  NotificationList,
  Notifications,
  NotificationsContent,
  NotificationsHeader,
  NotificationsToolbar,
  NotificationsTrigger,
  Search,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SystemAlert,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToastProvider,
  Tooltip,
  Typography,
  useSidebar,
} from "@/components";
import { AGENT, BASE, ME, NOTICES, type Notice, PROPOSALS, type Proposal, TICKETS, WORKSPACE } from "./data";

/* ---------- Shared state: the agent's proposals ---------- */

interface InboxValue {
  proposals: Proposal[];
  setProposals: React.Dispatch<React.SetStateAction<Proposal[]>>;
}
const InboxContext = React.createContext<InboxValue | null>(null);
export function useInbox() {
  const v = React.useContext(InboxContext);
  if (!v) throw new Error("useInbox must be used inside RoomwellShell");
  return v;
}

export function RoomwellShell({ children }: { children: React.ReactNode }) {
  const [proposals, setProposals] = React.useState(PROPOSALS);
  const value = React.useMemo(() => ({ proposals, setProposals }), [proposals]);
  return (
    <ToastProvider label="Confirmations">
      <InboxContext.Provider value={value}>
        <PanelFrame>{children}</PanelFrame>
      </InboxContext.Provider>
    </ToastProvider>
  );
}

/* ---------- Frame ---------- */

function PanelFrame({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true);
  const [licenceAlert, setLicenceAlert] = React.useState(true);
  const router = useRouter();
  return (
    // The SystemAlert is about the whole account, so it spans the window above sidebar and panel.
    <div className="flex h-screen flex-col bg-canvas">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-gap-5 focus:top-gap-5 focus:z-50 focus:rounded-control-lg focus:bg-surface focus:px-gap-7 focus:py-gap-5 focus:shadow-focus-base"
      >
        Skip to content
      </a>
      {licenceAlert && (
        <SystemAlert
          status="warning"
          emphasis="low"
          message="The HMO licence for 14 Ashgrove Road expires in 45 days. Leeds City Council asks for renewals 3 months ahead."
          actionLabel="Start renewal"
          onAction={() => router.push(`${BASE}/houses/ashgrove?tab=compliance`)}
          dismissible
          dismissLabel="Dismiss licence reminder"
          onDismiss={() => setLicenceAlert(false)}
        />
      )}
      <div className="flex min-h-0 flex-1">
        <div className={open ? "h-full shrink-0 max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50" : "h-full shrink-0 max-md:hidden"}>
          <RoomwellSidebar open={open} setOpen={setOpen} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col md:pb-gap-5 md:pr-gap-5 md:pt-gap-5">
          <main
            id="main"
            tabIndex={-1}
            className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-surface outline-none md:rounded-container-xl md:border md:border-default"
          >
            <header className="sticky top-0 z-30 flex items-center gap-gap-5 bg-surface px-gap-9 py-gap-5 sm:px-gap-13 md:static md:pt-gap-7">
              <Tooltip content="Open sidebar">
                <IconButton
                  size="small"
                  icon={<Menu />}
                  aria-label="Open sidebar"
                  aria-controls="roomwell-sidebar"
                  className="md:hidden"
                  onClick={() => setOpen(true)}
                />
              </Tooltip>
              <div className="ml-auto flex items-center gap-gap-5">
                <Search size="small" label="Search houses, rooms and tenants" placeholder="Search" wrapperClassName="hidden w-size-28 md:flex" />
                <NotificationsMenu />
                <AccountMenu />
              </div>
            </header>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

const NAV = [
  { href: BASE, label: "Agent inbox", icon: <Inbox /> },
  { href: `${BASE}/houses`, label: "Houses and rooms", icon: <Building2 /> },
  { href: `${BASE}/maintenance`, label: "Maintenance", icon: <Wrench /> },
  { href: `${BASE}/settings`, label: "Agent settings", icon: <Sparkle /> },
];

function RoomwellSidebar({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const pathname = usePathname();
  const { proposals } = useInbox();
  const waiting = proposals.filter((p) => p.state === "Waiting").length;
  const openTickets = TICKETS.filter((t) => t.stage !== "Closed" && t.stage !== "Fixed").length;
  const count = (label: string) =>
    label === "Agent inbox" ? waiting : label === "Maintenance" ? openTickets : undefined;
  return (
    <Sidebar id="roomwell-sidebar" divider={false} className="bg-canvas" expanded={open} onExpandedChange={setOpen}>
      <SidebarHeader
        logo={<Avatar type="square" size="medium" name={WORKSPACE.name} alt="" />}
        title={WORKSPACE.name}
        description={WORKSPACE.description}
      />
      <SidebarContent>
        <div className="flex flex-col gap-gap-2">
          {NAV.map((n) => {
            const c = count(n.label);
            const active = n.href === BASE ? pathname === BASE : pathname.startsWith(n.href);
            return (
              <SidebarItem
                key={n.href}
                asChild
                label={n.label}
                icon={n.icon}
                active={active}
                badge={
                  c ? (
                    <Typography variant="caption-medium" tone="subtle">
                      {c}
                    </Typography>
                  ) : undefined
                }
              >
                <Link href={n.href} />
              </SidebarItem>
            );
          })}
        </div>
      </SidebarContent>
      <SidebarFooter>
        <AgentStatus />
        <SidebarItem label="Help and shortcuts" icon={<Info />} href="#" />
      </SidebarFooter>
    </Sidebar>
  );
}

/** What the agent is doing right now. Only fits the expanded sidebar. */
function AgentStatus() {
  const { expanded } = useSidebar();
  if (!expanded) return null;
  return (
    // stand-in: Entity
    <div className="flex items-center gap-gap-5 rounded-container-md border border-default p-gap-7">
      <Avatar variant="orb" size="small" name={AGENT.name} alt="" />
      <div className="flex min-w-0 flex-col">
        <Typography variant="label-strong-small" tone="strong">
          {AGENT.name}
        </Typography>
        <Typography variant="caption-medium" tone="subtle">
          Working · checked 8 houses at 08:00
        </Typography>
      </div>
    </div>
  );
}

function AccountMenu() {
  return (
    <DropdownMenu>
      <Tooltip content="Account">
        <DropdownMenuTrigger asChild>
          <IconButton size="small" icon={<Avatar size="xsmall" name={ME.name} alt="" />} aria-label={`Account menu, ${ME.name}`} />
        </DropdownMenuTrigger>
      </Tooltip>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          {ME.name} · {ME.role}
        </DropdownMenuLabel>
        <DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>
        <DropdownMenuItem icon={<Settings />} asChild>
          <Link href={`${BASE}/settings`}>Agent settings</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<LogOut />}>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function NotificationsMenu() {
  const [items, setItems] = React.useState(NOTICES);
  const unread = items.filter((n) => n.unread).length;
  const markRead = (id: string) => setItems((all) => all.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  const renderList = (list: Notice[]) =>
    list.length === 0 ? (
      <Typography as="p" variant="body-medium" tone="subtle" className="px-gap-9 py-gap-12 text-center">
        Nothing needs you right now. The agent will ask here when it does.
      </Typography>
    ) : (
      <NotificationList>
        {(["Today", "Earlier"] as const).map((group) => {
          const inGroup = list.filter((n) => n.group === group);
          if (inGroup.length === 0) return null;
          return (
            <React.Fragment key={group}>
              <NotificationGroupLabel>{group}</NotificationGroupLabel>
              {inGroup.map((n) => (
                <NotificationItem
                  key={n.id}
                  unread={n.unread}
                  href={n.href}
                  onSelect={() => markRead(n.id)}
                  avatar={
                    n.from === "agent" ? (
                      <Avatar variant="orb" size="small" name={AGENT.name} alt="" />
                    ) : (
                      <Avatar size="small" name={n.from} alt="" />
                    )
                  }
                  title={
                    n.from === "agent" ? (
                      <>
                        <strong>{AGENT.short}:</strong> {n.title}
                      </>
                    ) : (
                      <>
                        <strong>{n.from}</strong> {n.title}
                      </>
                    )
                  }
                  content={n.detail}
                  time={n.time}
                />
              ))}
            </React.Fragment>
          );
        })}
      </NotificationList>
    );

  return (
    <Notifications>
      <Tooltip content="Notifications">
        <NotificationsTrigger asChild>
          <IconButton size="small" icon={<Bell />} aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"} />
        </NotificationsTrigger>
      </Tooltip>
      <NotificationsContent align="end">
        <Tabs size="small" defaultValue="all" className="gap-gap-0">
          <NotificationsHeader
            action={
              <Button
                size="small"
                variant="secondary"
                appearance="ghost"
                disabled={unread === 0}
                onClick={() => setItems((all) => all.map((n) => ({ ...n, unread: false })))}
              >
                Mark all as read
              </Button>
            }
          />
          <NotificationsToolbar>
            <TabsList divider={false}>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="you">Needs you</TabsTrigger>
            </TabsList>
          </NotificationsToolbar>
          <TabsContent value="all" className="min-h-0 overflow-y-auto">
            {renderList(items)}
          </TabsContent>
          <TabsContent value="you" className="min-h-0 overflow-y-auto">
            {renderList(items.filter((n) => n.needsYou))}
          </TabsContent>
        </Tabs>
      </NotificationsContent>
    </Notifications>
  );
}

/* ---------- Page frame ---------- */

export interface Crumb {
  label: string;
  href?: string;
}

/** The content column of every Roomwell screen: breadcrumbs (below the top level), one h1, description, actions. */
export function Page({
  title,
  description,
  actions,
  crumbs,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Parent pages, root first; the current page is added last. */
  crumbs?: Crumb[];
  children: React.ReactNode;
}) {
  return (
    <div className="w-full px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-gap-14">
        <header className="flex flex-col gap-gap-9 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 flex-col gap-gap-3">
            {crumbs && crumbs.length > 0 && (
              <Breadcrumbs className="mb-gap-5">
                {crumbs.map((c) => (
                  <BreadcrumbItem key={c.label} asChild>
                    <Link href={c.href ?? BASE}>{c.label}</Link>
                  </BreadcrumbItem>
                ))}
                <BreadcrumbItem>{title}</BreadcrumbItem>
              </Breadcrumbs>
            )}
            <Typography as="h1" variant="subtitle-medium" tone="strong">
              {title}
            </Typography>
            {description && (
              <Typography variant="body-medium" tone="subtle">
                {description}
              </Typography>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-gap-5">{actions}</div>}
        </header>
        {children}
      </div>
    </div>
  );
}
