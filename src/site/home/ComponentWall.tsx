"use client";

/** Eight components in use, each linking to its page. None of them repeats what the CRM above already
 * shows, and their content isn't about sales only: the kit is for data-heavy apps in any industry. */

import * as React from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionGroup,
  Alert,
  Calendar,
  Card,
  CardContent,
  CardFooter,
  Chip,
  FileUpload,
  FileUploadItem,
  formatFileSize,
  LinkButton,
  ProgressStep,
  ProgressStepper,
  SelectTile,
  SelectTileGroup,
  Skeleton,
  SkeletonGroup,
  Slider,
} from "@omostical/studio-kit";
import { ArrowRight } from "@omostical/studio-kit/icons";
import { cn } from "@/lib/utils";
import { flushLink, quietLink } from "./quietLink";

function Piece({ slug, name, children }: { slug: string; name: string; children: React.ReactNode }) {
  return (
    <li>
      <Card>
        <CardContent>{children}</CardContent>
        <CardFooter className="justify-start">
          {/* Pulled left so the label, not its padding, lines up with the example. */}
          <LinkButton asChild variant="secondary" size="small" suffixIcon={<ArrowRight />} className={cn(quietLink, flushLink)}>
            <Link href={`/components/${slug}`}>{name}</Link>
          </LinkButton>
        </CardFooter>
      </Card>
    </li>
  );
}

const noop = () => () => {};

/** Today is only known in the browser; the page itself is built ahead of time. */
function PickDay() {
  const ready = React.useSyncExternalStore(noop, () => true, () => false);
  const [day, setDay] = React.useState<Date | null>(null);
  if (!ready)
    return (
      <SkeletonGroup label="Loading the calendar">
        <Skeleton shape="rect" className="h-72" />
      </SkeletonGroup>
    );
  return <Calendar value={day} onValueChange={setDay} weekStartsOn={1} yearButtons={false} className="mx-auto w-fit" />;
}

function Budget() {
  const [range, setRange] = React.useState([25, 65]);
  return (
    <Slider
      label={`Price, £${range[0]}0k to £${range[1]}0k`}
      value={range}
      onValueChange={setRange}
      min={0}
      max={100}
      step={5}
      minLabel="£0"
      maxLabel="£1m"
      thumbLabels={["Lowest price", "Highest price"]}
    />
  );
}

function Files() {
  const [files, setFiles] = React.useState([
    { name: "Signed-lease.pdf", size: "1.2 MB" },
    { name: "Rent-schedule.xlsx", size: "84 KB" },
  ]);
  return (
    <FileUpload
      type="dropzone"
      label="Documents"
      helperText="Any file. Nothing leaves your browser."
      onFilesSelected={(added) => setFiles((list) => [...list, ...added.map((f) => ({ name: f.name, size: formatFileSize(f.size) }))])}
    >
      {files.map((f, i) => (
        <FileUploadItem key={`${f.name}-${i}`} name={f.name} size={f.size} onRemove={() => setFiles((list) => list.filter((_, at) => at !== i))} />
      ))}
    </FileUpload>
  );
}

function Filters() {
  const [on, setOn] = React.useState(["Email", "Call"]);
  return (
    <div role="group" aria-label="Activity" className="flex flex-wrap gap-gap-5">
      {["Email", "Call", "Meeting", "Note", "Task"].map((name) => (
        <Chip
          key={name}
          size="small"
          pressed={on.includes(name)}
          onPressedChange={(pressed) => setOn((list) => (pressed ? [...list, name] : list.filter((n) => n !== name)))}
        >
          {name}
        </Chip>
      ))}
    </div>
  );
}

const column = "m-0 flex min-w-0 list-none flex-col gap-gap-9 p-0 lg:gap-gap-12";

export function ComponentWall() {
  return (
    <div className="grid items-start gap-gap-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-gap-12">
      <ul className={column}>
        <Piece slug="calendar" name="Calendar">
          <PickDay />
        </Piece>
        <Piece slug="slider" name="Slider">
          <Budget />
        </Piece>
        <Piece slug="chip" name="Chip">
          <Filters />
        </Piece>
      </ul>
      <ul className={column}>
        <Piece slug="file-upload" name="File Upload">
          <Files />
        </Piece>
        <Piece slug="progress-stepper" name="Progress Stepper">
          <ProgressStepper position="vertical" aria-label="Onboarding">
            <ProgressStep type="completed" label="Contract signed" />
            <ProgressStep type="active" label="Import contacts" description="412 of 900 done" />
            <ProgressStep label="Invite the team" />
          </ProgressStepper>
        </Piece>
      </ul>
      <ul className={`${column} md:max-lg:col-span-2`}>
        <Piece slug="select-tile" name="Select Tile">
          <SelectTileGroup label="Who can see this record?" columns={1} defaultValue="team">
            <SelectTile value="team" title="Your team" description="Everyone in the workspace." />
            <SelectTile value="owner" title="Only the owner" description="Hidden from reports until it’s shared." />
          </SelectTileGroup>
        </Piece>
        <Piece slug="alert" name="Alert">
          <Alert status="warning" position="vertical" titleAs="p" title="Two contacts share an email" description="Merge them so replies land in one place." />
        </Piece>
        <Piece slug="accordion" name="Accordion">
          <AccordionGroup>
            <Accordion title="Who can export this data?">Admins, and anyone they give access to.</Accordion>
            <Accordion title="Can I restore a deleted record?">Yes, for 30 days after it’s deleted.</Accordion>
          </AccordionGroup>
        </Piece>
      </ul>
    </div>
  );
}
