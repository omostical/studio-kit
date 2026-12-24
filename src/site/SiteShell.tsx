"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AppShell,
  CommandMenu,
  CommandMenuContent,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuItem,
  CommandMenuTrigger,
  IconButton,
  Shortcut,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarSearch,
  Tooltip,
  useSidebar,
} from "@omostical/studio-kit";
import {
  BookOpen,
  ChevronDown,
  Clock,
  Component,
  Github,
  Layers,
  LayoutGrid,
  Moon,
  Palette,
  Play,
  Settings2,
  Sun,
} from "@omostical/studio-kit/icons";
import { cn } from "@/lib/utils";
import { SidebarLogo } from "@/site/SidebarLogo";

/** A link in the sidebar: where it goes, its name, and an optional status (draft · review · approved, beta). */
export interface NavLink {
  href: string;
  title: string;
  status?: string;
}

/** A labelled set of links inside a branch (Actions, Form … in Library; Sales CRM in Patterns). */
export interface NavGroup {
  name: string;
  items: NavLink[];
}

/** The whole site map, built on the server by DocsLayout. */
export interface SiteNav {
  docs: NavLink[];
  foundations: NavLink[];
  library: NavGroup[];
  patterns: NavGroup[];
  templates: NavGroup[];
}

const STATUS: Record<string, string> = { draft: "Draft", review: "Review", approved: "Approved", beta: "Beta" };

function ThemeToggle() {
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => setDark(document.documentElement.getAttribute("data-theme") === "dark"), []);
  const toggle = () => {
    const next = !dark;
    if (next) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem("sk-site-theme", next ? "dark" : "light");
    } catch {
      /* private mode: not remembered */
    }
    setDark(next);
  };
  React.useEffect(() => {
    try {
      if (localStorage.getItem("sk-site-theme") === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        setDark(true);
      }
    } catch {
      /* ignore */
    }
  }, []);
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <Tooltip content={label}>
      <IconButton size="small" icon={dark ? <Sun /> : <Moon />} aria-label={label} onClick={toggle} />
    </Tooltip>
  );
}

function Count({ n, noun }: { n: number; noun: string }) {
  return (
    <span className="type-label-small text-secondary" aria-label={`${n} ${noun}`}>
      {n}
    </span>
  );
}

function Leaf({ link, pathname, level = 1 }: { link: NavLink; pathname: string; level?: 0 | 1 }) {
  return (
    <SidebarItem
      asChild
      level={level}
      label={link.title}
      active={pathname === link.href}
      badge={link.status ? <span className="type-label-small text-secondary">{STATUS[link.status] ?? link.status}</span> : undefined}
    >
      <Link href={link.href} />
    </SidebarItem>
  );
}

/*
 * stand-in: Sidebar expandable item
 * A top-level item that opens its own page and, with the chevron beside it, shows its sub-pages underneath. Built
 * from SidebarItem and a chevron button until the Sidebar has an expandable item (GAPS.md). Count and chevron sit
 * right after the label, as in the affectUI docs sidebar.
 */
function Branch({
  label,
  icon,
  href,
  count,
  noun,
  pathname,
  also = [],
  listed = false,
  children,
}: {
  /** Its own page is also listed underneath (Docs: About Canter), so only that link lights up while the list shows. */
  listed?: boolean;
  /** Other route prefixes whose pages belong to this branch (Library: /components). */
  also?: string[];
  label: string;
  icon: React.ReactNode;
  href: string;
  count?: number;
  noun?: string;
  pathname: string;
  children: React.ReactNode;
}) {
  const { expanded } = useSidebar();
  const inside = [href, ...also].some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const [open, setOpen] = React.useState(inside);
  React.useEffect(() => {
    if (inside) setOpen(true);
  }, [inside]);
  const active = pathname === href && !(listed && expanded && open);
  const id = React.useId();
  return (
    <div className="flex flex-col gap-gap-2">
      {/* One surface: the item and its arrow share the row's hover and active fill; each keeps its own focus ring. */}
      <div
        className={cn(
          "flex items-center rounded-control-lg transition-colors duration-fast",
          active ? "bg-fill-tertiary-subtle" : "hover:bg-fill-ghost-hover"
        )}
      >
        {/* The item hugs its label and count; the chevron button after it fills the rest of the row. */}
        <SidebarItem
          asChild
          label={label}
          icon={icon}
          active={active}
          className={cn("w-auto min-w-0", TOP, ROW_PART)}
          badge={count != null && noun ? <Count n={count} noun={noun} /> : undefined}
        >
          <Link href={href} />
        </SidebarItem>
        {expanded && (
          <button
            type="button"
            aria-label={`${open ? "Hide" : "Show"} ${label} pages`}
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
            className="flex min-h-size-14 flex-1 items-center self-stretch rounded-control-lg pr-gap-5 text-secondary outline-none focus-visible:shadow-focus-base"
          >
            <ChevronDown aria-hidden="true" className={cn("size-size-7 shrink-0 transition-transform duration-base motion-reduce:transition-none", !open && "-rotate-90")} />
          </button>
        )}
      </div>
      <div id={id} hidden={!expanded || !open} className="flex flex-col gap-gap-2">
        {children}
      </div>
    </div>
  );
}

/** Groups inside a branch: each a folder that opens when it holds the current page (or always, when `open`). */
function Groups({ groups, pathname, open = false }: { groups: NavGroup[]; pathname: string; open?: boolean }) {
  return (
    <>
      {groups.map((g) => (
        <SidebarGroup
          key={g.name}
          label={g.name}
          collapsible
          defaultOpen={open || g.items.some((i) => i.href === pathname)}
          action={<Count n={g.items.length} noun={g.name.toLowerCase()} />}
        >
          {g.items.map((item) => (
            <Leaf key={item.href} link={item} pathname={pathname} />
          ))}
        </SidebarGroup>
      ))}
    </>
  );
}

/** Top-level items are the one bold, dark level, as in the affectUI docs sidebar; their sub-pages stay grey. */
const TOP = "type-label-strong-small text-primary";

/** The item and the arrow inside an expandable row draw no fill of their own: the row behind them does. */
const ROW_PART = "bg-transparent hover:bg-transparent active:bg-transparent aria-expanded:bg-transparent";

const total = (groups: NavGroup[]) => groups.reduce((n, g) => n + g.items.length, 0);

/** The logo row. Collapsed, only the mark stays and becomes the expand button. */
function LogoHeader() {
  const { expanded } = useSidebar();
  // pl-gap-6 lines the mark up with the icons below it.
  return <SidebarHeader logo={<SidebarLogo expanded={expanded} />} title={null} className={expanded ? "pl-gap-6" : undefined} />;
}

/**
 * The docs site's frame: Canter's own AppShell and Sidebar, holding the whole site map in two parts. First about
 * the kit: Docs, Foundations and Changelog. Then what's in it: Library (components), Patterns (small blocks)
 * Templates (complete screens) and the Playground (coming soon). Each opens its page; the chevron
 * shows its sub-pages. Search (⌘K) covers everything; Workbench sits in the footer.
 */
export function SiteShell({ nav, children }: { nav: SiteNav; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const components = total(nav.library);

  const search: { heading: string; icon: React.ReactNode; items: (NavLink & { group?: string })[] }[] = [
    { heading: "Docs", icon: <BookOpen />, items: [...nav.docs, { href: "/changelog", title: "Changelog" }] },
    { heading: "Foundations", icon: <Palette />, items: nav.foundations },
    { heading: "Library", icon: <Component />, items: nav.library.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name }))) },
    { heading: "Patterns", icon: <Layers />, items: nav.patterns.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name }))) },
    { heading: "Templates", icon: <LayoutGrid />, items: nav.templates.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name }))) },
    { heading: "Playground", icon: <Play />, items: [{ href: "/playground", title: "Playground" }] },
  ];

  const sidebar = (
    <Sidebar aria-label="Canter docs">
      <LogoHeader />
      <CommandMenu>
        <CommandMenuTrigger asChild>
          <SidebarSearch label="Search" />
        </CommandMenuTrigger>
        <CommandMenuContent
          placeholder="Search docs, components and patterns"
          footer={
            <>
              <span className="flex items-center gap-gap-3">
                <Shortcut keys={["↑"]} />
                <Shortcut keys={["↓"]} /> to move
              </span>
              <span className="flex items-center gap-gap-3">
                <Shortcut keys={["↵"]} /> to open
              </span>
            </>
          }
        >
          {search.map((s) => (
            <CommandMenuGroup key={s.heading} heading={s.heading}>
              {s.items.map((item) => (
                <CommandMenuItem
                  key={item.href}
                  icon={s.icon}
                  description={item.group}
                  keywords={[item.href]}
                  onSelect={() => router.push(item.href)}
                >
                  {item.title}
                </CommandMenuItem>
              ))}
            </CommandMenuGroup>
          ))}
          <CommandMenuEmpty />
        </CommandMenuContent>
      </CommandMenu>
      <SidebarContent aria-label="Docs">
        <div className="flex flex-col gap-gap-2">
          <Branch label="Docs" icon={<BookOpen />} href="/docs" listed pathname={pathname}>
            {nav.docs.map((d) => (
              <Leaf key={d.href} link={d} pathname={pathname} />
            ))}
          </Branch>
          <Branch label="Foundations" icon={<Palette />} href="/foundations" pathname={pathname}>
            {nav.foundations.map((f) => (
              <Leaf key={f.href} link={f} pathname={pathname} />
            ))}
          </Branch>
          <SidebarItem asChild label="Changelog" icon={<Clock />} active={pathname === "/changelog"} className={TOP}>
            <Link href="/changelog" />
          </SidebarItem>
        </div>
        <div className="flex flex-col gap-gap-2 pt-gap-9">
          <Branch label="Library" icon={<Component />} href="/library" also={["/components"]} count={components} noun="components" pathname={pathname}>
            <Groups groups={nav.library} pathname={pathname} />
          </Branch>
          {nav.patterns.length > 0 && (
            <Branch label="Patterns" icon={<Layers />} href="/patterns" count={total(nav.patterns)} noun="patterns" pathname={pathname}>
              <Groups groups={nav.patterns} pathname={pathname} open />
            </Branch>
          )}
          {nav.templates.length > 0 && (
            <Branch label="Templates" icon={<LayoutGrid />} href="/templates" count={total(nav.templates)} noun="templates" pathname={pathname}>
              <Groups groups={nav.templates} pathname={pathname} open />
            </Branch>
          )}
          <SidebarItem
            asChild
            label="Playground"
            icon={<Play />}
            active={pathname === "/playground"}
            className={TOP}
            badge={<span className="type-label-small text-secondary">Soon</span>}
          >
            <Link href="/playground" />
          </SidebarItem>
        </div>
      </SidebarContent>
      <SidebarFooter>
        <SidebarItem asChild label="Workbench" icon={<Settings2 />}>
          <Link href="/workbench" />
        </SidebarItem>
      </SidebarFooter>
    </Sidebar>
  );

  return (
    <AppShell
      contentArea="inset"
      // Every docs page shares this one column, so their left edges line up. Pages set no width of their own.
      width="4xl"
      sidebar={sidebar}
      header={
        <div className="ml-auto flex items-center gap-gap-3">
          <ThemeToggle />
          <Tooltip content="Canter on GitHub">
            <IconButton
              size="small"
              icon={<Github />}
              aria-label="Canter on GitHub"
              onClick={() => window.open("https://github.com/omostical/studio-kit", "_blank", "noopener")}
            />
          </Tooltip>
        </div>
      }
    >
      {children}
    </AppShell>
  );
}
