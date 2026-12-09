import * as React from "react";
import * as Icons from "@/icons";
import type { ComponentPart } from "./types";

/**
 * Properties mode: play with a component's real props on one live instance.
 *
 * Each component's rows come from its Storybook story (`args` and `argTypes`), so a component with a story gets a
 * Properties panel without new code. A playground (`playgrounds.tsx`) adds only what a story can't say: icons for
 * the rows, help text, friendly switches that set a raw prop (Slider "Range" → `defaultValue={[20, 60]}`), and rows
 * that show only while another is on. Nothing here is saved: the panel's "Copy code" gives the JSX.
 */

export type PropValue = string | number | boolean;
export type PropValues = Record<string, PropValue>;

export type PropControl =
  | { kind: "boolean" }
  | { kind: "choice"; options: readonly string[] }
  | { kind: "number"; min?: number; max?: number; step?: number }
  | { kind: "text" };

export interface PropDef {
  /** The prop name, or a playground-only name that `toProps` turns into real props. */
  id: string;
  label: string;
  control: PropControl;
  default: PropValue;
  icon?: React.ReactNode;
  /** A line under the row, e.g. what a number means. */
  help?: (values: PropValues) => string | undefined;
  /** Show the row only when this returns true (Steps → Number of steps). */
  showIf?: (values: PropValues) => boolean;
}

export interface Playground {
  name: string;
  file: string;
  component: React.ElementType;
  props: PropDef[];
  /** Turns the panel's values into the component's props. Default: the values as they are. `children` is the content. */
  toProps?: (values: PropValues) => Record<string, unknown>;
  /** Values whose change needs a fresh instance (uncontrolled props such as `defaultValue`). */
  remountOn?: string[];
  /** Width class for the live preview (sliders and fields need one; buttons size themselves). */
  previewClassName?: string;
  /** Parts for the Breakdown view, when the component has no `.meta.tsx` of its own. */
  parts?: ComponentPart[];
}

/** The part of a Storybook `Meta` the workbench reads. Stories only import Storybook types, so this pulls in no Storybook code. */
export interface StoryMeta {
  args?: Record<string, unknown>;
  argTypes?: Record<string, { control?: unknown; options?: readonly unknown[] } | undefined>;
}

const humanise = (id: string) =>
  id === "children" ? "Label" : id.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])/g, (_, c: string) => ` ${c.toLowerCase()}`);

function controlFrom(argType: { control?: unknown; options?: readonly unknown[] } | undefined, arg: unknown): PropControl | null {
  const raw = argType?.control;
  const type = typeof raw === "string" ? raw : raw && typeof raw === "object" && "type" in raw ? String((raw as { type: unknown }).type) : undefined;
  if (type === "boolean") return { kind: "boolean" };
  if ((type === "select" || type === "radio" || type === "inline-radio") && argType?.options) return { kind: "choice", options: argType.options.map(String) };
  if (type === "number" || type === "range") return { kind: "number" };
  if (type === "text") return { kind: "text" };
  if (type === undefined && typeof arg === "string") return { kind: "text" };
  return null;
}

/**
 * Rows from a story: every `argTypes` entry with a control, then every plain text or boolean `args` entry (a label,
 * `children`). `extra` adjusts a row (icon, label, help) or adds a playground-only one (it then needs `control` and
 * `default`). `order` lists ids to put first; `hide` drops rows.
 */
export function propsFromStory(
  story: StoryMeta,
  extra: Record<string, Partial<PropDef>> = {},
  { order = [], hide = [] }: { order?: string[]; hide?: string[] } = {}
): PropDef[] {
  const args = story.args ?? {};
  const ids = [...new Set([...Object.keys(story.argTypes ?? {}), ...Object.keys(args), ...Object.keys(extra)])];
  const defs: PropDef[] = [];
  for (const id of ids) {
    if (hide.includes(id)) continue;
    const fromStory = controlFrom(story.argTypes?.[id], args[id]) ?? (typeof args[id] === "boolean" ? ({ kind: "boolean" } as const) : null);
    const control = extra[id]?.control ?? fromStory;
    if (!control) continue;
    const arg = args[id];
    const fallback: PropValue = control.kind === "boolean" ? false : control.kind === "choice" ? control.options[0] : control.kind === "number" ? control.min ?? 0 : "";
    defs.push({
      id,
      label: humanise(id),
      control,
      default: typeof arg === "string" || typeof arg === "number" || typeof arg === "boolean" ? arg : fallback,
      ...extra[id],
    });
  }
  const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : order.length);
  return defs.map((d, i) => [d, i] as const).sort((a, b) => rank(a[0].id) - rank(b[0].id) || a[1] - b[1]).map(([d]) => d);
}

export const defaultsOf = (defs: PropDef[]): PropValues => Object.fromEntries(defs.map((d) => [d.id, d.default]));

// ── Copy code ────────────────────────────────────────────────────────────────

/** Icon component → its name in `@/icons`, so copied code reads `<Plus />`, not the Nucleo file name. */
const iconNames = new Map<unknown, string>(Object.entries(Icons).map(([name, comp]) => [comp, name]));

function elementCode(node: unknown): string {
  if (React.isValidElement(node)) {
    const type = node.type as { displayName?: string; name?: string } | string;
    const name = iconNames.get(node.type) ?? (typeof type === "string" ? type : type.displayName ?? type.name ?? "Component");
    return `<${name} />`;
  }
  return String(node);
}

function attr(name: string, value: unknown): string | null {
  if (value === undefined || value === null || value === false || value === "") return null;
  if (value === true) return name;
  if (typeof value === "string") return `${name}="${value}"`;
  if (React.isValidElement(value)) return `${name}={${elementCode(value)}}`;
  return `${name}={${JSON.stringify(value)}}`;
}

/** The JSX for the current props, one prop per line when it's long. */
export function codeFor(name: string, props: Record<string, unknown>): string {
  const { children, ...rest } = props;
  const attrs = Object.entries(rest)
    .map(([k, v]) => attr(k, v))
    .filter((a): a is string => a !== null);
  const open = attrs.join(" ").length > 60 ? `<${name}\n${attrs.map((a) => `  ${a}`).join("\n")}\n` : `<${name}${attrs.length ? ` ${attrs.join(" ")}` : ""}`;
  if (children === undefined || children === null || children === "") return `${open}${open.endsWith("\n") ? "" : " "}/>`;
  return open.endsWith("\n") ? `${open}>\n  ${elementCode(children)}\n</${name}>` : `${open}>${elementCode(children)}</${name}>`;
}

export const propsOf = (pg: Playground, values: PropValues) => (pg.toProps ? pg.toProps(values) : { ...values });
