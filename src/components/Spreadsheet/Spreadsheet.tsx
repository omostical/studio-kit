"use client";

import * as React from "react";
import { CircleAlert, CreditCard } from "@/icons";
import { cn } from "@/lib/utils";
import { Avatar } from "../Avatar";
import { Badge, type BadgeStatus } from "../Badge";
import { Checkbox } from "../Checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "../DropdownMenu";
import { ProgressBar } from "../ProgressBar";
import { Switch } from "../Switch";
import { Tag } from "../Tag";
import { Thumbnail, type ThumbnailType } from "../Thumbnail";
import { Tooltip } from "../Tooltip";

/**
 * Spreadsheet — Figma: StudioKIT 2.0 › Spreadsheet Column (10590:65508) + Spreadsheet Cell (10590:65934).
 * Descriptions: docs/figma-descriptions/spreadsheet-column.md, spreadsheet-cell.md
 *
 * A grid for editing many values in place. Use Table for read-mostly data.
 * Figma property → prop:  Spreadsheet Column → a `columns` entry · Column/Cell Type → `type` (text · number ·
 * checkbox · switch · status · tags · progress · person · thumbnail · icon · payment-method · empty) ·
 * Cell Size (Small · Medium) → size · Selected → the active cell · Chevron → shown on `status` cells.
 * Cells: small 40 (Size/16) · medium 48 (Size/18) tall, 12px (Gap/7) side padding, 1px border/default grid lines;
 * header 36 (Size/15) on bg/surface-section, Caption/Strong/Medium text/secondary, sticky at the top. Text
 * Label/Small; numbers Number/Small, right-aligned. Hover bg/surface-hover; the active cell has a 2px
 * border/brand-strong outline; an invalid value shows a danger outline and icon, and its message (also the cell's
 * description) on its own line under the grid.
 * Keyboard (ARIA grid pattern): one tab stop; arrow keys, Home/End and Ctrl+Home/End move; Enter or typing edits a
 * text or number cell, Enter saves and moves down, Escape cancels, Tab saves; Space or Enter toggles checkbox and
 * switch cells; Enter opens a status cell's options.
 */
export type SpreadsheetCellType =
  "text" | "number" | "checkbox" | "switch" | "status" | "tags" | "progress" | "person" | "thumbnail" | "icon" | "payment-method" | "empty";

export interface SpreadsheetStatusOption {
  /** Stored value. */
  value: string;
  /** Text shown in the Badge. */
  label: string;
  /** Badge status (colour); the label always says it in words. */
  status: BadgeStatus;
}

export interface SpreadsheetColumn<Row> {
  /** The row field this column shows. */
  key: Extract<keyof Row, string>;
  /** Header text. Also names the cells for screen readers. */
  header: string;
  /** Figma "Type". Default `text`. Editable types: text, number, checkbox, switch, status (with `options`). */
  type?: SpreadsheetCellType;
  /**
   * Column width: small 80–112 · medium (default) 112–160 · large 144–256 px. Text longer than the column stays on
   * one line and is cut off with "…"; the full value shows in a tooltip on hover and keyboard focus.
   */
  width?: "small" | "medium" | "large";
  /**
   * Where long text is cut. `end` (default for text): "Linen shirt with…". `middle` (default for payment-method): keeps
   * the end visible, for values people tell apart by their ending ("Master… •••• 4444", "invoice-20…0042.pdf").
   */
  truncate?: "end" | "middle";
  /** Let text wrap onto a second line (then "…"). Off by default: cells stay on one line unless a column asks for this. */
  wrap?: boolean;
  /** For `status`: the values people can pick. */
  options?: SpreadsheetStatusOption[];
  /** Read-only column: cells can be selected but not edited. */
  readOnly?: boolean;
  /** Check a new value. Return the message that says how to fix it, or nothing when it's valid. */
  validate?: (value: unknown, row: Row) => string | undefined;
}

export interface SpreadsheetProps<Row> extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** The columns, in order. */
  columns: SpreadsheetColumn<Row>[];
  /** The rows. Each value's shape follows its column type (see `SpreadsheetCell`). */
  rows: Row[];
  /** Called when a cell is edited. Update your rows with the new value. */
  onCellChange?: (rowIndex: number, key: Extract<keyof Row, string>, value: unknown) => void;
  /** Figma Cell "Size": small 40 · medium 48 (default). */
  size?: "small" | "medium";
  /** Names the grid ("Products"). Required: a grid has no visible name of its own. */
  "aria-label": string;
  /** Unique key per row. Defaults to the row index. */
  getRowKey?: (row: Row, index: number) => React.Key;
}

const widthClass = {
  small: "min-w-size-22",
  medium: "min-w-size-25",
  large: "min-w-size-27",
} as const;
// The cap on a cell's content: past it, text is cut off instead of widening the column (max-width on a td is ignored).
const maxWidthClass = {
  small: "max-w-size-25",
  medium: "max-w-size-28",
  large: "max-w-3xs",
} as const;

/** Is any text in this cell cut off (one line wider than its box, or wrapped text taller than its two lines)? */
function isTruncated(cell: HTMLElement | undefined) {
  if (!cell) return false;
  return Array.from(cell.querySelectorAll<HTMLElement>("[data-truncate]")).some(
    (n) => n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1,
  );
}

/** The full value of a cell as plain text, for the tooltip of cut-off text. Empty for types that never cut off. */
function cellText(type: SpreadsheetCellType, value: unknown): string {
  switch (type) {
    case "text":
      return value == null ? "" : String(value);
    case "tags":
      return Array.isArray(value) ? value.map(String).join(", ") : "";
    case "person":
    case "thumbnail":
      return (value as { name?: string } | null)?.name ?? "";
    case "payment-method": {
      const pm = (value ?? {}) as { brand?: string; last4?: string };
      return pm.brand ? `${pm.brand} ending ${pm.last4 ?? ""}`.trim() : "";
    }
    default:
      return "";
  }
}

export interface SpreadsheetCellProps {
  /** Figma "Type": how the value is shown. */
  type: SpreadsheetCellType;
  /**
   * The value. text/number: string or number · checkbox/switch: boolean · status: an option value · tags: string[] ·
   * progress: 0–100 · person: `{ name, src? }` · thumbnail: `{ name, type?, src? }` · icon: a React node ·
   * payment-method: `{ brand, last4 }`.
   */
  value: unknown;
  /** Header of the column, used for accessible names of controls in the cell. */
  header: string;
  /** For `status`: the options to look the label up in. */
  options?: SpreadsheetStatusOption[];
  /** For checkbox and switch: toggles the value. */
  onToggle?: () => void;
  /** Where long text is cut: `end` or `middle` (keeps the end). Defaults: text `end`, payment-method `middle`. */
  truncate?: "end" | "middle";
  /** Let text wrap onto a second line. Off by default. */
  wrap?: boolean;
}

/** The content of one spreadsheet cell, by type (Figma Spreadsheet Cell). Used by Spreadsheet; exported for custom grids. */
function SpreadsheetCell({ type, value, header, options, onToggle, truncate, wrap = false }: SpreadsheetCellProps) {
  switch (type) {
    case "empty":
      return null;
    case "number":
      return <span className="block w-full text-right type-number-small tabular-nums">{value == null ? "" : String(value)}</span>;
    case "checkbox":
      return <Checkbox size="small" checked={Boolean(value)} aria-label={header} tabIndex={-1} onCheckedChange={() => onToggle?.()} />;
    case "switch":
      return <Switch size="small" checked={Boolean(value)} aria-label={header} tabIndex={-1} onCheckedChange={() => onToggle?.()} />;
    case "status": {
      const opt = options?.find((o) => o.value === value);
      return opt ? (
        <Badge status={opt.status} size="small">
          {opt.label}
        </Badge>
      ) : (
        <span className="text-tertiary">—</span>
      );
    }
    case "tags":
      return (
        <span data-truncate className="flex min-w-0 gap-gap-3 overflow-hidden [&>*]:shrink-0">
          {(Array.isArray(value) ? value : []).map((t) => (
            <Tag key={String(t)} size="small" color="brand">
              {String(t)}
            </Tag>
          ))}
        </span>
      );
    case "progress":
      return <ProgressBar type="circle" label={header} value={Number(value) || 0} />;
    case "person": {
      const p = (value ?? {}) as { name?: string; src?: string };
      return p.name ? (
        <span className="flex min-w-0 items-center gap-gap-3">
          <Avatar size="xsmall" name={p.name} src={p.src} alt="" className="shrink-0" />
          <span data-truncate className="min-w-0 truncate">
            {p.name}
          </span>
        </span>
      ) : null;
    }
    case "thumbnail": {
      const t = (value ?? {}) as {
        name?: string;
        type?: ThumbnailType;
        src?: string;
      };
      return t.name ? (
        <span className="flex min-w-0 items-center gap-gap-3">
          <Thumbnail size="small" type={t.type} src={t.src} className="shrink-0" />
          <span data-truncate className="min-w-0 truncate">
            {t.name}
          </span>
        </span>
      ) : null;
    }
    case "icon":
      return <span className="inline-flex text-secondary [&_svg]:size-size-9">{value as React.ReactNode}</span>;
    case "payment-method": {
      const m = (value ?? {}) as { brand?: string; last4?: string };
      if (!m.brand) return null;
      const ending = (
        <>
          <span aria-hidden="true">•••• </span>
          <span className="sr-only">ending </span>
          {m.last4}
        </>
      );
      return (
        <span className="flex min-w-0 items-center gap-gap-3 [&>svg]:size-size-9 [&>svg]:shrink-0 [&>svg]:text-secondary">
          <CreditCard aria-hidden="true" />
          {(truncate ?? "middle") === "middle" ? (
            // The brand gives way first; the last four digits, which people check, always stay.
            <span className="flex min-w-0 gap-gap-2">
              <span data-truncate className="min-w-0 truncate">
                {m.brand}
              </span>
              <span className="shrink-0 whitespace-nowrap">{ending}</span>
            </span>
          ) : (
            <span data-truncate className="min-w-0 truncate">
              {m.brand} {ending}
            </span>
          )}
        </span>
      );
    }
    default: {
      const text = value == null ? "" : String(value);
      if (wrap)
        return (
          <span data-truncate className="line-clamp-2 whitespace-normal break-words">
            {text}
          </span>
        );
      if (truncate === "middle" && text.length > 12) {
        // Keep the last 6 characters (an ID's or file name's ending); cut the start.
        return (
          <span className="flex min-w-0">
            <span data-truncate className="min-w-0 truncate">
              {text.slice(0, -6)}
            </span>
            <span className="shrink-0 whitespace-pre">{text.slice(-6)}</span>
          </span>
        );
      }
      return (
        <span data-truncate className="block truncate">
          {text}
        </span>
      );
    }
  }
}

type Pos = { r: number; c: number };

/** Edit many values in place, like a spreadsheet (Figma Spreadsheet Column + Cell). ARIA grid with full keyboard support. */
function Spreadsheet<Row extends Record<string, unknown>>({
  className,
  columns,
  rows,
  onCellChange,
  size = "medium",
  getRowKey,
  ...props
}: SpreadsheetProps<Row>) {
  const [active, setActive] = React.useState<Pos>({ r: 0, c: 0 });
  const [editing, setEditing] = React.useState<{
    pos: Pos;
    draft: string;
  } | null>(null);
  const [menuFor, setMenuFor] = React.useState<Pos | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  // The one cell whose cut-off text is showing in a tooltip (opened on hover or keyboard focus, only when cut off).
  const [tipFor, setTipFor] = React.useState<string | null>(null);
  const cellRefs = React.useRef(new Map<string, HTMLTableCellElement>());
  const errorId = React.useId();
  const id = (p: Pos) => `${p.r}:${p.c}`;
  // Focus moves in a layout effect, right after the render that moved the active cell, so the next key press
  // already lands on the new cell (a requestAnimationFrame would let fast typing reach the page instead).
  const pendingFocus = React.useRef<Pos | null>(null);
  const [focusTick, setFocusTick] = React.useState(0);
  const focusCell = (p: Pos) => {
    pendingFocus.current = p;
    setFocusTick((t) => t + 1);
  };
  React.useLayoutEffect(() => {
    const p = pendingFocus.current;
    if (!p) return;
    pendingFocus.current = null;
    cellRefs.current.get(id(p))?.focus();
  }, [focusTick, editing]);

  const move = (p: Pos) => {
    const r = Math.max(0, Math.min(rows.length - 1, p.r));
    const c = Math.max(0, Math.min(columns.length - 1, p.c));
    setActive({ r, c });
    focusCell({ r, c });
  };

  const commit = (p: Pos, value: unknown) => {
    const col = columns[p.c];
    const message = col.validate?.(value, rows[p.r]);
    setErrors((e) => {
      const next = { ...e };
      if (message) next[id(p)] = message;
      else delete next[id(p)];
      return next;
    });
    onCellChange?.(p.r, col.key, value);
  };

  const editable = (c: number) => {
    const col = columns[c];
    const t = col.type ?? "text";
    return !col.readOnly && (t === "text" || t === "number" || t === "checkbox" || t === "switch" || (t === "status" && !!col.options));
  };

  const activate = (p: Pos, initial?: string) => {
    if (!editable(p.c)) return;
    const col = columns[p.c];
    const t = col.type ?? "text";
    const value = rows[p.r][col.key];
    if (t === "checkbox" || t === "switch") commit(p, !value);
    else if (t === "status") setMenuFor(p);
    else
      setEditing({
        pos: p,
        draft: initial ?? (value == null ? "" : String(value)),
      });
  };

  const finishEdit = (save: boolean, then?: Pos | "stay" | "leave") => {
    if (!editing) return;
    const { pos, draft } = editing;
    if (save) {
      const t = columns[pos.c].type ?? "text";
      commit(pos, t === "number" ? (draft.trim() === "" ? null : Number(draft)) : draft);
    }
    setEditing(null);
    if (then === "leave") return; // focus went elsewhere (a click outside): don't pull it back
    if (then && then !== "stay") move(then);
    else focusCell(pos);
  };

  const onCellKeyDown = (e: React.KeyboardEvent, p: Pos) => {
    if (editing || menuFor) return;
    const last = { r: rows.length - 1, c: columns.length - 1 };
    const keys: Record<string, () => void> = {
      ArrowUp: () => move({ ...p, r: p.r - 1 }),
      ArrowDown: () => move({ ...p, r: p.r + 1 }),
      ArrowLeft: () => move({ ...p, c: p.c - 1 }),
      ArrowRight: () => move({ ...p, c: p.c + 1 }),
      Home: () => move(e.ctrlKey || e.metaKey ? { r: 0, c: 0 } : { ...p, c: 0 }),
      End: () => move(e.ctrlKey || e.metaKey ? last : { ...p, c: last.c }),
      Enter: () => activate(p),
      F2: () => activate(p),
      " ": () => {
        const t = columns[p.c].type ?? "text";
        if (t === "checkbox" || t === "switch") activate(p);
      },
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
      return;
    }
    const t = columns[p.c].type ?? "text";
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && (t === "text" || t === "number")) {
      e.preventDefault();
      activate(p, e.key);
    }
  };

  const rowHeight = size === "small" ? "h-size-16" : "h-size-18";
  // Each invalid cell's message, one line each under the grid (the cells only show the icon).
  const errorList = Object.entries(errors);

  return (
    <div className={cn("w-full overflow-auto rounded-container-md border border-default bg-surface", className)} {...props}>
      <table role="grid" aria-label={props["aria-label"]} aria-rowcount={rows.length + 1} className="w-full border-collapse text-left text-body">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "sticky top-0 z-10 h-size-15 border-b border-r border-default bg-surface-section px-gap-7 align-middle type-caption-strong-medium text-secondary last:border-r-0 whitespace-nowrap",
                  widthClass[col.width ?? "medium"],
                  col.type === "number" && "text-right",
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={getRowKey ? getRowKey(row, r) : r} aria-rowindex={r + 2}>
              {columns.map((col, c) => {
                const p = { r, c };
                const isActive = active.r === r && active.c === c;
                const isEditing = editing?.pos.r === r && editing.pos.c === c;
                const error = errors[id(p)];
                const type = col.type ?? "text";
                const fullText = cellText(type, row[col.key]);
                return (
                  <Tooltip
                    key={col.key}
                    content={fullText}
                    open={tipFor === id(p) && !isEditing}
                    onOpenChange={(open) =>
                      setTipFor((t) => (open ? (fullText && isTruncated(cellRefs.current.get(id(p))) ? id(p) : t) : t === id(p) ? null : t))
                    }
                  >
                    <td
                      ref={(el) => {
                        if (el) cellRefs.current.set(id(p), el);
                        else cellRefs.current.delete(id(p));
                      }}
                      role="gridcell"
                      tabIndex={isActive && !isEditing ? 0 : -1}
                      aria-selected={isActive}
                      aria-readonly={!editable(c) || undefined}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? `${errorId}-${r}-${c}` : undefined}
                      onKeyDown={(e) => onCellKeyDown(e, p)}
                      onClick={() => setActive(p)}
                      onDoubleClick={() => (type === "text" || type === "number") && activate(p)}
                      className={cn(
                        "relative border-b border-r border-default px-gap-7 align-middle type-label-small last:border-r-0",
                        !col.wrap && "whitespace-nowrap",
                        "hover:bg-surface-hover",
                        rowHeight,
                        isActive ? "outline-2 outline-solid -outline-offset-2 outline-border-brand-strong" : "outline-none",
                        error && "outline-2 outline-solid -outline-offset-2 outline-border-status-danger",
                      )}
                    >
                      <div className={cn("min-w-0", maxWidthClass[col.width ?? "medium"])}>
                        {isEditing ? (
                          <input
                            autoFocus
                            aria-label={`${col.header}, row ${r + 1}`}
                            inputMode={type === "number" ? "decimal" : undefined}
                            value={editing.draft}
                            onChange={(e) => setEditing({ pos: p, draft: e.target.value })}
                            onBlur={() => editing && finishEdit(true, "leave")}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                finishEdit(true, { r: r + 1, c });
                              } else if (e.key === "Escape") {
                                e.preventDefault();
                                finishEdit(false);
                              } else if (e.key === "Tab") {
                                e.preventDefault();
                                finishEdit(true, {
                                  r,
                                  c: c + (e.shiftKey ? -1 : 1),
                                });
                              }
                            }}
                            className={cn(
                              "w-full bg-transparent outline-none",
                              type === "number" ? "text-right type-number-small tabular-nums" : "type-label-small",
                            )}
                          />
                        ) : type === "status" && col.options && !col.readOnly ? (
                          <DropdownMenu
                            open={menuFor?.r === r && menuFor.c === c}
                            onOpenChange={(open) => {
                              setMenuFor(open ? p : null);
                              if (!open) focusCell(p);
                            }}
                          >
                            <DropdownMenuTrigger asChild>
                              <span tabIndex={-1} className="flex cursor-pointer items-center justify-between gap-gap-3" onClick={() => setActive(p)}>
                                <SpreadsheetCell type={type} value={row[col.key]} header={col.header} options={col.options} />
                              </span>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start">
                              <DropdownMenuRadioGroup value={String(row[col.key] ?? "")} onValueChange={(v) => commit(p, v)}>
                                {col.options.map((o) => (
                                  <DropdownMenuRadioItem key={o.value} value={o.value}>
                                    {o.label}
                                  </DropdownMenuRadioItem>
                                ))}
                              </DropdownMenuRadioGroup>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ) : (
                          <SpreadsheetCell
                            type={type}
                            value={row[col.key]}
                            header={`${col.header}, row ${r + 1}`}
                            options={col.options}
                            onToggle={() => {
                              setActive(p);
                              if (editable(c)) commit(p, !row[col.key]);
                            }}
                            truncate={col.truncate}
                            wrap={col.wrap}
                          />
                        )}
                      </div>
                      {error && (
                        <>
                          <span aria-hidden="true" className="absolute right-gap-2 top-gap-2 inline-flex text-danger [&_svg]:size-size-7">
                            <CircleAlert />
                          </span>
                          <span id={`${errorId}-${r}-${c}`} className="sr-only">
                            {error}
                          </span>
                        </>
                      )}
                    </td>
                  </Tooltip>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {errorList.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-gap-2 border-t border-default py-gap-4 pl-0">
          {errorList.map(([key, message]) => {
            const [r, c] = key.split(":").map(Number);
            return (
              <li key={key} className="flex items-center gap-gap-3 px-gap-7 type-caption-medium text-danger [&_svg]:size-size-7">
                <CircleAlert aria-hidden="true" />
                {columns[c]?.header}, row {r + 1}: {message}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export { Spreadsheet, SpreadsheetCell };
