"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "@/icons";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { BadgeDefaultsContext } from "../_shared/badge-defaults";

/**
 * Table — Figma: StudioKIT 2.0 › Table: Column (9234:85146) + Table Cell (9233:69238).
 * Descriptions: docs/figma-descriptions/column.md, table-cell.md
 *
 * Real <table> markup. Figma property → prop:  Size → size (on Table) · Selected → TableRow selected ·
 * Type (Header / Text / Number …) → TableHead / TableCell (+ numeric) · Sorting → TableHead sort.
 * Rows: small 40 (one line) · medium 56 (a line + description) · large 64 (Size/16, /19, /20), 1px
 * border/default divider; hover bg/fill/ghost-hover; selected bg/fill/brand-subtle (kept on hover).
 * Header: 36px (Size/15), 1px border/default divider, Caption/Strong/Medium in text/secondary.
 * Cells: Label/Small (Label/Medium when large); the first column in text/body, the others in text/secondary;
 * numbers Number/Small with tabular figures, left-aligned like text (`align="end"` for amounts people compare
 * down a column). An empty cell shows an en dash in text/tertiary.
 *
 * Decided in the Roomwell table lab (Dec 2026): names are text links (`TableLink`), so a clickable name never
 * makes its row taller; numbers on the left; the sort arrow after the label, shown on the sorted column (and on
 * hover, focus and touch screens for the others); every header on one line.
 *
 * Spacing (measured against calm data tables, Dec 2026):
 * - Rows are the same height whatever is in them: 40 / 56 / 64. Cells also pad 8px top and bottom (Gap/5), so a
 *   two-line cell (label + description) gets air above and below instead of touching the dividers.
 * - Cells pad 12px on each side (Gap/7, so 24px between columns); the first and last cells pad 16px (Gap/9) on
 *   their outer side, the Card's padding, so the table lines up with the card title above it.
 * - A description sits 2px (Gap/2) under its label. `leading` (Figma Type Person / Thumbnail) puts an avatar or
 *   thumbnail before the label and description, 8px (Gap/5) away, with both lines aligned to the text.
 * - Text never wraps: every cell and header is one line, and plain text ends in "…" when its column is too narrow
 *   (with `table-fixed` on the Table and a width on narrow columns). Keep a cell to one line plus its description.
 * - Dividers are border/default hairlines between rows; the last row has none (the card's edge closes the table).
 * - Badges inside a table default to small + square (20px, 12px medium text, 6px corners).
 */
type TableSize = "small" | "medium" | "large";
const TableSizeContext = React.createContext<TableSize>("medium");
const rowHeight: Record<TableSize, string> = { small: "h-size-16", medium: "h-size-19", large: "h-size-20" };

const TABLE_BADGES = { size: "small", shape: "square" } as const;

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Figma Size: row height small (40, one line) · medium (56, default: a line and a description) · large (64). */
  size?: TableSize;
}

/**
 * Data table with real <table> markup (Figma Column + Table Cell). Compose with TableHeader, TableBody, TableRow,
 * TableHead and TableCell; names that open something are a `TableLink`. Give every table a name: `aria-label`, or
 * `aria-labelledby` pointing at the card title.
 */
const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, size = "medium", ...props }, ref) => (
  <TableSizeContext.Provider value={size}>
    <BadgeDefaultsContext.Provider value={TABLE_BADGES}>
      {/* data-slot="table": a Card whose last part is a table drops its bottom padding (see Card). */}
      <div data-slot="table" className="w-full overflow-x-auto">
        <table ref={ref} className={cn("w-full border-collapse text-left text-body", className)} {...props} />
      </div>
    </BadgeDefaultsContext.Provider>
  </TableSizeContext.Provider>
));
Table.displayName = "Table";

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("border-b border-default", className)} {...props} />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>((props, ref) => <tbody ref={ref} {...props} />);
TableBody.displayName = "TableBody";

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
}

const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(({ className, selected, ...props }, ref) => (
  <tr
    ref={ref}
    aria-selected={selected || undefined}
    data-selected={selected || undefined}
    className={cn(
      "border-b border-default transition-colors [tbody_&]:hover:bg-fill-ghost-hover [tbody_&:last-child]:border-b-0",
      // Keyboard focus on anything in the row shows on the row, as hover does.
      "[tbody_&]:has-[:focus-visible]:bg-fill-ghost-hover",
      // Selected keeps its fill on hover and focus.
      "data-[selected=true]:bg-fill-brand-subtle data-[selected=true]:hover:bg-fill-brand-subtle data-[selected=true]:has-[:focus-visible]:bg-fill-brand-subtle",
      className
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

/** Where a column's content sits: `start` (default, numbers too) or `end` for amounts people compare down a column. */
type Align = "start" | "end";

export interface TableHeadProps extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, "align"> {
  /** A number column. Numbers sit on the left like text; set `align="end"` on amounts compared down a column. */
  numeric?: boolean;
  /** `end` right-aligns the header (and its sort button) to match an `align="end"` column. Default `start`. */
  align?: Align;
  /**
   * Current sort of this column; makes the header a sort button with the arrow after the label. The arrow shows on
   * the sorted column; unsorted columns show it on hover, keyboard focus and touch screens.
   */
  sort?: "ascending" | "descending" | "none";
  /** Called when the sort button is pressed: flip or set the sort, then pass the new `sort`. */
  onSort?: () => void;
}

/** 12px each side between columns; the first and last cells keep 16px on their outer side (the Card's padding). */
const cellX = "px-gap-7 first:pl-gap-9 last:pr-gap-9";

/**
 * Table text never wraps: plain text (a string, a number, or a list of them) becomes one line that ends in "…" when
 * the column is too narrow. Other content (a link, a Badge) is left as it is; it inherits `white-space: nowrap`,
 * and long text inside it needs its own `block truncate` span.
 */
function oneLine(node: React.ReactNode) {
  const plain = (n: React.ReactNode) => typeof n === "string" || typeof n === "number";
  if (plain(node) || (Array.isArray(node) && node.every((n) => plain(n) || n == null || n === false))) {
    return <span className="block truncate">{node}</span>;
  }
  return node;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- numeric is accepted on headers so a column's head and cells take the same props
const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(({ className, numeric, align = "start", sort, onSort, children, ...props }, ref) => {
  const sorted = sort === "ascending" || sort === "descending";
  const SortIcon = sort === "ascending" ? ArrowUp : sort === "descending" ? ArrowDown : ArrowUpDown;
  return (
    <th
      ref={ref}
      scope="col"
      aria-sort={sort}
      className={cn("h-size-15 whitespace-nowrap align-middle type-caption-strong-medium text-secondary", cellX, align === "end" && "text-right", className)}
      {...props}
    >
      {sort ? (
        // A flex (not inline-flex) button is centred in the cell like plain header text, so every header shares a line.
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "group/sort flex min-w-0 max-w-full items-center gap-gap-3 rounded-control-sm focus-visible:outline-none focus-visible:shadow-focus-base",
            align === "end" && "ml-auto"
          )}
        >
          <span className="min-w-0 truncate">{children}</span>
          <SortIcon
            aria-hidden
            className={cn(
              "size-size-9 shrink-0 text-secondary transition-opacity",
              !sorted && "opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100 pointer-coarse:opacity-100"
            )}
          />
        </button>
      ) : (
        oneLine(children)
      )}
    </th>
  );
});
TableHead.displayName = "TableHead";

export interface TableCellProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, "align"> {
  /** A number: Number/Small with tabular figures, on the left like text unless `align="end"`. */
  numeric?: boolean;
  /** `end` right-aligns the cell, for amounts people compare down a column (totals, balances). Default `start`. */
  align?: Align;
  /** Secondary line under the value (Figma "Description"), 2px below it. One line: it ends in "…" when too long. */
  description?: React.ReactNode;
  /**
   * Figma Type Person / Thumbnail: an Avatar or Thumbnail before the value. The value and description stack beside
   * it, so the description lines up with the name, not with the picture. Give the Avatar `alt=""` (the name is next to it).
   */
  leading?: React.ReactNode;
}

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(({ className, numeric, align = "start", description, leading, children, ...props }, ref) => {
  const size = React.useContext(TableSizeContext);
  // A missing value is an en dash, never a blank cell; screen readers hear "No value".
  if (children == null || children === "" || children === false) {
    children = (
      <span className="relative block">
        <span aria-hidden className="text-tertiary">
          –
        </span>
        <span className="sr-only">No value</span>
      </span>
    );
  }
  const text =
    description != null ? (
      <div className="flex min-w-0 flex-col gap-gap-2">
        <div className="min-w-0">{oneLine(children)}</div>
        <div className="min-w-0 truncate type-body-small text-secondary">{description}</div>
      </div>
    ) : (
      oneLine(children)
    );
  return (
    <td
      ref={ref}
      className={cn(
        // The first column names the row in the body colour; the rest are details in secondary.
        "whitespace-nowrap py-gap-5 align-middle [&:not(:first-child)]:text-secondary",
        cellX,
        rowHeight[size],
        numeric ? "type-number-small tabular-nums" : size === "large" ? "type-label-medium" : "type-label-small",
        align === "end" && "text-right",
        className
      )}
      {...props}
    >
      {leading != null ? (
        <div className="flex min-w-0 items-center gap-gap-5">
          <span className="flex shrink-0">{leading}</span>
          <div className="min-w-0 flex-1">{text}</div>
        </div>
      ) : (
        text
      )}
    </td>
  );
});
TableCell.displayName = "TableCell";

export interface TableLinkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Go somewhere: renders an `<a>`. Leave it out for an action (open a side panel): renders a `<button>`. */
  href?: string;
  /** Render as the child element, e.g. a `next/link` `<Link href>`; its text is kept to one line. */
  asChild?: boolean;
}

/**
 * The row's name when it opens something (Figma Table Cell name link). Text height, no box: a clickable name keeps
 * the row's height and lines up with its description. One line, ending in "…"; underline on hover; focus ring; the
 * click area is 28px tall and the cell's width (larger than the text, without making the row taller).
 */
const tableLink =
  "relative block w-full min-w-0 rounded-control-sm text-left text-inherit hover:underline focus-visible:outline-none focus-visible:shadow-focus-base after:absolute after:inset-x-0 after:-inset-y-gap-3";

const TableLink = React.forwardRef<HTMLButtonElement, TableLinkProps>(({ className, href, asChild, children, ...props }, ref) => {
  if (asChild && React.isValidElement<{ children?: React.ReactNode }>(children)) {
    // Slot merges the class, ref and handlers onto the child (e.g. next/link); its text is kept to one line.
    return (
      <Slot ref={ref} className={cn(tableLink, className)} {...props}>
        {React.cloneElement(children, undefined, <span className="block truncate">{children.props.children}</span>)}
      </Slot>
    );
  }
  const text = <span className="block truncate">{children}</span>;
  if (href != null) {
    return (
      <a href={href} className={cn(tableLink, className)} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {text}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className={cn(tableLink, className)} {...props}>
      {text}
    </button>
  );
});
TableLink.displayName = "TableLink";

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableLink };
