"use client";

import {
  Badge,
  ChartCard,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
  chartColorClass,
} from "@omostical/studio-kit";

const BARS = ["h-2/5", "h-3/5", "h-1/2", "h-4/5", "h-3/5", "h-full", "h-3/4", "h-4/5"];
const ROWS = [
  { name: "Kestrel Analytics", stage: "Qualified", status: "info", value: "£24,000" },
  { name: "Juniper Labs", stage: "Won", status: "positive", value: "£42,000" },
  { name: "Harbor Media", stage: "At risk", status: "notice", value: "£36,000" },
  { name: "Elevate Dental", stage: "Qualified", status: "info", value: "£12,800" },
] as const;

/**
 * A blurred screen with a message over it, for a part of the site that is still being built. The picture is made-up
 * filler, never unreleased work: blurring is a look, and anyone can read what's behind it in the page source. It is
 * `inert` and hidden from screen readers, which get the title and description.
 */
export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <section aria-labelledby="coming-soon" className="relative overflow-hidden rounded-container-lg border border-default bg-canvas">
      <div aria-hidden="true" inert className="pointer-events-none flex select-none flex-col gap-gap-9 p-gap-9 opacity-70 blur-sm">
        <div className="grid grid-cols-2 gap-gap-9 lg:grid-cols-4">
          <StatCard label="Open deals" value="£185,600" change="12%" trend="up" />
          <StatCard label="Forecast" value="£84,630" change="4%" trend="up" />
          <StatCard label="Won" value="£45,300" change="9%" trend="up" />
          <StatCard label="Replies" value="312" change="3%" trend="down" />
        </div>
        <div className="grid gap-gap-9 lg:grid-cols-2">
          <ChartCard title="Pipeline" value="£185,600" legend={[{ label: "Pipeline", color: "brand" }]}>
            <div className="flex h-size-26 items-end gap-gap-5">
              {BARS.map((height, i) => (
                <div key={i} className={`flex-1 rounded-control-sm ${height} ${chartColorClass("brand")}`} />
              ))}
            </div>
          </ChartCard>
          <div className="min-w-0 rounded-container-lg bg-surface p-gap-9 shadow-default">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead numeric>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ROWS.map((r) => (
                  <TableRow key={r.name}>
                    <TableCell>{r.name}</TableCell>
                    <TableCell>
                      <Badge status={r.status}>{r.stage}</Badge>
                    </TableCell>
                    <TableCell numeric>{r.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-gap-9">
        <div className="flex max-w-sm flex-col items-center gap-gap-3 rounded-container-lg bg-surface px-gap-12 py-gap-9 text-center shadow-default">
          <Typography as="h2" id="coming-soon" variant="section-title">
            {title}
          </Typography>
          <Typography variant="description">{description}</Typography>
        </div>
      </div>
    </section>
  );
}
