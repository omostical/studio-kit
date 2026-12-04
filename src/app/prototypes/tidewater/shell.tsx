"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Home, Info, LogOut, Menu, Plus, Settings, User, Video } from "@/icons";
import {
  Avatar,
  BreadcrumbItem,
  Breadcrumbs,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  NavigationBar,
  NavigationBarEnd,
  NavigationBarStart,
  NotificationGroupLabel,
  NotificationItem,
  NotificationList,
  Notifications,
  NotificationsContent,
  NotificationsHeader,
  NotificationsToolbar,
  NotificationsTrigger,
  ProgressBar,
  Search,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarItem,
  SidebarSwitcher,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToastProvider,
  Tooltip,
  Typography,
  useSidebar,
  useToast,
} from "@/components";
import { BASE, CLIPS, ME, NOTICES, type Notice, OTHER_PROJECTS, PROJECT, STORAGE, WORKSPACE } from "./data";

const NAV = [
  { href: BASE, label: "Overview", icon: <Home /> },
  { href: `${BASE}/clips`, label: "Clips", icon: <Video /> },
  { href: `${BASE}/team`, label: "Team", icon: <User /> },
  { href: `${BASE}/settings`, label: "Settings", icon: <Settings /> },
];

/** The app frame every Tidewater screen sits in: NavigationBar on top, Sidebar on the left, the page on the right. */
export function TidewaterShell({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider label="Confirmations">
      <Frame>{children}</Frame>
    </ToastProvider>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const current = NAV.find((n) => n.href === pathname) ?? NAV[0];

  return (
    <div className="flex h-screen flex-col bg-canvas">
      <NavigationBar skipToContentId="main" className="border-b-0 bg-canvas">
        <NavigationBarStart>
          <Tooltip content={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}>
            <IconButton
              size="small"
              icon={<Menu />}
              aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
              aria-expanded={sidebarOpen}
              aria-controls="tidewater-sidebar"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            />
          </Tooltip>
          <Avatar type="square" size="medium" name={WORKSPACE.name} alt={WORKSPACE.name} />
          <Breadcrumbs className="hidden sm:flex">
            <BreadcrumbItem asChild>
              <Link href={BASE}>{PROJECT.name}</Link>
            </BreadcrumbItem>
            <BreadcrumbItem>{current.label}</BreadcrumbItem>
          </Breadcrumbs>
        </NavigationBarStart>
        <NavigationBarEnd>
          <Search size="small" label="Search clips and people" placeholder="Search" wrapperClassName="hidden w-size-28 md:flex" />
          <NotificationsMenu />
          <AccountMenu />
        </NavigationBarEnd>
      </NavigationBar>

      <div className="flex min-h-0 flex-1">
        <Sidebar id="tidewater-sidebar" divider={false} className="bg-canvas" expanded={sidebarOpen} onExpandedChange={setSidebarOpen}>
          <ProjectSwitcher />
          <SidebarContent>
            <div className="flex flex-col gap-gap-2">
              {NAV.map((n) => (
                <SidebarItem
                  key={n.href}
                  asChild
                  label={n.label}
                  icon={n.icon}
                  active={n.href === pathname}
                  badge={n.label === "Clips" ? <Typography variant="caption-medium" tone="subtle">{CLIPS.length}</Typography> : undefined}
                >
                  <Link href={n.href} />
                </SidebarItem>
              ))}
            </div>
          </SidebarContent>
          <SidebarFooter>
            <StorageCard />
            <SidebarItem label="Help and shortcuts" icon={<Info />} href="#" />
          </SidebarFooter>
        </Sidebar>

        <main
          id="main"
          tabIndex={-1}
          className="min-w-0 flex-1 overflow-y-auto bg-surface outline-none sm:mb-gap-4 sm:mr-gap-4 sm:rounded-container-lg sm:shadow-default"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

/* ---------- Sidebar parts ---------- */

function ProjectSwitcher() {
  const { show } = useToast();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarSwitcher title={PROJECT.name} description={PROJECT.kind} aria-label={`Switch project, ${PROJECT.name}`} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>{WORKSPACE.name}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={PROJECT.name} onValueChange={(p) => p !== PROJECT.name && show({ status: "info", title: `${p} would open here` })}>
          {[PROJECT.name, ...OTHER_PROJECTS].map((p) => (
            <DropdownMenuRadioItem key={p} value={p}>
              {p}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Plus />} onSelect={() => show({ status: "info", title: "New project would start here" })}>
          New project
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The storage meter only fits the expanded sidebar; the rail leaves it out. */
function StorageCard() {
  const { expanded } = useSidebar();
  const { show } = useToast();
  if (!expanded) return null;
  return (
    <div className="flex flex-col gap-gap-7 rounded-container-md border border-default p-gap-9">
      <ProgressBar
        label="Storage"
        value={Math.round((STORAGE.used / STORAGE.total) * 100)}
        valueText={`${STORAGE.used} of ${STORAGE.total} GB`}
        description="New renders fail when it's full."
      />
      <Button size="small" variant="secondary" appearance="border" onClick={() => show({ status: "info", title: "Storage plans would open here" })}>
        Upgrade storage
      </Button>
    </div>
  );
}

/* ---------- Navigation bar parts ---------- */

function AccountMenu() {
  const { show } = useToast();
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
          <Link href={`${BASE}/settings`}>Project settings</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<LogOut />} onSelect={() => show({ status: "info", title: "You'd be logged out here" })}>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function NotificationsMenu() {
  const [items, setItems] = React.useState(NOTICES);
  const unread = items.filter((n) => n.unread).length;
  const markRead = (id: string) => setItems((all) => all.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  const renderList = (list: Notice[]) => {
    if (list.length === 0) {
      return (
        <Typography as="p" variant="body-medium" tone="subtle" className="px-gap-9 py-gap-12 text-center">
          No mentions yet. When someone writes @you in a comment, it shows up here.
        </Typography>
      );
    }
    return (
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
                  href={`${BASE}/clips`}
                  onSelect={() => markRead(n.id)}
                  avatar={<Avatar size="small" name={n.actor} type={n.kind === "render" ? "square" : "rounded"} alt="" />}
                  title={
                    n.kind === "render" ? (
                      <>
                        <strong>{n.clip}</strong> {n.text}
                      </>
                    ) : (
                      <>
                        <strong>{n.actor}</strong> {n.text} {n.clip}
                      </>
                    )
                  }
                  content={n.content}
                  time={n.time}
                />
              ))}
            </React.Fragment>
          );
        })}
      </NotificationList>
    );
  };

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
              <TabsTrigger value="mentions">Mentions</TabsTrigger>
            </TabsList>
          </NotificationsToolbar>
          <TabsContent value="all" className="min-h-0 overflow-y-auto">
            {renderList(items)}
          </TabsContent>
          <TabsContent value="mentions" className="min-h-0 overflow-y-auto">
            {renderList(items.filter((n) => n.kind === "mention"))}
          </TabsContent>
        </Tabs>
      </NotificationsContent>
    </Notifications>
  );
}

/* ---------- Page frame ---------- */

/** The content column of every Tidewater screen: one h1, an optional description and actions, then the sections. */
export function Page({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
      <header className="flex flex-col gap-gap-11 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-gap-5">
          <Typography as="h1" variant="title-small" tone="strong">
            {title}
          </Typography>
          {description && (
            <Typography variant="body-large" tone="subtle">
              {description}
            </Typography>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-gap-5">{actions}</div>}
      </header>
      {children}
    </div>
  );
}
