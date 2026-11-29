"use client";

import * as React from "react";
import { BookmarkPlus, ChevronDown, Trash2 } from "lucide-react";
import { Button } from "@/components/Button";
import { IconButton } from "@/components/IconButton";
import { Input } from "@/components/Input";
import { Tooltip } from "@/components/Tooltip";
import type { TokenEdits } from "./tokens";
import type { SizeValues } from "./types";

export interface Version {
  name: string;
  savedAt: string;
  values: Record<string, SizeValues>;
  tokenEdits: TokenEdits;
}

async function call(url: string, init?: RequestInit): Promise<Version[]> {
  const r = await fetch(url, init);
  const body = await r.json();
  if (!r.ok) throw new Error(body.error ?? `HTTP ${r.status}`);
  return body.versions;
}

/**
 * Version picker for the panel: save the current settings under a name, switch between saved ones to compare,
 * delete. Stored in .workbench/<component>.json; loading a version only changes what's on the canvas.
 */
export function Versions({
  componentId,
  values,
  tokenEdits,
  onLoad,
}: {
  componentId: string;
  values: Record<string, SizeValues>;
  tokenEdits: TokenEdits;
  onLoad: (v: Version) => void;
}) {
  const [versions, setVersions] = React.useState<Version[]>([]);
  const [selected, setSelected] = React.useState("");
  const [naming, setNaming] = React.useState(false);
  const [name, setName] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const selectId = React.useId();
  const url = `/workbench/api/versions/${componentId}`;

  React.useEffect(() => {
    setSelected("");
    call(url)
      .then(setVersions)
      .catch((e: Error) => setError(e.message));
  }, [url]);

  const run = async (fn: () => Promise<Version[]>, after?: (list: Version[]) => void) => {
    setBusy(true);
    setError(null);
    try {
      const list = await fn();
      setVersions(list);
      after?.(list);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Give the version a name, e.g. “Rounder”.");
      return;
    }
    run(
      () => call(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: trimmed, values, tokenEdits }) }),
      () => {
        setSelected(trimmed);
        setNaming(false);
        setName("");
      }
    );
  };

  const remove = () => run(() => call(`${url}?name=${encodeURIComponent(selected)}`, { method: "DELETE" }), () => setSelected(""));

  return (
    <div className="grid gap-gap-4 border-t border-static-stroke-subtle px-gap-9 py-gap-7">
      <div className="flex items-center gap-gap-3">
        <label htmlFor={selectId} className="w-14 shrink-0 type-label-small text-static-text-base">
          Version
        </label>
        <div className="relative min-w-0 flex-1">
          <select
            id={selectId}
            value={selected}
            onChange={(e) => {
              const v = versions.find((x) => x.name === e.target.value);
              setSelected(e.target.value);
              if (v) onLoad(v);
            }}
            className="h-forms-small w-full cursor-pointer appearance-none truncate rounded-control-md bg-static-fill-alpha-subtle pl-gap-5 pr-gap-12 type-label-small text-static-text-strong outline-none focus-visible:shadow-focus-base"
          >
            <option value="">{versions.length ? "Working copy" : "No saved versions"}</option>
            {versions.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-gap-4 top-1/2 size-size-9 -translate-y-1/2 text-static-text-subtle" />
        </div>
        <Tooltip content="Save as a version" size="small">
          <IconButton size="small" aria-label="Save as a version" aria-expanded={naming} icon={<BookmarkPlus />} onClick={() => setNaming((n) => !n)} />
        </Tooltip>
        {selected && (
          <Tooltip content={`Delete “${selected}”`} size="small">
            <IconButton size="small" variant="danger" aria-label={`Delete version ${selected}`} icon={<Trash2 />} onClick={remove} disabled={busy} />
          </Tooltip>
        )}
      </div>

      {naming && (
        <form onSubmit={save} className="flex items-end gap-gap-3">
          <Input
            size="small"
            label="Version name"
            placeholder="e.g. Rounder"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            maxLength={60}
            wrapperClassName="flex-1"
          />
          <Button type="submit" size="small" loading={busy}>
            Save
          </Button>
          <Button type="button" size="small" variant="secondary" appearance="ghost" onClick={() => setNaming(false)}>
            Cancel
          </Button>
        </form>
      )}

      {error && (
        <p role="alert" className="type-caption-medium text-semantic-text-negative">
          {error}
        </p>
      )}
    </div>
  );
}
