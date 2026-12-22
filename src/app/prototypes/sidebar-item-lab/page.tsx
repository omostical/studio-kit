"use client";

/**
 * Sidebar item lab: the Sidebar Item as it works today, in every use case (icon, count, Badge, shortcut, arrow, and
 * the combinations), each in a real Sidebar so it behaves as it does in an app. A look at the current state before
 * reworking the item; nothing here is a new option yet.
 *
 * The last specimen is the docs site's stand-in for an expandable item (a separate chevron button), shown for
 * comparison: the Sidebar has no expandable item yet (GAPS.md "Sidebar expandable item").
 */

import * as React from "react";
import {
  Avatar,
  Badge,
  IconButton,
  SegmentedControl,
  SegmentedControlItem,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Typography,
  useSidebar,
} from "@omostical/studio-kit";
import { Bell, ChevronDown, ChevronRight, ChevronsUpDown, FileText, Folder, Home, Layers, Moon, Settings, Sun, Users } from "@omostical/studio-kit/icons";
import { cn } from "@/lib/utils";

/** The count as the docs sidebar shows it: plain secondary text. */
const count = (n: number) => <span className="type-label-small text-secondary">{n}</span>;

interface Specimen {
  title: string;
  /** The props that make it, as code. */
  code: string;
  /** What to notice. */
  note?: string;
  items: React.ReactNode;
  collapsed?: boolean;
}

/** The item and the arrow inside an expandable row draw no fill of their own: the row behind them does. */
const ROW_PART = "bg-transparent hover:bg-transparent active:bg-transparent aria-expanded:bg-transparent";

/*
 * stand-in: Sidebar expandable item
 * The docs site's version (src/site/SiteShell.tsx): the item opens its page, the chevron beside it shows sub-pages.
 */
function ExpandableStandIn({ inline = false }: { inline?: boolean }) {
  const { expanded } = useSidebar();
  const [open, setOpen] = React.useState(true);
  const id = React.useId();
  return (
    <div className="flex flex-col gap-gap-2">
      {/* One surface: the item and its arrow share the row's hover fill; each keeps its own focus ring. */}
      <div className="flex items-center rounded-control-lg transition-colors duration-150 hover:bg-fill-ghost-hover">
        {inline ? (
          <>
            <SidebarItem label="Library" icon={<Layers />} href="#" badge={count(66)} className={cn("w-auto min-w-0", ROW_PART)} onClick={(e) => e.preventDefault()} />
            {expanded && (
              // eslint-disable-next-line no-restricted-syntax -- stand-in: Sidebar expandable item
              <button
                type="button"
                aria-label={`${open ? "Hide" : "Show"} Library pages`}
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen(!open)}
                className="flex min-h-size-14 flex-1 items-center self-stretch rounded-control-lg pr-gap-5 text-secondary outline-none focus-visible:shadow-focus-base"
              >
                <ChevronDown aria-hidden="true" className={cn("size-size-7 shrink-0 transition-transform duration-150", !open && "-rotate-90")} />
              </button>
            )}
          </>
        ) : (
          <div className="min-w-0 flex-1">
            <SidebarItem label="Library" icon={<Layers />} href="#" badge={count(66)} className={ROW_PART} onClick={(e) => e.preventDefault()} />
          </div>
        )}
        {!inline && expanded && (
          <IconButton
            size="xsmall"
            className={cn("mr-gap-3 [&_svg]:size-size-7", ROW_PART)}
            icon={<ChevronRight className={cn("transition-transform duration-150", open && "rotate-90")} />}
            aria-label={`${open ? "Hide" : "Show"} Library pages`}
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
          />
        )}
      </div>
      <div id={id} hidden={!expanded || !open} className="flex flex-col gap-gap-2">
        <SidebarItem label="Button" level={1} href="#" active onClick={(e) => e.preventDefault()} />
        <SidebarItem label="Icon Button" level={1} href="#" onClick={(e) => e.preventDefault()} />
      </div>
    </div>
  );
}

const stop = (e: React.MouseEvent) => e.preventDefault();

const SPECIMENS: Specimen[] = [
  { title: "Label only", code: `label="Overview"`, items: <SidebarItem label="Overview" href="#" onClick={stop} /> },
  { title: "Icon", code: `icon={<Home />}`, items: <SidebarItem label="Home" icon={<Home />} href="#" onClick={stop} /> },
  {
    title: "Icon + count",
    code: `badge={12}`,
    note: "The count sits at the far right, not next to the label.",
    items: <SidebarItem label="Inbox" icon={<Bell />} href="#" badge={count(12)} onClick={stop} />,
  },
  {
    title: "Icon + Badge",
    code: `badge={<Badge status="info">New</Badge>}`,
    items: (
      <SidebarItem
        label="Reports"
        icon={<FileText />}
        href="#"
        onClick={stop}
        badge={
          <Badge status="info" size="small">
            New
          </Badge>
        }
      />
    ),
  },
  {
    title: "Icon + shortcut",
    code: `shortcut="⌘1"`,
    items: <SidebarItem label="Projects" icon={<Folder />} href="#" shortcut="⌘1" onClick={stop} />,
  },
  {
    title: "Icon + arrow",
    code: `suffix={<ChevronRight />}`,
    note: "The arrow is decoration only: it can't open anything, so it can't be an expand control.",
    items: <SidebarItem label="Settings" icon={<Settings />} href="#" suffix={<ChevronRight />} onClick={stop} />,
  },
  {
    title: "Icon + count + arrow",
    code: `badge={66} suffix={<ChevronRight />}`,
    note: "Both pushed to the right edge, 8px apart; the label takes the rest of the 32px row.",
    items: <SidebarItem label="Library" icon={<Layers />} href="#" badge={count(66)} suffix={<ChevronRight />} onClick={stop} />,
  },
  {
    title: "Icon + Badge + shortcut",
    code: `badge={<Badge …/>} shortcut="⌘2"`,
    items: (
      <SidebarItem
        label="Team"
        icon={<Users />}
        href="#"
        shortcut="⌘2"
        onClick={stop}
        badge={
          <Badge status="positive" size="small">
            3
          </Badge>
        }
      />
    ),
  },
  {
    title: "Active, with count + arrow",
    code: `active badge={66} suffix={<ChevronRight />}`,
    items: <SidebarItem label="Library" icon={<Layers />} href="#" active badge={count(66)} suffix={<ChevronRight />} onClick={stop} />,
  },
  {
    title: "Disabled",
    code: `disabled`,
    items: <SidebarItem label="Billing" icon={<FileText />} href="#" disabled badge={count(2)} />,
  },
  {
    title: "Long label",
    code: `label="Quarterly business review notes"`,
    note: "Cut off with …; there's no tooltip for the full name while expanded.",
    items: <SidebarItem label="Quarterly business review notes" icon={<FileText />} href="#" badge={count(4)} onClick={stop} />,
  },
  {
    title: "Two lines (description)",
    code: `icon={<Avatar size="medium" />} description="…" suffix={<ChevronsUpDown />}`,
    items: (
      <SidebarItem
        label="Mark Ellis"
        description="mark@acme.com"
        icon={<Avatar size="medium" name="Mark Ellis" alt="" />}
        suffix={<ChevronsUpDown />}
        onClick={stop}
      />
    ),
  },
  {
    title: "Nested (level 1) under a folder",
    code: `<SidebarGroup collapsible> … level={1}`,
    note: "Nesting today is a folder label plus indented items; the parent can't be a page.",
    items: (
      <SidebarGroup label="Marketing site" collapsible>
        <SidebarItem label="Homepage" level={1} href="#" active onClick={stop} />
        <SidebarItem label="Pricing page" level={1} href="#" badge={count(2)} onClick={stop} />
      </SidebarGroup>
    ),
  },
  {
    title: "Collapsed rail",
    code: `<Sidebar defaultExpanded={false}>`,
    note: "Icon only; the label shows as a tooltip. Count, Badge, shortcut and arrow are hidden.",
    collapsed: true,
    items: (
      <>
        <SidebarItem label="Home" icon={<Home />} href="#" onClick={stop} />
        <SidebarItem label="Inbox" icon={<Bell />} href="#" active badge={count(12)} onClick={stop} />
        <SidebarItem label="Library" icon={<Layers />} href="#" badge={count(66)} suffix={<ChevronRight />} onClick={stop} />
      </>
    ),
  },
  {
    title: "Expandable, arrow at the edge (before)",
    code: `SidebarItem + IconButton (not in the kit)`,
    note: "The item opens its page; a chevron at the far right shows the sub-pages.",
    items: <ExpandableStandIn />,
  },
  {
    title: "Expandable, count and chevron inline (docs site now)",
    code: `SidebarItem + chevron button (not in the kit)`,
    note: "As in affectUI: the count and chevron follow the label. The name opens the page; anywhere after it opens the list.",
    items: <ExpandableStandIn inline />,
  },
];

function SpecimenCard({ s }: { s: Specimen }) {
  return (
    <li className="flex min-w-0 flex-col gap-gap-7 rounded-container-lg border border-subtle bg-surface p-gap-7">
      <div className="flex flex-col gap-gap-2 px-gap-2">
        <Typography as="h2" variant="label-strong-medium" tone="strong">
          {s.title}
        </Typography>
        <code className="truncate font-code type-caption-medium text-secondary" title={s.code}>
          {s.code}
        </code>
      </div>
      <div className="flex justify-center overflow-hidden rounded-container-md border border-subtle">
        <Sidebar aria-label={s.title} divider={false} defaultExpanded={!s.collapsed} className="h-auto">
          <div className="flex flex-col gap-gap-2">{s.items}</div>
        </Sidebar>
      </div>
      {s.note && (
        <Typography as="p" variant="body-small" tone="subtle" className="px-gap-2">
          {s.note}
        </Typography>
      )}
    </li>
  );
}

export default function SidebarItemLab() {
  const [theme, setTheme] = React.useState("light");
  return (
    <main data-theme={theme === "dark" ? "dark" : undefined} className="min-h-screen bg-canvas text-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <div className="flex flex-col gap-gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-prose flex-col gap-gap-3">
            <Typography as="h1" variant="title-small">
              Sidebar item lab
            </Typography>
            <Typography variant="body-large" tone="subtle">
              The Sidebar Item as it works today, in every use case, each in a real Sidebar. Hover, Tab through and click
              to feel the states before we rework it.
            </Typography>
          </div>
          <SegmentedControl aria-label="Theme" value={theme} onValueChange={setTheme} size="small">
            <SegmentedControlItem value="light" icon={<Sun />}>
              Light
            </SegmentedControlItem>
            <SegmentedControlItem value="dark" icon={<Moon />}>
              Dark
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
        <Typography as="p" variant="body-medium" tone="subtle" className="rounded-container-lg bg-surface-muted p-gap-9 md:hidden">
          Below 768px wide the Sidebar is always a rail: only icons show, and labels, counts and arrows are hidden until
          it&apos;s opened. Widen the window to see every item in full.
        </Typography>
        <ul className="grid gap-gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIMENS.map((s) => (
            <SpecimenCard key={s.title} s={s} />
          ))}
        </ul>
      </div>
    </main>
  );
}
