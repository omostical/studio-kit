"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";
import { IconButton, iconButtonVariants } from "@/components/IconButton";
import { controlColors, controlFocus } from "@/components/_shared/controlColors";
import { Select, SelectItem } from "@/components/Select";

/**
 * Pagination — Figma: StudioKIT 2.0 › Pagination (2646:12655). Description: docs/figma-descriptions/pagination.md
 *
 * Moves through pages of a long list or table. The page controls sit in `<nav aria-label="Pagination">`; page buttons
 * are named "Page 3" and the current one has `aria-current="page"`.
 *
 * Figma property → prop:  Type → `type` (Less numbers → `less-numbers` · More numbers → `more-numbers` · Overflow →
 * `overflow`) · Rows per page (show/hide) → shown when `rowsPerPage` is set.
 * Layout: rows-per-page on the left, page controls on the right (wraps on narrow screens).
 * Rows per page: Label/Small in Static/Text/Base + Single Select (small, 72px = Size/21), gap Gap/7.
 * Numbers: previous/next are Icon Button secondary ghost small, gap Gap/7 to the pages; pages are Button secondary
 * small, min width Size/14, gap Gap/5 — Filled for the current page, Ghost for the others. Less numbers shows at most
 * 5 slots, More numbers 9 (first, last, current and its neighbours, "…" for the gaps); below the `sm` breakpoint More
 * numbers shows 5 slots, because 9 don't fit a 375px screen.
 * Overflow: Prev / Next are Button secondary ghost small with arrow icons (only the arrow below `sm`, so it fits
 * 375px); the page is a Single Select (small, 72px) followed by "of N" (Label/Small); gap Gap/9 between the three,
 * Gap/7 inside.
 * Links: with `getPageHref` the page numbers, Previous and Next are links (`linkAs`, default `<a>`); a disabled
 * Previous/Next stays a disabled button, since a link can't be disabled.
 */
export type PaginationType = "less-numbers" | "more-numbers" | "overflow";

/** Page-number lists to render, each with the classes that show it: [slots, visibility]. */
const LESS_SLOTS = [[5, ""]] as const;
const MORE_SLOTS = [[5, "sm:hidden"], [9, "hidden sm:block"]] as const;

/** The page numbers to show, with `"ellipsis"` for skipped ranges. `slots` is the most items to return (5 or more). */
export function pageItems(page: number, pageCount: number, slots: number): (number | "ellipsis")[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (pageCount <= slots) return range(1, pageCount);
  const siblings = Math.max(0, Math.floor((slots - 5) / 2));
  if (page - siblings <= 3) return [...range(1, slots - 2), "ellipsis", pageCount];
  if (page + siblings >= pageCount - 2) return [1, "ellipsis", ...range(pageCount - (slots - 3), pageCount)];
  return [1, "ellipsis", ...range(page - siblings, page + siblings), "ellipsis", pageCount];
}

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /**
   * Figma "Type": `less-numbers` (up to 5 page buttons, default; fits a 375px screen), `more-numbers` (up to 9 from the
   * `sm` breakpoint, 5 on phones, where 9 don't fit) or
   * `overflow` (Prev / page picker / Next, for very many pages).
   */
  type?: PaginationType;
  /** The current page, starting at 1. */
  page: number;
  /** Total number of pages (1 or more). */
  pageCount: number;
  /**
   * Called with the page to show. Optional when `getPageHref` is set; then it runs as well as following the link
   * (useful for client-side routing).
   */
  onPageChange?: (page: number) => void;
  /**
   * Page numbers, Previous and Next become real links: return the URL of a page (e.g. `` p => `?page=${p}` ``). Use
   * it for server-rendered lists, so each page has its own address people can open in a new tab or share.
   */
  getPageHref?: (page: number) => string;
  /** The link element for `getPageHref`, e.g. `next/link`'s `Link`. Default `"a"`. */
  linkAs?: React.ElementType;
  /** Figma "Rows per page": the current page size. Set it to show the page-size control. */
  rowsPerPage?: number;
  /** Page sizes people can pick. Default 10, 25, 50, 100. */
  rowsPerPageOptions?: number[];
  /** Called with the new page size. Usually also go back to page 1. */
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  /** Accessible name of the page navigation. Default "Pagination"; name it after the list when a page has two. */
  navLabel?: string;
}

/** Page controls for a long list or table (Figma Pagination). Show the current page, the total, previous and next. */
const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
  (
    {
      type = "less-numbers",
      page,
      pageCount,
      onPageChange,
      getPageHref,
      linkAs: LinkTag = "a",
      rowsPerPage,
      rowsPerPageOptions = [10, 25, 50, 100],
      onRowsPerPageChange,
      navLabel = "Pagination",
      className,
      ...props
    },
    ref
  ) => {
    const id = React.useId();
    const total = Math.max(1, pageCount);
    const current = Math.min(Math.max(1, page), total);
    const go = (p: number) => {
      if (p < 1 || p > total || p === current) return;
      if (onPageChange) onPageChange(p);
      else if (getPageHref) window.location.assign(getPageHref(p));
    };
    /** With getPageHref, a link to page p (the control is rendered with asChild); otherwise undefined. */
    const link = (p: number, children: React.ReactNode) =>
      getPageHref ? (
        <LinkTag href={getPageHref(p)} onClick={onPageChange ? () => onPageChange(p) : undefined}>
          {children}
        </LinkTag>
      ) : undefined;
    const enabled = (p: number) => p >= 1 && p <= total && p !== current;
    const iconLinkClass = cn(iconButtonVariants({ size: "small" }), controlColors.secondary.ghost, controlFocus.secondary);

    return (
      <div
        ref={ref}
        className={cn(
          "flex min-w-0 flex-wrap items-center gap-gap-7",
          rowsPerPage != null ? "justify-between" : "justify-end",
          className
        )}
        {...props}
      >
        {rowsPerPage != null && (
          <div className="flex items-center gap-gap-7">
            <label htmlFor={`${id}-rows`} className="type-label-small text-static-text-base">
              Rows per page
            </label>
            <Select
              id={`${id}-rows`}
              size="small"
              value={String(rowsPerPage)}
              onValueChange={(v) => onRowsPerPageChange?.(Number(v))}
              wrapperClassName="w-size-21"
            >
              {rowsPerPageOptions.map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}
                </SelectItem>
              ))}
            </Select>
          </div>
        )}

        {/* min-w-0 lets it shrink inside flex and grid parents; it scrolls sideways only if the numbers still don't fit.
            The padding keeps focus rings visible; the negative margin and the wider max width keep it out of the layout. */}
        <nav
          aria-label={navLabel}
          // token-lint-ignore: max width is the parent plus the Gap/3 focus padding on both sides, no token for that sum
          className="-m-gap-3 min-w-0 max-w-[calc(100%+2*var(--spacing-gap-3))] overflow-x-auto p-gap-3"
        >
          {type === "overflow" ? (
            <div className="flex items-center gap-gap-9">
              {getPageHref && current > 1 ? (
                <Button asChild variant="secondary" appearance="ghost" size="small" aria-label="Previous page">
                  {link(current - 1, <><ArrowLeft aria-hidden="true" /><span className="hidden sm:inline">Prev</span></>)}
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  appearance="ghost"
                  size="small"
                  prefixIcon={<ArrowLeft aria-hidden="true" />}
                  aria-label="Previous page"
                  disabled={current <= 1}
                  onClick={() => go(current - 1)}
                >
                  <span className="hidden sm:inline">Prev</span>
                </Button>
              )}
              <div className="flex items-center gap-gap-7">
                <label htmlFor={`${id}-page`} className="sr-only">
                  Page
                </label>
                <Select id={`${id}-page`} size="small" value={String(current)} onValueChange={(v) => go(Number(v))} wrapperClassName="w-size-21">
                  {Array.from({ length: total }, (_, i) => (
                    <SelectItem key={i + 1} value={String(i + 1)}>
                      {i + 1}
                    </SelectItem>
                  ))}
                </Select>
                <span className="whitespace-nowrap type-label-small text-static-text-base">of {total}</span>
              </div>
              {getPageHref && current < total ? (
                <Button asChild variant="secondary" appearance="ghost" size="small" aria-label="Next page">
                  {link(current + 1, <><span className="hidden sm:inline">Next</span><ArrowRight aria-hidden="true" /></>)}
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  appearance="ghost"
                  size="small"
                  suffixIcon={<ArrowRight aria-hidden="true" />}
                  aria-label="Next page"
                  disabled={current >= total}
                  onClick={() => go(current + 1)}
                >
                  <span className="hidden sm:inline">Next</span>
                </Button>
              )}
            </div>
          ) : (
            <ul className="flex items-center gap-gap-7">
              <li>
                {getPageHref && enabled(current - 1) ? (
                  <LinkTag
                    href={getPageHref(current - 1)}
                    aria-label="Previous page"
                    className={iconLinkClass}
                    onClick={onPageChange ? () => onPageChange(current - 1) : undefined}
                  >
                    <ChevronLeft aria-hidden="true" />
                  </LinkTag>
                ) : (
                  <IconButton size="small" icon={<ChevronLeft />} aria-label="Previous page" disabled={current <= 1} onClick={() => go(current - 1)} />
                )}
              </li>
              {/* More numbers: 5 slots on phones, 9 from sm (9 slots are about 460px). */}
              {(type === "more-numbers" ? MORE_SLOTS : LESS_SLOTS).map(([slots, visibility]) => (
              <li key={slots} className={visibility}>
                <ul className="flex items-center gap-gap-5">
                  {pageItems(current, total, slots).map((item, i) =>
                    item === "ellipsis" ? (
                      <li key={`e${i}`} aria-hidden="true" className="flex min-w-size-14 justify-center type-label-strong-small text-dynamic-text-secondary-default">
                        …
                      </li>
                    ) : (
                      <li key={item}>
                        {getPageHref ? (
                          <Button
                            asChild
                            variant="secondary"
                            appearance={item === current ? "filled" : "ghost"}
                            size="small"
                            className="min-w-size-14"
                            aria-label={`Page ${item}`}
                            aria-current={item === current ? "page" : undefined}
                          >
                            {link(item, item)}
                          </Button>
                        ) : (
                          <Button
                            variant="secondary"
                            appearance={item === current ? "filled" : "ghost"}
                            size="small"
                            className="min-w-size-14"
                            aria-label={`Page ${item}`}
                            aria-current={item === current ? "page" : undefined}
                            onClick={() => go(item)}
                          >
                            {item}
                          </Button>
                        )}
                      </li>
                    )
                  )}
                </ul>
              </li>
              ))}
              <li>
                {getPageHref && enabled(current + 1) ? (
                  <LinkTag
                    href={getPageHref(current + 1)}
                    aria-label="Next page"
                    className={iconLinkClass}
                    onClick={onPageChange ? () => onPageChange(current + 1) : undefined}
                  >
                    <ChevronRight aria-hidden="true" />
                  </LinkTag>
                ) : (
                  <IconButton size="small" icon={<ChevronRight />} aria-label="Next page" disabled={current >= total} onClick={() => go(current + 1)} />
                )}
              </li>
            </ul>
          )}
        </nav>
      </div>
    );
  }
);
Pagination.displayName = "Pagination";

export { Pagination };
