"use client";

/**
 * Homepage lab: the top of the home page, telling the "AI-ready design system, one industry at a time" story three ways.
 *
 * - List: today's page, with the industries as three short columns after the CRM.
 * - Switch: the CRM window is one of three industries; the others say what will change for them.
 * - Side by side: three small panels under the hero, the same components with each industry's own content.
 *
 * The headline is a separate choice. Type, width and spacing are the home page's own (src/app/page.tsx), and the CRM is
 * the real one, so what is picked here can move over as it is. Property and Fintech are planned: they are always marked
 * "Soon" and link nowhere, and their content is made up. "Copy decisions" copies the choices to paste back.
 *
 * Decided (2026-12-24): Switch, with the "Name it" headline. Both are on the home page now.
 */

import * as React from "react";
import Link from "next/link";
import {
  Badge,
  Button,
  LinkButton,
  SegmentedControl,
  SegmentedControlItem,
  StatCard,
  Typography,
} from "@omostical/studio-kit";
import { ArrowRight } from "@omostical/studio-kit/icons";
import { CanterLogo } from "@/site/CanterLogo";
import { CrmDemo } from "@/site/home/CrmDemo";
import { IndustrySwitch } from "@/site/home/IndustrySwitch";
import { flushLink, quietLink } from "@/site/home/quietLink";
import { ThemeSwitch } from "@/site/home/ThemeSwitch";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";

/* ---------- Options ---------- */

const LAYOUTS = {
  list: { name: "List", note: "The CRM leads and the industries follow it as text. Closest to today’s page." },
  switch: { name: "Switch", note: "The industries are the way into the demo. Two of the three have no demo yet." },
  side: { name: "Side by side", note: "Shows the idea instead of explaining it: the same parts, three industries." },
} as const;
type Layout = keyof typeof LAYOUTS;

const HEADLINES = {
  label: {
    name: "Name it",
    title: "The AI-ready design system for data-heavy apps",
    text: "Components, patterns and templates that designers and AI can both build from. Starting with sales.",
  },
  shared: {
    name: "Say what it does",
    title: "The design system that designers and AI both build from",
    text: "Components, patterns and templates for data-heavy apps, made for one industry at a time. Starting with sales.",
  },
} as const;
type Headline = keyof typeof HEADLINES;

/* ---------- Industries ---------- */

interface Industry {
  id: string;
  name: string;
  /** Only Sales exists today. */
  ready: boolean;
  text: string;
  stat: { label: string; value: string; change: string; trend: "up" | "down"; goodWhen?: "up" | "down" };
  rows: { name: string; status: "notice" | "info" | "positive"; label: string }[];
}

const INDUSTRIES: Industry[] = [
  {
    id: "sales",
    name: "Sales",
    ready: true,
    text: "Pipelines, leads and deals, for teams deciding who to call next.",
    stat: { label: "Open pipeline", value: "£185,600", change: "12%", trend: "up" },
    rows: [
      { name: "Kestrel Analytics", status: "notice", label: "No buyer yet" },
      { name: "Juniper Labs", status: "info", label: "Demo booked" },
      { name: "Northgate Energy", status: "positive", label: "Won" },
    ],
  },
  {
    id: "property",
    name: "Property",
    ready: false,
    text: "Units, tenancies and repairs, for teams looking after many buildings.",
    stat: { label: "Occupancy", value: "94%", change: "2%", trend: "up" },
    rows: [
      { name: "4 Mill Court", status: "notice", label: "Rent late" },
      { name: "12 Quay House", status: "info", label: "Viewing booked" },
      { name: "8 Alder Row", status: "positive", label: "Let" },
    ],
  },
  {
    id: "fintech",
    name: "Fintech",
    ready: false,
    text: "Payments, balances and reviews, for teams who have to account for every penny.",
    stat: { label: "Unmatched payments", value: "£12,480", change: "18%", trend: "down", goodWhen: "down" },
    rows: [
      { name: "Card payout", status: "notice", label: "Unmatched" },
      { name: "Supplier batch", status: "info", label: "In review" },
      { name: "December payroll", status: "positive", label: "Settled" },
    ],
  },
];

function Soon() {
  return (
    <Badge size="small" status="neutral">
      Soon
    </Badge>
  );
}

function SalesLink() {
  return (
    <LinkButton asChild variant="secondary" size="small" suffixIcon={<ArrowRight />} className={cn(quietLink, flushLink)}>
      <Link href="/patterns">See sales patterns</Link>
    </LinkButton>
  );
}

function IndustriesHeading() {
  return (
    <div className="flex flex-col gap-gap-7">
      <Typography as="h2" id="industries-title" variant="heading-2xl" className="text-balance">
        One foundation, designed for each industry
      </Typography>
      <Typography variant="paragraph-md" tone="subtle" className="max-w-lg text-pretty">
        The components stay the same. What leads the screen, what earns a column and what needs a warning change with the work.
      </Typography>
    </div>
  );
}

/* ---------- Layout 1: list ---------- */

function QuietList() {
  return (
    <section aria-labelledby="industries-title" className="flex flex-col gap-gap-16">
      <IndustriesHeading />
      <ul className="m-0 grid list-none gap-gap-14 p-0 md:grid-cols-3 md:gap-gap-12">
        {INDUSTRIES.map((i) => (
          <li key={i.id} className="flex flex-col items-start gap-gap-5 border-t border-default pt-gap-9">
            <div className="flex items-center gap-gap-5">
              <Typography as="h3" variant="section-title">
                Canter for {i.name}
              </Typography>
              {!i.ready && <Soon />}
            </div>
            <Typography variant="description" className="max-w-xs text-pretty">
              {i.text}
            </Typography>
            {i.ready && <SalesLink />}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Layout 3: side by side ---------- */

function SideBySide() {
  return (
    <section aria-labelledby="industries-title" className="flex flex-col gap-gap-16">
      <IndustriesHeading />
      <ul className="m-0 grid list-none gap-gap-14 p-0 md:grid-cols-3 md:gap-gap-9">
        {INDUSTRIES.map((i) => (
          <li key={i.id} className="flex min-w-0 flex-col gap-gap-9">
            <div className="flex flex-col gap-gap-9 rounded-container-xl bg-canvas p-gap-9">
              <div className="rounded-container-lg bg-surface p-gap-9 shadow-default">
                <StatCard container={false} {...i.stat} />
              </div>
              <ul className="m-0 flex list-none flex-col rounded-container-lg bg-surface px-gap-9 py-gap-3 shadow-default">
                {i.rows.map((r) => (
                  <li key={r.name} className="flex items-center justify-between gap-gap-7 border-b border-subtle py-gap-5 last:border-b-0">
                    <Typography variant="text-sm" tone="strong" className="min-w-0 truncate">
                      {r.name}
                    </Typography>
                    <Badge size="small" status={r.status}>
                      {r.label}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-start gap-gap-3">
              <div className="flex items-center gap-gap-5">
                <Typography as="h3" variant="section-title">
                  Canter for {i.name}
                </Typography>
                {!i.ready && <Soon />}
              </div>
              <Typography variant="description" className="text-pretty">
                {i.text}
              </Typography>
              {i.ready && <SalesLink />}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- The page ---------- */

function Hero({ headline }: { headline: Headline }) {
  const { title, text } = HEADLINES[headline];
  return (
    <section aria-labelledby="hero-title" className="flex flex-col items-start gap-gap-12">
      <div className="flex flex-col gap-gap-7">
        <Typography as="h1" id="hero-title" variant="heading-3xl-medium" tone="strong" className="max-w-xl text-balance">
          {title}
        </Typography>
        <Typography variant="paragraph-md" tone="subtle" className="max-w-lg text-pretty">
          {text}
        </Typography>
      </div>
      <div className="flex flex-wrap items-center gap-gap-5">
        <Button asChild suffixIcon={<ArrowRight />}>
          <Link href="/library">Browse the library</Link>
        </Button>
        <Button asChild variant="secondary" appearance="border">
          <Link href="/patterns">See sales patterns</Link>
        </Button>
      </div>
    </section>
  );
}

export default function HomepageLab() {
  const [layout, setLayout] = React.useState<Layout>("switch");
  const [headline, setHeadline] = React.useState<Headline>("label");
  const decisions = `Homepage lab\nLayout: ${LAYOUTS[layout].name}\nHeadline: ${HEADLINES[headline].name} ("${HEADLINES[headline].title}")`;

  return (
    <div className="min-h-screen bg-surface-section">
      <div role="region" aria-label="Lab options" className="top-0 z-10 border-b border-default bg-surface px-gap-9 py-gap-7 sm:sticky sm:px-gap-13">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-gap-12 gap-y-gap-5">
          <SegmentedControl size="small" aria-label="Layout" value={layout} onValueChange={(v) => setLayout(v as Layout)}>
            {(Object.keys(LAYOUTS) as Layout[]).map((k) => (
              <SegmentedControlItem key={k} value={k}>
                {LAYOUTS[k].name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <SegmentedControl size="small" aria-label="Headline" value={headline} onValueChange={(v) => setHeadline(v as Headline)}>
            {(Object.keys(HEADLINES) as Headline[]).map((k) => (
              <SegmentedControlItem key={k} value={k}>
                {HEADLINES[k].name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <CopyDecisions text={decisions} />
          <Typography variant="meta" role="status" className="hidden basis-full sm:block">
            {LAYOUTS[layout].note}
          </Typography>
        </div>
      </div>

      <div className="px-gap-9 sm:px-gap-13">
        <div className="mx-auto flex max-w-6xl flex-col">
          <header className="flex items-center justify-between gap-gap-9 py-gap-11">
            <CanterLogo />
            <div className="flex items-center gap-gap-5 sm:gap-gap-7">
              <nav aria-label="Main" className="hidden items-center gap-gap-5 sm:flex">
                {["Library", "Patterns", "Docs", "Changelog"].map((label) => (
                  <LinkButton key={label} asChild variant="secondary" size="small" className={quietLink}>
                    <Link href={`/${label.toLowerCase()}`}>{label}</Link>
                  </LinkButton>
                ))}
              </nav>
              <ThemeSwitch />
            </div>
          </header>
          <main className="flex flex-col gap-gap-22 pb-gap-22 pt-gap-16 sm:gap-gap-26 sm:pb-gap-26 sm:pt-gap-21">
            {layout === "list" && (
              <>
                <div className="flex flex-col gap-gap-18 sm:gap-gap-20">
                  <Hero headline={headline} />
                  <CrmDemo />
                </div>
                <QuietList />
              </>
            )}
            {layout === "switch" && (
              <div className="flex flex-col gap-gap-18 sm:gap-gap-20">
                <Hero headline={headline} />
                <IndustrySwitch />
              </div>
            )}
            {layout === "side" && (
              <>
                <Hero headline={headline} />
                <SideBySide />
                <CrmDemo />
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
