import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Card — Figma: StudioKIT 2.0 › Default Card (15489:870). Description: docs/figma-descriptions/default-card.md
 *
 * Figma property → prop:  Container (True/False) → container · Header / Footer / Description → the sub-components.
 * Boxed (container): bg/surface, Corner Radius/Container/lg, Shadow/default (its 1px ring in border/default is the edge; no separate border).
 * Inside the box: 16px (Gap/9) padding on every side and 12px (Gap/7) between header, content and footer, with no
 * dividers: spacing separates the parts. Title Label/Strong/Small, description Body/Medium in text/secondary 2px below.
 * A Table placed straight in the Card (not in CardContent) runs edge to edge, and to the bottom edge when it comes last. A `<form>` wrapping the parts is
 * display: contents, so header, content and footer keep the 12px rhythm inside it.
 * `container={false}` groups content without a box — use it on grey backgrounds instead of nesting boxes. Nested
 * inside a boxed Card it stays flush: the box pads only its own header, content and footer.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Container: `true` draws the box (shadow ring, 16px padding); `false` groups content without a box — use it on grey backgrounds. */
  container?: boolean;
}

/** Groups related content and actions (Figma Default Card). Compose with CardHeader/CardTitle/CardDescription/CardContent/CardFooter. */
const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, container = true, ...props }, ref) => (
  <div
    ref={ref}
    data-container={container}
    className={cn(
      "flex flex-col text-primary",
      container
        ? [
            "gap-gap-7 overflow-hidden rounded-container-lg bg-surface pb-gap-9 shadow-default [&>form]:contents",
            // A Table that ends the card runs to its bottom edge, which closes the table.
            "[&:has(>[data-slot=table]:last-child)]:pb-gap-0",
            // Pad only this card's own parts (direct children, or children of a wrapping <form>), so a
            // container={false} Card nested inside keeps its parts flush instead of inheriting the 16px.
            "[&>[data-card-part]]:px-gap-9 [&>form>[data-card-part]]:px-gap-9",
            "[&>[data-card-part=header]]:pt-gap-9 [&>form>[data-card-part=header]]:pt-gap-9",
            "[&>[data-card-part]:first-child]:pt-gap-9 [&>form>[data-card-part]:first-child]:pt-gap-9",
          ]
        : "gap-gap-9",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-card-part="header"
    className={cn("flex items-start justify-between gap-gap-5", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Defaults to `h2` (a card directly under the page's `h1`); use `h3` for cards inside a titled section. */
  as?: "h2" | "h3" | "h4" | "h5" | "h6" | "p";
}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(({ className, as: Tag = "h2", ...props }, ref) => (
  <Tag ref={ref} className={cn("m-0 type-label-strong-small text-primary", className)} {...props} />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("m-0 mt-gap-2 type-body-medium text-secondary", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} data-card-part="content" className={className} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-card-part="footer"
    className={cn("flex items-center justify-end gap-gap-5", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
