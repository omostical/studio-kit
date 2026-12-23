import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Typography — the StudioKIT 2.0 text styles as a component.
 * `variant` is a role ("card-title": what the text is for) or, when no role fits, a style ("text-sm-medium": group,
 * size, weight). The old Figma names ("label-strong-small") still work and look the same as their new name. Each maps to the generated `type-*` utility, so sizes, weights and line heights come from Figma variables
 * (and switch to the Mobile values below 768px). `tone` picks the text colour (text/primary · body · secondary).
 */
const variants = {
  // Roles: what the text is for
  "page-title": "type-page-title",
  "dialog-title": "type-dialog-title",
  "metric": "type-metric",
  "section-title": "type-section-title",
  "card-title": "type-card-title",
  "field-label": "type-field-label",
  "description": "type-description",
  "cell": "type-cell",
  "table-head": "type-table-head",
  "group-label": "type-group-label",
  "helper": "type-helper",
  "meta": "type-meta",
  // Styles: group, size, weight
  "heading-5xl": "type-heading-5xl",
  "heading-4xl": "type-heading-4xl",
  "heading-3xl": "type-heading-3xl",
  "heading-3xl-medium": "type-heading-3xl-medium",
  "heading-2xl": "type-heading-2xl",
  "heading-xl": "type-heading-xl",
  "text-lg": "type-text-lg",
  "text-lg-medium": "type-text-lg-medium",
  "text-md": "type-text-md",
  "text-md-medium": "type-text-md-medium",
  "text-sm": "type-text-sm",
  "text-sm-medium": "type-text-sm-medium",
  "text-sm-semibold": "type-text-sm-semibold",
  "text-xs": "type-text-xs",
  "text-xs-medium": "type-text-xs-medium",
  "text-xs-semibold": "type-text-xs-semibold",
  "text-2xs": "type-text-2xs",
  "text-2xs-medium": "type-text-2xs-medium",
  "paragraph-md": "type-paragraph-md",
  "paragraph-md-semibold": "type-paragraph-md-semibold",
  // Old names, kept while the code moves to the ones above (docs/TYPE-NAMES.md)
  "title-large": "type-title-large",
  "title-medium": "type-title-medium",
  "title-small": "type-title-small",
  "subtitle-large": "type-subtitle-large",
  "subtitle-medium": "type-subtitle-medium",
  "subtitle-small": "type-subtitle-small",
  "subtitle-xsmall": "type-subtitle-xsmall",
  "label-large": "type-label-large",
  "label-medium": "type-label-medium",
  "label-small": "type-label-small",
  "label-strong-large": "type-label-strong-large",
  "label-strong-medium": "type-label-strong-medium",
  "label-strong-small": "type-label-strong-small",
  "body-large": "type-body-large",
  "body-medium": "type-body-medium",
  "body-small": "type-body-small",
  "body-strong-large": "type-body-strong-large",
  "body-strong-medium": "type-body-strong-medium",
  "body-strong-small": "type-body-strong-small",
  "number-large": "type-number-large tabular-nums",
  "number-medium": "type-number-medium tabular-nums",
  "number-small": "type-number-small tabular-nums",
  "number-xsmall": "type-number-xsmall tabular-nums",
  "number-strong-large": "type-number-strong-large tabular-nums",
  "number-strong-medium": "type-number-strong-medium tabular-nums",
  "number-strong-small": "type-number-strong-small tabular-nums",
  "number-strong-xsmall": "type-number-strong-xsmall tabular-nums",
  "caption-medium": "type-caption-medium",
  "caption-small": "type-caption-small",
  "caption-strong-medium": "type-caption-strong-medium",
  "caption-strong-small": "type-caption-strong-small",
} as const;

export type TypographyVariant = keyof typeof variants;

const textVariants = cva("m-0", {
  variants: {
    variant: variants,
    tone: {
      strong: "text-primary",
      base: "text-body",
      subtle: "text-secondary",
      inherit: "",
    },
    align: { left: "text-left", center: "text-center", right: "text-right" },
  },
  defaultVariants: { variant: "body-medium", tone: "base" },
});

/** Roles and headings whose tag or colour isn't the default (span, text/body). */
const NEW_TAGS: Record<string, "h1" | "h2" | "h3" | "h4" | "p"> = {
  "page-title": "h1",
  "dialog-title": "h2",
  "section-title": "h2",
  "card-title": "h3",
  description: "p",
  helper: "p",
  "heading-5xl": "h1",
  "heading-4xl": "h2",
  "heading-3xl": "h2",
  "heading-3xl-medium": "h3",
  "heading-2xl": "h3",
  "heading-xl": "h4",
  "paragraph-md": "p",
  "paragraph-md-semibold": "p",
};
const STRONG = /^(title|subtitle|heading)-|^(page-title|dialog-title|section-title|card-title|metric|field-label|cell)$/;
const SUBTLE = /^(description|table-head|group-label|helper|meta)$/;
const toneFor = (v: string) => (STRONG.test(v) ? "strong" : SUBTLE.test(v) ? "subtle" : "base");

const tagFor = (v: string): "h1" | "h2" | "h3" | "h4" | "p" | "span" => {
  if (v in NEW_TAGS) return NEW_TAGS[v];
  if (v === "title-large") return "h1";
  if (v.startsWith("title")) return "h2";
  if (v === "subtitle-large" || v === "subtitle-medium") return "h3";
  if (v.startsWith("subtitle")) return "h4";
  if (v.startsWith("body")) return "p";
  return "span";
};
/** Default element per variant, computed once. */
const defaultTags = Object.fromEntries(Object.keys(variants).map((v) => [v, tagFor(v)])) as Record<TypographyVariant, ReturnType<typeof tagFor>>;

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * What the text is for: page-title · dialog-title · section-title · card-title · field-label · description · cell ·
   * table-head · group-label · helper · meta · metric. No role fits? A style: group-size-weight, e.g. text-sm (the
   * 13px default), text-sm-medium, text-xs, heading-xl, paragraph-md. Old names (label-strong-small …) still work.
   */
  variant?: TypographyVariant;
  /** Text colour: strong · base · subtle · inherit. Roles start on their usual colour, headings on strong, the rest on base. */
  tone?: "strong" | "base" | "subtle" | "inherit";
  /** Digits of equal width, so figures line up in columns and don't jump when they change. */
  numeric?: boolean;
  /** Text alignment. */
  align?: "left" | "center" | "right";
  /** Element to render. Defaults: page-title → h1, dialog-title and section-title → h2, card-title → h3, description, helper and paragraph → p, heading → h1–h4, others → span. */
  as?: React.ElementType;
}

/** Text in one of the kit's text styles, picked by role ("card-title") or by style ("text-sm-medium"). */
const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = "body-medium", tone, numeric, align, as, ...props }, ref) => {
    const Tag = as ?? defaultTags[variant];
    const resolvedTone = tone ?? toneFor(variant);
    return <Tag ref={ref} className={cn(textVariants({ variant, tone: resolvedTone, align }), numeric && "tabular-nums", className)} {...props} />;
  }
);
Typography.displayName = "Typography";

export { Typography, textVariants };
