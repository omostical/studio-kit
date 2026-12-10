"use client";

/**
 * Fields lab: text fields next to buttons in three real spots (a toolbar on the page, a toolbar inside a card, a
 * form), plus the breadcrumb above the title, so the team can find a quieter hierarchy before a rule is written.
 * Not a product screen: the floating "Lab" panel restyles the field box and the secondary button with token
 * classes passed through `className` (the field box). The components already use the chosen looks (soft ring
 * field, border button); the other options are here to compare. "Copy decisions" copies the current choices.
 */

import * as React from "react";
import { ChevronDown, Moon, MoreHorizontal, Plus, Settings2, Sun, X } from "@omostical/studio-kit/icons";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  IconButton,
  Input,
  Search,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectItem,
  TextArea,
  Tooltip,
  Typography,
} from "@omostical/studio-kit";
import { Page } from "../shell";
import { CopyDecisions } from "../lab-copy";

type FieldLook = "border" | "ring" | "filled";
type ButtonLook = "border" | "ring" | "ghost" | "filled";
type Height = "small" | "medium";

interface Options {
  field: FieldLook;
  button: ButtonLook;
  height: Height;
  slash: boolean;
}

/** Field box looks, passed as `className` to Input / Search / Select / TextArea (it styles the box). */
const FIELD: Record<FieldLook, string | undefined> = {
  // Before: 1px border/control (16%) on white.
  border: "border-control shadow-forms-base hover:border-control-hover",
  // The component now (affectUI-like): no border line; Shadow/default draws a hairline ring plus a soft drop.
  ring: undefined,
  // Filled: a quiet grey well with no edge; white again while typing.
  filled: "border-transparent bg-surface-muted shadow-none hover:border-transparent hover:bg-surface-hover focus-within:bg-field",
};

const FIELD_LABEL: Record<FieldLook, string> = { border: "Border line", ring: "Soft ring", filled: "Filled" };
const BUTTON_LABEL: Record<ButtonLook, string> = { border: "Border line", ring: "Soft ring", ghost: "Ghost", filled: "Filled" };

/** Props for a secondary (non-primary) button in the chosen look. */
function secondary(look: ButtonLook): { variant: "secondary"; appearance: "border" | "ghost" | "filled"; className?: string } {
  if (look === "ghost") return { variant: "secondary", appearance: "ghost" };
  if (look === "filled") return { variant: "secondary", appearance: "filled" };
  if (look === "ring") return { variant: "secondary", appearance: "border", className: "border-transparent shadow-default hover:border-transparent" };
  return { variant: "secondary", appearance: "border" };
}

/* ---------- Spot 1: toolbar on the page (filter a list) ---------- */

const APPS = [
  { name: "Frame.io", text: "Send cuts for review and pull comments back.", connected: true },
  { name: "Dropbox", text: "Pick rushes from shared folders.", connected: true },
  { name: "Slack", text: "Post render and review updates to a channel.", connected: false },
  { name: "Vimeo", text: "Publish an approved cut as a private link.", connected: true },
];

function FilterButton({ o, value, onChange, label }: { o: Options; value: string; onChange: (v: string) => void; label: string }) {
  const s = secondary(o.button);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size={o.height} {...s} suffixIcon={<ChevronDown />} aria-label={`${label}: ${value}`}>
          {value}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          {["All", "Connected", "Available"].map((v) => (
            <DropdownMenuRadioItem key={v} value={v}>
              {v}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function PageToolbar({ o }: { o: Options }) {
  const [show, setShow] = React.useState("All");
  const [view, setView] = React.useState("list");
  const list = APPS.filter((a) => show === "All" || (show === "Connected" ? a.connected : !a.connected));
  return (
    <section aria-labelledby="spot-page" className="flex flex-col gap-gap-9">
      <Typography as="h2" id="spot-page" variant="label-strong-small" tone="strong">
        Toolbar on the page
      </Typography>
      <div className="flex flex-wrap items-center justify-between gap-gap-7">
        <Search label="Search integrations" size={o.height} placeholder="Search" className={FIELD[o.field]} searchClassName="w-full sm:w-size-28" />
        <div className="flex items-center gap-gap-5">
          <FilterButton o={o} value={show} onChange={setShow} label="Show" />
          <SegmentedControl aria-label="View" size="small" value={view} onValueChange={setView}>
            <SegmentedControlItem value="list">List</SegmentedControlItem>
            <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
          </SegmentedControl>
          <Button size={o.height} prefixIcon={<Plus />}>
            Add
          </Button>
        </div>
      </div>
      <Card>
        <CardContent>
          <ul className="m-0 flex list-none flex-col p-gap-0">
            {list.map((a) => (
              <li key={a.name} className="flex items-center gap-gap-7 border-b border-default py-gap-7 first:pt-gap-0 last:border-b-0 last:pb-gap-0">
                <Avatar type="square" size="medium" name={a.name} alt="" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <Typography variant="label-strong-small" tone="strong">
                    {a.name}
                  </Typography>
                  <Typography variant="body-small" tone="subtle" className="truncate">
                    {a.text}
                  </Typography>
                </div>
                {a.connected && (
                  <Badge status="positive" size="small">
                    Connected
                  </Badge>
                )}
                <Tooltip content={`More for ${a.name}`}>
                  <IconButton size="small" icon={<MoreHorizontal />} aria-label={`More for ${a.name}`} />
                </Tooltip>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}

/* ---------- Spot 2: toolbar inside a card (the client card) ---------- */

function CardToolbar({ o }: { o: Options }) {
  const [show, setShow] = React.useState("All");
  const [tab, setTab] = React.useState("context");
  const s = secondary(o.button);
  return (
    <section aria-labelledby="spot-card" className="flex flex-col gap-gap-9">
      <Typography as="h2" id="spot-card" variant="label-strong-small" tone="strong">
        Toolbar inside a card
      </Typography>
      <Card>
        <CardHeader>
          <div>
            <CardTitle as="h3">North Sea Broadcasting</CardTitle>
            <CardDescription>Commissioning editor: Lena Hart · Delivery Feb 2027</CardDescription>
          </div>
          <Tooltip content="Edit client">
            <IconButton size={o.height} {...s} icon={<Settings2 />} aria-label="Edit client" />
          </Tooltip>
        </CardHeader>
        <CardContent className="flex flex-col gap-gap-9">
          <div className="flex flex-wrap items-center justify-between gap-gap-7">
            <SegmentedControl aria-label="Client sections" size="small" value={tab} onValueChange={setTab}>
              <SegmentedControlItem value="context">Context</SegmentedControlItem>
              <SegmentedControlItem value="reports">Reports</SegmentedControlItem>
              <SegmentedControlItem value="budget">Budget</SegmentedControlItem>
            </SegmentedControl>
            <div className="flex items-center gap-gap-5">
              <Search label="Search activity" size={o.height} placeholder="Search" className={FIELD[o.field]} searchClassName="w-size-28" />
              <FilterButton o={o} value={show} onChange={setShow} label="Show" />
            </div>
          </div>
          <Typography variant="body-medium" tone="subtle">
            The broadcaster wants a 52-minute cut as well as the festival version.
          </Typography>
        </CardContent>
      </Card>
    </section>
  );
}

/* ---------- Spot 3: a form ---------- */

function FormSpot({ o }: { o: Options }) {
  const s = secondary(o.button);
  return (
    <section aria-labelledby="spot-form" className="flex flex-col gap-gap-9">
      <Typography as="h2" id="spot-form" variant="label-strong-small" tone="strong">
        A form
      </Typography>
      <Card>
        <form noValidate onSubmit={(e) => e.preventDefault()}>
          <CardHeader>
            <div>
              <CardTitle as="h3">Project details</CardTitle>
              <CardDescription>Everyone on the project sees these.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-gap-9 sm:grid-cols-2">
            <Input label="Project name" size={o.height} defaultValue="Tidewater" className={FIELD[o.field]} />
            <Select label="Format" size={o.height} defaultValue="feature" className={FIELD[o.field]}>
              <SelectItem value="feature">Feature documentary</SelectItem>
              <SelectItem value="series">Series</SelectItem>
              <SelectItem value="short">Short</SelectItem>
            </Select>
            <Input label="Client email" size={o.height} type="email" placeholder="name@company.com" helperText="We send review links here." className={FIELD[o.field]} />
            <Input label="Budget" size={o.height} prefix="€" defaultValue="180,000" className={FIELD[o.field]} />
            <TextArea label="Notes" optional placeholder="Anything the editors should know" className={FIELD[o.field]} wrapperClassName="sm:col-span-2" />
          </CardContent>
          <CardFooter>
            <Button size={o.height} {...s}>
              Cancel
            </Button>
            <Button size={o.height} type="submit">
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Card>
    </section>
  );
}

/* ---------- Lab panel ---------- */

function Choice<T extends string>({ label, value, onChange, items }: { label: string; value: T; onChange: (v: T) => void; items: [T, string][] }) {
  return (
    <div className="flex flex-col gap-gap-3">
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

function LabPanel({ o, set }: { o: Options; set: (p: Partial<Options>) => void }) {
  const [open, setOpen] = React.useState(true);
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    if (dark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
  }, [dark]);
  if (!open)
    return (
      <div className="fixed bottom-gap-9 right-gap-9 z-40">
        <Button variant="inverse" size="small" prefixIcon={<Settings2 />} onClick={() => setOpen(true)}>
          Lab
        </Button>
      </div>
    );
  return (
    <aside
      aria-label="Fields lab controls"
      className="fixed bottom-gap-9 left-gap-9 right-gap-9 z-40 max-h-screen overflow-y-auto rounded-container-lg bg-surface p-gap-9 shadow-elevation-high sm:left-auto sm:w-full sm:max-w-xs"
    >
      <div className="flex flex-col gap-gap-9">
        <div className="flex items-center justify-between gap-gap-5">
          <Typography as="h2" variant="label-strong-small" tone="strong">
            Fields lab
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
        <Choice label="Field" value={o.field} onChange={(field) => set({ field })} items={(Object.keys(FIELD_LABEL) as FieldLook[]).map((k) => [k, FIELD_LABEL[k]])} />
        <Choice label="Secondary button" value={o.button} onChange={(button) => set({ button })} items={(Object.keys(BUTTON_LABEL) as ButtonLook[]).map((k) => [k, k === "border" ? "Border" : k === "ring" ? "Ring" : BUTTON_LABEL[k]])} />
        <Choice label="Height" value={o.height} onChange={(height) => set({ height })} items={[["small", "28px"], ["medium", "32px"]]} />
        <Choice label="Breadcrumb separator" value={o.slash ? "slash" : "arrow"} onChange={(v) => set({ slash: v === "slash" })} items={[["arrow", "Arrow ›"], ["slash", "Slash /"]]} />
        <Typography as="p" variant="caption-medium" tone="subtle">
          Decided: soft ring field, border secondary button, 28px in app screens, plain breadcrumb above the title.
        </Typography>
        <CopyDecisions
          text={[
            "Fields lab decisions",
            `- Field: ${FIELD_LABEL[o.field]}`,
            `- Secondary button: ${BUTTON_LABEL[o.button]}`,
            `- Height: ${o.height === "small" ? "28px (small)" : "32px (medium)"}`,
            `- Breadcrumb: plain text above the title, ${o.slash ? "slash /" : "arrow ›"} separator`,
          ].join("\n")}
        />
      </div>
    </aside>
  );
}

/* ---------- Page ---------- */

export default function FieldsLabPage() {
  const [o, setO] = React.useState<Options>({ field: "ring", button: "border", height: "small", slash: false });
  const set = (p: Partial<Options>) => setO((prev) => ({ ...prev, ...p }));
  return (
    <>
      <Page
        title="Fields lab"
        description="Search, text fields and buttons side by side, to find a quieter hierarchy."
        crumbSeparator={o.slash ? "slash" : "arrow"}
      >
        <div className="flex flex-col gap-gap-16">
          <PageToolbar o={o} />
          <CardToolbar o={o} />
          <FormSpot o={o} />
        </div>
      </Page>
      <LabPanel o={o} set={set} />
    </>
  );
}
