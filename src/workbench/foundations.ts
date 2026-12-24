import styles from "../../tokens/figma/styles.json";
import type { SemanticToken, TokenIndex } from "./tokens";

/**
 * Foundations in the workbench sidebar. Radius, Spacing and Colour edit semantic tokens (re-pointing them along
 * their primitive scale, like Tokens mode in a component), so saving and the push to Figma work the same way.
 * Type and Elevation are Figma styles, not variables, so they are shown, not edited. Motion has no tokens yet.
 */

export type FoundationId = "colour" | "radius" | "spacing" | "type" | "elevation" | "motion";

export interface TokenGroup {
  title: string;
  /** Token path prefix, e.g. "Corner Radius/Control/". */
  prefix: string;
}

export interface Foundation {
  id: FoundationId;
  name: string;
  description: string;
  kind: "dimension" | "color" | "type" | "elevation" | "none";
  groups?: TokenGroup[];
}

export const foundationList: Foundation[] = [
  {
    id: "colour",
    name: "Colour",
    description: "Semantic colours, each pointing at a palette colour. Edits follow the canvas theme (Light or Dark).",
    kind: "color",
  },
  {
    id: "radius",
    name: "Radius",
    description: "Corner radius steps for controls and containers. Re-point a step and every component using it follows.",
    kind: "dimension",
    groups: [
      { title: "Controls", prefix: "Corner Radius/Control/" },
      { title: "Containers", prefix: "Corner Radius/Container/" },
    ],
  },
  {
    id: "spacing",
    name: "Spacing",
    description: "Gap and size steps on the Space scale, and the fixed heights of forms and controls. Edits apply to Desktop.",
    kind: "dimension",
    groups: [
      { title: "Gap", prefix: "Gap/" },
      { title: "Size", prefix: "Size/" },
      { title: "Form heights", prefix: "Components/Forms/" },
      { title: "Control sizes", prefix: "Components/Control/" },
    ],
  },
  {
    id: "type",
    name: "Type",
    description: "Figma text styles. They aren't variables, so change them in Figma and re-export (tokens/README.md).",
    kind: "type",
  },
  {
    id: "elevation",
    name: "Elevation",
    description: "Figma effect styles (shadows and focus rings). They aren't variables, so change them in Figma and re-export.",
    kind: "elevation",
  },
  {
    id: "motion",
    name: "Motion",
    description: "Durations and easing. StudioKIT 2.0 has no motion variables yet.",
    kind: "none",
  },
];

export const foundationById = (id: string) => foundationList.find((f) => f.id === id);

/** Numeric order for steps like "xs, sm, md…" and "0, 1, 2…", so groups read small to large. */
const SIZE_ORDER = ["none", "xs", "sm", "md", "lg", "xl", "full", "xsmall", "small", "medium", "large", "xlarge", "xxlarge"];
const stepRank = (name: string) => {
  const n = Number(name);
  if (!Number.isNaN(n)) return n;
  const i = SIZE_ORDER.indexOf(name.toLowerCase());
  return i === -1 ? 999 : 1000 + i;
};

/** Tokens whose path starts with the group's prefix and has no further "/" (so Fill/Alpha isn't in Fill). */
export function tokensIn(index: TokenIndex, prefix: string): SemanticToken[] {
  return Object.values(index.tokens)
    .filter((t) => t.path.startsWith(prefix) && !t.path.slice(prefix.length).includes("/"))
    .sort((a, b) => stepRank(lastSegment(a.path)) - stepRank(lastSegment(b.path)));
}

export const lastSegment = (path: string) => path.split("/").pop() ?? path;
const parent = (path: string) => path.split("/").slice(0, -1).join("/");

/** Colour groups ("text", "bg/fill", "bg/status" …), in file order, with how many tokens each has. */
export function colourGroups(index: TokenIndex) {
  const groups = new Map<string, number>();
  for (const t of Object.values(index.tokens)) {
    if (t.kind !== "color" || !t.path.includes("/")) continue;
    groups.set(parent(t.path), (groups.get(parent(t.path)) ?? 0) + 1);
  }
  return [...groups].map(([path, count]) => ({ path, count }));
}

/**
 * The fill a text colour is meant to sit on, for the contrast check:
 * text/on-brand-hover → bg/fill/brand-hover, text/on-status-info → bg/status/info, text/primary → bg/surface-section.
 */
export function backgroundFor(path: string): string | null {
  const [prop, ...rest] = path.split("/");
  if (prop !== "text") return null;
  const name = rest.join("/");
  let m = name.match(/^on-status-([a-z]+)(-subtle)?$/);
  if (m) return m[2] ? null : `bg/status/${m[1]}`; // a subtle status tint is translucent: no single colour to check
  m = name.match(/^on-([a-z]+)(-hover|-pressed|-disabled)?$/);
  if (m) return `bg/fill/${m[1]}${m[2] ?? ""}`;
  m = name.match(/^category\/([a-z]+)-on-(strong|subtle)$/);
  if (m) return m[2] === "strong" ? `bg/category/${m[1]}-strong` : null;
  if (name.startsWith("inverse")) return "bg/surface-inverse-section";
  return "bg/surface-section";
}

// ── Styles (read-only) ───────────────────────────────────────────────────────
// Every class is written out so Tailwind generates it for the specimens.

const TYPE_CLASS: Record<string, string> = {
  "heading/5xl": "type-heading-5xl",
  "heading/4xl": "type-heading-4xl",
  "heading/3xl": "type-heading-3xl",
  "heading/3xl-medium": "type-heading-3xl-medium",
  "heading/2xl": "type-heading-2xl",
  "heading/xl": "type-heading-xl",
  "Subtitle/XSmall": "type-subtitle-xsmall",
  "text/lg": "type-text-lg",
  "text/lg-medium": "type-text-lg-medium",
  "text/md": "type-text-md",
  "text/md-medium": "type-text-md-medium",
  "text/sm": "type-text-sm",
  "text/sm-medium": "type-text-sm-medium",
  "text/sm-semibold": "type-text-sm-semibold",
  "text/xs": "type-text-xs",
  "text/xs-medium": "type-text-xs-medium",
  "text/xs-semibold": "type-text-xs-semibold",
  "text/2xs": "type-text-2xs",
  "text/2xs-medium": "type-text-2xs-medium",
  "Label/Small": "type-label-small",
  "paragraph/md": "type-paragraph-md",
  "paragraph/md-semibold": "type-paragraph-md-semibold",
  "Body/Small": "type-body-small",
  "Number/Large": "type-number-large",
  "Number/Medium": "type-number-medium",
  "Number/Small": "type-number-small",
  "Number/XSmall": "type-number-xsmall",
  "Number/Strong/Large": "type-number-strong-large",
  "Number/Strong/Medium": "type-number-strong-medium",
  "Number/Strong/Small": "type-number-strong-small",
  "Number/Strong/XSmall": "type-number-strong-xsmall",
  "role/page-title": "type-page-title",
  "role/dialog-title": "type-dialog-title",
  "role/section-title": "type-section-title",
  "role/card-title": "type-card-title",
  "role/field-label": "type-field-label",
  "role/description": "type-description",
  "role/cell": "type-cell",
  "role/table-head": "type-table-head",
  "role/group-label": "type-group-label",
  "role/helper": "type-helper",
  "role/meta": "type-meta",
  "role/metric": "type-metric",
};

const SHADOW_CLASS: Record<string, string> = {
  "Elevation/Low": "shadow-elevation-low",
  "Elevation/Medium": "shadow-elevation-medium",
  "Elevation/High": "shadow-elevation-high",
  "Shadow/sm": "shadow-sm",
  "Shadow/default": "shadow-default",
  "Shadow/md": "shadow-md",
  "Shadow/md-strong": "shadow-md-strong",
  "Shadow/lg": "shadow-lg",
  "Shadow/xl": "shadow-xl",
  "Shadow/2xl": "shadow-2xl",
  "Controls/Control": "shadow-controls-control",
  "Controls/Tooltip": "shadow-controls-tooltip",
  "Forms/Base": "shadow-forms-base",
  "Forms/Active": "shadow-forms-active",
  "Forms/Danger": "shadow-forms-danger",
  "Focus/Base": "shadow-focus-base",
  "Focus/Inversed": "shadow-focus-inversed",
  "Focus/Danger": "shadow-focus-danger",
  "Focus/Success": "shadow-focus-success",
};

type TextStyle = { name: string; fontFamily?: string; fontWeight?: string; fontSize?: string; lineHeight?: string; letterSpacing?: string };

/** Text styles grouped by their first segment (role, heading, text …). */
export function textStyles() {
  const groups = new Map<string, { name: string; className: string; details: string[] }[]>();
  for (const t of styles.text as TextStyle[]) {
    const className = TYPE_CLASS[t.name];
    if (!className) continue;
    const group = t.name.split("/")[0];
    const details = [t.fontSize, t.lineHeight, t.fontWeight].filter(Boolean).map((d) => lastSegment(String(d)));
    groups.set(group, [...(groups.get(group) ?? []), { name: t.name, className, details }]);
  }
  return [...groups].map(([title, items]) => ({ title, items }));
}

/** Effect styles grouped by their first segment (Elevation, Shadow, Focus …). */
export function effectStyles() {
  const groups = new Map<string, { name: string; className: string }[]>();
  for (const e of styles.effects as { name: string }[]) {
    const className = SHADOW_CLASS[e.name];
    if (!className) continue;
    const group = e.name.split("/")[0];
    groups.set(group, [...(groups.get(group) ?? []), { name: e.name, className }]);
  }
  return [...groups].map(([title, items]) => ({ title, items }));
}
