"use client";

/**
 * The home page's demo, by industry: the working CRM for Sales, and for the others the decisions that will change.
 * Property and Fintech aren't built yet, so they are marked "Soon", link nowhere and show no made-up screen. When one is
 * ready, give it a `demo`. Picked in the homepage lab (/prototypes/homepage-lab) on 2026-12-24.
 */

import * as React from "react";
import { Badge, SegmentedControl, SegmentedControlItem, Typography } from "@omostical/studio-kit";
import { CrmDemo } from "./CrmDemo";

const QUESTIONS = ["What leads the screen", "What earns a column", "What needs a warning"] as const;

type Decisions = [leads: string, columns: string, warning: string];

/** The decisions made for sales, which the planned industries are compared with. */
const SALES: Decisions = ["open pipeline and forecast", "owner, value and close date", "a deal with no buyer"];

const PLANNED = {
  property: {
    name: "Property",
    decisions: ["Occupancy and rent due", "Unit, tenant and lease end", "A lease ending with no renewal"] as Decisions,
  },
  fintech: {
    name: "Fintech",
    decisions: ["Balance and unmatched payments", "Amount, reference and settled date", "A payment nobody can match"] as Decisions,
  },
};
type PlannedId = keyof typeof PLANNED;

function Planned({ name, decisions }: { name: string; decisions: Decisions }) {
  return (
    <section
      aria-labelledby="planned-title"
      className="flex flex-col justify-center rounded-container-lg bg-canvas px-gap-9 py-gap-14 shadow-elevation-high sm:min-h-156 sm:p-gap-16"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-gap-14">
        <div className="flex flex-col gap-gap-3">
          <div className="flex items-center gap-gap-5">
            <Typography as="h2" id="planned-title" variant="section-title">
              Canter for {name}
            </Typography>
            <Badge size="small" status="neutral">
              Soon
            </Badge>
          </div>
          <Typography variant="description">Built from the same components as sales. These are the decisions that change.</Typography>
        </div>
        <dl className="m-0 flex flex-col">
          {QUESTIONS.map((question, n) => (
            <div key={question} className="grid gap-gap-5 border-t border-default py-gap-9 sm:grid-cols-3 sm:gap-gap-9">
              <Typography as="dt" variant="text-sm" tone="subtle">
                {question}
              </Typography>
              <Typography as="dd" variant="text-sm-medium" tone="strong" className="m-0">
                {decisions[n]}
              </Typography>
              <Typography as="dd" variant="text-sm" tone="subtle" className="m-0">
                In sales: {SALES[n]}
              </Typography>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function IndustrySwitch() {
  const [id, setId] = React.useState<"sales" | PlannedId>("sales");
  return (
    <div className="flex flex-col gap-gap-9">
      <div className="flex flex-wrap items-center gap-gap-7">
        <Typography variant="text-sm-medium" tone="strong" aria-hidden="true">
          Canter for
        </Typography>
        <SegmentedControl aria-label="Canter for" value={id} onValueChange={(v) => setId(v as typeof id)}>
          <SegmentedControlItem value="sales">Sales</SegmentedControlItem>
          {(Object.keys(PLANNED) as PlannedId[]).map((key) => (
            <SegmentedControlItem key={key} value={key}>
              {PLANNED[key].name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      {/* Hidden, not removed, so a deal someone moved is still there when they come back. */}
      <div hidden={id !== "sales"}>
        <CrmDemo />
      </div>
      {id !== "sales" && <Planned {...PLANNED[id]} />}
    </div>
  );
}
