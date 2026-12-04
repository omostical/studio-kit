"use client";

import * as React from "react";
import { Building2, Flame, Mail, Wrench } from "@/icons";
import {
  Accordion,
  AccordionGroup,
  Avatar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  RadioButton,
  RadioGroup,
  SegmentedControl,
  SegmentedControlItem,
  Slider,
  Switch,
  Typography,
  useToast,
} from "@/components";
import { AGENT } from "../data";
import { Page } from "../shell";

type Autonomy = "ask" | "balanced" | "hands-off";
type Tone = "friendly" | "professional" | "firm";

interface Rule {
  id: string;
  label: string;
  description: string;
  /** Rules the law or the product keeps on "ask"; shown but not switchable. */
  locked?: boolean;
}

const GROUPS: { value: string; title: string; icon: React.ReactNode; rules: Rule[] }[] = [
  {
    value: "rent",
    title: "Rent and arrears",
    icon: <Mail />,
    rules: [
      { id: "receipts", label: "Send rent receipts", description: "When a payment arrives, thank the tenant and send a receipt." },
      { id: "first-reminder", label: "Send a first reminder", description: "3 days after the due date, in your chosen tone." },
      { id: "second-reminder", label: "Send a second reminder", description: "7 days after the first one, mentioning the amount owed." },
      { id: "guarantor", label: "Contact guarantors", description: "Always asks you first: it affects the tenancy.", locked: true },
    ],
  },
  {
    value: "repairs",
    title: "Repairs",
    icon: <Wrench />,
    rules: [
      { id: "book-under-limit", label: "Book contractors under the spend limit", description: "Uses your preferred contractor for the trade first." },
      { id: "emergency", label: "Book emergencies any time", description: "Gas leaks, no heating in winter, flooding, fire alarms: even above the limit." },
      { id: "tenant-updates", label: "Keep tenants updated", description: "Tell tenants who's coming and when, and ask them to confirm access." },
    ],
  },
  {
    value: "tenancies",
    title: "Tenancies and viewings",
    icon: <Building2 />,
    rules: [
      { id: "viewings", label: "Reply to viewing requests", description: "Offers slots that suit the current tenants and gives them 24 hours' notice." },
      { id: "renewals", label: "Offer renewals up to +3%", description: "Above 3%, or for a room under notice, it asks you first." },
      { id: "notice", label: "Serve notice", description: "Never done by the agent. It drafts the notice for you to check and send.", locked: true },
    ],
  },
  {
    value: "compliance",
    title: "Licences and safety",
    icon: <Flame />,
    rules: [
      { id: "gas-booking", label: "Book gas safety checks", description: "30 days before the certificate expires." },
      { id: "alarm-tests", label: "Book fire alarm services", description: "Every 6 months, as your HMO licence requires." },
      { id: "licence-reminders", label: "Remind me about licence renewals", description: "Starting 4 months before the licence expires." },
    ],
  },
];

const PRESETS: Record<Autonomy, { limit: number; on: string[] }> = {
  ask: { limit: 0, on: ["receipts", "tenant-updates", "licence-reminders"] },
  balanced: {
    limit: 150,
    on: ["receipts", "first-reminder", "book-under-limit", "emergency", "tenant-updates", "viewings", "gas-booking", "alarm-tests", "licence-reminders"],
  },
  "hands-off": {
    limit: 400,
    on: ["receipts", "first-reminder", "second-reminder", "book-under-limit", "emergency", "tenant-updates", "viewings", "renewals", "gas-booking", "alarm-tests", "licence-reminders"],
  },
};

const TONES: { value: Tone; label: string; description: string; sample: string }[] = [
  {
    value: "friendly",
    label: "Friendly",
    description: "First names, warm, short. Good for student houses.",
    sample: "Hi Tom, a quick nudge: December's rent (£475) hasn't arrived yet. If something's come up, just reply and we'll sort a date.",
  },
  {
    value: "professional",
    label: "Professional",
    description: "Polite and clear. Good for young professionals.",
    sample: "Dear Tom, our records show December's rent of £475 for Room 3 is now 3 days late. Please pay or contact us to agree a date.",
  },
  {
    value: "firm",
    label: "Firm",
    description: "Formal, states the contract terms. Used only for second reminders.",
    sample: "Dear Mr Okafor, rent of £475 due on 25 November remains unpaid. Under clause 4.1 of your agreement, please pay within 7 days.",
  },
];

export default function AgentSettingsPage() {
  const { show } = useToast();
  const [autonomy, setAutonomy] = React.useState<Autonomy>("balanced");
  const [limit, setLimit] = React.useState([PRESETS.balanced.limit]);
  const [on, setOn] = React.useState<string[]>(PRESETS.balanced.on);
  const [tone, setTone] = React.useState<Tone>("friendly");

  const applyPreset = (a: Autonomy) => {
    setAutonomy(a);
    setLimit([PRESETS[a].limit]);
    setOn(PRESETS[a].on);
    show({ status: "positive", emphasis: "low", title: `Autonomy set to ${a === "ask" ? "Ask first" : a === "balanced" ? "Balanced" : "Hands-off"}` });
  };
  const toggle = (rule: Rule, value: boolean) => {
    setOn((all) => (value ? [...all, rule.id] : all.filter((x) => x !== rule.id)));
    show({ status: "positive", emphasis: "low", title: `${rule.label}: ${value ? "the agent does it" : "the agent asks you first"}` });
  };
  const sample = TONES.find((t) => t.value === tone)!.sample;

  return (
    <Page
      title="Agent settings"
      description={`What ${AGENT.name} may do on its own. Anything outside these rules lands in your inbox for approval. Changes apply at once.`}
    >
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Autonomy</CardTitle>
            <CardDescription>A starting point. Fine-tune the spend limit and rules below.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-gap-9">
          <SegmentedControl aria-label="Autonomy" size="small" value={autonomy} onValueChange={(v) => applyPreset(v as Autonomy)}>
            <SegmentedControlItem value="ask">Ask first</SegmentedControlItem>
            <SegmentedControlItem value="balanced">Balanced</SegmentedControlItem>
            <SegmentedControlItem value="hands-off">Hands-off</SegmentedControlItem>
          </SegmentedControl>
          <Slider
            label="Spend limit per job"
            helperText={
              limit[0] === 0
                ? "The agent asks before spending anything."
                : `The agent books repairs up to £${limit[0]} without asking. Emergencies follow their own rule.`
            }
            min={0}
            max={500}
            step={10}
            value={limit}
            onValueChange={setLimit}
            onValueCommit={(v) => show({ status: "positive", emphasis: "low", title: `Spend limit saved: £${v[0]}` })}
            minLabel="£0"
            maxLabel="£500"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Tone of voice</CardTitle>
            <CardDescription>How the agent writes to tenants. It signs every message as Northgate Lets.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-gap-9">
          <RadioGroup label="Tone" value={tone} onValueChange={(v) => setTone(v as Tone)} size="small">
            {TONES.map((t) => (
              <RadioButton key={t.value} value={t.value} label={t.label} description={t.description} />
            ))}
          </RadioGroup>
          <div className="flex items-start gap-gap-5 rounded-container-md bg-surface-muted p-gap-9">
            <Avatar variant="orb" size="small" name={AGENT.name} alt="" />
            <div className="flex min-w-0 flex-col gap-gap-2">
              <Typography variant="caption-medium" tone="subtle">
                Preview: a first rent reminder
              </Typography>
              <Typography variant="body-medium" aria-live="polite">
                {sample}
              </Typography>
            </div>
          </div>
        </CardContent>
      </Card>

      <section aria-labelledby="rules" className="flex flex-col gap-gap-9">
        <div className="flex flex-col gap-gap-3">
          <Typography as="h2" id="rules" variant="label-strong-medium" tone="strong">
            Rules
          </Typography>
          <Typography variant="body-medium" tone="subtle">
            On: the agent does it. Off: it asks you first. {on.length} of {GROUPS.reduce((s, g) => s + g.rules.filter((r) => !r.locked).length, 0)} rules are on.
          </Typography>
        </div>
        <AccordionGroup contained defaultValue={["rent"]}>
          {GROUPS.map((g) => (
            <Accordion key={g.value} value={g.value} title={g.title} icon={g.icon} headingLevel={3}>
              {/* self-stretch: the Accordion panel is items-start, so rows would hug their content (FINDINGS.md). */}
              <div className="flex flex-col self-stretch">
                {g.rules.map((r) => (
                  <div key={r.id} className="border-b border-default py-gap-7 last:border-b-0">
                    <Switch
                      size="small"
                      labelPosition="left"
                      label={r.label}
                      description={r.description}
                      checked={!r.locked && on.includes(r.id)}
                      disabled={r.locked}
                      onCheckedChange={(v) => toggle(r, v)}
                    />
                  </div>
                ))}
              </div>
            </Accordion>
          ))}
        </AccordionGroup>
      </section>
    </Page>
  );
}
