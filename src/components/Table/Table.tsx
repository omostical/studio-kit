"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "@/icons";
import { cn } from "@/lib/utils";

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
 */
type TableSize = "small" | "medium" | "large";
const TableSizeContext = React.createContext<TableSize>("medium");
const rowHeight: Record<TableSize, string> = { small: "h-size-16", medium: "h-size-18", large: "h-size-19" };

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Figma Size: row height small (40) · medium (48, default) · large (64). */
  size?: TableSize;
}

/** Data table with real <table> markup (Figma Column + Table Cell). Compose with TableHeader, TableBody, TableRow, TableHead and TableCell. */
const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, size = "medium", ...props }, ref) => (
  <TableSizeContext.Provider value={size}>
    <div className="w-full overflow-x-auto">
      <table ref={ref} className={cn("w-full border-collapse text-left text-body", className)} {...props} />
    </div>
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
      "border-b border-default transition-colors [tbody_&]:hover:bg-fill-ghost-hover",
      "data-[selected=true]:bg-fill-brand-subtle",
      className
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
}

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(({ className, numeric, sort, onSort, children, ...props }, ref) => {
  const SortIcon = sort === "ascending" ? ArrowUp : sort === "descending" ? ArrowDown : ArrowUpDown;
  return (
    <th
      ref={ref}
      scope="col"
      aria-sort={sort}
      className={cn("h-size-15 px-gap-9 align-middle type-caption-strong-medium text-secondary", numeric && "text-right", className)}
      {...props}
    >
      {sort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "inline-flex items-center gap-gap-3 rounded-control-sm focus-visible:outline-none focus-visible:shadow-focus-base [&_svg]:size-size-9 [&_svg]:text-secondary",
            numeric && "flex-row-reverse"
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
}

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(({ className, numeric, description, children, ...props }, ref) => {
  const size = React.useContext(TableSizeContext);
  return (
    <td
      ref={ref}
      className={cn(
        // The first column names the row in the body colour; the rest are details in secondary.
        "px-gap-9 align-middle [&:not(:first-child)]:text-secondary",
        rowHeight[size],
        numeric ? "text-right type-number-small tabular-nums" : size === "large" ? "type-label-medium" : "type-label-small",
        className
      )}
      {...props}
    >
      {children}
      {description != null && <div className="type-body-small text-secondary">{description}</div>}
    </td>
  );
});
TableCell.displayName = "TableCell";

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
