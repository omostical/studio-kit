"use client";

import * as React from "react";
import { Check, Copy } from "@omostical/studio-kit/icons";
import { Button } from "@omostical/studio-kit";

/** Copies a lab's current choices as plain text, to paste back into a conversation or a ticket. */
export function CopyDecisions({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <Button
      variant="secondary"
      appearance="border"
      size="small"
      prefixIcon={copied ? <Check /> : <Copy />}
      onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true))}
      aria-live="polite"
    >
      {copied ? "Copied" : "Copy decisions"}
    </Button>
  );
}
