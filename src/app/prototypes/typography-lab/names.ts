/**
 * The proposed type names and the current styles each one replaces (docs/TYPE-NAMES.md). `was` lists today's names;
 * every style in one entry looks the same. `cls` is the current class that draws it, so the lab shows the real style.
 */
export interface TypeName {
  id: string;
  cls: string;
  /** Desktop size/line height, then the phone size. */
  size: string;
  phone: string;
  weight: string;
  was: string[];
  use: string;
}

export const GROUPS: { title: string; about: string; names: TypeName[] }[] = [
  {
    title: "Heading",
    about: "Page, section and dialog titles, and key numbers.",
    names: [
      { id: "heading-5xl", cls: "type-title-large", size: "56/56", phone: "32", weight: "Semibold", was: ["title-large"], use: "Marketing hero" },
      { id: "heading-4xl", cls: "type-title-medium", size: "40/48", phone: "26", weight: "Semibold", was: ["title-medium"], use: "Marketing page title" },
      { id: "heading-3xl", cls: "type-title-small", size: "32/40", phone: "24", weight: "Semibold", was: ["title-small"], use: "Sign-in and empty pages" },
      { id: "heading-3xl-medium", cls: "type-subtitle-large", size: "32/40", phone: "24", weight: "Medium", was: ["subtitle-large"], use: "Large numbers" },
      { id: "heading-2xl", cls: "type-subtitle-medium", size: "24/32", phone: "20", weight: "Medium", was: ["subtitle-medium"], use: "App page title, key number" },
      { id: "heading-xl", cls: "type-subtitle-small", size: "20/28", phone: "18", weight: "Medium", was: ["subtitle-small"], use: "Marketing and sign-in cards" },
    ],
  },
  {
    title: "Text",
    about: "Everything in the interface: labels, buttons, table cells, short descriptions.",
    names: [
      { id: "text-lg", cls: "type-label-large", size: "18/24", phone: "18", weight: "Regular", was: ["label-large", "number-large"], use: "Large labels" },
      { id: "text-lg-medium", cls: "type-label-strong-large", size: "18/24", phone: "18", weight: "Medium", was: ["label-strong-large", "subtitle-xsmall", "number-strong-large"], use: "Nested group title" },
      { id: "text-md", cls: "type-label-medium", size: "15/20", phone: "18", weight: "Regular", was: ["label-medium", "number-medium"], use: "Large controls and tables" },
      { id: "text-md-medium", cls: "type-label-strong-medium", size: "15/20", phone: "18", weight: "Medium", was: ["label-strong-medium", "number-strong-medium"], use: "Section and dialog title, large button" },
      { id: "text-sm", cls: "type-body-medium", size: "13/20", phone: "16", weight: "Regular", was: ["body-medium", "label-small", "number-small"], use: "The default: cells, fields, descriptions" },
      { id: "text-sm-medium", cls: "type-label-strong-small", size: "13/20", phone: "16", weight: "Medium", was: ["label-strong-small", "number-strong-small"], use: "Buttons, card titles, row names" },
      { id: "text-sm-semibold", cls: "type-body-strong-medium", size: "13/20", phone: "16", weight: "Semibold", was: ["body-strong-medium"], use: "Emphasis inside a sentence" },
      { id: "text-xs", cls: "type-caption-medium", size: "12/16", phone: "14", weight: "Regular", was: ["caption-medium", "body-small", "number-xsmall"], use: "Helper text, dates, counts" },
      { id: "text-xs-medium", cls: "type-caption-strong-medium", size: "12/16", phone: "14", weight: "Medium", was: ["caption-strong-medium", "number-strong-xsmall"], use: "Badges, extra small buttons" },
      { id: "text-xs-semibold", cls: "type-body-strong-small", size: "12/16", phone: "14", weight: "Semibold", was: ["body-strong-small"], use: "Emphasis in small text" },
      { id: "text-2xs", cls: "type-caption-small", size: "10/16", phone: "12", weight: "Regular", was: ["caption-small"], use: "Tiny metadata" },
      { id: "text-2xs-medium", cls: "type-caption-strong-small", size: "10/16", phone: "12", weight: "Medium", was: ["caption-strong-small"], use: "Small badges, avatar initials" },
    ],
  },
  {
    title: "Paragraph",
    about: "Text that runs over several lines: the same size as text, with taller lines.",
    names: [
      { id: "paragraph-md", cls: "type-body-large", size: "15/24", phone: "18", weight: "Regular", was: ["body-large"], use: "Introductions, long text" },
      { id: "paragraph-md-semibold", cls: "type-body-strong-large", size: "15/24", phone: "18", weight: "Semibold", was: ["body-strong-large"], use: "Emphasis in long text" },
    ],
  },
];

export const ALL = GROUPS.flatMap((g) => g.names);

/** The proposed semantic layer: a role names the job and points to one style in `ALL`. */
export interface Role {
  id: string;
  style: string;
  tone: "text-primary" | "text-secondary";
  sample: string;
  help: string;
}

export const ROLES: Role[] = [
  { id: "page-title", style: "heading-2xl", tone: "text-primary", sample: "Billing", help: "The name of the page. One per screen, always the h1." },
  { id: "dialog-title", style: "text-md-medium", tone: "text-primary", sample: "Change plan", help: "The title of a modal, side panel or popup." },
  { id: "metric", style: "heading-2xl", tone: "text-primary", sample: "$12,480", help: "A key number on a card." },
  { id: "section-title", style: "text-md-medium", tone: "text-primary", sample: "Payment methods", help: "A heading for part of a page, outside a card." },
  { id: "card-title", style: "text-sm-medium", tone: "text-primary", sample: "Current plan", help: "The title inside a card, tile or alert." },
  { id: "field-label", style: "text-sm-medium", tone: "text-primary", sample: "Card number", help: "The label above a form field." },
  { id: "description", style: "text-sm", tone: "text-secondary", sample: "Manage your plan and invoices.", help: "The sentence under a title that explains it." },
  { id: "cell", style: "text-sm", tone: "text-primary", sample: "Invoice 1042", help: "A value in a table or list row." },
  { id: "table-head", style: "text-xs-medium", tone: "text-secondary", sample: "Amount", help: "The heading of a table column." },
  { id: "group-label", style: "text-2xs-medium", tone: "text-secondary", sample: "Workspace", help: "The small heading above a group in a menu or list." },
  { id: "helper", style: "text-xs", tone: "text-secondary", sample: "We'll email a receipt.", help: "Help or an error under a field." },
  { id: "meta", style: "text-xs", tone: "text-secondary", sample: "Updated 2 hours ago", help: "Dates, counts and other details people read last." },
];

/** Jobs that components draw at different sizes today, drawn with each component's current style. */
export const DISAGREE: { job: string; role: string; today: { where: string; cls: string; px: number }[] }[] = [
  {
    job: "Title of an overlay",
    role: "dialog-title",
    today: [
      { where: "Side panel", cls: "type-subtitle-medium", px: 24 },
      { where: "Modal, popup", cls: "type-subtitle-small", px: 20 },
      { where: "Notifications", cls: "type-subtitle-xsmall", px: 18 },
    ],
  },
  {
    job: "Description under it",
    role: "description",
    today: [
      { where: "Side panel", cls: "type-body-large", px: 15 },
      { where: "Modal, card", cls: "type-body-medium", px: 13 },
    ],
  },
  {
    job: "Key number",
    role: "metric",
    today: [
      { where: "Chart card", cls: "type-title-small", px: 32 },
      { where: "Stat card", cls: "type-subtitle-small", px: 20 },
    ],
  },
];

/** What each size word means today, family by family, drawn with the real style. */
export const TODAY: Record<"small" | "medium" | "large", { family: string; cls: string; px: number }[]> = {
  small: [
    { family: "title", cls: "type-title-small", px: 32 },
    { family: "subtitle", cls: "type-subtitle-small", px: 20 },
    { family: "label", cls: "type-label-small", px: 13 },
    { family: "body", cls: "type-body-small", px: 12 },
    { family: "number", cls: "type-number-small", px: 13 },
    { family: "caption", cls: "type-caption-small", px: 10 },
  ],
  medium: [
    { family: "title", cls: "type-title-medium", px: 40 },
    { family: "subtitle", cls: "type-subtitle-medium", px: 24 },
    { family: "label", cls: "type-label-medium", px: 15 },
    { family: "body", cls: "type-body-medium", px: 13 },
    { family: "number", cls: "type-number-medium", px: 15 },
    { family: "caption", cls: "type-caption-medium", px: 12 },
  ],
  large: [
    { family: "title", cls: "type-title-large", px: 56 },
    { family: "subtitle", cls: "type-subtitle-large", px: 32 },
    { family: "label", cls: "type-label-large", px: 18 },
    { family: "body", cls: "type-body-large", px: 15 },
    { family: "number", cls: "type-number-large", px: 18 },
  ],
};

export interface Decisions {
  base: "sm" | "base";
  word: "text" | "body";
  heavy: "keep" | "merge";
}

/** A proposed name under the current choices. */
export function nameFor(id: string, d: Decisions) {
  let n = id;
  if (d.heavy === "merge" && n === "heading-3xl-medium") n = "heading-3xl";
  if (d.base === "base") n = n.replace(/-(2xs|xs|sm)(?=-|$)/, (_, s: string) => `-${{ "2xs": "xs", xs: "sm", sm: "base" }[s]}`);
  if (d.word === "body") n = n.replace(/^text-/, "body-");
  return n;
}
