"use client";

import * as React from "react";
import { Box, ChevronDown, Component } from "@/icons";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/Tag";
import { stepClass } from "./scales";
import type { ComponentMeta, ComponentPart, PartPreviewContext, SizeValues } from "./types";

/**
 * Breakdown view: the component as a top-down tree of its parts (CJ's "breakdown system").
 * Each node shows a live preview of its part, the file it lives in and where it comes from (Radix or custom).
 * Built from the component's metadata, not by reading the code.
 */

interface TreeNode {
  id: string; // "all" for the component itself
  label: string;
  file: string;
  source: ComponentPart["source"];
  look?: boolean;
  preview: React.ReactNode;
  children: TreeNode[];
}

const SOURCE = {
  custom: { label: "Custom", color: "brand" as const, icon: <Component /> },
  radix: { label: "Radix", color: "teal" as const, icon: <Box /> },
};

function NodeCard({ node, selected, onSelect }: { node: TreeNode; selected: boolean; onSelect: (id: string) => void }) {
  const source = SOURCE[node.source];
  return (
    <div className="flex flex-col items-center gap-gap-3">
      <Tag size="small" emphasis="border" rounded color={source.color} icon={source.icon}>
        {source.label}
      </Tag>
      <div
        className={cn(
          "relative grid w-52 gap-gap-5 rounded-container-lg border bg-surface-section p-gap-3 pb-gap-7 shadow-default transition-colors duration-150",
          selected ? "border-brand shadow-focus-base" : "border-subtle hover:border-strong",
          // A look of its parent (Slider inputs): faded until picked.
          node.look && !selected && "opacity-60 hover:opacity-100"
        )}
      >
        {/* Live preview. inert: it's a picture of the part, not something to click or tab into. */}
        <div inert className="flex h-24 items-center justify-center overflow-hidden rounded-container-md bg-canvas">
          {node.preview}
        </div>
        <div className="grid gap-gap-2 px-gap-4">
          {/* The whole card is the button (the ::after covers it), so there's one tab stop per node. */}
          <button
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(node.id)}
            className="text-left type-label-strong-small text-primary outline-none after:absolute after:inset-0 after:rounded-container-lg focus-visible:after:shadow-focus-base"
          >
            {node.label}
            {node.look && <span className="type-caption-medium text-secondary"> · a look</span>}
          </button>
          <span className="truncate font-mono type-caption-small text-secondary" title={node.file}>
            {node.file}
          </span>
        </div>
      </div>
    </div>
  );
}

/** One node and its children: a dot leaves the parent, a line runs across the siblings, an arrow points into each child. */
function Branch({ node, part, onSelect }: { node: TreeNode; part: string; onSelect: (id: string) => void }) {
  return (
    <>
      <NodeCard node={node} selected={node.id === part} onSelect={onSelect} />
      {node.children.length > 0 && (
        <>
          <span aria-hidden className="relative mt-gap-3 h-gap-9 w-px bg-border-strong">
            <span className="absolute -top-gap-2 left-1/2 size-size-4 -translate-x-1/2 rounded-control-full bg-border-strong" />
          </span>
          <ul className="flex">
            {node.children.map((child) => (
              <li
                key={child.id}
                className={cn(
                  "relative flex flex-col items-center px-gap-5 pt-gap-12",
                  // stem down to the child: solid, or dashed for a look of the parent
                  "before:absolute before:left-1/2 before:top-0 before:h-gap-11",
                  child.look ? "before:border-l before:border-dashed before:border-strong" : "before:w-px before:bg-border-strong",
                  // rail across siblings (trimmed at the ends, hidden for an only child)
                  "after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-border-strong first:after:left-1/2 last:after:right-1/2 only:after:hidden"
                )}
              >
                <ChevronDown aria-hidden className="absolute left-1/2 top-gap-9 size-size-7 -translate-x-1/2 text-secondary" />
                <Branch node={child} part={part} onSelect={onSelect} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

/** The tree for any component: its parts under one root card. */
export function BreakdownTree({
  name,
  file,
  rootPreview,
  parts,
  ctx,
  part,
  onSelect,
}: {
  name: string;
  file: string;
  rootPreview: React.ReactNode;
  parts: ComponentPart[];
  ctx: PartPreviewContext;
  part: string;
  onSelect: (part: string) => void;
}) {
  const build = (parent?: string): TreeNode[] =>
    parts
      .filter((p) => p.parent === parent)
      .map((p) => ({ id: p.id, label: p.label, file: p.file, source: p.source, look: p.look, preview: p.preview(ctx), children: build(p.id) }));

  const root: TreeNode = { id: "all", label: name, file, source: "custom", preview: rootPreview, children: build(undefined) };

  return (
    <div role="group" aria-label={`${name} breakdown`} className="flex flex-col items-center">
      <Branch node={root} part={part} onSelect={onSelect} />
    </div>
  );
}

export function Breakdown({
  meta,
  size,
  values,
  className,
  part,
  onSelect,
}: {
  meta: ComponentMeta;
  size: string;
  values: SizeValues | null;
  className: string;
  part: string;
  onSelect: (part: string) => void;
}) {
  const classes = Object.fromEntries(meta.controls.map((c) => [c.id, values ? stepClass(c.scale, values[c.id]) : ""]));
  return (
    <BreakdownTree
      name={meta.name}
      file={meta.file}
      rootPreview={meta.render({ size, variant: meta.matrix.variants[0], appearance: meta.matrix.appearances[0], className })}
      parts={meta.parts}
      ctx={{ size, className, classes }}
      part={part}
      onSelect={onSelect}
    />
  );
}
