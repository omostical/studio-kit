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
} from "@omostical/studio-kit";
import { BookOpen, Clock, Component, Github, LayoutGrid, Moon, Palette, Settings2, Sun } from "@omostical/studio-kit/icons";

export interface ShellGroup {
  name: string;
  items: { slug: string; title: string; status: "stable" | "beta" }[];
}

/** One entry in a Pages, Templates or Patterns group: a link, and its status (draft · review · approved). */
export interface ShellLink {
  href: string;
  title: string;
  status?: string;
}

export interface ShellWorkGroup {
  name: string;
  items: ShellLink[];
}

const PAGES = [
  { href: "/library", label: "Library", icon: <LayoutGrid /> },
  { href: "/docs", label: "Docs", icon: <BookOpen /> },
  { href: "/foundations", label: "Foundations", icon: <Palette /> },
  { href: "/changelog", label: "Changelog", icon: <Clock /> },
];

const STATUS: Record<string, string> = { draft: "Draft", review: "Review", approved: "Approved" };

/** The count beside a group label. */
function Count({ n, noun }: { n: number; noun: string }) {
  return (
    <span className="rounded-control-sm border border-default px-gap-3 type-caption-medium text-secondary" aria-label={`${n} ${noun}`}>
      {n}
    </span>
  );
}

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

/**
 * The docs site's frame: Studio Kit's own AppShell and Sidebar, which holds the whole site map. Search (⌘K) opens a
 * CommandMenu over everything; the sidebar lists Library, Docs, Foundations and Changelog, then the components by
 * group, then the Pages, Templates and Patterns built from them, each with its status. Workbench sits in the footer.
 */
export function SiteShell({
  groups,
  work = [],
  children,
}: {
  groups: ShellGroup[];
  work?: ShellWorkGroup[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const sidebar = (
    <Sidebar aria-label="Studio Kit docs">
      <SidebarHeader
        logo={
          <span className="flex size-size-16 items-center justify-center rounded-control-lg bg-surface-inverse type-caption-strong-medium text-inverse">
            SK
          </span>
        }
        title="Studio Kit"
        description={`${total} components`}
      />
      <CommandMenu>
        <CommandMenuTrigger asChild>
          <SidebarSearch label="Search" />
        </CommandMenuTrigger>
        <CommandMenuContent
          placeholder="Search components, pages and patterns"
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
          <CommandMenuGroup heading="Pages">
            {PAGES.map((p) => (
              <CommandMenuItem key={p.href} icon={p.icon} onSelect={() => router.push(p.href)}>
                {p.label}
              </CommandMenuItem>
            ))}
          </CommandMenuGroup>
          <CommandMenuGroup heading="Components">
            {groups.flatMap((g) =>
              g.items.map((c) => (
                <CommandMenuItem
                  key={c.slug}
                  icon={<Component />}
                  description={g.name}
                  keywords={[c.slug]}
                  onSelect={() => router.push(`/components/${c.slug}`)}
                >
                  {c.title}
                </CommandMenuItem>
              ))
            )}
          </CommandMenuGroup>
          {work.map((w) => (
            <CommandMenuGroup key={w.name} heading={w.name}>
              {w.items.map((item) => (
                <CommandMenuItem key={item.href} icon={<LayoutGrid />} keywords={[item.href]} onSelect={() => router.push(item.href)}>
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
          {PAGES.map((p) => (
            <SidebarItem key={p.href} asChild label={p.label} icon={p.icon} active={pathname === p.href}>
              <Link href={p.href} />
            </SidebarItem>
          ))}
        </div>
        {groups.map((g) => (
          <SidebarGroup
            key={g.name}
            label={g.name}
            collapsible
            action={<Count n={g.items.length} noun="components" />}
          >
            {g.items.map((c) => {
              const href = `/components/${c.slug}`;
              return (
                <SidebarItem key={c.slug} asChild label={c.title} active={pathname === href} badge={c.status === "beta" ? "Beta" : undefined}>
                  <Link href={href} />
                </SidebarItem>
              );
            })}
          </SidebarGroup>
        ))}
        {work.map((w) => (
          <SidebarGroup key={w.name} label={w.name} collapsible action={<Count n={w.items.length} noun={w.name.toLowerCase()} />}>
            {w.items.map((item) => (
              <SidebarItem
                key={item.href}
                asChild
                label={item.title}
                active={pathname === item.href}
                badge={item.status ? STATUS[item.status] : undefined}
              >
                <Link href={item.href} />
              </SidebarItem>
            ))}
          </SidebarGroup>
        ))}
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
      width="full"
      sidebar={sidebar}
      header={
        <div className="ml-auto flex items-center gap-gap-3">
          <ThemeToggle />
          <Tooltip content="Studio Kit on GitHub">
            <IconButton
              size="small"
              icon={<Github />}
              aria-label="Studio Kit on GitHub"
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
