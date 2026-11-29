"use client";

import * as React from "react";
import Link from "next/link";
import { Moon, Search, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/Input";
import { allComponents, editable } from "./registry";
import { foundationList } from "./foundations";
import { Segmented } from "./ui";

export type Theme = "light" | "dark";

function Group({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section className="grid gap-gap-2">
      <h2 className="flex items-center justify-between px-gap-5 py-gap-3">
        <span className="type-label-strong-small text-static-text-strong">{title}</span>
        <span className="rounded-control-md bg-static-fill-alpha-subtle px-gap-4 type-caption-medium text-static-text-subtle">{count}</span>
      </h2>
      <ul className="grid gap-gap-1">{children}</ul>
    </section>
  );
}

function SoonItem({ name }: { name: string }) {
  return (
    <li className="flex h-forms-small items-center justify-between px-gap-5 type-label-small text-static-text-subtle">
      {name}
      <span className="type-caption-small">Soon</span>
    </li>
  );
}

function NavItem({ name, active, onClick, note }: { name: string; active: boolean; onClick: () => void; note?: string }) {
  return (
    <li>
      <button
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={onClick}
        className={cn(
          "flex h-forms-small w-full items-center justify-between rounded-control-lg px-gap-5 text-left type-label-small outline-none transition-colors duration-150 focus-visible:shadow-focus-base",
          active ? "bg-static-fill-alpha-subtle type-label-strong-small text-static-text-strong" : "text-static-text-base hover:bg-static-fill-alpha-subtle"
        )}
      >
        {name}
        {note && <span className="type-caption-small text-static-text-subtle">{note}</span>}
      </button>
    </li>
  );
}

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

  return (
    <nav aria-label="Workbench" className="flex flex-col gap-gap-9 bg-static-fill-foreground p-gap-7 lg:h-full lg:w-64 lg:shrink-0 lg:overflow-y-auto">
      <div className="flex items-center justify-between px-gap-3">
        <Link href="/" className="rounded-control-md type-label-strong-medium text-static-text-strong outline-none focus-visible:shadow-focus-base">
          Studio Kit
        </Link>
        <span className="type-caption-medium text-static-text-subtle">Workbench</span>
      </div>

      <Input
        ref={searchRef}
        size="small"
        aria-label="Search components and foundations"
        placeholder="Search"
        prefix={<Search aria-hidden />}
        suffix={<kbd className="rounded-control-sm border border-static-stroke-base px-gap-3 font-mono type-caption-small text-static-text-subtle">/</kbd>}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {shownFoundations.length > 0 && (
        <Group title="Foundations" count={foundationList.length}>
          {shownFoundations.map((f) => (
            <NavItem
              key={f.id}
              name={f.name}
              active={selected === `foundation:${f.id}`}
              onClick={() => onSelect(`foundation:${f.id}`)}
              note={f.kind === "type" || f.kind === "elevation" ? "View" : f.kind === "none" ? "None yet" : undefined}
            />
          ))}
        </Group>
      )}

      {shownComponents.length > 0 && (
        <Group title="Components" count={allComponents.length}>
          {shownComponents.map((name) => {
            const id = editableNames.get(name);
            if (!id) return <SoonItem key={name} name={name} />;
            return <NavItem key={name} name={name} active={id === selected} onClick={() => onSelect(id)} />;
          })}
        </Group>
      )}

      {shownFoundations.length + shownComponents.length === 0 && (
        <p className="px-gap-5 type-body-small text-static-text-subtle">Nothing matches “{query}”. Try a component name such as Button.</p>
      )}

      <div className="mt-auto grid gap-gap-5 border-t border-static-stroke-subtle pt-gap-7">
        <Segmented
          label="Theme"
          value={theme}
          onChange={onThemeChange}
          options={[
            { value: "light", label: <><Sun aria-hidden /> Light</> },
            { value: "dark", label: <><Moon aria-hidden /> Dark</> },
          ]}
        />
        <p className="px-gap-3 type-caption-medium text-static-text-subtle">
          {allComponents.length} components · {foundationList.length} foundations · {editable.length} editable
        </p>
      </div>
    </nav>
  );
}
