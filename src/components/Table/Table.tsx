"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "@/icons";
import { cn } from "@/lib/utils";
import { TruncatedText } from "../_shared/TruncatedText";

/**
 * Table — Figma: StudioKIT 2.0 › Table: Column (9234:85146) + Table Cell (9233:69238).
 * Descriptions: docs/figma-descriptions/column.md, table-cell.md
 *
 * Real <table> markup. Figma property → prop:  Size → size (on Table) · Selected → TableRow selected ·
 * Type (Header / Text / Number …) → TableHead / TableCell (+ numeric) · Sorting → TableHead sort.
 * Rows: small 40 · medium 48 · large 64 (Size/16, /18, /19), 1px border/default divider;
 * hover bg/fill/ghost-hover; selected bg/fill/brand-subtle.
 * Header: 36px (Size/15), 1px border/default divider, Caption/Strong/Medium in text/secondary.
 * Cells: Label/Small (Label/Medium when large); the first column in text/body, the others in text/secondary;
 * numbers Number/Small, right-aligned with tabular figures. Single-line rows: size small; rows with a
 * description: medium.
 * Column Divider (Figma 9233:69190): `freeze` on a column's TableHead and TableCells keeps it in place while the table
 * scrolls sideways, with the Freeze divider (1px border/default) on its right; once the content scrolls under it,
 * the divider becomes Freeze (Scrolling): border/strong plus Shadow/Elevation/Low. Freeze the first column only
 * (a name column); for more, set `style={{ left }}` on the next frozen column.
 */
type TableSize = "small" | "medium" | "large";
const TableSizeContext = React.createContext<TableSize>("medium");

// Frozen (sticky) column: opaque so content scrolls under it, keeps the row's hover and selected tint, and draws the
// Column Divider on its right edge. `data-scrolled` on the scroll box switches it to the Freeze (Scrolling) look.
const frozenClass = [
  "sticky left-0 z-[1] bg-surface", // token-lint-ignore: lifts the frozen column above the cells that scroll under it
  "[tbody_tr:hover_&]:bg-surface-hover [tr[data-selected=true]_&]:bg-surface-selected",
  "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:border-r after:border-default after:content-['']",
  "[[data-scrolled=true]_&]:shadow-elevation-low [[data-scrolled=true]_&]:after:border-strong",
].join(" ");
const rowHeight: Record<TableSize, string> = { small: "h-size-16", medium: "h-size-18", large: "h-size-19" };

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Figma Size: row height small (40) · medium (48, default) · large (64). */
  size?: TableSize;
}

/** Data table with real <table> markup (Figma Column + Table Cell). Compose with TableHeader, TableBody, TableRow, TableHead and TableCell. */
const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, size = "medium", ...props }, ref) => {
  const [scrolled, setScrolled] = React.useState(false);
  return (
    <TableSizeContext.Provider value={size}>
      <div className="w-full overflow-x-auto" data-scrolled={scrolled || undefined} onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 0)}>
        <table ref={ref} className={cn("w-full border-collapse text-left text-body", className)} {...props} />
      </div>
    </TableSizeContext.Provider>
  );
});
Table.displayName = "Table";

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("border-b border-default", className)} {...props} />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>((props, ref) => (
  <tbody ref={ref} {...props} />
));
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
      "border-b border-default transition-colors [tbody_&]:hover:bg-fill-ghost-hover",
      "data-[selected=true]:bg-fill-brand-subtle",
      className,
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  numeric?: boolean;
  /** Current sort of this column; makes the header a sort button. */
  sort?: "ascending" | "descending" | "none";
  onSort?: () => void;
  /** Keeps this column in place while the table scrolls sideways (Figma Column Divider, Freeze). Set it on the column's cells too. */
  freeze?: boolean;
}

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(({ className, numeric, sort, onSort, freeze, children, ...props }, ref) => {
  const SortIcon = sort === "ascending" ? ArrowUp : sort === "descending" ? ArrowDown : ArrowUpDown;
  return (
    <th
      ref={ref}
      scope="col"
      aria-sort={sort}
      className={cn(
        "h-size-15 whitespace-nowrap px-gap-9 align-middle type-caption-strong-medium text-secondary",
        numeric && "text-right",
        freeze && frozenClass,
        className,
      )}
      {...props}
    >
      {sort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "inline-flex items-center gap-gap-3 rounded-control-sm focus-visible:outline-none focus-visible:shadow-focus-base [&_svg]:size-size-9 [&_svg]:text-secondary",
            numeric && "flex-row-reverse",
          )}
        >
          {children}
          <SortIcon aria-hidden />
        </button>
      ) : (
        children
      )}
    </th>
  );
});
TableHead.displayName = "TableHead";

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  numeric?: boolean;
  /** Secondary line under the value (Figma "Description"). */
  description?: React.ReactNode;
  /** Keeps this cell's column in place while the table scrolls sideways (Figma Column Divider, Freeze). */
  freeze?: boolean;
  /**
   * Text stays on one line: past 320px (or the column's width in a `table-fixed` table) it is cut off with "…" and the
   * whole value shows in a tooltip on hover and keyboard focus. `middle` keeps the ending visible (file names, IDs).
   * Applies to text given as a string, for the value and the description.
   */
  truncate?: "end" | "middle";
  /** Let the text wrap onto a second line (then "…"). Off by default: cells stay on one line unless a design asks for this. */
  wrap?: boolean;
}

/** Plain text gets the one-line treatment; anything else (badges, buttons, custom layouts) is left as given. */
const isText = (node: React.ReactNode): node is string | number => typeof node === "string" || typeof node === "number";

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, numeric, description, freeze, truncate, wrap = false, children, ...props }, ref) => {
    const size = React.useContext(TableSizeContext);
    return (
      <td
        ref={ref}
        className={cn(
          // The first column names the row in the body colour; the rest are details in secondary.
          "px-gap-9 align-middle [&:not(:first-child)]:text-secondary",
          !wrap && "whitespace-nowrap",
          rowHeight[size],
          numeric ? "text-right type-number-small tabular-nums" : size === "large" ? "type-label-medium" : "type-label-small",
          freeze && frozenClass,
          className,
        )}
        {...props}
      >
        {isText(children) && !numeric ? <TruncatedText text={String(children)} truncate={truncate} wrap={wrap} className={cn(textCap, wrap && wrapMin)} /> : children}
        {description != null &&
          (isText(description) ? (
            <TruncatedText text={String(description)} truncate={truncate} wrap={wrap} className={cn("type-body-small text-secondary", textCap, wrap && wrapMin)} />
          ) : (
            <div className="type-body-small text-secondary">{description}</div>
          ))}
      </td>
    );
  },
);
TableCell.displayName = "TableCell";

// Widest a text cell grows before it is cut off; a `table-fixed` table's column widths cut it sooner.
const textCap = "max-w-xs";
// Wrapped text keeps a readable width instead of squeezing to its longest word.
const wrapMin = "min-w-size-28";

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
