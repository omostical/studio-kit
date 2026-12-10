"use client";

/**
 * Tabs lab: the same three screens with the section switcher drawn as chips (Tabs pill), an underline (Tabs
 * regular) or segments (SegmentedControl), so the team can compare them before a rule is written.
 * Not a product screen: the floating "Lab" panel changes the look, size, row and theme.
 */

import * as React from "react";
import { ChevronDown, Moon, Plus, Settings2, Sun, X } from "@omostical/studio-kit/icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Divider,
  IconButton,
  Input,
  Search,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectItem,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  Typography,
} from "@omostical/studio-kit";
import { Page } from "../shell";
import { CopyDecisions } from "../lab-copy";

type Look = "chips" | "underline" | "segments";
type Scene = "settings" | "integrations" | "client";
type Row = "alone" | "toolbar";
type Frame = "open" | "boxed";
type Size = "small" | "large";

interface Options {
  look: Look;
  size: Size;
  row: Row;
  frame: Frame;
  line: boolean;
  fullWidth: boolean;
}

/**
 * Decided (2026-12-04): no line under any switcher; chips and segments hold their content in one card, the
 * underline keeps its content on the page. Search sits on the switcher's row (it wraps below on a phone). Every switcher is size small (13px labels, like body text) and hugs its labels (no full width). The lab applies these, so the panel no longer offers them.
 */
function decided(o: Options): Options {
  return { ...o, line: false, row: "toolbar", size: "small", fullWidth: false, frame: o.look === "underline" ? "open" : "boxed" };
}

/** The rule (screens.md "Tabs, chips or segments"): which look each screen calls for. */
const RECOMMENDED: Record<Scene, Look> = { settings: "underline", integrations: "chips", client: "segments" };

const LOOK_LABEL: Record<Look, string> = { chips: "Chips (Tabs pill)", underline: "Underline (Tabs regular)", segments: "Segments (SegmentedControl)" };

/* ---------- The switcher, in each look ---------- */

function Switcher({
  o,
  label,
  items,
  value,
  onChange,
  panel,
  trailing,
}: {
  o: Options;
  label: string;
  items: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  panel: (v: string) => React.ReactNode;
  /** Search and other tools that share the row when `row` is "toolbar". */
  trailing?: React.ReactNode;
}) {
  const showTrailing = o.row === "toolbar" && trailing;
  const control =
    o.look === "segments" ? (
      <SegmentedControl
        aria-label={label}
        size={o.size === "small" ? "small" : "medium"}
        variant={o.fullWidth && !showTrailing ? "full-width" : "regular"}
        value={value}
        onValueChange={onChange}
      >
        {items.map((i) => (
          <SegmentedControlItem key={i.value} value={i.value}>
            {i.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    ) : (
      <TabsList aria-label={label} divider={o.look === "underline" ? o.line : undefined}>
        {items.map((i) => (
          <TabsTrigger key={i.value} value={i.value}>
            {i.label}
          </TabsTrigger>
        ))}
      </TabsList>
    );

  const row = (
    <div className="flex flex-col gap-gap-9">
      <div className={showTrailing ? "flex flex-wrap items-center justify-between gap-gap-7" : "flex flex-col"}>
        <div className={showTrailing ? "min-w-0" : "min-w-0"}>{control}</div>
        {showTrailing && <div className="flex items-center gap-gap-5">{trailing}</div>}
      </div>
      {o.line && o.look !== "underline" && <Divider />}
    </div>
  );

  if (o.look === "segments") {
    return (
      <div className="flex min-w-0 flex-col gap-gap-9">
        {row}
        {!showTrailing && trailing}
        <div role="region" aria-label={items.find((i) => i.value === value)?.label}>
          {panel(value)}
        </div>
      </div>
    );
  }
  return (
    <Tabs
      value={value}
      onValueChange={onChange}
      variant={o.look === "chips" ? "pill" : "regular"}
      size={o.size}
      fullWidth={o.fullWidth && !showTrailing}
      className="min-w-0 gap-gap-9"
    >
      {row}
      {!showTrailing && trailing}
      {items.map((i) => (
        <TabsContent key={i.value} value={i.value}>
          {panel(i.value)}
        </TabsContent>
      ))}
    </Tabs>
  );
}

/** Wraps a panel in one outlined Card ("boxed") or leaves it on the page ("open"). */
function Frame({ frame, children }: { frame: Frame; children: React.ReactNode }) {
  if (frame === "open") return <>{children}</>;
  return (
    <Card>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

/* ---------- Scene 1: settings (page sections) ---------- */

const SETTINGS = [
  { value: "general", label: "General" },
  { value: "export", label: "Export" },
  { value: "notifications", label: "Notifications" },
];

function SettingsScene({ o }: { o: Options }) {
  const [tab, setTab] = React.useState("general");
  const boxed = o.frame === "boxed";
  const group = (title: string, description: string, body: React.ReactNode, footer?: React.ReactNode) => (
    <Card container={!boxed}>
      <CardHeader>
        <div>
          <CardTitle as="h3">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="grid gap-gap-9">{body}</CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
  const sep = boxed ? <Divider /> : null;
  const panel = (v: string) => (
    <Frame frame={o.frame}>
      <div className={boxed ? "flex flex-col gap-gap-9" : "flex flex-col gap-gap-12"}>
        {v === "general" && (
          <>
            {group(
              "Project details",
              "Everyone on the project sees these.",
              <div className="grid gap-gap-9 sm:grid-cols-2">
                <Input label="Project name" defaultValue="Tidewater" />
                <Input label="Final cut due" type="date" defaultValue="2026-12-12" />
              </div>,
              <>
                <Button variant="secondary" appearance="border">
                  Cancel
                </Button>
                <Button>Save changes</Button>
              </>
            )}
            {sep}
            {group(
              "Archive project",
              "Archived projects are read-only. You can restore one for 90 days.",
              <div>
                <Button variant="danger" appearance="border">
                  Archive Tidewater
                </Button>
              </div>
            )}
          </>
        )}
        {v === "export" &&
          group(
            "Export defaults",
            "Every new export starts with these.",
            <>
              <div className="grid gap-gap-9 sm:grid-cols-2">
                <Select label="Resolution" defaultValue="1080p">
                  <SelectItem value="720p">720p HD</SelectItem>
                  <SelectItem value="1080p">1080p Full HD</SelectItem>
                  <SelectItem value="2160p">4K UHD</SelectItem>
                </Select>
                <Select label="Video codec" defaultValue="h264">
                  <SelectItem value="h264">H.264</SelectItem>
                  <SelectItem value="prores">ProRes 422</SelectItem>
                </Select>
              </div>
              <Switch label="Include captions" description="Burns the English subtitle track into the video." defaultChecked />
            </>
          )}
        {v === "notifications" &&
          group(
            "Email me when",
            "For this project only.",
            <div className="flex flex-col">
              {["Someone mentions me", "A clip of mine is reviewed", "An export finishes"].map((l, i) => (
                <div key={l} className="border-b border-default py-gap-7 first:pt-gap-0 last:border-b-0 last:pb-gap-0">
                  <Switch label={l} labelPosition="left" defaultChecked={i < 2} />
                </div>
              ))}
            </div>
          )}
      </div>
    </Frame>
  );
  return (
    <Switcher
      o={o}
      label="Settings sections"
      items={SETTINGS}
      value={tab}
      onChange={setTab}
      panel={panel}
      trailing={<Search label="Search settings" size="small" placeholder="Search settings" wrapperClassName="w-full sm:w-size-28" />}
    />
  );
}

/* ---------- Scene 2: integrations (filter a list) ---------- */

const APPS = [
  { name: "Frame.io", text: "Send cuts for review and pull comments back onto the timeline.", connected: true },
  { name: "Dropbox", text: "Pick rushes from shared folders without downloading them.", connected: true },
  { name: "Slack", text: "Post render and review updates to a channel.", connected: false },
  { name: "Google Drive", text: "Attach scripts and release forms to clips.", connected: false },
  { name: "Vimeo", text: "Publish an approved cut as a private link.", connected: true },
  { name: "Notion", text: "Keep the shot list in sync with clips.", connected: false },
];
const FILTERS = [
  { value: "all", label: "All" },
  { value: "connected", label: "Connected" },
  { value: "available", label: "Available" },
];

function IntegrationsScene({ o }: { o: Options }) {
  const [filter, setFilter] = React.useState("all");
  const panel = (v: string) => {
    const list = APPS.filter((a) => v === "all" || (v === "connected" ? a.connected : !a.connected));
    return (
      <Frame frame={o.frame}>
        <ul className="m-0 grid list-none gap-gap-0 p-gap-0 sm:grid-cols-2 sm:gap-x-gap-12">
          {list.map((a) => (
            <li key={a.name} className="flex items-center gap-gap-7 border-b border-default py-gap-7">
              <Avatar type="square" size="medium" name={a.name} alt="" />
              <div className="flex min-w-0 flex-1 flex-col">
                <Typography variant="label-strong-small" tone="strong">
                  {a.name}
                </Typography>
                <Typography variant="body-small" tone="subtle" className="truncate">
                  {a.text}
                </Typography>
              </div>
              {a.connected ? (
                <Badge status="positive" size="small">
                  Connected
                </Badge>
              ) : (
                <Tooltip content={`Connect ${a.name}`}>
                  <IconButton size="small" icon={<Plus />} aria-label={`Connect ${a.name}`} />
                </Tooltip>
              )}
            </li>
          ))}
        </ul>
      </Frame>
    );
  };
  return (
    <Switcher
      o={o}
      label="Show integrations"
      items={FILTERS}
      value={filter}
      onChange={setFilter}
      panel={panel}
      trailing={
        <>
          <Search label="Search integrations" size="small" placeholder="Search" wrapperClassName="w-full sm:w-size-28" />
          <Button size="small" variant="secondary" appearance="border" prefixIcon={<Plus />}>
            Request
          </Button>
        </>
      }
    />
  );
}

/* ---------- Scene 3: sections inside a card ---------- */

const CLIENT = [
  { value: "context", label: "Context" },
  { value: "reports", label: "Reports" },
  { value: "budget", label: "Budget" },
  { value: "settings", label: "Settings" },
];
const ACTIVITY = [
  { who: "Lena Hart", what: "added context", text: "The broadcaster wants a 52-minute cut as well as the festival version.", when: "today" },
  { who: "Jonas Berg", what: "uploaded", text: "Harbour master interview, take 3.", when: "1d ago" },
  { who: "Priya Raman", what: "approved", text: "Closing theme, mix 2.", when: "2d ago" },
];

function ClientScene({ o }: { o: Options }) {
  const [tab, setTab] = React.useState("context");
  const panel = (v: string) =>
    v === "context" ? (
      <ul className="m-0 flex list-none flex-col gap-gap-9 p-gap-0">
        {ACTIVITY.map((a) => (
          <li key={a.text} className="flex gap-gap-7">
            <Avatar size="small" name={a.who} alt="" />
            <div className="flex min-w-0 flex-col gap-gap-2">
              <Typography variant="body-medium" tone="subtle">
                <Typography variant="label-strong-small" tone="strong">
                  {a.who}
                </Typography>{" "}
                {a.what} · {a.when}
              </Typography>
              <Typography variant="body-medium">{a.text}</Typography>
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <Typography as="p" variant="body-medium" tone="subtle">
        {CLIENT.find((c) => c.value === v)?.label} for the broadcaster would show here.
      </Typography>
    );
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle as="h3">North Sea Broadcasting</CardTitle>
          <CardDescription>Commissioning editor: Lena Hart · Delivery Feb 2027</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Switcher
          o={o}
          label="Client sections"
          items={CLIENT}
          value={tab}
          onChange={setTab}
          panel={panel}
          trailing={
            <>
              <Search label="Search context" size="small" placeholder="Search" wrapperClassName="w-full sm:w-size-24" />
              <Button size="small" variant="secondary" appearance="border" suffixIcon={<ChevronDown />}>
                All
              </Button>
            </>
          }
        />
      </CardContent>
    </Card>
  );
}

/* ---------- Lab controls ---------- */

function Choice<T extends string>({ label, value, onChange, items }: { label: string; value: T; onChange: (v: T) => void; items: [T, string][] }) {
  return (
    <div className="flex flex-col gap-gap-4">
      <Typography variant="caption-medium" tone="subtle">
        {label}
      </Typography>
      <SegmentedControl aria-label={label} size="small" variant="full-width" value={value} onValueChange={(v) => onChange(v as T)}>
        {items.map(([v, l]) => (
          <SegmentedControlItem key={v} value={v}>
            {l}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  );
}

function LabPanel({
  o,
  set,
  scene,
  setScene,
  compare,
  setCompare,
}: {
  o: Options;
  set: (p: Partial<Options>) => void;
  scene: Scene;
  setScene: (s: Scene) => void;
  compare: boolean;
  setCompare: (v: boolean) => void;
}) {
  const [open, setOpen] = React.useState(true);
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    return () => root.removeAttribute("data-theme");
  }, [dark]);

  const shell = "fixed bottom-gap-9 right-gap-9 z-40";
  const panelShell = "fixed bottom-gap-9 left-gap-9 right-gap-9 z-40 sm:left-auto";
  if (!open)
    return (
      <div className={shell}>
        <Button variant="inverse" size="small" prefixIcon={<Settings2 />} onClick={() => setOpen(true)}>
          Lab
        </Button>
      </div>
    );
  return (
    <aside aria-label="Tabs lab controls" className={`${panelShell} max-h-screen overflow-y-auto sm:w-full sm:max-w-xs rounded-container-lg bg-surface p-gap-9 shadow-elevation-high`}>
      <div className="flex flex-col gap-gap-9">
        <div className="flex items-center justify-between gap-gap-5">
          <Typography as="h2" variant="label-strong-small" tone="strong">
            Tabs lab
          </Typography>
          <div className="flex items-center gap-gap-2">
            <Tooltip content={dark ? "Light mode" : "Dark mode"}>
              <IconButton size="small" icon={dark ? <Sun /> : <Moon />} aria-label={dark ? "Light mode" : "Dark mode"} onClick={() => setDark(!dark)} />
            </Tooltip>
            <Tooltip content="Hide controls">
              <IconButton size="small" icon={<X />} aria-label="Hide controls" onClick={() => setOpen(false)} />
            </Tooltip>
          </div>
        </div>
        <Choice label="Screen" value={scene} onChange={(next) => { setScene(next); set({ look: RECOMMENDED[next] }); }} items={[["settings", "Settings"], ["integrations", "A list"], ["client", "In a card"]]} />
        <Choice label="Look" value={o.look} onChange={(look) => set({ look })} items={[["chips", "Chips"], ["underline", "Underline"], ["segments", "Segments"]]} />
        <div className="flex flex-col gap-gap-5">
          <Switch size="small" label="Compare all three looks" checked={compare} onCheckedChange={setCompare} />
        </div>
        <Typography as="p" variant="caption-medium" tone="subtle">
          Rule: underline for sections of a page, chips to filter a list, segments inside a card or for a view. Picking a screen picks its look. All small, not full width, no line, search on the same row.
        </Typography>
        <CopyDecisions
          text={[
            "Tabs lab decisions",
            "- Underline (Tabs regular): sections of a page; content on the page",
            "- Chips (Tabs pill): filter one list; content in one card",
            "- Segments (SegmentedControl): inside a card or panel, or a view/mode; content in the same card",
            "- All: size small, not full width, no line under, search on the same row",
            `- Looking at: ${scene} screen, ${LOOK_LABEL[o.look]}${compare ? ", compare on" : ""}`,
          ].join("\n")}
        />
      </div>
    </aside>
  );
}

/* ---------- Page ---------- */

export default function TabsLabPage() {
  const [scene, setScene] = React.useState<Scene>("settings");
  const [compare, setCompare] = React.useState(false);
  const [o, setO] = React.useState<Options>({ look: RECOMMENDED.settings, size: "small", row: "alone", frame: "open", line: false, fullWidth: false });
  const set = (p: Partial<Options>) => setO((prev) => ({ ...prev, ...p }));

  const render = (opts: Options) =>
    scene === "settings" ? <SettingsScene o={opts} /> : scene === "integrations" ? <IntegrationsScene o={opts} /> : <ClientScene o={opts} />;

  const title = scene === "settings" ? "Project settings" : scene === "integrations" ? "Integrations" : "Clients";
  const description =
    scene === "settings"
      ? "How Tidewater is set up, exported and kept."
      : scene === "integrations"
        ? "Connect the tools the team already uses."
        : "Who the film is for, and what they've asked for.";

  return (
    <>
      <Page title={title} description={description}>
        {compare ? (
          <div className="flex flex-col gap-gap-16">
            {(["chips", "underline", "segments"] as Look[]).map((look) => (
              <section key={look} aria-label={LOOK_LABEL[look]} className="flex flex-col gap-gap-9">
                <Typography as="h2" variant="caption-strong-medium" tone="subtle">
                  {LOOK_LABEL[look]}
                  {look === RECOMMENDED[scene] ? " · the rule for this screen" : ""}
                </Typography>
                {render(decided({ ...o, look }))}
              </section>
            ))}
          </div>
        ) : (
          <section aria-labelledby="lab-preview" className="flex flex-col">
            <Typography as="h2" id="lab-preview" variant="caption-strong-medium" className="sr-only">
              {LOOK_LABEL[o.look]}
            </Typography>
            {render(decided(o))}
          </section>
        )}
      </Page>
      <LabPanel o={o} set={set} scene={scene} setScene={setScene} compare={compare} setCompare={setCompare} />
    </>
  );
}
