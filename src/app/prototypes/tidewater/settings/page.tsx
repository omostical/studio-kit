"use client";

import * as React from "react";
import { Settings2 } from "@omostical/studio-kit/icons";
import {
  Accordion,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Select,
  SelectItem,
  Slider,
  StatusModal,
  StatusModalClose,
  StatusModalContent,
  StatusModalTrigger,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextArea,
  useToast,
} from "@omostical/studio-kit";
import { PROJECT } from "../data";
import { Page } from "../shell";

export default function SettingsPage() {
  return (
    <Page title="Project settings" description={`How ${PROJECT.name} is set up, exported and kept.`}>
      <Tabs defaultValue="general" size="small" className="min-w-0">
        <TabsList aria-label="Settings sections" divider={false}>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="export">Export</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        <TabsContent value="general" className="flex flex-col gap-gap-12">
          <Details />
          <DangerZone />
        </TabsContent>
        <TabsContent value="export">
          <ExportSettings />
        </TabsContent>
        <TabsContent value="notifications">
          <NotificationSettings />
        </TabsContent>
      </Tabs>
    </Page>
  );
}

/* ---------- General ---------- */

function Details() {
  const { show } = useToast();
  const [name, setName] = React.useState(PROJECT.name);
  const [summary, setSummary] = React.useState("A fishing town decides whether to rebuild its harbour wall after the 2024 storm.");
  const [due, setDue] = React.useState("2026-12-12");
  const [errors, setErrors] = React.useState<{ name?: string; due?: string }>({});
  const formRef = React.useRef<HTMLFormElement>(null);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      name: name.trim() ? undefined : "Enter a project name. It shows in the sidebar and on every export.",
      due: due ? undefined : "Pick the date the final cut is due, so the team sees how long is left.",
    };
    setErrors(next);
    if (next.name || next.due) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    show({ status: "positive", title: "Project details saved" });
  };

  return (
    <Card>
      <form ref={formRef} noValidate onSubmit={save}>
        <CardHeader>
          <div>
            <CardTitle>Project details</CardTitle>
            <CardDescription>Everyone on the project sees these.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-gap-9">
          <div className="grid gap-gap-9 sm:grid-cols-2">
            <Input label="Project name" value={name} error={errors.name} onChange={(e) => setName(e.target.value)} />
            <Input label="Final cut due" type="date" value={due} error={errors.due} onChange={(e) => setDue(e.target.value)} />
          </div>
          <TextArea label="Logline" optional helperText="One sentence. It goes on the share page." value={summary} onChange={(e) => setSummary(e.target.value)} />
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            variant="secondary"
            appearance="border"
            onClick={() => {
              setName(PROJECT.name);
              setDue("2026-12-12");
              setErrors({});
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </CardFooter>
      </form>
    </Card>
  );
}

function DangerZone() {
  const { show } = useToast();
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Archive project</CardTitle>
          <CardDescription>
            Archived projects are read-only and don&rsquo;t count towards storage. You can restore one for 90 days.
          </CardDescription>
        </div>
      </CardHeader>
      <CardFooter className="justify-start">
        <StatusModal>
          <StatusModalTrigger asChild>
            <Button variant="danger" appearance="border">
              Archive {PROJECT.name}
            </Button>
          </StatusModalTrigger>
          <StatusModalContent
            type="danger"
            title={`Archive ${PROJECT.name}?`}
            description="Renders in the queue stop, and the team can only watch clips. You can restore it for 90 days."
            actions={
              <>
                <StatusModalClose asChild>
                  <Button variant="secondary" appearance="border">
                    Cancel
                  </Button>
                </StatusModalClose>
                <StatusModalClose asChild>
                  <Button variant="danger" onClick={() => show({ status: "info", title: "In the real app the project would be archived now" })}>
                    Archive project
                  </Button>
                </StatusModalClose>
              </>
            }
          />
        </StatusModal>
      </CardFooter>
    </Card>
  );
}

/* ---------- Export ---------- */

const RESOLUTIONS = [
  { value: "720p", label: "720p HD" },
  { value: "1080p", label: "1080p Full HD" },
  { value: "1440p", label: "1440p QHD" },
  { value: "2160p", label: "4K UHD" },
];
const CODECS = [
  { value: "h264", label: "H.264" },
  { value: "h265", label: "H.265 (HEVC)" },
  { value: "prores", label: "ProRes 422" },
  { value: "av1", label: "AV1" },
];
const AUDIO = [
  { value: "aac", label: "AAC, 320 kbps" },
  { value: "pcm", label: "PCM (WAV), 48 kHz" },
];
const labelOf = (list: { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label ?? v;

function ExportSettings() {
  const { show } = useToast();
  const [resolution, setResolution] = React.useState("1080p");
  const [quality, setQuality] = React.useState([80]);
  const [captions, setCaptions] = React.useState(true);
  const [codec, setCodec] = React.useState("h264");
  const [audio, setAudio] = React.useState("aac");
  const [hardware, setHardware] = React.useState(true);
  const saved = (title: string) => show({ status: "positive", title });

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Export defaults</CardTitle>
          <CardDescription>Every new export starts with these. Changes save as soon as you make them.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="grid gap-gap-9">
        <div className="grid gap-gap-9 sm:grid-cols-2">
          <Select
            label="Resolution"
            value={resolution}
            onValueChange={(v) => {
              setResolution(v);
              saved(`Resolution set to ${labelOf(RESOLUTIONS, v)}`);
            }}
          >
            {RESOLUTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </Select>
          <Slider
            label="Quality"
            min={1}
            max={100}
            value={quality}
            onValueChange={setQuality}
            onValueCommit={(v) => saved(`Quality set to ${v[0]}`)}
            helperText={`${quality[0]} of 100. Higher quality makes larger files.`}
          />
        </div>
        <Switch
          label="Include captions"
          description="Burns the project's English subtitle track into the video."
          checked={captions}
          onCheckedChange={(v) => {
            setCaptions(v);
            saved(v ? "Captions will be included" : "Captions turned off");
          }}
        />
        <Accordion title="Advanced" icon={<Settings2 />} contained headingLevel={3}>
          <div className="grid gap-gap-9 sm:grid-cols-2">
            <Select
              label="Video codec"
              value={codec}
              onValueChange={(v) => {
                setCodec(v);
                saved(`Video codec set to ${labelOf(CODECS, v)}`);
              }}
            >
              {CODECS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </Select>
            <Select
              label="Audio codec"
              value={audio}
              onValueChange={(v) => {
                setAudio(v);
                saved(`Audio codec set to ${labelOf(AUDIO, v)}`);
              }}
            >
              {AUDIO.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </Select>
            <Switch
              label="Hardware encoding"
              description="Faster exports on this machine. Turn it off if a render shows glitches."
              checked={hardware}
              onCheckedChange={(v) => {
                setHardware(v);
                saved(v ? "Hardware encoding turned on" : "Hardware encoding turned off");
              }}
            />
          </div>
        </Accordion>
      </CardContent>
    </Card>
  );
}

/* ---------- Notifications ---------- */

const NOTIFY = [
  { id: "mentions", label: "Mentions", description: "Someone writes @you in a comment.", on: true },
  { id: "comments", label: "Comments on my clips", description: "Any new comment on a clip you uploaded.", on: true },
  { id: "reviews", label: "Review decisions", description: "A clip of yours is approved or sent back.", on: true },
  { id: "renders", label: "Finished renders", description: "An export you started is ready or failed.", on: false },
  { id: "digest", label: "Daily digest", description: "One email at 8:00 with yesterday's activity.", on: false },
];

function NotificationSettings() {
  const { show } = useToast();
  const [on, setOn] = React.useState(() => Object.fromEntries(NOTIFY.map((n) => [n.id, n.on])) as Record<string, boolean>);
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Email me when</CardTitle>
          <CardDescription>For this project only. The bell in the top bar always shows everything.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col">
        {NOTIFY.map((n) => (
          <div key={n.id} className="border-b border-default py-gap-9 first:pt-gap-0 last:border-b-0 last:pb-gap-0">
            <Switch
              label={n.label}
              description={n.description}
              labelPosition="left"
              checked={on[n.id]}
              onCheckedChange={(v) => {
                setOn((all) => ({ ...all, [n.id]: v }));
                show({ status: "positive", title: `${n.label}: emails ${v ? "on" : "off"}` });
              }}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
