"use client";

/**
 * Typography lab: today's text style names next to the proposed ones, on their own and on real screens. A design
 * study: nothing is renamed. Every sample is drawn with the current `type-*` class. The plan is docs/TYPE-NAMES.md.
 */

import * as React from "react";
import { Moon, Sun } from "@omostical/studio-kit/icons";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectItem,
  Typography,
} from "@omostical/studio-kit";
import { cn } from "@/lib/utils";
import { CopyDecisions } from "../tidewater/lab-copy";
import { ALL, DISAGREE, GROUPS, ROLES, TODAY, nameFor, type Decisions } from "./names";

const SCREENS = [
  ["billing-settings", "Billing settings"],
  ["team-members", "Team members"],
  ["weekly-usage-report", "Weekly usage report"],
  ["project-overview", "Project overview"],
];

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <SegmentedControl aria-label={label} size="small" value={value} onValueChange={(v) => onChange(v as T)}>
      {options.map(([v, text]) => (
        <SegmentedControlItem key={v} value={v}>
          {text}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}

function SectionTitle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-2xl flex-col gap-gap-2">
      <Typography as="h2" variant="label-strong-medium" tone="strong">
        {title}
      </Typography>
      <Typography tone="subtle">{children}</Typography>
    </div>
  );
}

/* ---------- Roles: the semantic layer ---------- */

function Roles({ d }: { d: Decisions }) {
  const styleOf = (id: string) => ALL.find((n) => n.id === id);
  return (
    <section className="flex flex-col gap-gap-9">
      <SectionTitle title="Roles say what the text is for">
        A role points to one style, the way text/secondary points to a grey. Use the role if there is one, and the style if there isn&apos;t.
      </SectionTitle>
      <Card>
        <CardContent>
          <ul className="m-0 flex list-none flex-col p-0">
            {ROLES.map((r) => {
              const style = styleOf(r.style);
              return (
                <li key={r.id} className="grid items-center gap-gap-3 border-b border-default py-gap-7 last:border-b-0 md:grid-cols-4 md:gap-gap-9">
                  <span className={cn(style?.cls, r.tone, "min-w-0")}>{r.sample}</span>
                  <div className="flex min-w-0 flex-col gap-gap-2 md:col-span-2">
                    <span className="type-label-strong-small text-primary">{r.id}</span>
                    <span className="type-body-medium text-secondary">{r.help}</span>
                  </div>
                  <span className="type-caption-medium text-secondary">
                    {nameFor(r.style, d)}, {style?.size}
                  </span>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div>
            <CardTitle as="h3">Same job, different sizes today</CardTitle>
            <CardDescription>Drawn with each component&apos;s current style. A role would give each job one size.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-gap-12 md:grid-cols-3">
            {DISAGREE.map((j) => (
              <div key={j.job} className="flex min-w-0 flex-col gap-gap-7">
                <Typography as="h4" variant="caption-strong-medium" tone="subtle">
                  {j.job}
                </Typography>
                <ul className="m-0 flex list-none flex-col gap-gap-7 p-0">
                  {j.today.map((t) => (
                    <li key={t.where} className="flex flex-col gap-gap-2">
                      <span className={cn(t.cls, "text-primary")}>{ROLES.find((r) => r.id === j.role)?.sample}</span>
                      <span className="type-caption-medium text-secondary">
                        {t.where}, {t.px}px
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

/* ---------- 1. What a size word means ---------- */

function SizeWords({ d }: { d: Decisions }) {
  const [word, setWord] = React.useState<keyof typeof TODAY>("medium");
  const sizes = [...new Set(TODAY[word].map((t) => t.px))].length;
  const after = ["text-md", "text-md-medium", "paragraph-md"];
  return (
    <section className="flex flex-col gap-gap-9">
      <div className="flex flex-wrap items-end justify-between gap-gap-7">
        <SectionTitle title="One size word, one size">Today a size word depends on the family it sits in. In the proposal it always means the same size.</SectionTitle>
        <Choice label="Size word" value={word} options={[["small", "small"], ["medium", "medium"], ["large", "large"]]} onChange={setWord} />
      </div>
      <div className="grid gap-gap-9 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle as="h3">Today: “{word}” is {sizes} different sizes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="m-0 flex list-none flex-wrap items-end gap-gap-12 p-0">
              {TODAY[word].map((t) => (
                <li key={t.family} className="flex flex-col gap-gap-4">
                  <span aria-hidden className={cn(t.cls, "text-primary")}>
                    Ag
                  </span>
                  <span className="type-caption-medium text-secondary">
                    {t.family} {t.px}px
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle as="h3">Proposed: “md” is always 15px</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="m-0 flex list-none flex-col gap-gap-5 p-0">
              {after.map((id) => (
                <li key={id} className={cn(ALL.find((n) => n.id === id)?.cls, "text-primary")}>
                  {nameFor(id, d)}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

/* ---------- 2. Decisions ---------- */

function DecisionRow({ title, about, children }: { title: string; about: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-gap-7 border-b border-default pb-gap-9 last:border-b-0 last:pb-gap-0">
      <div className="flex max-w-xl flex-col gap-gap-2">
        <Typography as="h3" variant="label-strong-small" tone="strong">
          {title}
        </Typography>
        <Typography tone="subtle">{about}</Typography>
      </div>
      {children}
    </div>
  );
}

function DecisionList({ d, setD }: { d: Decisions; setD: (d: Decisions) => void }) {
  const text = [
    "Type names: my decisions",
    `- 13px default: ${d.base}`,
    `- Interface text group: ${d.word}`,
    `- 32px medium heading: ${d.heavy === "keep" ? "keep as heading-3xl-medium" : "merge into heading-3xl (semibold)"}`,
  ].join("\n");
  return (
    <section className="flex flex-col gap-gap-9">
      <div className="flex flex-wrap items-end justify-between gap-gap-7">
        <SectionTitle title="Three choices, decided">You picked sm, text and keep. The switches stay so you can compare.</SectionTitle>
        <CopyDecisions text={text} />
      </div>
      <Card>
        <CardContent className="flex flex-col gap-gap-9">
          <DecisionRow title="Name of the 13px default" about="“sm” keeps 12 and 13px on the names Frappe uses. “base” is easier to spot as the default, but it isn't clear that “md” is the bigger one.">
            <Choice label="Name of the 13px default" value={d.base} options={[["sm", "sm"], ["base", "base"]]} onChange={(base) => setD({ ...d, base })} />
          </DecisionRow>
          <DecisionRow title="Word for interface text" about="“text” is new, so it can't be mixed up with today's names. “body” is the word from Studio Kit v1, but it is also an old family name here.">
            <Choice label="Word for interface text" value={d.word} options={[["text", "text"], ["body", "body"]]} onChange={(word) => setD({ ...d, word })} />
          </DecisionRow>
          <DecisionRow title="The medium-weight 32px heading" about="Keep it and nothing changes. Merge it and there is one name fewer, but those headings become semibold.">
            <Choice label="The medium-weight 32px heading" value={d.heavy} options={[["keep", "Keep"], ["merge", "Merge"]]} onChange={(heavy) => setD({ ...d, heavy })} />
          </DecisionRow>
        </CardContent>
      </Card>
    </section>
  );
}

/* ---------- 3. On real screens ---------- */

const MARK = "data-type-lab";

/** Every element in a screen that carries a text style, with the style's name. */
const styled = (doc: Document) =>
  [...doc.querySelectorAll("[class*='type-']")].flatMap((el) => {
    const old = el.getAttribute("class")?.match(/(?:^|\s)type-([a-z-]+)/)?.[1];
    return old ? [{ el, old }] : [];
  });

function RealScreens({ d, dark }: { d: Decisions; dark: boolean }) {
  const frame = React.useRef<HTMLIFrameElement>(null);
  const [screen, setScreen] = React.useState(SCREENS[0][0]);
  const [width, setWidth] = React.useState<"desktop" | "phone">("desktop");
  const [counts, setCounts] = React.useState<Record<string, number>>({});
  const [picked, setPicked] = React.useState<string | null>(null);

  // Read the screen once React has taken it over: earlier, the outlines and theme would clash with its first render.
  // Polling rather than onLoad, because the frame can finish loading before this page is interactive.
  React.useEffect(() => {
    let watcher: MutationObserver | undefined;
    const timer = setInterval(() => {
      const doc = frame.current?.contentDocument;
      const main = doc?.querySelector("main");
      if (!doc || !main || !Object.keys(main).some((k) => k.startsWith("__reactFiber"))) return;
      clearInterval(timer);
      const style = doc.createElement("style");
      style.textContent = `[${MARK}]{outline:2px solid var(--bg-fill-brand)!important;outline-offset:2px}`;
      doc.head.append(style);
      const scan = () => {
        const next: Record<string, number> = {};
        for (const { old } of styled(doc)) next[old] = (next[old] ?? 0) + 1;
        setCounts(next);
      };
      scan();
      watcher = new MutationObserver(scan);
      watcher.observe(doc.body, { childList: true, subtree: true });
    }, 200);
    return () => {
      clearInterval(timer);
      watcher?.disconnect();
    };
  }, [screen]);

  // Outline the picked style, and give the screen the lab's theme.
  React.useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (!doc || !Object.keys(counts).length) return;
    doc.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    const all = styled(doc);
    const was = ALL.find((n) => n.id === picked)?.was ?? [];
    all.forEach(({ el, old }) => el.toggleAttribute(MARK, was.includes(old)));
  }, [picked, dark, counts]);

  const used = ALL.map((n) => ({ ...n, on: n.was.filter((w) => counts[w]) })).filter((n) => n.on.length);
  const oldCount = used.reduce((sum, n) => sum + n.on.length, 0);
  const newCount = new Set(used.map((n) => nameFor(n.id, d))).size;

  return (
    <section className="flex flex-col gap-gap-9">
      <div className="flex flex-wrap items-end justify-between gap-gap-7">
        <SectionTitle title="On your real screens">Pick a style to outline everywhere it is used. The screen itself is untouched.</SectionTitle>
        <div className="flex flex-wrap items-end gap-gap-5">
          <Choice label="Screen width" value={width} options={[["desktop", "Desktop"], ["phone", "Phone"]]} onChange={setWidth} />
          <Select
            label="Screen"
            size="small"
            wrapperClassName="w-48"
            value={screen}
            onValueChange={(v) => {
              setScreen(v);
              setPicked(null);
              setCounts({});
            }}
          >
            {SCREENS.map(([v, text]) => (
              <SelectItem key={v} value={v}>
                {text}
              </SelectItem>
            ))}
          </Select>
        </div>
      </div>
      <div className="grid items-start gap-gap-9 xl:grid-cols-[1fr_18rem]">
        {/* At least 768px wide on a desktop window, or the screen inside would switch to the phone type sizes. */}
        <div className="min-w-0 overflow-hidden rounded-container-lg bg-surface-section shadow-default">
          <iframe
            ref={frame}
            key={screen}
            src={`/prototypes/${screen}`}
            title={`${SCREENS.find(([v]) => v === screen)?.[1]} screen`}
            className={cn("mx-auto block h-160 w-full border-0", width === "phone" && "max-w-sm")}
          />
        </div>
        <Card>
          <CardHeader>
            <div>
              <CardTitle as="h3">{oldCount ? `${oldCount} names today, ${newCount} proposed` : "Reading the screen…"}</CardTitle>
              <CardDescription>Styles on this screen, by group and size.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="m-0 flex list-none flex-col gap-gap-3 p-0">
              {used.map((n) => (
                <li key={n.id}>
                  <Button
                    size="small"
                    variant="secondary"
                    appearance={picked === n.id ? "filled" : "ghost"}
                    aria-pressed={picked === n.id}
                    suffixIcon={
                      <span className="type-caption-medium shrink-0 text-secondary tabular-nums">{n.on.reduce((sum, w) => sum + counts[w], 0)}×</span>
                    }
                    onClick={() => setPicked((p) => (p === n.id ? null : n.id))}
                    className="h-auto w-full justify-between py-gap-4 text-left"
                  >
                    {nameFor(n.id, d)}
                    <span className="type-caption-medium block whitespace-normal text-secondary">was {n.on.join(", ")}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

/* ---------- 4. Every name ---------- */

function EveryName({ d }: { d: Decisions }) {
  const total = new Set(ALL.map((n) => nameFor(n.id, d))).size;
  return (
    <section className="flex flex-col gap-gap-9">
      <SectionTitle title={`31 names become ${total}`}>Each sample is drawn with today&apos;s style. Sizes are size / line height in pixels.</SectionTitle>
      {GROUPS.map((g) => (
        <Card key={g.title}>
          <CardHeader>
            <div>
              <CardTitle as="h3">{g.title === "Text" && d.word === "body" ? "Body" : g.title}</CardTitle>
              <CardDescription>{g.about}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="m-0 flex list-none flex-col p-0">
              {g.names
                .filter((n) => !(d.heavy === "merge" && n.id === "heading-3xl-medium"))
                .map((n) => {
                  const was = d.heavy === "merge" && n.id === "heading-3xl" ? [...n.was, "subtitle-large"] : n.was;
                  return (
                    <li key={n.id} className="grid items-center gap-gap-5 border-b border-default py-gap-7 last:border-b-0 md:grid-cols-4 md:gap-gap-9">
                      <div className="min-w-0 md:col-span-2">
                        <span className={cn(n.cls, "block text-primary")}>{nameFor(n.id, d)}</span>
                      </div>
                      <div className="flex min-w-0 flex-col gap-gap-2">
                        <span className="type-body-medium text-body">{n.use}</span>
                        <span className="type-caption-medium text-secondary">
                          {n.size} {n.weight}, {n.phone}px on phones
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-col gap-gap-2">
                        {was.map((w) => (
                          <span key={w} className="type-caption-medium text-secondary">
                            was {w}
                          </span>
                        ))}
                      </div>
                    </li>
                  );
                })}
            </ul>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

export default function TypeNamesLab() {
  const [d, setD] = React.useState<Decisions>({ base: "sm", word: "text", heavy: "keep" });
  const [dark, setDark] = React.useState(false);
  return (
    <main data-theme={dark ? "dark" : undefined} className="min-h-screen bg-canvas text-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-gap-16 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <div className="flex flex-wrap items-start justify-between gap-gap-7">
          <div className="flex max-w-2xl flex-col gap-gap-3">
            <Typography as="h1" variant="subtitle-medium" tone="strong">
              Typography lab
            </Typography>
            <Typography tone="subtle">Today&apos;s type names next to a simpler set: a group, a size and a weight, with roles on top. The new names work in code; screens and Figma still use the old ones.</Typography>
          </div>
          <Button size="small" variant="secondary" appearance="border" prefixIcon={dark ? <Sun /> : <Moon />} onClick={() => setDark((v) => !v)}>
            {dark ? "Light" : "Dark"}
          </Button>
        </div>
        <Roles d={d} />
        <SizeWords d={d} />
        <DecisionList d={d} setD={setD} />
        <RealScreens d={d} dark={dark} />
        <EveryName d={d} />
      </div>
    </main>
  );
}
