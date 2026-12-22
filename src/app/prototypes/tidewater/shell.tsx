"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Home,
  Info,
  LogOut,
  Menu,
  Moon,
  Plus,
  Settings,
  Sun,
  User,
  Video,
  X,
} from "@omostical/studio-kit/icons";
import {
  AppShell,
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
  SidebarHeader,
  SidebarItem,
  type SidebarProps,
  SegmentedControl,
  SegmentedControlItem,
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
} from "@omostical/studio-kit";
import { CopyDecisions } from "./lab-copy";
import {
  BASE,
  CLIPS,
  ME,
  NOTICES,
  type Notice,
  OTHER_PROJECTS,
  PROJECT,
  STORAGE,
  WORKSPACE,
} from "./data";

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

/* ---------- Layout lab: how the page, sidebar and content panel sit (being explored at /layout-lab) ---------- */

export interface ShellLayout {
  /** `panel`: affectUI — sidebar full height, the white panel runs to the top and holds the header. `topbar`: before — a bar across the top, the panel below it. */
  shell: "panel" | "topbar";
  /** Gap between the grey page and the white panel: 4, 8 or 12px. */
  inset: "4" | "8" | "12";
  /** Panel corners: container-lg 12px or container-xl 16px. */
  radius: "lg" | "xl";
  /** Panel edge: Shadow/default (hairline ring and soft drop) or a border/default line. */
  edge: "shadow" | "border";
  /** `page`: the page scrolls and the panel grows (affectUI). `panel`: the panel scrolls inside the window. */
  scroll: "page" | "panel";
  /** Below 768px: `drawer` hides the sidebar behind a menu button (affectUI); `rail` keeps a 52px icon rail. */
  mobile: "drawer" | "rail";
  /** Widest the content column gets, centred in the panel: 1024px (max-w-5xl), 896px (max-w-4xl, affectUI 894) or 768px (max-w-3xl). */
  width: "5xl" | "4xl" | "3xl";
  /** Panel padding left and right from 640px up: 24px (gap-12), 28px (gap-13, affectUI) or 32px (gap-14). Phones keep 16px. */
  gutter: "24" | "28" | "32";
}

/** Tidewater's decided layout (the app-shell rule in .agents/rules/screens.md). Content width: 896px. */
export const DEFAULT_LAYOUT: ShellLayout = {
  shell: "panel",
  inset: "8",
  radius: "xl",
  edge: "border",
  scroll: "panel",
  mobile: "drawer",
  width: "4xl",
  gutter: "28",
};

const WIDTH = {
  "5xl": "max-w-5xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
} as const;
const GUTTER = {
  "24": "sm:px-gap-12",
  "28": "sm:px-gap-13",
  "32": "sm:px-gap-14",
} as const;

const LayoutContext = React.createContext<{
  layout: ShellLayout;
  setLayout: (p: Partial<ShellLayout>) => void;
  lab: boolean;
  setLab: (on: boolean) => void;
}>({
  layout: DEFAULT_LAYOUT,
  setLayout: () => {},
  lab: false,
  setLab: () => {},
});
export const useShellLayout = () => React.useContext(LayoutContext);

const INSET_TOP = {
  "4": "md:pt-gap-3 md:pr-gap-3",
  "8": "md:pt-gap-5 md:pr-gap-5",
  "12": "md:pt-gap-7 md:pr-gap-7",
} as const;
const INSET_BOTTOM = {
  "4": "md:pb-gap-3",
  "8": "md:pb-gap-5",
  "12": "md:pb-gap-7",
} as const;
const RADIUS = {
  lg: "md:rounded-container-lg",
  xl: "md:rounded-container-xl",
} as const;
const EDGE = {
  shadow: "md:shadow-default",
  border: "md:border md:border-default",
} as const;

function Frame({ children }: { children: React.ReactNode }) {
  const [layout, setLayoutState] = React.useState<ShellLayout>(DEFAULT_LAYOUT);
  const [lab, setLab] = React.useState(false);
  const setLayout = React.useCallback(
    (p: Partial<ShellLayout>) => setLayoutState((prev) => ({ ...prev, ...p })),
    [],
  );
  const value = React.useMemo(
    () => ({ layout, setLayout, lab, setLab }),
    [layout, setLayout, lab],
  );
  return (
    <LayoutContext.Provider value={value}>
      {!lab ? (
        // The decided layout is AppShell's own: inset content area, 896px column, drawer on phones.
        <AppShell
          contentArea="inset"
          width="4xl"
          sidebar={<TidewaterSidebar header />}
          header={<HeaderTools />}
        >
          {children}
        </AppShell>
      ) : layout.shell === "panel" ? (
        <PanelFrame layout={layout}>{children}</PanelFrame>
      ) : (
        <TopbarFrame>{children}</TopbarFrame>
      )}
      {lab && <LayoutLabPanel />}
    </LayoutContext.Provider>
  );
}

function TidewaterSidebar({
  header,
  ...props
}: Omit<SidebarProps, "children"> & { header?: boolean }) {
  const pathname = usePathname();
  return (
    <Sidebar
      id="tidewater-sidebar"
      divider={false}
      className="bg-canvas"
      {...props}
    >
      {header && (
        <SidebarHeader
          logo={
            <Avatar type="square" size="medium" name={WORKSPACE.name} alt="" />
          }
          title={WORKSPACE.name}
        />
      )}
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
              badge={
                n.label === "Clips" ? (
                  <Typography variant="caption-medium" tone="subtle">
                    {CLIPS.length}
                  </Typography>
                ) : undefined
              }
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
  );
}

/** Search, notifications and account, at the right of the header row. */
function HeaderTools() {
  return (
    <div className="ml-auto flex items-center gap-gap-5">
      <Search
        size="small"
        label="Search clips and people"
        placeholder="Search"
        wrapperClassName="hidden w-size-28 md:flex"
      />
      <NotificationsMenu />
      <AccountMenu />
    </div>
  );
}

/** Layout lab only (hand-built to try other shells). affectUI layout: grey page, full-height sidebar, a white panel that runs to the top and holds the header. */
function PanelFrame({
  layout,
  children,
}: {
  layout: ShellLayout;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(true);
  const pageScroll = layout.scroll === "page";
  const drawer = layout.mobile === "drawer";
  return (
    <div
      className={
        pageScroll ? "flex min-h-screen bg-canvas" : "flex h-screen bg-canvas"
      }
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-gap-5 focus:top-gap-5 focus:z-50 focus:rounded-control-lg focus:bg-surface focus:px-gap-7 focus:py-gap-5 focus:shadow-focus-base"
      >
        Skip to content
      </a>
      <div
        className={[
          pageScroll ? "sticky top-0 h-screen shrink-0" : "h-full shrink-0",
          drawer &&
            (open
              ? "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50"
              : "max-md:hidden"),
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <TidewaterSidebar expanded={open} onExpandedChange={setOpen} header />
      </div>
      <div
        className={[
          "flex min-w-0 flex-1 flex-col",
          INSET_TOP[layout.inset],
          pageScroll ? "" : INSET_BOTTOM[layout.inset],
        ].join(" ")}
      >
        <main
          id="main"
          tabIndex={-1}
          className={[
            "flex min-w-0 flex-1 flex-col bg-surface outline-none",
            pageScroll ? "overflow-clip" : "min-h-0 overflow-y-auto",
            RADIUS[layout.radius],
            EDGE[layout.edge],
          ].join(" ")}
        >
          <header
            className={[
              "sticky top-0 z-30 flex items-center gap-gap-5 bg-surface px-gap-9 py-gap-5 md:static md:pt-gap-7",
              GUTTER[layout.gutter],
            ].join(" ")}
          >
            {drawer && (
              <Tooltip content="Open sidebar">
                <IconButton
                  size="small"
                  icon={<Menu />}
                  aria-label="Open sidebar"
                  aria-controls="tidewater-sidebar"
                  className="md:hidden"
                  onClick={() => setOpen(true)}
                />
              </Tooltip>
            )}
            <HeaderTools />
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}

/** Layout lab only. Before: a NavigationBar across the top, the sidebar and the panel below it. */
function TopbarFrame({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  return (
    <div className="flex h-screen flex-col bg-canvas">
      <NavigationBar skipToContentId="main" className="border-b-0 bg-canvas">
        <NavigationBarStart>
          <Tooltip
            content={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <IconButton
              size="small"
              icon={<Menu />}
              aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
              aria-expanded={sidebarOpen}
              aria-controls="tidewater-sidebar"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            />
          </Tooltip>
          <Avatar
            type="square"
            size="medium"
            name={WORKSPACE.name}
            alt={WORKSPACE.name}
          />
        </NavigationBarStart>
        <NavigationBarEnd>
          <Search
            size="small"
            label="Search clips and people"
            placeholder="Search"
            wrapperClassName="hidden w-size-28 md:flex"
          />
          <NotificationsMenu />
          <AccountMenu />
        </NavigationBarEnd>
      </NavigationBar>

      <div className="flex min-h-0 flex-1">
        <TidewaterSidebar
          expanded={sidebarOpen}
          onExpandedChange={setSidebarOpen}
        />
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

function LabChoice<T extends string>({
  label,
  value,
  onChange,
  items,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  items: [T, string][];
}) {
  return (
    <div className="flex flex-col gap-gap-3">
      <Typography variant="caption-medium" tone="subtle">
        {label}
      </Typography>
      <SegmentedControl
        aria-label={label}
        size="small"
        variant="full-width"
        value={value}
        onValueChange={(v) => onChange(v as T)}
      >
        {items.map(([v, l]) => (
          <SegmentedControlItem key={v} value={v}>
            {l}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  );
}

/** Floating controls for the layout lab. Stays on every Tidewater page once the lab is opened, so you can walk the app. */
function LayoutLabPanel() {
  const { layout, setLayout, setLab } = useShellLayout();
  const [open, setOpen] = React.useState(true);
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    if (dark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
  }, [dark]);
  if (!open)
    return (
      <div className="fixed bottom-gap-9 right-gap-9 z-40">
        <Button
          variant="inverse"
          size="small"
          prefixIcon={<Settings />}
          onClick={() => setOpen(true)}
        >
          Layout
        </Button>
      </div>
    );
  const panel = layout.shell === "panel";
  return (
    <aside
      aria-label="Layout lab controls"
      className="fixed bottom-gap-9 left-gap-9 right-gap-9 z-40 max-h-screen overflow-y-auto rounded-container-lg bg-surface p-gap-9 shadow-elevation-high sm:left-auto sm:w-full sm:max-w-xs"
    >
      <div className="flex flex-col gap-gap-9">
        <div className="flex items-center justify-between gap-gap-5">
          <Typography as="h2" variant="label-strong-small" tone="strong">
            Layout lab
          </Typography>
          <div className="flex items-center gap-gap-2">
            <Tooltip content={dark ? "Light mode" : "Dark mode"}>
              <IconButton
                size="small"
                icon={dark ? <Sun /> : <Moon />}
                aria-label={dark ? "Light mode" : "Dark mode"}
                onClick={() => setDark(!dark)}
              />
            </Tooltip>
            <Tooltip content="Hide controls">
              <IconButton
                size="small"
                icon={<X />}
                aria-label="Hide controls"
                onClick={() => setOpen(false)}
              />
            </Tooltip>
          </div>
        </div>
        <LabChoice
          label="Shell"
          value={layout.shell}
          onChange={(shell) => setLayout({ shell })}
          items={[
            ["panel", "Panel to top"],
            ["topbar", "Top bar (before)"],
          ]}
        />
        {panel && (
          <>
            <LabChoice
              label="Gap around the panel"
              value={layout.inset}
              onChange={(inset) => setLayout({ inset })}
              items={[
                ["4", "4px"],
                ["8", "8px"],
                ["12", "12px"],
              ]}
            />
            <LabChoice
              label="Corners"
              value={layout.radius}
              onChange={(radius) => setLayout({ radius })}
              items={[
                ["lg", "12px"],
                ["xl", "16px"],
              ]}
            />
            <LabChoice
              label="Panel edge"
              value={layout.edge}
              onChange={(edge) => setLayout({ edge })}
              items={[
                ["shadow", "Soft ring"],
                ["border", "Line"],
              ]}
            />
            <LabChoice
              label="Scrolling"
              value={layout.scroll}
              onChange={(scroll) => setLayout({ scroll })}
              items={[
                ["page", "Page"],
                ["panel", "Inside panel"],
              ]}
            />
            <LabChoice
              label="Content width"
              value={layout.width}
              onChange={(width) => setLayout({ width })}
              items={[
                ["5xl", "1024"],
                ["4xl", "896"],
                ["3xl", "768"],
              ]}
            />
            <LabChoice
              label="Side padding"
              value={layout.gutter}
              onChange={(gutter) => setLayout({ gutter })}
              items={[
                ["24", "24px"],
                ["28", "28px"],
                ["32", "32px"],
              ]}
            />
            <LabChoice
              label="Phone sidebar"
              value={layout.mobile}
              onChange={(mobile) => setLayout({ mobile })}
              items={[
                ["drawer", "Drawer"],
                ["rail", "Icon rail"],
              ]}
            />
          </>
        )}
        <Typography as="p" variant="caption-medium" tone="subtle">
          affectUI: panel to top, 8px gap, 18px corners, line edge, content
          894px wide with 28px side padding, drawer on phones. Walk the app with
          the sidebar; these choices stay.
        </Typography>
        <div className="flex flex-wrap gap-gap-5">
          <CopyDecisions
            text={[
              "Layout lab decisions",
              `- Shell: ${panel ? "panel runs to the top, header inside it" : "top bar across, panel below"}`,
              ...(panel
                ? [
                    `- Gap around the panel: ${layout.inset}px`,
                    `- Corners: ${layout.radius === "lg" ? "12px (container-lg)" : "16px (container-xl)"}`,
                    `- Panel edge: ${layout.edge === "shadow" ? "soft ring (Shadow/default)" : "line (border/default)"}`,
                    `- Scrolling: ${layout.scroll === "page" ? "the page" : "inside the panel"}`,
                    `- Content width: ${{ "5xl": "1024px (max-w-5xl)", "4xl": "896px (max-w-4xl)", "3xl": "768px (max-w-3xl)" }[layout.width]}`,
                    `- Side padding: ${layout.gutter}px from 640px up, 16px on phones`,
                    `- Phone sidebar: ${layout.mobile === "drawer" ? "drawer behind a menu button" : "52px icon rail"}`,
                  ]
                : []),
            ].join("\n")}
          />
          <Button
            variant="secondary"
            appearance="ghost"
            size="small"
            onClick={() => setLab(false)}
          >
            Close lab
          </Button>
        </div>
      </div>
    </aside>
  );
}

/* ---------- Sidebar parts ---------- */

function ProjectSwitcher() {
  const { show } = useToast();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarSwitcher
          title={PROJECT.name}
          description={PROJECT.kind}
          aria-label={`Switch project, ${PROJECT.name}`}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>
          <span className="type-text-xs-medium normal-case">{WORKSPACE.name}</span>
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={PROJECT.name}
          onValueChange={(p) =>
            p !== PROJECT.name &&
            show({ status: "info", title: `${p} would open here` })
          }
        >
          {[PROJECT.name, ...OTHER_PROJECTS].map((p) => (
            <DropdownMenuRadioItem key={p} value={p}>
              {p}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          icon={<Plus />}
          onSelect={() =>
            show({ status: "info", title: "New project would start here" })
          }
        >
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
      <Button
        size="small"
        variant="secondary"
        appearance="border"
        onClick={() =>
          show({ status: "info", title: "Storage plans would open here" })
        }
      >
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
          <IconButton
            size="small"
            icon={<Avatar size="xsmall" name={ME.name} alt="" />}
            aria-label={`Account menu, ${ME.name}`}
          />
        </DropdownMenuTrigger>
      </Tooltip>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <span className="type-text-xs-medium normal-case">
            {ME.name} · {ME.role}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>
        <DropdownMenuItem icon={<Settings />} asChild>
          <Link href={`${BASE}/settings`}>Project settings</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          icon={<LogOut />}
          onSelect={() =>
            show({ status: "info", title: "You'd be logged out here" })
          }
        >
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function NotificationsMenu() {
  const [items, setItems] = React.useState(NOTICES);
  const unread = items.filter((n) => n.unread).length;
  const markRead = (id: string) =>
    setItems((all) =>
      all.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    );

  const renderList = (list: Notice[]) => {
    if (list.length === 0) {
      return (
        <Typography
          as="p"
          variant="body-medium"
          tone="subtle"
          className="px-gap-9 py-gap-12 text-center"
        >
          No mentions yet. When someone writes @you in a comment, it shows up
          here.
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
                  avatar={
                    <Avatar
                      size="small"
                      name={n.actor}
                      type={n.kind === "render" ? "square" : "rounded"}
                      alt=""
                    />
                  }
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
          <IconButton
            size="small"
            icon={<Bell />}
            aria-label={
              unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
            }
          />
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
                onClick={() =>
                  setItems((all) => all.map((n) => ({ ...n, unread: false })))
                }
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
/** The trail above the page title: the project root first, the page itself last. The Overview (the root) shows none. */
export function PageCrumbs({
  title,
  separator = "arrow",
}: {
  title: string;
  separator?: "arrow" | "slash";
}) {
  const pathname = usePathname();
  if (pathname === BASE) return null;
  return (
    <Breadcrumbs separator={separator} className="mb-gap-5">
      <BreadcrumbItem asChild>
        <Link href={BASE}>{PROJECT.name}</Link>
      </BreadcrumbItem>
      <BreadcrumbItem>{title}</BreadcrumbItem>
    </Breadcrumbs>
  );
}

export function Page({
  title,
  description,
  actions,
  crumbSeparator,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Separator in the breadcrumb above the title (default arrow). */
  crumbSeparator?: "arrow" | "slash";
  children: React.ReactNode;
}) {
  const { layout, lab } = useShellLayout();
  const panel = layout.shell === "panel";
  const header = (
    <header className="flex flex-col gap-gap-9 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-col gap-gap-3">
        <PageCrumbs title={title} separator={crumbSeparator} />
        <Typography as="h1" variant="subtitle-medium" tone="strong">
          {title}
        </Typography>
        {description && (
          <Typography variant="body-medium" tone="subtle">
            {description}
          </Typography>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-gap-5">
          {actions}
        </div>
      )}
    </header>
  );
  // AppShell gives the column, its padding and the gap between sections.
  if (!lab)
    return (
      <>
        {header}
        {children}
      </>
    );
  return (
    // The padding sits outside the width cap (as affectUI does), so the text column is the full 1024 / 896 / 768px.
    <div
      className={[
        "w-full px-gap-9 py-gap-12 sm:py-gap-16",
        panel ? GUTTER[layout.gutter] : "sm:px-gap-12",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto flex flex-col gap-gap-14",
          panel ? WIDTH[layout.width] : "max-w-5xl",
        ].join(" ")}
      >
        {header}
        {children}
      </div>
    </div>
  );
}
