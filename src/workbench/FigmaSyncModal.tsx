"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button";
import { Modal, ModalBody, ModalClose, ModalContent, ModalFooter, ModalHeader } from "@/components/Modal";
import type { TokenIndex } from "./tokens";

const PROMPT = "/figma-push";

/** "{wds-primitives.Radius.200}" → { name: "Radius/200", value: 8 }; plain values as they are. */
function describe(index: TokenIndex, raw: string) {
  if (!raw.startsWith("{")) return { name: raw, value: undefined };
  const name = raw.slice(1, -1).split(".").slice(1).join("/");
  return { name, value: index.primitives.find((p) => p.path === name)?.value };
}

/** A token path that wraps after its slashes instead of mid-word. */
const Path = ({ path }: { path: string }) => (
  <>
    {path.split("/").map((seg, i) => (
      <React.Fragment key={i}>
        {i > 0 && (
          <>
            /<wbr />
          </>
        )}
        {seg}
      </React.Fragment>
    ))}
  </>
);

function Value({ index, raw }: { index: TokenIndex; raw: string }) {
  const { name, value } = describe(index, raw);
  const isColor = typeof value === "string" && value.startsWith("#");
  return (
    <span className="flex flex-wrap items-center gap-x-gap-3">
      {isColor && (
        // A swatch of a token value: the colour is data here, so it is set inline rather than with a class.
        <span aria-hidden className="size-size-9 shrink-0 rounded-control-sm border border-static-stroke-subtle" style={{ background: value }} />
      )}
      <span className="font-mono">
        <Path path={name} />
      </span>
      {value !== undefined && <span className="text-static-text-subtle">{typeof value === "number" ? `${value}px` : value}</span>}
    </span>
  );
}

/**
 * Lists the token edits saved here that Figma doesn't have yet. Pushing needs the Figma Console MCP, so it
 * runs from Claude Code (/figma-push); this dialog copies that prompt, or discards the edits.
 */
export function FigmaSyncModal({
  open,
  onOpenChange,
  index,
  onDiscarded,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  index: TokenIndex | null;
  onDiscarded: (message: string) => void;
}) {
  const rows = index?.unsynced ?? [];
  const [copied, setCopied] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) {
      setConfirming(false);
      setError(null);
    }
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError(`Couldn't copy. Type ${PROMPT} in Claude Code instead.`);
    }
  };

  const discard = async () => {
    if (!confirming) return setConfirming(true);
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/workbench/api/unsynced", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "discard" }),
      });
      const body = await r.json();
      if (!r.ok) throw new Error(body.error ?? `HTTP ${r.status}`);
      onDiscarded(body.message);
      onOpenChange(false);
    } catch (e) {
      setError(`${(e as Error).message} Nothing was changed.`);
    } finally {
      setBusy(false);
      setConfirming(false);
    }
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent size="large">
        <ModalHeader
          title="Token changes not in Figma"
          description={
            rows.length
              ? `${rows.length} ${rows.length === 1 ? "value was" : "values were"} saved here but not pushed to StudioKIT 2.0.`
              : "Every token here matches Figma."
          }
        />
        <ModalBody className="grid gap-gap-11">
          {error && <Alert status="error" title="Something went wrong" description={error} />}

          {index && rows.length > 0 && (
            <ul className="divide-y divide-static-stroke-subtle rounded-container-sm border border-static-stroke-subtle">
              {rows.map((r) => (
                <li key={`${r.path}|${r.mode}`} className="grid gap-gap-4 p-gap-7 sm:grid-cols-2 sm:gap-gap-9">
                  <div>
                    <p className="font-mono type-label-strong-small text-static-text-strong">
                      <Path path={r.path} />
                    </p>
                    <p className="type-caption-medium text-static-text-subtle">{r.mode} mode</p>
                  </div>
                  <dl className="grid grid-cols-[auto_1fr] content-start gap-x-gap-5 gap-y-gap-2 type-label-small text-static-text-base">
                    <dt className="text-static-text-subtle">Figma</dt>
                    <dd>
                      <Value index={index} raw={r.figma} />
                    </dd>
                    <dt className="text-static-text-subtle">Here</dt>
                    <dd>
                      <Value index={index} raw={r.current} />
                    </dd>
                  </dl>
                </li>
              ))}
            </ul>
          )}

          {rows.length > 0 && (
            <Alert
              status="info"
              title="Push from Claude Code"
              description={
                <>
                  Open StudioKIT 2.0 in Figma Desktop and run the Desktop Bridge plugin, then ask Claude Code{" "}
                  <code className="font-mono">{PROMPT}</code>. It updates these variables, skips any that changed in Figma
                  since the last export, and marks the rest as synced.
                </>
              }
            />
          )}
          {rows.length > 0 && (
            <div className="flex flex-wrap items-center gap-gap-5">
              <Button size="small" variant="danger" appearance="border" onClick={discard} loading={busy}>
                {confirming ? `Yes, discard ${rows.length} ${rows.length === 1 ? "change" : "changes"}` : "Discard changes"}
              </Button>
              <p className="type-caption-medium text-static-text-subtle">
                {confirming ? "This puts the tokens back to Figma's values. It can't be undone." : "Or put the tokens back to Figma's values."}
              </p>
            </div>
          )}
        </ModalBody>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="secondary" appearance="border">
              Close
            </Button>
          </ModalClose>
          {rows.length > 0 && (
            <Button onClick={copy} prefixIcon={copied ? <Check /> : <Copy />}>
              {copied ? "Copied" : `Copy ${PROMPT}`}
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
