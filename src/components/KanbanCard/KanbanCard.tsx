"use client";

import * as React from "react";
import { FileText, MessageSquare, MoreHorizontal } from "@/icons";
import { cn } from "@/lib/utils";
import { Avatar } from "../Avatar";
import { IconButton } from "../IconButton";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../DropdownMenu";

/**
 * KanbanCard — Figma: StudioKIT 2.0 › Kanban Card (15478:19922). Description: docs/figma-descriptions/kanban-card.md
 *
 * A compact card for one item on a board column (task, deal, ticket), and `KanbanCardGroup` for several items that
 * belong together (one owner, one customer).
 * Figma property → prop:  Type (Single · Group) → KanbanCard · KanbanCardGroup · Show/hide Avatar → owner ·
 * Date → date · Details → details · Description → description · Status / Badges / Tags → badges ·
 * Comments → comments · Attachments → attachments.
 * Single: bg/surface, Shadow/Default ring, Corner Radius/Container/md, 12px (Gap/7) padding, 8px (Gap/5) between
 * rows. Owner row: xsmall Avatar + name Caption/Medium; date Caption/Medium text/secondary; title Label/Strong/Small;
 * description Body/Small text/secondary (two lines); badge row with the comment count at the end; attachments
 * row under a hairline. Group: bg/surface-muted, Corner Radius/Container/lg, 4px padding around its cards.
 * Accessibility: the title is a button (`onOpen`) or link (`href`) whose hit area covers the card, so the card is one
 * stop in the tab order; the "More" menu (`menu`) is a separate button. If cards can be dragged, also put a
 * "Move to…" item in `menu`, so keyboard users can move them.
 */
export interface KanbanPerson {
  /** Full name, shown next to the avatar. */
  name: string;
  /** Photo URL. Initials show without it. */
  src?: string;
}

export interface KanbanCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** The item's name ("Redesign the onboarding emails"). */
  title: React.ReactNode;
  /** Heading level of the title. Default `h3` (cards sit under a column heading); one below that heading. */
  titleAs?: "h2" | "h3" | "h4" | "h5" | "p";
  /** Figma "Avatar": who owns the item. */
  owner?: KanbanPerson;
  /** Figma "Date": due or created date, as text ("21 Jan 2025"). */
  date?: React.ReactNode;
  /** Figma "Details": short icon rows (location, due date), each a `{ icon, label }`. */
  details?: { icon: React.ReactNode; label: React.ReactNode }[];
  /** Figma "Description": one or two lines. Leave it out on dense boards. */
  description?: React.ReactNode;
  /** Figma "Status", "Badges" and "Tags": Badges for status, Tags for categories. */
  badges?: React.ReactNode;
  /** Figma "Comments": the number of comments. */
  comments?: number;
  /** Figma "Attachments": the number of attached files. */
  attachments?: number;
  /** Opens the full item (in a SidePanel). Makes the title a button covering the card. */
  onOpen?: () => void;
  /** Opens the full item on its own page. Makes the title a link covering the card. */
  href?: string;
  /** DropdownMenuItems behind the card's "More" button (Edit, Move to…, Delete). */
  menu?: React.ReactNode;
  /** Smaller card for inside a KanbanCardGroup: no shadow ring change, tighter padding. */
  compact?: boolean;
}

/** One item on a board column (Figma Kanban Card, Type=Single). Show only what people scan for. */
const KanbanCard = React.forwardRef<HTMLElement, KanbanCardProps>(
  (
    { className, title, titleAs: Title = "h3", owner, date, details, description, badges, comments, attachments, onOpen, href, menu, compact = false, ...props },
    ref
  ) => {
    const titleText = typeof title === "string" ? title : "item";
    const cover = "outline-none text-left after:absolute after:inset-0 after:rounded-container-md after:content-[''] focus-visible:after:shadow-focus-base";
    return (
      <article
        ref={ref}
        className={cn(
          "relative flex flex-col gap-gap-5 rounded-container-md bg-surface text-primary shadow-default transition-shadow duration-fast",
          compact ? "p-gap-5" : "p-gap-7",
          (onOpen || href) && "hover:shadow-elevation-low",
          className
        )}
        {...props}
      >
        {owner && (
          <div className="flex items-center justify-between gap-gap-5">
            <span className="flex min-w-0 items-center gap-gap-3">
              <Avatar size="xsmall" name={owner.name} src={owner.src} alt="" />
              <span className="truncate type-caption-medium text-primary">{owner.name}</span>
            </span>
            {menu != null && <CardMenu label={`More actions for ${titleText}`}>{menu}</CardMenu>}
          </div>
        )}
        {date != null && <p className="m-0 type-caption-medium text-secondary">{date}</p>}
        {details != null && details.length > 0 && (
          <ul className="m-0 flex list-none flex-col gap-gap-3 p-0">
            {details.map((d, i) => (
              <li key={i} className="flex items-center gap-gap-3 type-caption-medium text-secondary [&_svg]:size-size-9 [&_svg]:shrink-0">
                <span aria-hidden="true" className="inline-flex">{d.icon}</span>
                <span className="min-w-0 truncate">{d.label}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-start justify-between gap-gap-5">
          <Title className="m-0 min-w-0 type-label-strong-small text-primary">
            {onOpen ? (
              <button type="button" onClick={onOpen} className={cn(cover, "cursor-pointer")}>
                {title}
              </button>
            ) : href ? (
              <a href={href} className={cover}>
                {title}
              </a>
            ) : (
              title
            )}
          </Title>
          {menu != null && !owner && <CardMenu label={`More actions for ${titleText}`}>{menu}</CardMenu>}
        </div>
        {description != null && <p className="m-0 line-clamp-2 type-body-small text-secondary">{description}</p>}
        {(badges != null || comments != null) && (
          <div className="flex items-center justify-between gap-gap-5">
            <div className="flex min-w-0 flex-wrap items-center gap-gap-3">{badges}</div>
            {comments != null && (
              <span className="flex shrink-0 items-center gap-gap-2 type-caption-medium text-secondary [&_svg]:size-size-9">
                <MessageSquare aria-hidden="true" />
                <span className="sr-only">Comments:</span>
                {comments}
              </span>
            )}
          </div>
        )}
        {attachments != null && attachments > 0 && (
          <p className="m-0 flex items-center gap-gap-3 border-t border-subtle pt-gap-5 type-caption-medium text-secondary [&_svg]:size-size-9">
            <FileText aria-hidden="true" />
            {attachments} {attachments === 1 ? "attachment" : "attachments"}
          </p>
        )}
      </article>
    );
  }
);
KanbanCard.displayName = "KanbanCard";

function CardMenu({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="relative z-10">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <IconButton size="xsmall" icon={<MoreHorizontal />} aria-label={label} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">{children}</DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}

export interface KanbanCardGroupProps extends React.HTMLAttributes<HTMLElement> {
  /** Who the group belongs to (shown at the top). */
  owner?: KanbanPerson;
  /** A date line under the owner. */
  date?: React.ReactNode;
  /** A short age or time at the top right ("6d"). */
  age?: React.ReactNode;
  /** Names the group for screen readers ("Ryan Gosling's tasks"). Defaults to the owner's name. */
  label?: string;
  /** How many more items are hidden. Shows a "View +N" button. */
  moreCount?: number;
  /** Shows the hidden items. */
  onShowMore?: () => void;
  /** The KanbanCards in the group (pass `compact`). */
  children: React.ReactNode;
}

/** Several related items in one block on a board column (Figma Kanban Card, Type=Group). */
const KanbanCardGroup = React.forwardRef<HTMLElement, KanbanCardGroupProps>(
  ({ className, owner, date, age, label, moreCount, onShowMore, children, ...props }, ref) => (
    <section
      ref={ref}
      aria-label={label ?? (owner ? `${owner.name}'s items` : undefined)}
      className={cn("flex flex-col gap-gap-3 rounded-container-lg bg-surface-muted p-gap-3 text-primary", className)}
      {...props}
    >
      {(owner || age || date) && (
        <div className="flex flex-col gap-gap-3 px-gap-3 pt-gap-3">
          <div className="flex items-center justify-between gap-gap-5">
            {owner ? (
              <span className="flex min-w-0 items-center gap-gap-3">
                <Avatar size="xsmall" name={owner.name} src={owner.src} alt="" />
                <span className="truncate type-caption-medium text-primary">{owner.name}</span>
              </span>
            ) : (
              <span />
            )}
            {age != null && <span className="type-caption-medium text-secondary">{age}</span>}
          </div>
          {date != null && <p className="m-0 type-caption-medium text-secondary">{date}</p>}
        </div>
      )}
      <div className="flex flex-col gap-gap-3">{children}</div>
      {moreCount != null && moreCount > 0 && (
        <button
          type="button"
          onClick={onShowMore}
          className="w-fit cursor-pointer rounded-control-sm px-gap-3 pb-gap-2 type-caption-strong-medium text-secondary transition-colors hover:text-primary focus-visible:shadow-focus-base focus-visible:outline-none"
        >
          View +{moreCount}
        </button>
      )}
    </section>
  )
);
KanbanCardGroup.displayName = "KanbanCardGroup";

export { KanbanCard, KanbanCardGroup };
