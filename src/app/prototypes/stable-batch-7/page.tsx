"use client";

/**
 * Stable batch 7 review: every place where code and Figma (StudioKIT 2.0) differ for Entity, File Upload, Filter
 * Button, Date Picker, Date Range Picker, Calendar and Media Card. Each card shows the Figma crop, the live code, the
 * values, a recommendation and a choice. "Copy decisions" copies the choices to paste back. A component is promoted
 * to stable only when all its differences are decided. Not a product screen.
 */

import * as React from "react";
import { Plus } from "@omostical/studio-kit/icons";
import {
  Badge,
  Calendar,
  DatePicker,
  DateRangePicker,
  Entity,
  FileUpload,
  FileUploadItem,
  FilterButton,
  MediaCard,
  RadioButton,
  RadioGroup,
  Thumbnail,
  Typography,
} from "@omostical/studio-kit";
import { CopyDecisions } from "../tidewater/lab-copy";

interface Option {
  value: string;
  label: string;
}

interface Difference {
  id: string;
  component: string;
  title: string;
  figma: string;
  code: string;
  /** Crop from Figma, in public/review/stable-batch-7. */
  img?: string;
  live: React.ReactNode;
  options: Option[];
  recommended: string;
  why: string;
}

/** What the team chose on 2026-12-19. The live column shows the code after these decisions. */
const DECIDED: Record<string, string> = { "FB-1": "figma", "FB-2": "inside", "FB-3": "figma", "FB-4": "figma", "FB-5": "code", "FB-6": "button", "EN-1": "figma", "EN-2": "figma", "EN-3": "hairline-2", "FU-1": "code", "FU-2": "figma", "FU-3": "code", "DP-1": "code", "DP-2": "code", "DP-3": "figma", "DR-1": "code", "CA-1": "gap", "MC-1": "code", "MC-2": "code", "MC-3": "code" };

const FIGMA = { value: "figma", label: "Match Figma" };
const CODE = { value: "code", label: "Keep code" };
const dir = "/review/stable-batch-7";
/** Each crop's width at 1x (the PNGs are exported at 2x), so Figma and code show at the same scale. */
const WIDTHS: Record<string, number> = { "filter-selected": 122, "filter-off": 83, "dropzone-button": 299, "dropzone-area": 299, "datepicker-ghost": 151, "datepicker-border": 256, "daterange": 420, "file-uploading": 360, "entity": 336, "mediacard-boxed": 320, "mediacard-plain": 320, "calendar": 296 };

const DIFFERENCES: Difference[] = [
  /* ---------- Filter Button ---------- */
  {
    id: "FB-1",
    component: "Filter Button",
    title: "Selected look",
    figma: "White field (bg/field), border/brand. Label Label/Small in text/body, value Label/Strong/Small in text/brand, no colon: \"Filter Value\".",
    code: "Brand tint (bg/fill/brand-subtle), all text brand. Label strong, value regular, with a colon: \"Status: Open\".",
    img: `${dir}/filter-selected.png`,
    live: <FilterButton label="Status" value="Open" onClear={() => {}} />,
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Figma's look keeps the toolbar quiet and puts the emphasis on the value, which is what people scan for.",
  },
  {
    id: "FB-2",
    component: "Filter Button",
    title: "Clear button",
    figma: "When selected, the chevron goes and a 28px ghost × sits inside the button (pad 16 left, 4 right).",
    code: "The chevron stays; the × is a separate 28px segment joined to the right, with a brand border and tint.",
    img: `${dir}/filter-selected.png`,
    live: <FilterButton label="Status" value="Open" onClear={() => {}} />,
    options: [
      { value: "inside", label: "Figma look, × still its own button" },
      FIGMA,
      CODE,
    ],
    recommended: "inside",
    why: "A button nested in a button can't be reached or named reliably. Drawing the × inside the border while keeping it a sibling button gives Figma's look without that.",
  },
  {
    id: "FB-3",
    component: "Filter Button",
    title: "Icon before the label",
    figma: "Prefix is off by default (the icon is hidden).",
    code: "Shows the filter icon by default; `prefix={null}` hides it.",
    img: `${dir}/filter-off.png`,
    live: <FilterButton label="Owner" />,
    options: [{ value: "figma", label: "Match Figma: no icon by default" }, CODE],
    recommended: "figma",
    why: "A row of filters each with the same icon is noise; the chevron already says it opens.",
  },
  {
    id: "FB-4",
    component: "Filter Button",
    title: "Label weight and colour, not selected",
    figma: "Label/Small (400) in text/body; chevron text/control.",
    code: "Label/Strong/Small (500) in text/control.",
    img: `${dir}/filter-off.png`,
    live: <FilterButton label="Owner" prefix={null} />,
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Regular weight matches the field text in Select and Search beside it in a toolbar.",
  },
  {
    id: "FB-5",
    component: "Filter Button",
    title: "Side padding and large corners",
    figma: "Not selected: small 10/8, medium 12/12, large 12/16 (uneven). Large corners 12px.",
    code: "Even: small 8, medium 10, large 12. Corners 8px at every size.",
    live: (
      <div className="flex flex-wrap items-center gap-gap-5">
        <FilterButton label="Owner" size="small" prefix={null} />
        <FilterButton label="Owner" prefix={null} />
        <FilterButton label="Owner" size="large" prefix={null} />
      </div>
    ),
    options: [
      { value: "button", label: "Match Button: 10 / 12 / 16, large 12px corners" },
      FIGMA,
      CODE,
    ],
    recommended: "button",
    why: "Figma's medium already equals Button's; taking Button's even steps fixes the uneven small and large.",
  },
  {
    id: "FB-6",
    component: "Filter Button",
    title: "Shadow",
    figma: "Default, hover and pressed carry the xs drop shadow (y1, blur 1, 3%).",
    code: "No shadow.",
    img: `${dir}/filter-off.png`,
    live: <FilterButton label="Owner" prefix={null} />,
    options: [{ value: "button", label: "Same as a Border Button" }, FIGMA, CODE],
    recommended: "button",
    why: "It sits next to Border Buttons in toolbars, so it should share their edge, whatever that is.",
  },
  /* ---------- Entity ---------- */
  {
    id: "EN-1",
    component: "Entity",
    title: "Icon tones",
    figma: "Strong: text/primary. Base: text/body. Subtle: text/secondary. Danger: text/danger. (Left to right: strong, base, subtle, danger, flag, payment.)",
    code: "Strong: text/primary. Base: text/secondary. Subtle: text/tertiary. Danger: text/danger.",
    img: `${dir}/entity.png`,
    live: (
      <div className="flex items-center gap-gap-9">
        <Entity type="icon-strong" icon={<Plus />} alt="Strong" />
        <Entity type="icon-base" icon={<Plus />} alt="Base" />
        <Entity type="icon-subtle" icon={<Plus />} alt="Subtle" />
        <Entity type="icon-danger" icon={<Plus />} alt="Danger" />
      </div>
    ),
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Code shifted base and subtle one step lighter; tertiary (45%) is faint for an icon that carries meaning.",
  },
  {
    id: "EN-2",
    component: "Entity",
    title: "Payment method corners at 32px",
    figma: "4px at every size.",
    code: "4px up to 24px, 6px at 32px.",
    img: `${dir}/entity.png`,
    live: (
      <div className="flex items-center gap-gap-9">
        <Entity type="payment" size="medium" src={`${dir}/payment.svg`} alt="Stripe" />
        <Entity type="payment" size="large" src={`${dir}/payment.svg`} alt="Stripe" />
      </div>
    ),
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Card-brand artwork has its own small corners; 4px everywhere keeps the set consistent.",
  },
  {
    id: "EN-3",
    component: "Entity",
    title: "Flag corners and edge",
    figma: "1px corners, no outline.",
    code: "4px corners (6px at 32) and a 1px border/default hairline.",
    img: `${dir}/entity.png`,
    live: (
      <div className="flex items-center gap-gap-9">
        <Entity type="flag" size="medium" src={`${dir}/flag.svg`} alt="Poland" />
        <Entity type="flag" size="large" src={`${dir}/flag.svg`} alt="Poland" />
      </div>
    ),
    options: [
      { value: "hairline-2", label: "2px corners (radius-50), keep the hairline" },
      FIGMA,
      CODE,
    ],
    recommended: "hairline-2",
    why: "White flags (Poland, Japan) vanish on white without the hairline (components.md). There's no 1px radius token; 2px is the closest.",
  },
  /* ---------- File Upload ---------- */
  {
    id: "FU-1",
    component: "File Upload",
    title: "Drop area: Type Button",
    figma: "Dropzone Type Button: \"Drop files here to upload or…\" with a Browse files button inside the dashed area.",
    code: "Only Type Area: the whole dashed area is one button (\"Click or drop files to upload\").",
    img: `${dir}/dropzone-button.png`,
    live: <FileUpload label="Attachments" type="dropzone" />,
    options: [
      CODE,
      { value: "build", label: "Build Type Button too (area not a button, Browse files is)" },
    ],
    recommended: "code",
    why: "One big target works for mouse, touch and keyboard. Type Button only adds a second way to do the same thing.",
  },
  {
    id: "FU-2",
    component: "File Upload",
    title: "Upload icon",
    figma: "Arrows/upload: an arrow out of a tray.",
    code: "Cloud with an arrow (CloudUpload).",
    img: `${dir}/dropzone-area.png`,
    live: <FileUpload label="Attachments" type="dropzone" />,
    options: [
      { value: "figma", label: "Match Figma (replaces CloudUpload; the icon set is at 100/100)" },
      CODE,
    ],
    recommended: "figma",
    why: "The tray arrow is the more literal upload; swapping one for one keeps the set within the Nucleo licence.",
  },
  {
    id: "FU-3",
    component: "File Upload",
    title: "Gap after the thumbnail while uploading",
    figma: "16px in the Uploading row, 12px in Success and Error.",
    code: "12px in every row.",
    img: `${dir}/file-uploading.png`,
    live: (
      <ul className="m-0 flex w-full max-w-sm list-none flex-col gap-gap-5 p-0">
        <FileUploadItem name="document.png" size="1.2 MB" status="uploading" description="2 seconds left" />
        <FileUploadItem name="document.png" size="1.2 MB" onRemove={() => {}} />
      </ul>
    ),
    options: [CODE, FIGMA],
    recommended: "code",
    why: "Looks like a slip in Figma: the name would jump 4px when the upload finishes.",
  },
  /* ---------- Date Picker ---------- */
  {
    id: "DP-1",
    component: "Date Picker",
    title: "Side padding",
    figma: "16px before the date.",
    code: "12px, the same field box as Input (stable).",
    img: `${dir}/datepicker-border.png`,
    live: <DatePicker label="Due date" value={new Date(2024, 7, 17)} onValueChange={() => {}} wrapperClassName="w-full max-w-xs" />,
    options: [CODE, FIGMA],
    recommended: "code",
    why: "In a form it sits under Inputs and Selects; the text should line up with theirs.",
  },
  {
    id: "DP-2",
    component: "Date Picker",
    title: "Calendar button size",
    figma: "28px Icon Button (Small) in the 32px field, 4px from the edge.",
    code: "24px (XSmall) in small and medium fields, 28px in large.",
    img: `${dir}/datepicker-border.png`,
    live: <DatePicker label="Due date" value={new Date(2024, 7, 17)} onValueChange={() => {}} wrapperClassName="w-full max-w-xs" />,
    options: [{ value: "figma", label: "Match Figma: 28px in medium, 24px in small" }, CODE],
    recommended: "figma",
    why: "A bigger target in medium at no cost; small (28px tall) has no room for 28.",
  },
  {
    id: "DP-3",
    component: "Date Picker",
    title: "Ghost style",
    figma: "Icon first, then the date; the field hugs its text, like a toolbar button.",
    code: "Same layout as Border (date, then the icon at the end, full width), without the border.",
    img: `${dir}/datepicker-ghost.png`,
    live: (
      <DatePicker label="Due date" appearance="ghost" value={new Date(2024, 7, 17)} onValueChange={() => {}} wrapperClassName="w-full max-w-xs" />
    ),
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Ghost date pickers sit in toolbars and headers, where a hugging icon-first control reads as a button.",
  },
  /* ---------- Date Range Picker ---------- */
  {
    id: "DR-1",
    component: "Date Range Picker",
    title: "Two boxes or one",
    figma: "Two Date picker boxes joined: start rounded left, end rounded right, a full-height border between them, 16px padding.",
    code: "One field box with a short 20px divider between the two dates, 12px padding.",
    img: `${dir}/daterange.png`,
    live: (
      <DateRangePicker
        label="Report period"
        value={{ start: new Date(2024, 7, 17), end: new Date(2024, 7, 24) }}
        onValueChange={() => {}}
        wrapperClassName="w-full max-w-md"
      />
    ),
    options: [CODE, FIGMA],
    recommended: "code",
    why: "It is one field with one label, error and focus ring; one box says that.",
  },
  /* ---------- Calendar ---------- */
  {
    id: "CA-1",
    component: "Calendar",
    title: "Type Month and Type Year",
    figma: "Calendar has Type Month and Type Year (pick a month, pick a year).",
    code: "Not built. Single Date, Date Range and Date Range (Two) match Figma (296 wide, 40px days, brand ring for today).",
    img: `${dir}/calendar.png`,
    live: <Calendar value={new Date(2023, 7, 17)} onValueChange={() => {}} container />,
    options: [
      { value: "gap", label: "Promote now, log Month and Year in GAPS" },
      { value: "wait", label: "Stay beta until they're built" },
    ],
    recommended: "gap",
    why: "Nothing in the kit needs them yet, and TextArea was promoted the same way (Formatting Bar off).",
  },
  /* ---------- Media Card ---------- */
  {
    id: "MC-1",
    component: "Media Card",
    title: "Text padding",
    figma: "16 top, 24 sides, 14 bottom.",
    code: "16 on every side, 12 between the parts, like Card.",
    img: `${dir}/mediacard-boxed.png`,
    live: (
      <MediaCard
        className="w-full max-w-xs"
        media={<div className="flex size-full items-center justify-center"><Thumbnail type="video" size="xlarge" /></div>}
        title="Card"
        description="Description"
        action={<Badge status="negative">High priority</Badge>}
      />
    ),
    options: [CODE, FIGMA],
    recommended: "code",
    why: "\"One padding, all sides\" (components.md) and Card, which is stable, both use 16.",
  },
  {
    id: "MC-2",
    component: "Media Card",
    title: "Title size",
    figma: "Subtitle/Small (18px).",
    code: "Label/Strong/Small (13px), the same as CardTitle.",
    img: `${dir}/mediacard-boxed.png`,
    live: (
      <MediaCard
        className="w-full max-w-xs"
        media={<div className="flex size-full items-center justify-center"><Thumbnail type="video" size="xlarge" /></div>}
        title="Card"
        description="Description"
      />
    ),
    options: [CODE, FIGMA],
    recommended: "code",
    why: "Media cards come in grids of many; 18px titles shout, and Card's title is 13px.",
  },
  {
    id: "MC-3",
    component: "Media Card",
    title: "Gap under the media, no container",
    figma: "16px between the image and the text.",
    code: "12px.",
    img: `${dir}/mediacard-plain.png`,
    live: (
      <MediaCard
        className="w-full max-w-xs"
        container={false}
        media={<div className="flex size-full items-center justify-center"><Thumbnail type="video" size="xlarge" /></div>}
        title="Card"
        description="Description"
      />
    ),
    options: [FIGMA, CODE],
    recommended: "figma",
    why: "Without a box the text needs a little more air to read as belonging to the image above, not the one below.",
  },
];

const COMPONENTS = ["Filter Button", "Entity", "File Upload", "Date Picker", "Date Range Picker", "Calendar", "Media Card"];

/** Fixes made without a decision: accessibility and docs, not about matching Figma. */
const FIXES = [
  "File Upload: each file's spoken status now names the file (\"document.png uploaded\"), so with several uploads people know which one finished.",
  "Filter Button: the code comment said heights 32 / 40 / 48; they are 28 / 32 / 40, as in Figma.",
];

export default function StableBatchReview() {
  const [choices, setChoices] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(DIFFERENCES.map((d) => [d.id, DECIDED[d.id] ?? d.recommended]))
  );

  const decisions = [
    "Stable batch 7 decisions",
    ...COMPONENTS.flatMap((component) => {
      const items = DIFFERENCES.filter((d) => d.component === component);
      return [
        `${component}:`,
        ...items.map((d) => `- ${d.id} ${d.title}: ${d.options.find((o) => o.value === choices[d.id])?.label}`),
      ];
    }),
  ].join("\n");

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-gap-14 px-gap-9 py-gap-14">
      <header className="flex flex-col gap-gap-5">
        <Typography variant="title-small" as="h1">
          Stable batch 7: code vs Figma
        </Typography>
        <Typography variant="body-medium" tone="subtle">
          Every difference between code and StudioKIT 2.0 for the seven components in use in prototypes, decided on
          2026-12-19 and applied; all seven are now stable. Each choice shows the decision, and the live column shows
          the code after it. The &ldquo;Code before&rdquo; text says what the code did before the decision.
        </Typography>
        <div>
          <CopyDecisions text={decisions} />
        </div>
      </header>

      <section className="flex flex-col gap-gap-5">
        <Typography variant="subtitle-small" as="h2">
          Fixed without a decision
        </Typography>
        <ul className="m-0 flex list-disc flex-col gap-gap-3 pl-gap-9 type-body-medium text-body">
          {FIXES.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      {COMPONENTS.map((component) => (
        <section key={component} className="flex flex-col gap-gap-9">
          <Typography variant="subtitle-small" as="h2">
            {component}
          </Typography>
          {DIFFERENCES.filter((d) => d.component === component).map((d) => (
            <article key={d.id} className="flex flex-col gap-gap-9 rounded-container-lg bg-surface p-gap-9 shadow-default">
              <Typography variant="label-strong-medium" as="h3">
                {d.id} · {d.title}
              </Typography>
              <div className="grid gap-gap-9 md:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-gap-5">
                  <span className="type-label-strong-small text-secondary">Figma</span>
                  {d.img && (
                    <div className="flex min-h-size-20 items-center justify-center rounded-container-md bg-surface-muted p-gap-7">
                      {/* eslint-disable-next-line @next/next/no-img-element -- a Figma crop for review */}
                      <img src={d.img} width={WIDTHS[d.img.split("/").pop()!.replace(".png", "")]} alt={`Figma: ${d.component} ${d.title}`} className="h-auto max-w-full" />
                    </div>
                  )}
                  <p className="m-0 type-body-medium text-body">{d.figma}</p>
                </div>
                <div className="flex min-w-0 flex-col gap-gap-5">
                  <span className="type-label-strong-small text-secondary">Code, live</span>
                  <div className="flex min-h-size-20 items-center justify-center rounded-container-md bg-surface-muted p-gap-7">
                    {d.live}
                  </div>
                  <p className="m-0 type-body-medium text-body">Code before: {d.code}</p>
                </div>
              </div>
              <p className="m-0 type-body-medium text-secondary">
                <span className="type-label-strong-small text-primary">Recommendation: </span>
                {d.options.find((o) => o.value === d.recommended)?.label}. {d.why}
              </p>
              <RadioGroup
                label="Decision"
                orientation="horizontal"
                value={choices[d.id]}
                onValueChange={(v) => setChoices((c) => ({ ...c, [d.id]: v }))}
              >
                {d.options.map((o) => (
                  <RadioButton key={o.value} value={o.value} label={o.label} />
                ))}
              </RadioGroup>
            </article>
          ))}
        </section>
      ))}

      <footer>
        <CopyDecisions text={decisions} />
      </footer>
    </main>
  );
}
