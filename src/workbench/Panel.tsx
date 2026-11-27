"use client";

import * as React from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { Button } from "@/components/Button";
import { IconButton } from "@/components/IconButton";
import { Select, SelectItem } from "@/components/Select";
import { Tooltip } from "@/components/Tooltip";
import { scales } from "./scales";
import type { ComponentMeta, SizeValues } from "./types";
import { CountBadge, Folder, PanelCard, Segmented, SelectRow, SliderRow } from "./ui";

const SIZE_LABEL: Record<string, string> = { xsmall: "XS", small: "S", medium: "M", large: "L" };
const SIZE_NAME: Record<string, string> = { xsmall: "Extra small", small: "Small", medium: "Medium", large: "Large" };

export function Panel({
  meta,
  size,
  onSizeChange,
  part,
  onPartChange,
  values,
  onValueChange,
  changes,
  onResetAll,
  copyText,
}: {
  meta: ComponentMeta;
  size: string;
  onSizeChange: (size: string) => void;
  part: string;
  onPartChange: (part: string) => void;
  values: SizeValues;
  onValueChange: (controlId: string, step: string) => void;
  changes: number;
  onResetAll: () => void;
  copyText: string;
}) {
  const [copied, setCopied] = React.useState(false);
  const partId = React.useId();
  const current = meta.parts.find((p) => p.id === part);
  const controls = meta.controls.filter((c) => part === "all" || c.part === part);
  const folders = [...new Set(controls.map((c) => c.folder))];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: nothing to undo, the button just doesn't confirm.
    }
  };

  return (
    <PanelCard aria-label={`${meta.name} controls`} className="w-full shrink-0 lg:w-96 lg:self-start">
      {/* Header: part picker, like CJ's "Thumb ⌄" */}
      <div className="flex items-center justify-between gap-gap-5 px-gap-7 pt-gap-7">
        <label htmlFor={partId} className="sr-only">
          Part to edit
        </label>
        <Select id={partId} size="small" appearance="ghost" value={part} onValueChange={onPartChange} className="type-label-strong-small" wrapperClassName="min-w-0 flex-1">
          <SelectItem value="all">{meta.name} · all parts</SelectItem>
          {meta.parts.map((p) => (
            <SelectItem key={p.id} value={p.id}>
              {p.label}
            </SelectItem>
          ))}
        </Select>
      </div>
      <p className="px-gap-9 pb-gap-7 pt-gap-2 type-caption-medium text-static-text-subtle">
        {current ? current.description : meta.description}
        <span className="mt-gap-2 block truncate font-mono type-caption-small" title={current?.file ?? meta.file}>
          {current?.file ?? meta.file}
        </span>
      </p>

      <div className="border-t border-static-stroke-subtle px-gap-9 py-gap-7">
        <Segmented
          label="Size"
          value={size}
          onChange={onSizeChange}
          options={meta.sizes.map((s) => ({ value: s, label: SIZE_LABEL[s] ?? s, title: SIZE_NAME[s] ?? s }))}
        />
      </div>

      {folders.map((folder) => (
        <Folder key={folder} title={folder}>
          {controls
            .filter((c) => c.folder === folder)
            .map((c) => {
              const scale = scales[c.scale];
              const Row = c.scale === "textStyle" ? SelectRow : SliderRow;
              return (
                <Row
                  key={c.id}
                  label={c.label}
                  scale={scale}
                  value={values[c.id]}
                  defaultValue={meta.defaults[size][c.id]}
                  onChange={(step) => onValueChange(c.id, step)}
                />
              );
            })}
        </Folder>
      ))}

      {/* Save bar */}
      <div className="grid gap-gap-4 border-t border-static-stroke-subtle p-gap-7">
        <div className="flex items-center gap-gap-3">
          <Tooltip content="Reset all changes" size="small">
            <IconButton size="medium" aria-label="Reset all changes" icon={<RotateCcw />} onClick={onResetAll} disabled={changes === 0} />
          </Tooltip>
          <Tooltip content={copied ? "Copied" : "Copy the size classes"} size="small">
            <IconButton
              size="medium"
              aria-label="Copy the size classes"
              icon={copied ? <Check /> : <Copy />}
              onClick={copy}
              disabled={changes === 0}
            />
          </Tooltip>
          <Button className="flex-1" disabled aria-describedby="wb-save-note" suffixIcon={<CountBadge count={changes} />}>
            Save
          </Button>
        </div>
        <p id="wb-save-note" className="type-caption-small text-static-text-subtle">
          Saving to code is the next step. For now, copy the classes into Button.tsx.
        </p>
      </div>
    </PanelCard>
  );
}
