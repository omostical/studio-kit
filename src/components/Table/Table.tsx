"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "@/icons";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { BadgeSizeContext } from "../_shared/badge-defaults";
import { TruncatedText } from "../_shared/TruncatedText";
import { Tooltip } from "../Tooltip";

/**
 * Table — Figma: StudioKIT 2.0 › Table: Column (9234:85146) + Table Cell (9233:69238).
 * Descriptions: docs/figma-descriptions/column.md, table-cell.md
 *
 * Real <table> markup. Figma property → prop:  Size → size (on Table) · Selected → TableRow selected ·
 * Type (Header / Text / Number …) → TableHead / TableCell (+ numeric) · Sorting → TableHead sort.
 * Rows: small 40 · medium 56 · large 64 (Size/16, /19, /20), 1px border/default divider between rows, none after the
 * last; hover bg/fill/ghost-hover; selected bg/fill/brand-subtle, kept on hover.
 * Header: 36px (Size/15), 1px border/default divider, Caption/Strong/Medium in text/secondary.
 * Cells: Label/Small (Label/Medium when large); the first column in text/body, the others in text/secondary;
 * numbers Number/Small with tabular figures: amounts on the right, counts on the left (`align="start"`). Single-line
 * rows: size small; rows with a description: medium. A missing value shows a dash.
 * Spacing: 12px (Gap/7) each side of a cell, 24px between columns; the first and last cells keep 16px (Gap/9) on their
 * outer side, in line with the Card's title. Badges inside default to small.
 * These come from the Table review (/prototypes/table-review, 2026-12-24), and Figma still has the earlier values.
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
  "[tbody_tr:not([data-selected]):hover_&]:bg-surface-hover [tr[data-selected=true]_&]:bg-surface-selected",
  "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:border-r after:border-default after:content-['']",
  "[[data-scrolled=true]_&]:shadow-elevation-low [[data-scrolled=true]_&]:after:border-strong",
].join(" ");
const rowHeight: Record<TableSize, string> = { small: "h-size-16", medium: "h-size-19", large: "h-size-20" };
/** 24px between columns; the outer edges keep the Card's 16px. */
const cellX = "px-gap-7 first:pl-gap-9 last:pr-gap-9";

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Figma Size: row height small (40, one line) · medium (56, default: a line and a description) · large (64). */
  size?: TableSize;
}

/** Data table with real <table> markup (Figma Column + Table Cell). Compose with TableHeader, TableBody, TableRow, TableHead and TableCell; a name that opens something is a TableLink. */
const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, size = "medium", ...props }, ref) => {
  const [scrolled, setScrolled] = React.useState(false);
  return (
    <TableSizeContext.Provider value={size}>
      <BadgeSizeContext.Provider value="small">
        {/* data-slot: a Card that ends with a table drops its bottom padding (Card.tsx). */}
        <div
          data-slot="table"
          className="w-full overflow-x-auto"
          data-scrolled={scrolled || undefined}
          onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 0)}
        >
          <table ref={ref} className={cn("w-full border-collapse text-left text-body", className)} {...props} />
        </div>
      </BadgeSizeContext.Provider>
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
      "border-b border-default transition-colors [tbody_&:last-child]:border-b-0",
      // A selected row keeps its tint under the pointer.
      selected ? "bg-fill-brand-subtle" : "[tbody_&]:hover:bg-fill-ghost-hover",
      className,
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

/** Which side a column sits on: `start` (left) or `end` (right). */
type Align = "start" | "end";

export interface TableHeadProps extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, "align"> {
  /** A column of numbers. Sits on the right, for amounts people compare; add `align="start"` for counts. */
  numeric?: boolean;
  /** `start` (left, the default) or `end` (right, the default when `numeric`). Set the same on the column's cells. */
  align?: Align;
  /**
   * Current sort of this column; makes the header a sort button. The arrow shows on the sorted column; on the others it
   * appears on hover, keyboard focus and touch screens.
   */
  sort?: "ascending" | "descending" | "none";
  /** Called when the sort button is pressed: change the order of your rows, then pass the new `sort`. */
  onSort?: () => void;
  /** Keeps this column in place while the table scrolls sideways (Figma Column Divider, Freeze). Set it on the column's cells too. */
  freeze?: boolean;
}

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(({ className, numeric, align = numeric ? "end" : "start", sort, onSort, freeze, children, ...props }, ref) => {
  const SortIcon = sort === "ascending" ? ArrowUp : sort === "descending" ? ArrowDown : ArrowUpDown;
  return (
    <th
      ref={ref}
      scope="col"
      aria-sort={sort}
      className={cn(
        "h-size-15 whitespace-nowrap align-middle type-caption-strong-medium text-secondary",
        cellX,
        align === "end" && "text-right",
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
            // flex, not inline-flex: the button then sits on the same line as plain header text.
            "group/sort flex items-center gap-gap-3 rounded-control-sm focus-visible:outline-none focus-visible:shadow-focus-base",
            align === "end" && "ml-auto",
          )}
        >
          {children}
          <SortIcon
            aria-hidden
            className={cn(
              "size-size-9 shrink-0 text-secondary transition-opacity",
              sort === "none" && "opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100 pointer-coarse:opacity-100",
            )}
          />
        </button>
      ) : (
        children
      )}
    </th>
  );
});
TableHead.displayName = "TableHead";

export interface TableCellProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, "align"> {
  /** The value. When it's missing (`null`, `undefined` or `""`) the cell shows a dash, read as "No value"; `{false}` leaves it blank. */
  children?: React.ReactNode;
  /** A number, in tabular figures. Sits on the right, for amounts people compare; add `align="start"` for counts. */
  numeric?: boolean;
  /** `start` (left, the default) or `end` (right, the default when `numeric`). Match the column's TableHead. */
  align?: Align;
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

/** A missing value: a dash to look at, words to hear. */
const noValue = (
  <span className="relative">
    <span aria-hidden="true">–</span>
    <span className="sr-only">No value</span>
  </span>
);

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, numeric, align = numeric ? "end" : "start", description, freeze, truncate, wrap = false, children, ...props }, ref) => {
    const size = React.useContext(TableSizeContext);
    const missing = children == null || children === "";
    return (
      <td
        ref={ref}
        className={cn(
          // The first column names the row in the body colour; the rest are details in secondary.
          "align-middle [&:not(:first-child)]:text-secondary",
          cellX,
          // Two lines of wrapped text can outgrow the row, so they keep their own space from the dividers.
          wrap ? "py-gap-5" : "whitespace-nowrap",
          rowHeight[size],
          numeric ? "type-number-small tabular-nums" : size === "large" ? "type-label-medium" : "type-label-small",
          align === "end" && "text-right",
          freeze && frozenClass,
          className,
        )}
        {...props}
      >
        {missing ? noValue : isText(children) && !numeric ? <TruncatedText text={String(children)} truncate={truncate} wrap={wrap} className={cn(textCap, wrap && wrapMin)} /> : children}
        {description != null &&
          (isText(description) ? (
            <TruncatedText text={String(description)} truncate={truncate} wrap={wrap} className={cn("mt-gap-2 type-body-small text-secondary", textCap, wrap && wrapMin)} />
          ) : (
            <div className="mt-gap-2 type-body-small text-secondary">{description}</div>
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

export interface TableLinkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Go to a page: renders an `<a>`. Leave it out for an action, such as opening a side panel: renders a `<button>`. */
  href?: string;
  /** Render as the child element instead, e.g. a `next/link` `<Link href>`. */
  asChild?: boolean;
}

// Text height, so the name lines up with its description and never grows the row; the click area is 28px tall.
const linkClass =
  "relative block w-full min-w-0 rounded-control-sm text-left text-inherit no-underline hover:underline focus-visible:outline-none focus-visible:shadow-focus-base after:absolute after:inset-x-0 after:-inset-y-gap-3 after:content-['']";

/** The row's name when it opens something. One line; a name that is cut off shows in full in a tooltip. */
const TableLink = React.forwardRef<HTMLButtonElement, TableLinkProps>(({ className, href, asChild, children, ...props }, ref) => {
  const textRef = React.useRef<HTMLSpanElement>(null);
  const [fullText, setFullText] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const measure = () => setFullText(el.scrollWidth > el.clientWidth + 1 ? el.textContent : null);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [children]);

  const line = (content: React.ReactNode) => (
    <span ref={textRef} className="block truncate">
      {content}
    </span>
  );
  const shared = { ...props, className: cn(linkClass, className) };

  let link: React.ReactElement;
  if (asChild && React.isValidElement<{ children?: React.ReactNode }>(children)) {
    link = (
      <Slot ref={ref} {...shared}>
        {React.cloneElement(children, undefined, line(children.props.children))}
      </Slot>
    );
  } else if (href != null) {
    link = (
      <a ref={ref as unknown as React.Ref<HTMLAnchorElement>} href={href} {...(shared as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {line(children)}
      </a>
    );
  } else {
    link = (
      <button ref={ref} type="button" {...shared}>
        {line(children)}
      </button>
    );
  }
  return (
    <Tooltip content={fullText} open={open && fullText != null} onOpenChange={setOpen}>
      {link}
    </Tooltip>
  );
});
TableLink.displayName = "TableLink";

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableLink };
