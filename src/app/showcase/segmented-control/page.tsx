"use client";

import * as React from "react";
import { SegmentedControl, SegmentedControlItem, Typography } from "@omostical/studio-kit";
import { Check, FileText, LayoutGrid, List, Rows3, Trash2 } from "@omostical/studio-kit/icons";
import { Stage } from "../Stage";

const claimCounts: Record<string, number> = { pending: 12, approved: 48, declined: 3 };

/** Scene: the three ways a SegmentedControl switches a view at once — text, text with icons, icons only. */
export default function SegmentedControlScene() {
  const [status, setStatus] = React.useState("pending");
  const [invoices, setInvoices] = React.useState("paid");
  const [layout, setLayout] = React.useState("list");

  return (
    <Stage title="Filtering expense claims" description="SegmentedControl: status filters, filters with icons and a view switcher.">
      <div className="flex w-full flex-col items-center gap-gap-12">
        <SegmentedControl aria-label="Claim status" value={status} onValueChange={setStatus}>
          <SegmentedControlItem value="pending">Pending</SegmentedControlItem>
          <SegmentedControlItem value="approved">Approved</SegmentedControlItem>
          <SegmentedControlItem value="declined">Declined</SegmentedControlItem>
        </SegmentedControl>

        <SegmentedControl aria-label="Invoices" size="small" value={invoices} onValueChange={setInvoices}>
          <SegmentedControlItem value="sent" icon={<FileText />}>
            Sent
          </SegmentedControlItem>
          <SegmentedControlItem value="paid" icon={<Check />}>
            Paid
          </SegmentedControlItem>
          <SegmentedControlItem value="archived" icon={<Trash2 />}>
            Void
          </SegmentedControlItem>
        </SegmentedControl>

        <SegmentedControl aria-label="Layout" size="small" value={layout} onValueChange={setLayout}>
          <SegmentedControlItem value="list" icon={<List />} aria-label="List" />
          <SegmentedControlItem value="board" icon={<LayoutGrid />} aria-label="Board" />
          <SegmentedControlItem value="compact" icon={<Rows3 />} aria-label="Compact" />
        </SegmentedControl>

        <Typography as="p" variant="caption-medium" tone="subtle" aria-live="polite">
          {claimCounts[status]} {status} claims · {layout} layout
        </Typography>
      </div>
    </Stage>
  );
}
