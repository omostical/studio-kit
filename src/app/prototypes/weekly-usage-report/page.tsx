import * as React from "react";
import {
  Badge,
  BreadcrumbItem,
  Breadcrumbs,
  Card,
  CardContent,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
} from "@/components";
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CheckCircle2,
  List,
  Sparkles,
  Users,
} from "@/icons";

const THIS_WEEK = [
  { label: "Active users", value: "131" },
  { label: "Conversations", value: "1,910" },
  { label: "Answered in workflow", value: "73%" },
];

const HIGHLIGHTS = [
  {
    title: "Finance moved from pilot usage to daily workflow.",
    body: "34 of 38 people in Finance used the assistant on four or more days, mostly for month-end reconciliation.",
    stat: "+41% conversations",
  },
  {
    title: "Customer Service cut first-reply drafts in half.",
    body: "Agents drafted 612 replies with the assistant; median time to first reply fell from 9 to 4 minutes.",
    stat: "612 drafted replies",
  },
];

const WATCH = [
  { name: "Priya Raman", team: "Sales", before: 64, now: 21 },
  { name: "Tom Okafor", team: "Legal", before: 48, now: 12 },
  { name: "Lena Fischer", team: "Product", before: 39, now: 15 },
];

export default function WeeklyUsageReport() {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto max-w-5xl px-gap-5 py-gap-9 sm:px-gap-12 sm:py-gap-16">
        <article className="flex flex-col gap-gap-14 rounded-container-xl border border-subtle bg-surface-section px-gap-9 py-gap-12 sm:px-gap-19 sm:py-gap-19">
          <Breadcrumbs>
            <BreadcrumbItem href="#">Reports</BreadcrumbItem>
            <BreadcrumbItem currentPage>Weekly usage</BreadcrumbItem>
          </Breadcrumbs>

          <header className="flex flex-col gap-gap-9">
            <div className="flex flex-col gap-gap-5">
              <Typography variant="body-large" tone="subtle" as="p">
                <time dateTime="2026-09-19">Sep 19, 2026</time>
              </Typography>
              <Typography as="h1" variant="title-small">
                Weekly AI usage report: adoption stabilized.
              </Typography>
            </div>
            <ul
              className="flex flex-wrap gap-gap-5"
              aria-label="Report summary"
            >
              <li>
                <Badge status="positive" size="large" icon={<CheckCircle2 />}>
                  Stabilized
                </Badge>
              </li>
              {/* stand-in: Neutral Tag */}
              <li>
                <Badge status="neutral" size="large" icon={<Users />}>
                  131 active users
                </Badge>
              </li>
              <li>
                <Badge status="neutral" size="large" icon={<List />}>
                  1,910 conversations
                </Badge>
              </li>
              <li>
                <Badge status="neutral" size="large" icon={<Building2 />}>
                  175 seats
                </Badge>
              </li>
            </ul>
            <Typography variant="body-large" tone="subtle">
              Usage rose for the third straight week across 175 licensed
              employees. Finance and Customer Service drove most of the lift,
              while a small group of power users went quiet and should be
              checked before churn spreads.
            </Typography>
          </header>

          <div className="flex flex-col gap-gap-9">
            <section
              aria-labelledby="this-week"
              className="rounded-container-xl bg-surface-muted p-gap-9 sm:p-gap-12"
            >
              <div className="flex items-center gap-gap-5 text-secondary">
                <BarChart3 aria-hidden />
                <Typography as="h2" id="this-week" variant="subtitle-xsmall">
                  This week
                </Typography>
              </div>
              <dl className="mt-gap-9 flex flex-col">
                {THIS_WEEK.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-2 gap-gap-9 py-gap-7"
                  >
                    <dt className="type-body-large text-secondary">
                      {row.label}
                    </dt>
                    <dd className="type-number-medium text-primary">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              aria-labelledby="highlights"
              className="rounded-container-xl bg-surface-muted p-gap-3 pt-gap-9 sm:pt-gap-12"
            >
              <div className="flex items-center gap-gap-5 px-gap-7 text-secondary sm:px-gap-9">
                <Sparkles aria-hidden />
                <Typography as="h2" id="highlights" variant="subtitle-xsmall">
                  Highlights
                </Typography>
                <Typography as="span" variant="body-large" tone="subtle">
                  {HIGHLIGHTS.length}
                </Typography>
              </div>
              <ul className="mt-gap-9 grid gap-gap-3 sm:grid-cols-2">
                {HIGHLIGHTS.map((h) => (
                  <li key={h.title} className="flex">
                    <Card className="flex-1">
                      <CardContent className="flex flex-col gap-gap-7 pt-gap-12">
                        <CardTitle as="h3" className="type-subtitle-xsmall">
                          {h.title}
                        </CardTitle>
                        <Typography variant="body-medium" tone="subtle">
                          {h.body}
                        </Typography>
                        <Typography as="p" variant="label-strong-small">
                          {h.stat}
                        </Typography>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="watch"
              className="rounded-container-xl bg-surface-muted p-gap-3 pt-gap-9 sm:pt-gap-12"
            >
              <div className="flex items-center gap-gap-5 px-gap-7 text-secondary sm:px-gap-9">
                <AlertTriangle aria-hidden />
                <Typography as="h2" id="watch" variant="subtitle-xsmall">
                  Power users going quiet
                </Typography>
                <Typography as="span" variant="body-large" tone="subtle">
                  {WATCH.length}
                </Typography>
              </div>
              <Card className="mt-gap-9 min-w-0">
                <Table className="table-fixed">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Person</TableHead>
                      <TableHead className="hidden w-size-28 sm:table-cell">
                        Team
                      </TableHead>
                      <TableHead numeric align="start" className="w-size-24">
                        Last week
                      </TableHead>
                      <TableHead numeric align="start" className="w-size-24">
                        This week
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {WATCH.map((p) => (
                      <TableRow key={p.name}>
                        <TableCell
                          description={
                            <span className="sm:hidden">{p.team}</span>
                          }
                        >
                          {p.name}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {p.team}
                        </TableCell>
                        <TableCell numeric align="start">{p.before}</TableCell>
                        <TableCell numeric align="start">
                          {p.now}
                          <span className="sr-only">
                            , down {Math.round((1 - p.now / p.before) * 100)}%
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
