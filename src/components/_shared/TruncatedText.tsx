"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Tooltip } from "../Tooltip";

/**
 * One line of text that is cut off with "…" when it doesn't fit, with the whole value in a Tooltip on hover and
 * keyboard focus — only while it is actually cut off (AGENTS.md rule 7). While cut off it also takes a tab stop, so
 * keyboard users can reach the tooltip; screen readers always read the whole text.
 *
 * `truncate="middle"` keeps the last characters visible, for values people tell apart by their ending (file names,
 * IDs). `wrap` allows two lines, then "…".
 */
export function TruncatedText({
  text,
  truncate = "end",
  wrap = false,
  className,
}: {
  text: string;
  truncate?: "end" | "middle";
  wrap?: boolean;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [cut, setCut] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const parts = el.matches("[data-truncate]") ? [el] : Array.from(el.querySelectorAll<HTMLElement>("[data-truncate]"));
      setCut(parts.some((n) => n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, truncate, wrap]);

  const middle = !wrap && truncate === "middle" && text.length > 12;
  const content = middle ? (
    <span ref={ref} className={cn("flex min-w-0", className)}>
      <span data-truncate className="min-w-0 truncate">
        {text.slice(0, -6)}
      </span>
      <span className="shrink-0 whitespace-pre">{text.slice(-6)}</span>
    </span>
  ) : (
    <span
      ref={ref}
      data-truncate
      className={cn(wrap ? "line-clamp-2 whitespace-normal break-words" : "block truncate", className)}
    >
      {text}
    </span>
  );

  return (
    <Tooltip content={text} open={open && cut} onOpenChange={setOpen}>
      {React.cloneElement(content, {
        tabIndex: cut ? 0 : undefined,
        className: cn(content.props.className, cut && "rounded-control-sm focus-visible:outline-none focus-visible:shadow-focus-base"),
      } as React.HTMLAttributes<HTMLSpanElement>)}
    </Tooltip>
  );
}
