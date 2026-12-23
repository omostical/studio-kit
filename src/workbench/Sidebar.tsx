"use client";

import * as React from "react";
import { Moon, Sun } from "@/icons";
import { Search } from "@/components/Search";
import { Sidebar as KitSidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, useSidebar } from "@/components/Sidebar";
import { Typography } from "@/components/Typography";
import { SidebarLogo } from "@/site/SidebarLogo";
import { allComponents, editable } from "./registry";
import { foundationList } from "./foundations";
import { playgrounds } from "./playgrounds";
import { Segmented } from "./ui";

/** The logo row. Collapsed, only the mark stays and becomes the expand button. */
function LogoHeader() {
  const { expanded } = useSidebar();
  // pl-gap-6 lines the mark up with the icons below it.
  return <SidebarHeader logo={<SidebarLogo expanded={expanded} />} title={<span className="text-secondary">Workbench</span>} className={expanded ? "pl-gap-6" : undefined} />;
}

export type Theme = "light" | "dark";

export function Sidebar({
  selected,
  onSelect,
  theme,
  onThemeChange,
}: {
  selected: string;
  onSelect: (id: string) => void;
  theme: Theme;
  onThemeChange: (t: Theme) => void;
}) {
  const [query, setQuery] = React.useState("");
  // The rail (collapsed, and always below 768px) shows only the expand button: the items have no icons.
  const [expanded, setExpanded] = React.useState(true);
  const searchRef = React.useRef<HTMLInputElement>(null);

  // "/" focuses search, like CJ's prototype.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key !== "/" || t?.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = query.trim().toLowerCase();
  const match = (name: string) => !q || name.toLowerCase().includes(q);
  const editableNames = new Map(editable.map((m) => [m.name, m.id]));
  const shownFoundations = foundationList.filter((f) => match(f.name));
  const shownComponents = allComponents.filter(match);

  const note = (text: string) => (
    <Typography variant="caption-medium" tone="subtle">
      {text}
    </Typography>
  );

  // The app shell from .agents/rules/screens.md: the kit Sidebar on the grey page, no divider.
  return (
    <KitSidebar divider={false} className="bg-canvas" expanded={expanded} onExpandedChange={setExpanded}>
      <LogoHeader />

      {expanded && (
        <>
      <Search
        ref={searchRef}
        size="small"
        label="Search components and foundations"
        placeholder="Search"
        shortcut="/"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery("")}
      />

      <SidebarContent aria-label="Workbench">
        {shownFoundations.length > 0 && (
          <SidebarGroup label="Foundations" action={note(String(foundationList.length))}>
            {shownFoundations.map((f) => (
              <SidebarItem
                key={f.id}
                label={f.name}
                active={selected === `foundation:${f.id}`}
                onClick={() => onSelect(`foundation:${f.id}`)}
                badge={f.kind === "type" || f.kind === "elevation" ? note("View") : f.kind === "none" ? note("None yet") : undefined}
              />
            ))}
          </SidebarGroup>
        )}

        {shownComponents.length > 0 && (
          <SidebarGroup label="Components" action={note(String(allComponents.length))}>
            {shownComponents.map((name) => {
              const id = editableNames.get(name);
              if (!id && playgrounds[name]) {
                // A playground without metadata: Properties and Breakdown, no Style yet.
                const playId = `play:${name}`;
                return <SidebarItem key={name} label={name} active={selected === playId} onClick={() => onSelect(playId)} badge={note("Props")} />;
              }
              if (!id) return <SidebarItem key={name} label={name} disabled badge={note("Soon")} />;
              return <SidebarItem key={name} label={name} active={id === selected} onClick={() => onSelect(id)} />;
            })}
          </SidebarGroup>
        )}

        {shownFoundations.length + shownComponents.length === 0 && (
          <Typography as="p" variant="body-small" tone="subtle" className="px-gap-5">
            Nothing matches “{query}”. Try a component name such as Button.
          </Typography>
        )}
      </SidebarContent>

      <SidebarFooter>
        <Segmented
          label="Theme"
          value={theme}
          onChange={onThemeChange}
          options={[
            { value: "light", label: "Light", icon: <Sun /> },
            { value: "dark", label: "Dark", icon: <Moon /> },
          ]}
        />
        <Typography as="p" variant="caption-medium" tone="subtle" className="px-gap-3">
          {allComponents.filter((n) => editableNames.has(n) || playgrounds[n]).length} of {allComponents.length} components open here
        </Typography>
      </SidebarFooter>
        </>
      )}
    </KitSidebar>
  );
}
