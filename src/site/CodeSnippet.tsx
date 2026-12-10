"use client";

import * as React from "react";
import { Check, Copy } from "@omostical/studio-kit/icons";
import { IconButton, Tooltip } from "@omostical/studio-kit";

/*
 * stand-in: Code Snippet — a command or a few lines of code in a mono box, with a copy button. The kit has no Code
 * Snippet component (GAPS.md, Components), so this is composed of IconButton, Tooltip and token classes only.
 *
 * - `inline`: one line, sized to its content, for a command in a hero ("$ npm install …").
 * - block (default): full width, long lines wrap, the copy button in the top-right corner.
 * `prompt` shows "$ " before a shell command without copying it.
 */
export function CodeSnippet({
  code,
  label,
  prompt = false,
  inline = false,
}: {
  /** Exactly what gets copied. */
  code: string;
  /** What the code is, for the copy button's name: "Copy the install command". */
  label: string;
  prompt?: boolean;
  inline?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const button = (
    <Tooltip content={copied ? "Copied" : "Copy"} size="small">
      <IconButton
        size="xsmall"
        icon={copied ? <Check /> : <Copy />}
        aria-label={copied ? "Copied" : `Copy ${label}`}
        onClick={copy}
        className="shrink-0"
      />
    </Tooltip>
  );

  const text = (
    <code className="font-code text-300 leading-400 text-primary">
      {prompt && (
        <span aria-hidden="true" className="select-none text-tertiary">
          ${" "}
        </span>
      )}
      {code}
    </code>
  );

  return (
    <>
      {inline ? (
        <div className="inline-flex max-w-full items-center gap-gap-5 rounded-container-md border border-default bg-surface py-gap-3 pl-gap-7 pr-gap-3">
          <span className="min-w-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] font-code text-300 leading-400">{text}</span>
          {button}
        </div>
      ) : (
        <div className="relative rounded-container-md border border-default bg-surface-muted">
          <pre className="whitespace-pre-wrap break-words py-gap-7 pl-gap-7 pr-gap-16 font-code text-300 leading-400">{text}</pre>
          <div className="absolute right-gap-3 top-gap-3">{button}</div>
        </div>
      )}
      <span role="status" className="sr-only">
        {copied ? `Copied ${label}` : ""}
      </span>
    </>
  );
}
