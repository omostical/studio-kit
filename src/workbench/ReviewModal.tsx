"use client";

import * as React from "react";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button";
import { Modal, ModalBody, ModalClose, ModalContent, ModalFooter, ModalHeader } from "@/components/Modal";
import { cn } from "@/lib/utils";
import type { SaveResult } from "./source";

const LINE: Record<string, string> = {
  add: "bg-semantic-fill-positive text-semantic-text-onsubtle-positive",
  remove: "bg-semantic-fill-negative text-semantic-text-onsubtle-negative",
  context: "text-static-text-subtle",
  gap: "text-static-text-subtle",
};
const SIGN: Record<string, string> = { add: "+", remove: "−", context: " ", gap: " " };

/** Shows every file a save would change, as a diff, before anything is written. */
export function ReviewModal({
  open,
  onOpenChange,
  preview,
  error,
  saving,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preview: SaveResult | null;
  error: string | null;
  saving: boolean;
  onConfirm: () => void;
}) {
  const files = preview?.files ?? [];
  const tokenFiles = files.filter((f) => f.kind === "tokens").length;

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent size="large">
        <ModalHeader
          title="Review changes"
          description={files.length ? `${files.length} ${files.length === 1 ? "file" : "files"} will change in your local repo.` : "Checking what would change…"}
        />
        <ModalBody className="grid gap-gap-11">
          {error && <Alert status="error" title="Couldn't save" description={`${error} Nothing was written. Fix it and try again.`} />}

          {preview && files.length === 0 && !error && (
            <p className="type-body-medium text-static-text-subtle">These edits match the code already, so there&apos;s nothing to write.</p>
          )}

          {files.map((f) => (
            <section key={f.path} className="grid gap-gap-5">
              <h3 className="font-mono type-label-strong-small text-static-text-strong">{f.path}</h3>
              <ul className="grid gap-gap-2">
                {f.summary.map((s) => (
                  <li key={s} className="type-body-small text-static-text-base">
                    {s}
                  </li>
                ))}
              </ul>
              <pre
                aria-label={`Diff of ${f.path}`}
                className="overflow-x-auto rounded-container-sm border border-static-stroke-subtle bg-static-fill-alpha-subtle py-gap-4 font-mono type-caption-medium"
              >
                {f.diff.map((l, i) => (
                  <div key={i} className={cn("flex gap-gap-5 whitespace-pre px-gap-5", LINE[l.kind])}>
                    <span aria-hidden className="w-gap-12 shrink-0 text-right opacity-60">
                      {l.line ?? ""}
                    </span>
                    <span aria-hidden>{SIGN[l.kind]}</span>
                    <span>
                      <span className="sr-only">{l.kind === "add" ? "Added: " : l.kind === "remove" ? "Removed: " : ""}</span>
                      {l.text}
                    </span>
                  </div>
                ))}
              </pre>
            </section>
          ))}

          {preview && preview.generated.length > 0 && (
            <Alert
              status="info"
              title="Token changes aren't in Figma yet"
              description={
                <>
                  Saving also runs <code className="font-mono">npm run tokens:build</code>, which regenerates{" "}
                  {preview.generated.join(", ")}. {tokenFiles > 0 && "Push these token changes to Figma before the next export, or it will overwrite them. "}
                  <code className="font-mono">npm run tokens:unsynced</code> lists them.
                </>
              }
            />
          )}
        </ModalBody>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="secondary" appearance="border">
              Cancel
            </Button>
          </ModalClose>
          <Button onClick={onConfirm} loading={saving} disabled={!preview || files.length === 0}>
            {files.length ? `Write ${files.length} ${files.length === 1 ? "file" : "files"}` : "Write files"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
