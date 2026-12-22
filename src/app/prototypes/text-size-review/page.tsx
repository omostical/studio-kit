"use client";

/**
 * Text size review, round two: Studio Kit's text next to affectUI's typography style, on the real components
 * (docs/TYPE-NAMES.md, "Roles"). The recommended choices are applied in the components (2026-12-22); this page is the
 * record. A wrapper swaps the text style, so "before" and the options not chosen still show.
 *
 * affectUI, measured 2026-12-22 (computed styles of the demos: dialog, profile menu, skeleton, card, stat card,
 * KPI chart, notifications, popover, empty state, form field, data table, and the integrations and files screens):
 * page title and key number 24/32 medium, titles 15/22-24 medium, everything else 13/20 or 12/16, group labels 10/16
 * medium uppercase. No 16, 18 or 20px in the product UI, and nothing heavier than medium.
 */

import * as React from "react";
import { Check, FileText, Moon, Sun } from "@omostical/studio-kit/icons";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartCard,
  EmptyState,
  Input,
  Modal,
  ModalBody,
  ModalHeader,
  NotificationGroupLabel,
  NotificationItem,
  NotificationList,
  NotificationsHeader,
  Popup,
  PopupBody,
  PopupHeader,
  SegmentedControl,
  SegmentedControlItem,
  SidePanel,
  SidePanelBody,
  SidePanelHeader,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  Typography,
  chartColorClass,
} from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

type TitleSize = "15" | "16" | "20";
type NumberSize = "24" | "20";
type GroupLabel = "caps" | "plain";
interface Picks {
  title: TitleSize;
  number: NumberSize;
  group: GroupLabel;
}
/** `null` = the components as they were before the change. */
type Look = Picks | null;

const RECOMMENDED: Picks = { title: "15", number: "24", group: "caps" };

interface Option<T extends string> {
  value: T;
  name: string;
  why: string;
}
const TITLES: Option<TitleSize>[] = [
  { value: "15", name: "15px", why: "affectUI's size. The md size went from 16px to 15px, so large controls and md paragraphs changed too." },
  { value: "16", name: "16px", why: "Nearly the same look, without changing the md size." },
  { value: "20", name: "20px", why: "Your earlier pick. Section titles stay at 16px, so there are two title sizes." },
];
const NUMBERS: Option<NumberSize>[] = [
  { value: "24", name: "24px", why: "affectUI's size on stat and chart cards, the same as the page title." },
  { value: "20", name: "20px", why: "Your earlier pick. It needs one more size on the screen." },
];
const GROUPS: Option<GroupLabel>[] = [
  { value: "caps", name: "10px capitals", why: "affectUI's style, and what your Command Menu already did. Small, so only for short labels." },
  { value: "plain", name: "12px, as before", why: "Easier to read, but it looks like a table heading." },
];

/* ---------- Text styles swapped by a wrapper ---------- */

// Before, md was 16px on desktop; phones keep their own sizes.
const md16 = "md:[--font-size-400:16px]";
const scope = (look: Look) => (look?.title === "15" ? undefined : md16);

const h2Title = (l: Look, before: string) => !l ? before : (l.title === "20" ? "[&_h2]:type-heading-xl" : "[&_h2]:type-text-md-medium");
const pTitle = (l: Look, before: string) => !l ? before : (l.title === "20" ? "[&_p]:type-heading-xl" : "[&_p]:type-text-md-medium");
const h4Title = (l: Look) => !l ? "[&_h4]:type-heading-xl" : (l.title === "20" ? "[&_h4]:type-heading-xl" : "[&_h4]:type-text-md-medium");
const statNumber = (l: Look) => (l?.number === "24" ? "[&_p:first-of-type]:type-heading-2xl" : "[&_p:first-of-type]:type-heading-xl");
const chartNumber = (l: Look) => !l ? "[&_p.tabular-nums]:type-heading-3xl" : (l.number === "24" ? "[&_p.tabular-nums]:type-heading-2xl" : "[&_p.tabular-nums]:type-heading-xl");
const groupLabel = (l: Look) => l?.group !== "caps" && "[&>li:first-child]:type-text-xs-medium [&>li:first-child]:normal-case";

const box = "overflow-hidden rounded-container-lg bg-surface-overlay text-primary shadow-elevation-high";
type Sample = (props: { l: Look }) => React.ReactNode;

const ModalSample: Sample = ({ l }) => (
  <Modal>
    <div className={box}>
      <ModalHeader title="Invite people" description="They get an email with a link to join." className={cn(h2Title(l, "[&_h2]:type-heading-xl"))} />
      <ModalBody>
        <Input label="Email" placeholder="name@company.com" helperText="Invitations expire after 7 days." />
      </ModalBody>
    </div>
  </Modal>
);

const SidePanelSample: Sample = ({ l }) => (
  <SidePanel>
    <div className={box}>
      <SidePanelHeader title="Adam Smith" description="adam@tidewater.com" className={cn(h2Title(l, "[&_h2]:type-heading-2xl"), !l && "[&_p]:type-paragraph-md")} />
      <SidePanelBody>
        <Card>
          <CardHeader>
            <div>
              <CardTitle as="h4">Access</CardTitle>
              <CardDescription>Editor on 3 projects</CardDescription>
            </div>
          </CardHeader>
        </Card>
      </SidePanelBody>
    </div>
  </SidePanel>
);

const PopupSample: Sample = ({ l }) => (
  <Popup>
    <div className={box}>
      <PopupHeader title="Weekly digest" className={cn(pTitle(l, "[&_p]:type-heading-xl"))} />
      <PopupBody>Sums up what your team shipped, every Monday at 9:00.</PopupBody>
    </div>
  </Popup>
);

const BellSample: Sample = ({ l }) => (
  <div className={box}>
    <NotificationsHeader className={cn(pTitle(l, "[&_p]:type-text-lg-medium"))} />
    <NotificationList aria-live="off" className={cn(groupLabel(l))}>
      <NotificationGroupLabel>Today</NotificationGroupLabel>
      <NotificationItem title="Maya Chen commented on Launch plan" time="5m" unread className={cn(!l && "[&_p]:type-text-sm-semibold")} />
      <NotificationItem title="Adam Smith joined the workspace" time="2h" />
    </NotificationList>
  </div>
);

const EmptySample: Sample = ({ l }) => (
  <Card>
    <EmptyState
      size="large"
      titleAs="h4"
      icon={<FileText />}
      title="No invoices yet"
      description="Invoices you send show up here."
      action={<Button size="small">New invoice</Button>}
      className={cn(h4Title(l), !l && "[&_p]:type-paragraph-md")}
    />
  </Card>
);

const StatSample = ({ l, label = "Customers", value = "1,284", change = "4%" }: { l: Look; label?: string; value?: string; change?: string }) => (
  <StatCard label={label} value={value} change={change} comparison="vs last month" className={cn(statNumber(l))} />
);

const WEEKS = ["h-1/2", "h-3/4", "h-2/3", "h-full"];
const ChartSample: Sample = ({ l }) => (
  <ChartCard titleAs="h4" title="Revenue, last 4 weeks" value="£45,300" change="Up 12% on the 4 weeks before" className={cn(chartNumber(l))}>
    <div aria-hidden="true" className="flex h-size-26 items-end gap-gap-7">
      {WEEKS.map((h) => (
        <div key={h} className={cn("flex-1 rounded-control-sm", chartColorClass("brand"), h)} />
      ))}
    </div>
  </ChartCard>
);

const NumbersSample: Sample = ({ l }) => (
  <div className="flex flex-col gap-gap-9">
    <StatSample l={l} />
    <ChartSample l={l} />
  </div>
);

/* ---------- One screen with everything on it ---------- */

const ROWS = [
  ["Harbour Studio", "Paid", "£1,200"],
  ["Northwind", "Sent", "£840"],
  ["Tidewater", "Paid", "£2,310"],
];

function Screen({ l }: { l: Look }) {
  return (
    <div inert className={cn("flex flex-col gap-gap-14 rounded-container-lg border border-default p-gap-9 sm:p-gap-12", scope(l))}>
      <div className="flex flex-col gap-gap-2">
        <Typography as="p" variant="page-title">
          Overview
        </Typography>
        <Typography variant="description">How the studio is doing this month.</Typography>
      </div>
      <div className="grid items-start gap-gap-11 lg:grid-cols-3">
        <StatSample l={l} />
        <StatSample l={l} label="Revenue" value="£45,300" change="12%" />
        <StatSample l={l} label="Invoices sent" value="96" change="8%" />
        <div className="min-w-0 lg:col-span-2">
          <ChartSample l={l} />
        </div>
        <BellSample l={l} />
      </div>
      <div className="flex flex-col gap-gap-9">
        <Typography as="p" variant="section-title">
          Recent invoices
        </Typography>
        <div className="grid items-start gap-gap-11 lg:grid-cols-3">
          <Card className="min-w-0 lg:col-span-2">
            <Table size="small">
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead numeric>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ROWS.map(([client, status, amount]) => (
                  <TableRow key={client}>
                    <TableCell>{client}</TableCell>
                    <TableCell>{status}</TableCell>
                    <TableCell numeric>{amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <SidePanelSample l={l} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Choices and comparisons ---------- */

function Choice<T extends string>({ title, options, recommended, value, onPick }: { title: string; options: Option<T>[]; recommended: T; value: T; onPick: (v: T) => void }) {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle as="h3">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-gap-9">
        {options.map((o) => {
          const picked = value === o.value;
          return (
            <div key={o.value} className="flex items-start justify-between gap-gap-7">
              <div className="flex min-w-0 flex-col gap-gap-2">
                <span className="flex flex-wrap items-center gap-gap-5">
                  <Typography variant="text-sm-medium">{o.name}</Typography>
                  {o.value === recommended && (
                    <Tag size="small" color="brand">
                      Applied
                    </Tag>
                  )}
                </span>
                <Typography variant="helper">{o.why}</Typography>
              </div>
              <Button
                size="small"
                variant="secondary"
                appearance={picked ? "filled" : "border"}
                prefixIcon={picked ? <Check /> : undefined}
                aria-pressed={picked}
                aria-label={`${picked ? "Picked" : "Pick"}: ${title}, ${o.name}`}
                onClick={() => onPick(o.value)}
              >
                {picked ? "Picked" : "Pick"}
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

interface Row {
  name: string;
  Sample: Sample;
  today: string;
  affect: string;
  next: (p: Picks) => string;
}
const COMPONENTS: Row[] = [
  { name: "Modal", Sample: ModalSample, today: "Title 20", affect: "Dialog: 15", next: (p) => `Title ${p.title}` },
  { name: "Side panel", Sample: SidePanelSample, today: "Title 24, description 16", affect: "Dialog: 15 and 13", next: (p) => `Title ${p.title}, description 13` },
  { name: "Popup", Sample: PopupSample, today: "Title 20", affect: "Popover: 13", next: (p) => `Title ${p.title}` },
  { name: "Notifications", Sample: BellSample, today: "Title 18, unread semibold", affect: "Notification stack: 15", next: (p) => `Title ${p.title}, unread medium` },
  { name: "Empty state, large", Sample: EmptySample, today: "Title 20, description 16", affect: "Empty state: 13 and 13", next: (p) => `Title ${p.title}, description 13` },
  { name: "Stat and chart cards", Sample: NumbersSample, today: "Numbers 20 and 32", affect: "Stat card and KPI chart: 24", next: (p) => `Numbers ${p.number}` },
];

const LADDER: [job: string, affect: string, today: string, next: (p: Picks) => string][] = [
  ["Page title", "24 medium", "24 medium", () => "24 medium"],
  ["Key number", "24 medium", "20 medium, 32 semibold", (p) => `${p.number} medium`],
  ["Overlay title", "15 medium", "18, 20 and 24 medium", (p) => `${p.title} medium`],
  ["Section title", "15 medium", "16 medium", (p) => `${p.title === "15" ? 15 : 16} medium`],
  ["Card title, field label", "13 medium", "13 medium", () => "13 medium"],
  ["Description, body, menu item, cell", "13 regular", "13, sometimes 16", () => "13 regular"],
  ["Table heading", "12 medium", "12 medium", () => "12 medium"],
  ["Helper text, dates, email under a name", "12 regular", "12, sometimes 13", () => "12 regular"],
  ["Group label", "10 medium, capitals", "12 medium", (p) => (p.group === "caps" ? "10 medium, capitals" : "12 medium")],
];

const nameOf = <T extends string>(options: Option<T>[], v: T) => options.find((o) => o.value === v)?.name;

export default function TextSizeReview() {
  const [picks, setPicks] = React.useState<Picks>(RECOMMENDED);
  const [dark, setDark] = React.useState(false);
  const [show, setShow] = React.useState<"next" | "today">("next");
  const pick = (next: Partial<Picks>) => {
    setPicks((p) => ({ ...p, ...next }));
    setShow("next");
  };
  const text = [
    "Text style: my decisions",
    `- Overlay titles: ${nameOf(TITLES, picks.title)}`,
    `- Key numbers: ${nameOf(NUMBERS, picks.number)}`,
    `- Group labels: ${nameOf(GROUPS, picks.group)}`,
    "- Descriptions: 13px everywhere",
  ].join("\n");

  return (
    <main data-theme={dark ? "dark" : undefined} className="min-h-screen bg-canvas text-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-gap-16 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <div className="flex flex-wrap items-start justify-between gap-gap-7">
          <div className="flex max-w-2xl flex-col gap-gap-3">
            <Typography variant="page-title">Text size review</Typography>
            <Typography variant="description">
              Applied: your components in affectUI&apos;s text style. It uses few sizes: 24px for the page title and key numbers, 15px for titles, 13px for almost everything else and 12px for details.
              Sizes are for desktop; phones use their own.
            </Typography>
          </div>
          <div className="flex gap-gap-5">
            <Button size="small" variant="secondary" appearance="border" prefixIcon={dark ? <Sun /> : <Moon />} onClick={() => setDark((v) => !v)}>
              {dark ? "Light" : "Dark"}
            </Button>
            <CopyDecisions text={text} />
          </div>
        </div>

        <section className="flex flex-col gap-gap-9">
          <Typography variant="section-title">1. Your choices</Typography>
          <div className="grid items-start gap-gap-11 lg:grid-cols-3">
            <Choice title="Overlay titles" options={TITLES} recommended="15" value={picks.title} onPick={(title) => pick({ title })} />
            <Choice title="Key numbers" options={NUMBERS} recommended="24" value={picks.number} onPick={(number) => pick({ number })} />
            <Choice title="Group labels" options={GROUPS} recommended="caps" value={picks.group} onPick={(group) => pick({ group })} />
          </div>
        </section>

        <section className="flex flex-col gap-gap-9">
          <div className="flex flex-wrap items-end justify-between gap-gap-7">
            <div className="flex max-w-2xl flex-col gap-gap-2">
              <Typography variant="section-title">2. On one screen</Typography>
              <Typography variant="description">Switch back and forth to see the titles and numbers settle.</Typography>
            </div>
            <SegmentedControl aria-label="Text style shown" size="small" value={show} onValueChange={(v) => setShow(v as typeof show)}>
              <SegmentedControlItem value="today">Before</SegmentedControlItem>
              <SegmentedControlItem value="next">With your choices</SegmentedControlItem>
            </SegmentedControl>
          </div>
          <Screen l={show === "today" ? null : picks} />
        </section>

        <section className="flex flex-col gap-gap-12">
          <div className="flex max-w-2xl flex-col gap-gap-2">
            <Typography variant="section-title">3. Component by component</Typography>
            <Typography variant="description">Before on the left, with your choices on the right.</Typography>
          </div>
          {COMPONENTS.map(({ name, Sample, today, affect, next }) => (
            <div key={name} className="flex flex-col gap-gap-7">
              <div className="flex flex-wrap items-baseline gap-x-gap-7 gap-y-gap-2">
                <Typography variant="card-title">{name}</Typography>
                <Typography variant="meta">affectUI {affect}px</Typography>
              </div>
              <div className="grid items-start gap-gap-11 md:grid-cols-2">
                {([null, picks] as const).map((l) => (
                  <figure key={l ? "next" : "today"} className={cn("m-0 flex min-w-0 flex-col gap-gap-5", scope(l))}>
                    <div inert>
                      <Sample l={l} />
                    </div>
                    <Typography as="figcaption" variant="meta">
                      {l ? `With your choices: ${next(l)}` : `Before: ${today}`}
                    </Typography>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-gap-9">
          <div className="flex max-w-2xl flex-col gap-gap-2">
            <Typography variant="section-title">4. What I measured</Typography>
            <Typography variant="description">Font size in px and weight for each job.</Typography>
          </div>
          <Card className="min-w-0">
            <Table size="small">
              <TableHeader>
                <TableRow>
                  <TableHead>Job</TableHead>
                  <TableHead>affectUI</TableHead>
                  <TableHead>Studio Kit before</TableHead>
                  <TableHead>With your choices</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {LADDER.map(([job, affect, today, next]) => (
                  <TableRow key={job}>
                    <TableCell>{job}</TableCell>
                    <TableCell>{affect}</TableCell>
                    <TableCell>{today}</TableCell>
                    <TableCell>{next(picks)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </section>
      </div>
    </main>
  );
}
