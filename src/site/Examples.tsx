"use client";

import * as React from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@omostical/studio-kit";
import { IconButton } from "@omostical/studio-kit";
import { Avatar } from "@omostical/studio-kit";
import { Badge, type BadgeStatus } from "@omostical/studio-kit";
import { Input } from "@omostical/studio-kit";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@omostical/studio-kit";
import { Typography, type TypographyVariant } from "@omostical/studio-kit";
import { Switch } from "@omostical/studio-kit";
import { Checkbox } from "@omostical/studio-kit";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@omostical/studio-kit";
import { Alert } from "@omostical/studio-kit";
import { Select, SelectItem } from "@omostical/studio-kit";
import { Tag, tagColors } from "@omostical/studio-kit";
import { Modal, ModalTrigger, ModalClose, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@omostical/studio-kit";
import { Tooltip } from "@omostical/studio-kit";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@omostical/studio-kit";
import { Toast, ToastProvider, useToast } from "@omostical/studio-kit";
import { Table, TableHeader, TableLink, TableBody, TableRow, TableHead, TableCell } from "@omostical/studio-kit";
import { Search, ArrowLeftRight, ArrowRight, BarChart3, Bell, Box, Calendar, CheckCircle2, Copy, CreditCard, Download, Eye, FileText, Folder, Home, Layers, LayoutGrid, List, Mail, Menu, Moon, MoreHorizontal, Pencil, Plus, RotateCcw, Settings, Sparkles, Sun, Trash2, User, X } from "@omostical/studio-kit/icons";
import { PreviewFrame } from "./PreviewFrame";
import { ComponentSection, ExamplesContext, SubBlock } from "./examplesKit";
import { MoreExamples } from "./ExamplesMore";
import { Sidebar, useSidebar, SidebarAccount, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarSearch, SidebarSeparator, SidebarSwitcher } from "@omostical/studio-kit";
import { NavigationBar, NavigationBarEnd, NavigationBarLink, NavigationBarLinks, NavigationBarStart } from "@omostical/studio-kit";
import { Search as SearchField } from "@omostical/studio-kit";
import { Slider } from "@omostical/studio-kit";
import { SegmentedControl, SegmentedControlItem } from "@omostical/studio-kit";
import { CheckboxGroup } from "@omostical/studio-kit";
import { TextArea } from "@omostical/studio-kit";
import { RadioButton } from "@omostical/studio-kit";
import { RadioGroup } from "@omostical/studio-kit";
import { Divider } from "@omostical/studio-kit";
import { ProgressBar } from "@omostical/studio-kit";
import { Thumbnail } from "@omostical/studio-kit";
import { LinkButton } from "@omostical/studio-kit";
import { Chip } from "@omostical/studio-kit";
import { AvatarGroup } from "@omostical/studio-kit";
import { SplitButton } from "@omostical/studio-kit";
import { Breadcrumbs, BreadcrumbItem } from "@omostical/studio-kit";
import { Pagination, type PaginationType } from "@omostical/studio-kit";
import { ProgressStepper, ProgressStep } from "@omostical/studio-kit";
import { Accordion, AccordionGroup } from "@omostical/studio-kit";
import { SidePanel, SidePanelTrigger, SidePanelClose, SidePanelContent, SidePanelHeader, SidePanelBody, SidePanelFooter } from "@omostical/studio-kit";
import { Popup, PopupTrigger, PopupClose, PopupContent, PopupHeader, PopupBody, PopupFooter } from "@omostical/studio-kit";
import { StatusModal, StatusModalTrigger, StatusModalClose, StatusModalContent } from "@omostical/studio-kit";
import { SystemAlert, type SystemAlertStatus } from "@omostical/studio-kit";
import { Notifications, NotificationsTrigger, NotificationsContent, NotificationsHeader, NotificationsToolbar, NotificationList, NotificationItem, NotificationGroupLabel, NotificationsFooter } from "@omostical/studio-kit";

const controlVariants = ["primary", "secondary", "danger", "success", "inverse"] as const;
const appearances = ["filled", "border", "ghost"] as const;
const sizes4 = ["xsmall", "small", "medium", "large"] as const;
const badgeStatuses: BadgeStatus[] = ["negative", "notice", "positive", "info", "neutral"];
const typeSamples: TypographyVariant[] = [
  "title-small", "subtitle-large", "subtitle-medium", "subtitle-small",
  "label-strong-medium", "label-strong-small", "label-small",
  "body-large", "body-medium", "body-small", "caption-medium", "number-medium",
];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function MenuOptionsDemo() {
  const [sort, setSort] = useState("newest");
  const [showPaid, setShowPaid] = useState(true);
  const [showFailed, setShowFailed] = useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" appearance="border">View options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="newest">Newest first</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="oldest">Oldest first</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Show</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked={showPaid} onCheckedChange={(v) => setShowPaid(v === true)} onSelect={(e) => e.preventDefault()}>Paid</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showFailed} onCheckedChange={(v) => setShowFailed(v === true)} onSelect={(e) => e.preventDefault()}>Failed</DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ToastDemo() {
  const { show } = useToast();
  return (
    <Button onClick={() => show({ status: "positive", title: "Message sent", actionLabel: "Undo" })}>Send message</Button>
  );
}


function ChipDemo() {
  const [filters, setFilters] = useState<Record<string, boolean>>({ Paid: true, Pending: false, Failed: false });
  const [tags, setTags] = useState(["Design", "Research", "Billing"]);
  return (
    <div className="grid gap-gap-9">
      <div className="flex flex-wrap gap-gap-5" role="group" aria-label="Filter by status">
        {Object.keys(filters).map((k) => (
          <Chip key={k} pressed={filters[k]} onPressedChange={(p) => setFilters({ ...filters, [k]: p })}>{k}</Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-gap-5">
        {tags.map((t) => (
          <Chip key={t} appearance="border" onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Chip>
        ))}
      </div>
    </div>
  );
}

function PaginationDemo({ type, pageCount }: { type: PaginationType; pageCount: number }) {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState(10);
  return (
    <Pagination
      className="w-full"
      type={type}
      page={page}
      pageCount={pageCount}
      onPageChange={setPage}
      rowsPerPage={rows}
      onRowsPerPageChange={(n) => {
        setRows(n);
        setPage(1);
      }}
    />
  );
}

// ─── Reusable doc section header ──────────────────────────────────────────────
/** Sidebar demo: the onboarding card only fits the expanded sidebar, so it hides on the 52px rail. */
/** The sample logo from Figma's Sidebar and Navigation Bar: a "W" tile, brand blue (sidebar) or grey (navigation bar). */
function SampleLogo({ tone = "brand" }: { tone?: "brand" | "neutral" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-size-14 shrink-0 items-center justify-center rounded-control-lg type-label-strong-small",
        tone === "brand" ? "bg-category-brand-strong text-category-brand-on-strong" : "bg-surface-selected text-primary"
      )}
    >
      W
    </span>
  );
}

/** Figma's project thumbnail: a 16px colour tile in front of a Sidebar item. */
function ProjectTile({ className }: { className: string }) {
  return <span className={cn("block size-size-9 rounded-control-sm", className)} />;
}

/** Figma's sample account row: Adam Smith, online, with a short account menu. */
function SampleAccount({ showEmail = true }: { showEmail?: boolean }) {
  return (
    <SidebarAccount name="Adam Smith" email="hello@example.com" avatarSrc="/avatars/sample-person.svg" status showEmail={showEmail}>
      <DropdownMenuItem icon={<Settings />}>Settings</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem>Log out</DropdownMenuItem>
    </SidebarAccount>
  );
}

function OnboardingCard() {
  const { expanded } = useSidebar();
  if (!expanded) return null;
  return (
    <div className="rounded-container-md border border-default p-gap-9">
      <ProgressBar label="Onboarding" value={60} valueText="3/5" description="Fulfill personal information" />
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
/**
 * The live examples for one component, from the catalogue of every component's demos below. `hero` renders the first
 * example without its heading, for the preview stage at the top of the page; `rest` renders the others with headings.
 */
export function Examples({ slug, part }: { slug: string; part: "hero" | "rest" }) {
  return (
    <ExamplesContext.Provider value={{ slug, part }}>
      <AllExamples />
      <MoreExamples />
    </ExamplesContext.Provider>
  );
}

function AllExamples() {
  const [switchOn, setSwitchOn] = useState(false);
  const [selectVal, setSelectVal] = useState("");

  return (
    <>


      {/* ── Button ───────────────────────────────────────────────────────── */}

      {/* ─── Button ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="button"
        eyebrow="Actions / 01"
        title="Button"
        description="Figma: Variant (5) × Style (filled · border · ghost) × Size (4) × State. Props mirror the Figma properties: variant, appearance, size."
      >
        <SubBlock id="button-variants" title="Variants and styles">
          <PreviewFrame align="start">
            <div className="grid gap-gap-7">
              {appearances.map((appearance) => (
                <div key={appearance} className="flex flex-wrap items-center gap-gap-7">
                  {controlVariants.filter((v) => v !== "inverse").map((variant) => (
                    <Button key={variant} variant={variant} appearance={appearance}>
                      {cap(variant)}
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>

        <SubBlock id="button-dark" title="Dark mode and Inverse">
          <PreviewFrame dark align="start">
            <div className="grid gap-gap-7">
              {appearances.map((appearance) => (
                <div key={appearance} className="flex flex-wrap items-center gap-gap-7">
                  {controlVariants.map((variant) =>
                    variant === "inverse" ? (
                      // Inverse is for the opposite surface, so it sits on an inverse background.
                      <span key={variant} className="rounded-control-lg bg-surface-inverse p-gap-3">
                        <Button variant={variant} appearance={appearance}>{cap(variant)}</Button>
                      </span>
                    ) : (
                      <Button key={variant} variant={variant} appearance={appearance}>
                        {cap(variant)}
                      </Button>
                    )
                  )}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>

        <SubBlock id="button-sizes" title="Sizes">
          <PreviewFrame>
            {sizes4.map((size) => (
              <Button key={size} size={size}>{cap(size)}</Button>
            ))}
          </PreviewFrame>
        </SubBlock>

        <SubBlock id="button-icons" title="States and icons">
          <PreviewFrame>
            <Button prefixIcon={<Plus />}>Create</Button>
            <Button variant="secondary" appearance="border" suffixIcon={<ArrowRight />}>Continue</Button>
            <Button variant="secondary" appearance="border" loading>Saving…</Button>
            <Button disabled>Disabled</Button>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Icon Button ────────────────────────────────────────────────────── */}
      <ComponentSection
        id="icon-button"
        eyebrow="Actions / 02"
        title="Icon Button"
        description="Same Variant × Style × Size model as Button, square. Every icon button needs an aria-label."
      >
        <SubBlock id="icon-button-variants" title="Variants and styles">
          <PreviewFrame align="start">
            <div className="grid gap-gap-7">
              {appearances.map((appearance) => (
                <div key={appearance} className="flex items-center gap-gap-7">
                  {controlVariants.filter((v) => v !== "inverse").map((variant) => (
                    <IconButton key={variant} variant={variant} appearance={appearance} icon={<Pencil />} aria-label={`Edit (${variant} ${appearance})`} />
                  ))}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="icon-button-sizes" title="Sizes">
          <PreviewFrame>
            {sizes4.map((size) => (
              <IconButton key={size} size={size} appearance="border" icon={<X />} aria-label={`Close (${size})`} />
            ))}
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Link Button ─────────────────────────────────────────────────────── */}
      <ComponentSection
        id="link-button"
        eyebrow="Actions / 03"
        title="Link Button"
        description="Figma Link Button: Variant × Size (small · large). Its own component, not a Button style. Navigation renders a link with asChild; in-page actions render a button."
      >
        <SubBlock id="link-button-variants" title="Variants and sizes">
          <PreviewFrame>
            <LinkButton asChild suffixIcon={<ArrowRight />}><a href="#link-button">View all</a></LinkButton>
            <LinkButton variant="secondary">Forgot your password?</LinkButton>
            <LinkButton variant="danger">Remove card</LinkButton>
            <LinkButton variant="success" prefixIcon={<Plus />}>Add address</LinkButton>
            <LinkButton size="large">View invoice</LinkButton>
            <LinkButton disabled>Resend code</LinkButton>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Split Button ────────────────────────────────────────────────────── */}
      <ComponentSection
        id="split-button"
        eyebrow="Actions / 04"
        title="Split Button"
        description="Figma Split Button: Variant × Style (filled · border) × Size. The main part runs the common action; the arrow opens a menu of related alternatives."
      >
        <SubBlock id="split-button-variants" title="Styles and sizes">
          <PreviewFrame>
            <SplitButton menuLabel="More save options" menu={<><DropdownMenuItem>Save as draft</DropdownMenuItem><DropdownMenuItem>Save and duplicate</DropdownMenuItem></>}>Save</SplitButton>
            <SplitButton variant="secondary" appearance="border" size="small" prefixIcon={<Download />} menuLabel="More export options" menu={<><DropdownMenuItem>Export as PDF</DropdownMenuItem><DropdownMenuItem>Export as CSV</DropdownMenuItem></>}>Export</SplitButton>
            <SplitButton variant="secondary" size="large" menuLabel="More send options" menu={<DropdownMenuItem>Schedule send</DropdownMenuItem>}>Send</SplitButton>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Input ──────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="input"
        eyebrow="Form / 01"
        title="Input"
        description="Figma Input inside Form Field: label, optional marker, helper text and error message. Large uses 16px text so iOS Safari doesn't zoom."
      >
        <SubBlock id="input-default" title="States">
          <PreviewFrame align="start">
            <div className="grid w-full max-w-sm gap-gap-11">
              <Input label="Email address" placeholder="e.g. hello@example.com" helperText="We'll only use this for receipts." />
              <Input label="Email address" defaultValue="hello@" error="Enter an email address like name@example.com" />
              <Input label="Company" optional placeholder="" />
              <Input label="Email address" defaultValue="hello@example.com" disabled />
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="input-affixes" title="Sizes, prefix and suffix">
          <PreviewFrame align="start">
            <div className="grid w-full max-w-sm gap-gap-11">
              <Input size="small" placeholder="Search projects" prefix={<Search />} aria-label="Search projects" />
              <Input size="medium" placeholder="you@example.com" prefix={<Mail />} aria-label="Email" />
              <Input size="large" type="password" placeholder="Password" suffix={<Eye />} aria-label="Password" />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Select ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="select"
        eyebrow="Form / 02"
        title="Select"
        description="Figma Single Select with the Dropdown Menu list. Same field model as Input."
      >
        <SubBlock id="select-default" title="States">
          <PreviewFrame align="start">
            <div className="grid w-full max-w-sm gap-gap-11">
              <Select label="Country" placeholder="Select a country" value={selectVal} onValueChange={setSelectVal} helperText="Used for tax and currency.">
                <SelectItem value="uk">United Kingdom</SelectItem>
                <SelectItem value="ng">Nigeria</SelectItem>
                <SelectItem value="us">United States</SelectItem>
              </Select>
              <Select label="Country" error="Choose the country you pay tax in.">
                <SelectItem value="uk">United Kingdom</SelectItem>
              </Select>
              <Select label="Country" defaultValue="uk" disabled>
                <SelectItem value="uk">United Kingdom</SelectItem>
              </Select>
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Checkbox ───────────────────────────────────────────────────────── */}
      <ComponentSection
        id="checkbox"
        eyebrow="Form / 03"
        title="Checkbox"
        description="Figma Type → checked (false · true · indeterminate). Danger only for high-risk choices."
      >
        <SubBlock id="checkbox-states" title="Types and states">
          <PreviewFrame align="start">
            <div className="grid grid-cols-1 gap-gap-9 sm:grid-cols-3">
              <Checkbox label="Unselected" description="Helper description" />
              <Checkbox label="Selected" defaultChecked />
              <Checkbox label="Indeterminate" checked="indeterminate" />
              <Checkbox label="Disabled" disabled />
              <Checkbox label="Disabled selected" disabled checked />
              <Checkbox label="Delete permanently" variant="danger" defaultChecked />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Switch ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="switch"
        eyebrow="Form / 04"
        title="Switch"
        description="Turns a setting on or off immediately. Label the setting, not the state."
      >
        <SubBlock id="switch-default" title="Default">
          <PreviewFrame align="start">
            <div className="grid gap-gap-9">
              <Switch label="Enable notifications" checked={switchOn} onCheckedChange={setSwitchOn} />
              <Switch label="Marketing emails" description="About new products and features." />
              <Switch label="Disabled option" disabled defaultChecked />
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="switch-sizes" title="Sizes">
          <PreviewFrame>
            <Switch size="small" aria-label="Small switch" defaultChecked />
            <Switch size="large" aria-label="Large switch" defaultChecked />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Radio Button ───────────────────────────────────────────────────── */}
      <ComponentSection
        id="radio-button"
        eyebrow="Form / 05"
        title="Radio Button"
        description="One option of a set where exactly one can be chosen. Always inside a Radio Group, which holds the value and the label."
      >
        <SubBlock id="radio-button-states" title="Types, sizes and states">
          <PreviewFrame align="start">
            <RadioGroup aria-label="Radio button states" defaultValue="selected" className="grid grid-cols-1 gap-gap-9 sm:grid-cols-3">
              <RadioButton value="unselected" label="Unselected" description="Helper description" />
              <RadioButton value="selected" label="Selected" />
              <RadioButton value="small" size="small" label="Small" />
              <RadioButton value="disabled" label="Disabled" disabled />
              <RadioButton value="danger" variant="danger" label="Danger" />
            </RadioGroup>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Radio Group ────────────────────────────────────────────────────── */}
      <ComponentSection
        id="radio-group"
        eyebrow="Form / 06"
        title="Radio Group"
        description="A labelled set of 2–5 options where exactly one can be chosen. Arrow keys move the selection; use Select for longer lists."
      >
        <SubBlock id="radio-group-orientation" title="Orientation">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-12 sm:grid-cols-2">
              <RadioGroup label="Billing period" helperText="You can change this later." defaultValue="monthly">
                <RadioButton value="monthly" label="Monthly" />
                <RadioButton value="yearly" label="Yearly" description="Two months free." />
                <RadioButton value="custom" label="Custom" />
              </RadioGroup>
              <RadioGroup label="Team size" orientation="horizontal" error="Choose a team size to continue.">
                <RadioButton value="1" label="Just me" />
                <RadioButton value="10" label="2–10" />
                <RadioButton value="50" label="11–50" />
              </RadioGroup>
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Text Area ──────────────────────────────────────────────────────── */}
      <ComponentSection
        id="text-area"
        eyebrow="Form / 07"
        title="Text Area"
        description="Multi-line text with the same label, helper text and error as Input. Size it with rows; people can drag it taller."
      >
        <SubBlock id="text-area-states" title="States and sizes">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-9 sm:grid-cols-2">
              <TextArea label="Message" placeholder="Tell us what happened" helperText="Up to 500 characters." />
              <TextArea label="Note" optional defaultValue="Delivered to the side door." size="small" />
              <TextArea label="Description" error="Describe the problem so we can reproduce it." />
              <TextArea label="Disabled" disabled defaultValue="Read-only note" size="large" />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Checkbox Group ─────────────────────────────────────────────────── */}
      <ComponentSection
        id="checkbox-group"
        eyebrow="Form / 08"
        title="Checkbox Group"
        description="A labelled list of checkboxes where people pick any number. Renders a fieldset with a legend; use Multi Select for long lists."
      >
        <SubBlock id="checkbox-group-orientation" title="Orientation">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-12 sm:grid-cols-2">
              <CheckboxGroup label="Notify me by" helperText="Pick all that apply.">
                <Checkbox label="Email" defaultChecked />
                <Checkbox label="SMS" />
                <Checkbox label="Push notification" />
              </CheckboxGroup>
              <CheckboxGroup label="Channels" orientation="horizontal" error="Choose at least one channel.">
                <Checkbox label="Web" />
                <Checkbox label="iOS" />
                <Checkbox label="Android" />
              </CheckboxGroup>
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Segmented Control ──────────────────────────────────────────────── */}
      <ComponentSection
        id="segmented-control"
        eyebrow="Form / 09"
        title="Segmented Control"
        description="2–5 options that switch the view or mode of the same content right away. Use Tabs for sections and Radio Group in forms."
      >
        <SubBlock id="segmented-control-sizes" title="Sizes, full width and icons">
          <PreviewFrame align="start">
            <div className="flex w-full flex-col items-start gap-gap-9">
              <SegmentedControl aria-label="Period, small" size="small" defaultValue="week">
                <SegmentedControlItem value="day">Day</SegmentedControlItem>
                <SegmentedControlItem value="week">Week</SegmentedControlItem>
                <SegmentedControlItem value="month">Month</SegmentedControlItem>
              </SegmentedControl>
              <SegmentedControl aria-label="Period" defaultValue="week">
                <SegmentedControlItem value="day">Day</SegmentedControlItem>
                <SegmentedControlItem value="week">Week</SegmentedControlItem>
                <SegmentedControlItem value="month">Month</SegmentedControlItem>
                <SegmentedControlItem value="year" disabled>Year</SegmentedControlItem>
              </SegmentedControl>
              <SegmentedControl aria-label="Period, large" size="large" variant="full-width" defaultValue="month" className="w-sm max-w-full">
                <SegmentedControlItem value="day">Day</SegmentedControlItem>
                <SegmentedControlItem value="week">Week</SegmentedControlItem>
                <SegmentedControlItem value="month">Month</SegmentedControlItem>
              </SegmentedControl>
              <SegmentedControl aria-label="Layout" defaultValue="list">
                <SegmentedControlItem value="list" icon={<List />} aria-label="List view" />
                <SegmentedControlItem value="grid" icon={<LayoutGrid />} aria-label="Grid view" />
              </SegmentedControl>
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Slider ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="slider"
        eyebrow="Form / 10"
        title="Slider"
        description="Picks a value or a range by dragging. Arrow keys step; add inputs when people need an exact value."
      >
        <SubBlock id="slider-labels" title="Labels, range and inputs">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-12 sm:grid-cols-2">
              <Slider label="Volume" defaultValue={[40]} />
              <Slider label="Price" defaultValue={[20, 80]} minLabel="$0" maxLabel="$100" labelPosition="bottom" />
              <Slider label="Budget" defaultValue={[25, 75]} labelPosition="inputs" />
              <Slider label="Disabled" defaultValue={[60]} disabled />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Search ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="search"
        eyebrow="Form / 11"
        title="Search"
        description="Input with a search icon, a clear button and an optional shortcut hint, in a search landmark. Say what's searchable in the label."
      >
        <SubBlock id="search-states" title="States and styles">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-9 sm:grid-cols-2">
              <SearchField label="Search projects" shortcut="⌘K" />
              <SearchField label="Search members" defaultValue="Ada" />
              <SearchField label="Filter rows" appearance="ghost" size="small" />
              <SearchField label="Search invoices" hideLabel={false} size="large" disabled />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Alert ──────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="alert"
        eyebrow="Feedback / 01"
        title="Alert"
        description="Figma Inline Alert. A message next to the content it's about; the text says the status, colour only reinforces it."
      >
        <SubBlock id="alert-statuses" title="Statuses">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-7">
              <Alert status="info" title="Your trial ends in 3 days" description="Add a payment method to keep your projects." actionLabel="Add payment" dismissible />
              <Alert status="success" title="Invoice sent" description="We emailed the invoice to the client." />
              <Alert status="warning" title="Storage almost full" description="You've used 92% of your storage." />
              <Alert status="error" title="Payment failed" description="Check your card details and try again." actionLabel="Update card" />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── System Alert ───────────────────────────────────────────────────── */}
      <ComponentSection
        id="system-alert"
        eyebrow="Feedback / 02"
        title="System Alert"
        description="Figma System Alert: a full-width banner about the whole app or account, above the page header. Use Alert for messages about one part of the page."
      >
        <SubBlock id="system-alert-statuses" title="Statuses, quiet and strong">
          <div className="flex flex-col gap-gap-5 overflow-hidden rounded-container-md">
            {(["high", "low"] as const).flatMap((emphasis) =>
              (["danger", "warning", "success", "info", "neutral"] as SystemAlertStatus[]).map((status) => (
                <SystemAlert
                  key={emphasis + status}
                  status={status}
                  emphasis={emphasis}
                  message={status === "danger" ? "Payment failed. Update your card to keep your projects." : status === "warning" ? "Your trial ends in 3 days." : status === "success" ? "Your workspace is back online." : status === "info" ? "Maintenance on Sunday 02:00–04:00 UTC." : "You're viewing a shared workspace."}
                  actionLabel={status === "danger" ? "Update card" : "Learn more"}
                  dismissible={status !== "danger"}
                />
              ))
            )}
          </div>
        </SubBlock>
      </ComponentSection>

      {/* ─── Toast ──────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="toast"
        eyebrow="Feedback / 03"
        title="Toast"
        description="Figma Toast: a short message after an action, with one action at most. Wrap the app in ToastProvider and call useToast().show()."
      >
        <SubBlock id="toast-variants" title="Emphasis and status">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-7">
              <Toast status="positive" title="Changes saved" actionLabel="Undo" />
              <Toast status="neutral" title="Message archived" />
              <Toast status="error" title="Couldn't upload report.pdf" actionLabel="Retry" />
              <Toast emphasis="low" status="info" title="New version available" description="Reload to get the latest changes." actionLabel="Reload" />
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="toast-live" title="Live">
          <PreviewFrame>
            <ToastProvider>
              <ToastDemo />
            </ToastProvider>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Progress Bar ──────────────────────────────────────────────────── */}
      <ComponentSection
        id="progress-bar"
        eyebrow="Feedback / 04"
        title="Progress Bar"
        description="Figma Progress Bar: Type (line · circle) × Progress, plus Success and Error end states. The value is always shown as text too."
      >
        <SubBlock id="progress-bar-line" title="Line">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-11">
              <ProgressBar label="Uploading report.pdf" value={60} description="2 of 5 files" />
              <ProgressBar label="Uploading report.pdf" status="success" description="All 5 files uploaded" />
              <ProgressBar label="Uploading report.pdf" value={50} status="danger" description="Upload stopped. Check your connection, then try again." />
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="progress-bar-circle" title="Circle">
          <PreviewFrame>
            <ProgressBar type="circle" label="Profile setup" value={30} />
            <ProgressBar type="circle" label="Profile setup" value={80} />
            <ProgressBar type="circle" label="Profile setup" status="success" />
            <ProgressBar type="circle" label="Profile setup" status="danger" />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Tabs ───────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="tabs"
        eyebrow="Navigation / 01"
        title="Tabs"
        description="Figma Tabs: Regular (neutral underline) or Pill, two sizes, optional full width. Arrow keys move between tabs."
      >
        <SubBlock id="tabs-variants" title="Regular and Pill">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-14">
              {(["regular", "pill"] as const).map((variant) => (
                <Tabs key={variant} variant={variant} defaultValue="overview">
                  <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="activity">Activity</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                    <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="type-body-medium text-secondary">Overview panel</TabsContent>
                  <TabsContent value="activity" className="type-body-medium text-secondary">Activity panel</TabsContent>
                  <TabsContent value="settings" className="type-body-medium text-secondary">Settings panel</TabsContent>
                </Tabs>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Breadcrumbs ────────────────────────────────────────────────────── */}
      <ComponentSection
        id="breadcrumbs"
        eyebrow="Navigation / 02"
        title="Breadcrumbs"
        description="Figma Breadcrumbs and Breadcrumb Item: the trail from the top level to the current page. The last item is the current page (not a link); long trails collapse the middle into a … button."
      >
        <SubBlock id="breadcrumbs-separators" title="Separator">
          <PreviewFrame align="start">
            <div className="grid gap-gap-7">
              {(["arrow", "slash"] as const).map((separator) => (
                <Breadcrumbs key={separator} separator={separator}>
                  <BreadcrumbItem href="#breadcrumbs" icon={<Folder />}>Projects</BreadcrumbItem>
                  <BreadcrumbItem href="#breadcrumbs">Website redesign</BreadcrumbItem>
                  <BreadcrumbItem href="#breadcrumbs">Assets</BreadcrumbItem>
                  <BreadcrumbItem>Logo files</BreadcrumbItem>
                </Breadcrumbs>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="breadcrumbs-collapsed" title="Long trail">
          <PreviewFrame align="start">
            <Breadcrumbs>
              {["Workspace", "Projects", "Website redesign", "Assets", "Brand", "Logo files"].map((label, i, all) => (
                <BreadcrumbItem key={label} href={i < all.length - 1 ? "#breadcrumbs" : undefined} icon={i === 0 ? <Home /> : undefined}>
                  {label}
                </BreadcrumbItem>
              ))}
            </Breadcrumbs>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Pagination ─────────────────────────────────────────────────────── */}
      <ComponentSection
        id="pagination"
        eyebrow="Navigation / 03"
        title="Pagination"
        description="Figma Pagination: Less numbers (5 slots), More numbers (9 slots) or Overflow (a page picker), with an optional Rows per page control. Page buttons are named “Page 3”; the current one has aria-current."
      >
        <SubBlock id="pagination-types" title="Type">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-9">
              <PaginationDemo type="less-numbers" pageCount={5} />
              <PaginationDemo type="more-numbers" pageCount={99} />
              <PaginationDemo type="overflow" pageCount={45} />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Progress Stepper ───────────────────────────────────────────────── */}
      <ComponentSection
        id="progress-stepper"
        eyebrow="Navigation / 04"
        title="Progress Stepper"
        description="Figma Progress Stepper: the steps of a flow as an ordered list. The current step has aria-current=“step”; each step says its state in text. Completed steps can link back."
      >
        <SubBlock id="progress-stepper-horizontal" title="Horizontal">
          <PreviewFrame align="start">
            <ProgressStepper className="max-w-full">
              <ProgressStep type="completed" label="Account" href="#progress-stepper" />
              <ProgressStep type="active" label="Plan" />
              <ProgressStep label="Billing" />
              <ProgressStep label="Team" />
              <ProgressStep label="Review" />
            </ProgressStepper>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="progress-stepper-vertical" title="Vertical, with a step to fix">
          <PreviewFrame align="start">
            <ProgressStepper position="vertical" className="w-full max-w-sm">
              <ProgressStep type="completed" label="Account" description="ada@example.com" href="#progress-stepper" />
              <ProgressStep type="danger" label="Billing" description="Add a payment method to continue" href="#progress-stepper" />
              <ProgressStep type="active" label="Team" />
              <ProgressStep label="Review" disabled />
            </ProgressStepper>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Accordion ──────────────────────────────────────────────────────── */}
      <ComponentSection
        id="accordion"
        eyebrow="Navigation / 05"
        title="Accordion"
        description="Figma Accordion and Accordion Group: headings that expand a section. Each heading is a button with aria-expanded; Enter and Space toggle, arrow keys move between headings."
      >
        {[true, false].map((contained) => (
          <SubBlock key={String(contained)} id={contained ? "accordion-contained" : "accordion-dividers"} title={contained ? "Contained" : "Dividers"}>
            <PreviewFrame align="start">
              <AccordionGroup contained={contained} className="w-full max-w-md" defaultValue={contained ? ["breathe"] : []}>
                <Accordion value="breathe" title="Quick way to de-stress in 2 minutes?" icon={<BarChart3 />}>
                  Breathe in for 4 seconds, hold for 4, breathe out for 4, hold for 4. Do it 4 times.
                  <Button variant="secondary" size="small">Start a timer</Button>
                </Accordion>
                <Accordion value="plan" title="Can I change my plan later?" icon={<BarChart3 />}>
                  Yes. Plan changes apply from your next billing date.
                </Accordion>
                <Accordion value="advanced" title="Advanced settings" icon={<BarChart3 />} disabled>
                  Not available on your plan.
                </Accordion>
              </AccordionGroup>
            </PreviewFrame>
          </SubBlock>
        ))}
      </ComponentSection>

      {/* ─── Sidebar ────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="sidebar"
        eyebrow="Navigation / 06"
        title="Sidebar"
        description="Figma Sidebar and Sidebar Item: the app's main navigation down the left. 260px wide, collapses to a 52px rail whose labels show in tooltips. Below 768px it starts as the rail and opens over the page; Escape or a click outside closes it."
      >
        {[
          { id: "sidebar-template-1", title: "Template 1 — switcher, group, onboarding card", expanded: true },
          { id: "sidebar-collapsed", title: "Collapsed rail", expanded: false },
        ].map((ex) => (
          <SubBlock key={ex.id} id={ex.id} title={ex.title}>
            <PreviewFrame align="start" className="[&>div]:p-0">
              <div className="flex w-full" style={{ height: 560 }}>
                <Sidebar defaultExpanded={ex.expanded}>
                  <SidebarHeader logo={<SampleLogo />} title="Canter" />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <SidebarSwitcher title="Widelab" description="31 seats" aria-label="Switch workspace, Widelab" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                      <DropdownMenuItem>Widelab</DropdownMenuItem>
                      <DropdownMenuItem>Canter</DropdownMenuItem>
                      <DropdownMenuItem icon={<Plus />}>Create workspace</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <SidebarContent>
                    <div className="flex flex-col gap-gap-2">
                      <SidebarItem label="Dashboard" icon={<LayoutGrid />} href="#sidebar" active />
                      <SidebarItem label="Balances" icon={<CreditCard />} href="#sidebar" />
                      <SidebarItem label="Transactions" icon={<ArrowLeftRight />} href="#sidebar" />
                      <SidebarItem label="Customers" icon={<User />} href="#sidebar" />
                      <SidebarItem label="Products" icon={<Box />} href="#sidebar" />
                    </div>
                    <SidebarGroup label="Products">
                      <SidebarItem label="Payments" icon={<CheckCircle2 />} href="#sidebar" />
                      <SidebarItem label="Billing" icon={<Copy />} href="#sidebar" />
                      <SidebarItem label="Reporting" icon={<BarChart3 />} href="#sidebar" />
                    </SidebarGroup>
                  </SidebarContent>
                  <SidebarFooter>
                    <OnboardingCard />
                    <SampleAccount />
                  </SidebarFooter>
                </Sidebar>
                <div className="flex-1 p-gap-12 type-body-medium text-secondary">Page content</div>
              </div>
            </PreviewFrame>
          </SubBlock>
        ))}
        <SubBlock id="sidebar-template-3" title="With search, shortcuts and projects">
          <PreviewFrame align="start" className="[&>div]:p-0">
            <div className="flex w-full" style={{ height: 640 }}>
              <Sidebar>
                <SidebarHeader logo={<SampleLogo />} title="Canter" description="Team Plan" />
                <SidebarSearch label="Search" />
                <SidebarContent>
                  <div className="flex flex-col gap-gap-2">
                    <SidebarItem label="Inbox" icon={<Mail />} href="#sidebar" shortcut="⌘1" />
                    <SidebarItem label="Activity" icon={<Bell />} href="#sidebar" shortcut="⌘2" />
                    <SidebarItem label="Schedule" icon={<Calendar />} href="#sidebar" shortcut="⌘3" />
                  </div>
                  <SidebarSeparator />
                  <SidebarGroup label="Shared" action={<IconButton size="xsmall" icon={<Plus />} aria-label="Share a page" />}>
                    <SidebarItem label="Boosts" icon={<Layers />} href="#sidebar" />
                    <SidebarItem label="Documents" icon={<FileText />} href="#sidebar" active />
                  </SidebarGroup>
                  <SidebarGroup label="Projects" collapsible>
                    <SidebarItem label="Design" icon={<ProjectTile className="bg-category-blue-subtle" />} href="#sidebar" />
                    <SidebarItem label="Development Handoff" icon={<ProjectTile className="bg-category-purple-subtle" />} href="#sidebar" />
                    <SidebarItem label="Feedback & Iteration" icon={<ProjectTile className="bg-category-teal-subtle" />} href="#sidebar" />
                    <SidebarItem label="Add new project" icon={<Plus />} href="#sidebar" />
                  </SidebarGroup>
                </SidebarContent>
                <SidebarFooter divider>
                  <SidebarItem label="Settings" icon={<Settings />} href="#sidebar" />
                  <SidebarItem label="Help" icon={<Sparkles />} href="#sidebar" />
                  <SampleAccount />
                </SidebarFooter>
              </Sidebar>
              <div className="flex-1 p-gap-12 type-body-medium text-secondary">Page content</div>
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="sidebar-account" title="Account row, with and without the email">
          <PreviewFrame align="start" className="[&>div]:p-0">
            <div className="flex w-full flex-wrap gap-gap-12 p-gap-12">
              {[true, false].map((showEmail) => (
                <div key={String(showEmail)} className="flex flex-col gap-gap-5">
                  <span className="type-caption-medium text-secondary">{showEmail ? "Default: name and email" : "showEmail={false}: name only"}</span>
                  <div className="flex overflow-hidden rounded-container-md border border-default" style={{ height: 168 }}>
                    <Sidebar divider={false}>
                      <SidebarContent>
                        <SidebarItem label="Settings" icon={<Settings />} href="#sidebar" />
                        <SidebarItem label="Help" icon={<Sparkles />} href="#sidebar" />
                      </SidebarContent>
                      <SidebarFooter divider>
                        <SampleAccount showEmail={showEmail} />
                      </SidebarFooter>
                    </Sidebar>
                  </div>
                </div>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Navigation Bar ─────────────────────────────────────────────────── */}
      <ComponentSection
        id="navigation-bar"
        eyebrow="Navigation / 07"
        title="Navigation Bar"
        description="Figma Navigation Bar: the 64px bar across the top. Start holds the menu button, logo and links (or Breadcrumbs); End holds search, a segmented control and icon buttons. Links that don't fit scroll inside their strip with faded edges; below 768px they hide. Press Tab inside the frame to see the Skip to content link."
      >
        {(["links", "breadcrumbs"] as const).map((type) => (
          <SubBlock key={type} id={`navigation-bar-${type}`} title={type === "links" ? "With links" : "With breadcrumbs"}>
            <PreviewFrame align="start" className="[&>div]:p-0">
              <div className="w-full">
                <NavigationBar skipToContentId="navigation-bar">
                  <NavigationBarStart>
                    <div className="flex items-center gap-gap-5">
                      {/* In an app this button opens the Sidebar (see the Tidewater shell); here it lists the links that hide below 768px. */}
                      <DropdownMenu>
                        <Tooltip content="Menu">
                          <DropdownMenuTrigger asChild>
                            <IconButton size="small" icon={<Menu />} aria-label="Open menu" />
                          </DropdownMenuTrigger>
                        </Tooltip>
                        <DropdownMenuContent align="start">
                          <DropdownMenuItem icon={<Home />}>Dashboard</DropdownMenuItem>
                          <DropdownMenuItem icon={<BarChart3 />}>Analytics</DropdownMenuItem>
                          <DropdownMenuItem icon={<Box />}>Products</DropdownMenuItem>
                          <DropdownMenuItem icon={<CheckCircle2 />}>Tasks</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <SampleLogo tone="neutral" />
                    </div>
                    {type === "links" ? (
                      <NavigationBarLinks>
                        <NavigationBarLink href="#navigation-bar" icon={<Home />} active>Dashboard</NavigationBarLink>
                        <NavigationBarLink href="#navigation-bar" icon={<BarChart3 />}>Analytics</NavigationBarLink>
                        <NavigationBarLink href="#navigation-bar" icon={<Box />}>Products</NavigationBarLink>
                        <NavigationBarLink href="#navigation-bar" icon={<CheckCircle2 />}>Tasks</NavigationBarLink>
                      </NavigationBarLinks>
                    ) : (
                      <Breadcrumbs className="hidden sm:flex">
                        <BreadcrumbItem href="#navigation-bar" icon={<BarChart3 />}>Analytics</BreadcrumbItem>
                        <BreadcrumbItem href="#navigation-bar">Report</BreadcrumbItem>
                        <BreadcrumbItem>Adam Smith January</BreadcrumbItem>
                      </Breadcrumbs>
                    )}
                  </NavigationBarStart>
                  <NavigationBarEnd>
                    <SearchField size="small" label="Search" placeholder="Search" wrapperClassName="hidden w-size-28 sm:flex" />
                    <SegmentedControl aria-label="Theme" size="small" defaultValue="light" className="hidden sm:flex">
                      <SegmentedControlItem value="light" icon={<Sun />} aria-label="Light" />
                      <SegmentedControlItem value="dark" icon={<Moon />} aria-label="Dark" />
                    </SegmentedControl>
                    <div className="flex items-center gap-gap-3">
                      <Tooltip content="Settings"><IconButton size="small" icon={<Settings />} aria-label="Settings" className="hidden sm:inline-flex" /></Tooltip>
                      <Tooltip content="Inbox"><IconButton size="small" icon={<Mail />} aria-label="Inbox" /></Tooltip>
                      <Tooltip content="Notifications"><IconButton size="small" icon={<Bell />} aria-label="Notifications, 3 unread" /></Tooltip>
                    </div>
                  </NavigationBarEnd>
                </NavigationBar>
                <div className="p-gap-12 type-body-medium text-secondary" style={{ minHeight: 160 }}>Page content</div>
              </div>
            </PreviewFrame>
          </SubBlock>
        ))}
      </ComponentSection>

      {/* ─── Modal ──────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="modal"
        eyebrow="Overlays / 01"
        title="Modal"
        description="Figma Modal with Header and Footer, on Radix Dialog: focus is trapped inside, Escape closes, focus returns to the trigger."
      >
        <SubBlock id="modal-examples" title="Form and confirmation">
          <PreviewFrame>
            <Modal>
              <ModalTrigger asChild><Button>Edit project</Button></ModalTrigger>
              <ModalContent>
                <ModalHeader title="Edit project" description="Changes are visible to everyone on the team." />
                <ModalBody className="grid gap-gap-11">
                  <Input label="Project name" defaultValue="Canter 2.0" />
                  <Input label="Description" optional />
                </ModalBody>
                <ModalFooter>
                  <ModalClose asChild><Button variant="secondary" appearance="border">Cancel</Button></ModalClose>
                  <Button>Save changes</Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
            <Modal>
              <ModalTrigger asChild><Button variant="danger" appearance="border">Delete project</Button></ModalTrigger>
              <ModalContent size="small" role="alertdialog">
                <ModalHeader title="Delete project?" description="This deletes 24 files and can't be undone." closeButton={false} />
                <ModalFooter>
                  <ModalClose asChild><Button variant="secondary" appearance="border">Cancel</Button></ModalClose>
                  <Button variant="danger">Delete project</Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Tooltip ────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="tooltip"
        eyebrow="Overlays / 02"
        title="Tooltip"
        description="Figma Tooltip: Default (dark) or Inverse (light), with optional description. Shows on hover and keyboard focus."
      >
        <SubBlock id="tooltip-variants" title="Dark and light (point at a button, or tab to it)">
          <PreviewFrame>
            <Tooltip content="Edit"><IconButton appearance="border" icon={<Pencil />} aria-label="Edit" /></Tooltip>
            <Tooltip content="Edit" description="Rename or change the cover"><IconButton appearance="border" icon={<Pencil />} aria-label="Edit with description" /></Tooltip>
            <Tooltip content="Close" variant="inverse" side="bottom"><IconButton appearance="border" icon={<X />} aria-label="Close" /></Tooltip>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Dropdown Menu ──────────────────────────────────────────────────── */}
      <ComponentSection
        id="dropdown-menu"
        eyebrow="Overlays / 03"
        title="Dropdown Menu"
        description="Figma Dropdown Menu and Menu Item: actions (destructive last) or options behind a button. Arrow keys move, Enter activates, Escape closes and returns focus to the trigger."
      >
        <SubBlock id="dropdown-menu-actions" title="Row actions">
          <PreviewFrame>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <IconButton appearance="border" icon={<MoreHorizontal />} aria-label="More actions for order 1042" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem icon={<RotateCcw />}>Reorder</DropdownMenuItem>
                <DropdownMenuItem icon={<Download />} shortcut="⌘D">Download invoice</DropdownMenuItem>
                <DropdownMenuItem icon={<Copy />} description="Copies the order number">Copy order ID</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="danger" icon={<Trash2 />}>Cancel order</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="dropdown-menu-options" title="Options">
          <PreviewFrame>
            <MenuOptionsDemo />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Side Panel ─────────────────────────────────────────────────────── */}
      <ComponentSection
        id="side-panel"
        eyebrow="Overlays / 04"
        title="Side Panel"
        description="Figma Side Panel, on Radix Dialog: a drawer on the right for details or side editing. Focus is trapped inside, Escape closes, focus returns to the trigger."
      >
        <SubBlock id="side-panel-types" title="Details and Form types">
          <PreviewFrame>
            <SidePanel>
              <SidePanelTrigger asChild><Button variant="secondary" appearance="border">View member</Button></SidePanelTrigger>
              <SidePanelContent>
                <SidePanelHeader
                  title="Adam Smith"
                  description="adam.smith@example.com"
                  avatar={<Avatar name="Adam Smith" size="xlarge" alt="" />}
                >
                  <div className="flex flex-wrap gap-gap-5">
                    <Button size="small" variant="secondary" appearance="border">Message</Button>
                    <Button size="small" variant="secondary" appearance="border">Email</Button>
                  </div>
                </SidePanelHeader>
                <SidePanelBody type="details">
                  <Card>
                    <CardContent className="grid grid-cols-2 gap-gap-9">
                      {[["First name", "Adam"], ["Last name", "Smith"], ["Job title", "UI Designer"], ["Country", "Poland"]].map(([k, v]) => (
                        <div key={k} className="flex flex-col gap-gap-3">
                          <Typography variant="label-small" tone="subtle">{k}</Typography>
                          <Typography variant="label-strong-small" tone="strong">{v}</Typography>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </SidePanelBody>
              </SidePanelContent>
            </SidePanel>
            <SidePanel>
              <SidePanelTrigger asChild><Button>Add employee</Button></SidePanelTrigger>
              <SidePanelContent size="medium">
                <SidePanelHeader title="Add employee" description="Step 1 of 4" />
                <SidePanelBody type="form" className="gap-gap-11">
                  <Input label="First name" />
                  <Input label="Last name" />
                  <Input label="Work email" />
                </SidePanelBody>
                <SidePanelFooter>
                  <Button>Save</Button>
                  <SidePanelClose asChild><Button variant="secondary" appearance="border">Cancel</Button></SidePanelClose>
                </SidePanelFooter>
              </SidePanelContent>
            </SidePanel>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Pop-up ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="popup"
        eyebrow="Overlays / 05"
        title="Pop-up"
        description="Figma Pop-up, on Radix Popover: a small non-modal panel anchored to its trigger. Focus moves in on open, Escape or a click outside closes it, focus returns to the trigger."
      >
        <SubBlock id="popup-types" title="Action and Information types">
          <PreviewFrame>
            <Popup>
              <PopupTrigger asChild><Button>New shift</Button></PopupTrigger>
              <PopupContent>
                <PopupHeader title="New shift" />
                <PopupBody>
                  <Input label="Shift name" placeholder="e.g. Afternoon shift" />
                  <Input label="Date" placeholder="DD/MM/YYYY" />
                </PopupBody>
                <PopupFooter start={<Switch label="Repeat weekly" />}>
                  <PopupClose asChild><Button size="small" variant="secondary" appearance="border">Cancel</Button></PopupClose>
                  <Button size="small">Create shift</Button>
                </PopupFooter>
              </PopupContent>
            </Popup>
            <Popup>
              <PopupTrigger asChild><Button variant="secondary" appearance="border">Cookie settings</Button></PopupTrigger>
              <PopupContent type="information">
                <PopupHeader title="Accept cookies" />
                <PopupBody>We use cookies to remember your settings and to measure how the app is used.</PopupBody>
                <PopupFooter>
                  <PopupClose asChild><Button size="small" variant="secondary" appearance="border">Only necessary</Button></PopupClose>
                  <PopupClose asChild><Button size="small">Accept all</Button></PopupClose>
                </PopupFooter>
              </PopupContent>
            </Popup>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Status Modal ───────────────────────────────────────────────────── */}
      <ComponentSection
        id="status-modal"
        eyebrow="Overlays / 06"
        title="Status Modal"
        description="Figma Status Modal, built on Modal: one result or confirmation with a status icon. A danger confirmation is an alertdialog."
      >
        <SubBlock id="status-modal-orientation" title="Vertical and horizontal">
          <PreviewFrame>
            <StatusModal>
              <StatusModalTrigger asChild><Button variant="danger" appearance="border">Delete project</Button></StatusModalTrigger>
              <StatusModalContent
                type="danger"
                title="Delete this project?"
                description="This can't be undone. The project and its 24 files are deleted for everyone."
                actions={
                  <>
                    <StatusModalClose asChild><Button size="small" variant="secondary" appearance="border">Cancel</Button></StatusModalClose>
                    <Button size="small" variant="danger">Delete project</Button>
                  </>
                }
              />
            </StatusModal>
            <StatusModal>
              <StatusModalTrigger asChild><Button variant="secondary" appearance="border">Finish payment</Button></StatusModalTrigger>
              <StatusModalContent
                type="success"
                orientation="horizontal"
                title="Payment received"
                description="We emailed the receipt to the billing contact."
                footerStart={<Button size="small" variant="secondary" appearance="ghost">Contact support</Button>}
                actions={<StatusModalClose asChild><Button size="small">Done</Button></StatusModalClose>}
              />
            </StatusModal>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Notifications ──────────────────────────────────────────────────── */}
      <ComponentSection
        id="notifications"
        eyebrow="Overlays / 07"
        title="Notifications"
        description="Figma Notifications: an activity panel opened from a bell button, composed from Popover, Avatar, Tabs and Button. The bell's name carries the unread count; unread rows say so in text as well as colour."
      >
        <SubBlock id="notifications-panel" title="Panel with tabs, groups and unread rows">
          <PreviewFrame>
            <Notifications>
              <NotificationsTrigger asChild>
                <IconButton appearance="border" icon={<Bell />} aria-label="Notifications, 1 unread" />
              </NotificationsTrigger>
              <NotificationsContent>
                <Tabs size="small" defaultValue="all" className="min-h-0 gap-gap-0">
                  <NotificationsHeader action={<Button size="small" variant="secondary" appearance="ghost">Mark all as read</Button>} />
                  <NotificationsToolbar>
                    <TabsList divider={false}>
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="unread">Unread</TabsTrigger>
                    </TabsList>
                    <IconButton size="small" icon={<Settings />} aria-label="Notification settings" />
                  </NotificationsToolbar>
                  <TabsContent value="all" className="min-h-0 overflow-y-auto">
                    <NotificationList>
                      <NotificationItem unread href="#notifications" avatar={<Avatar size="small" name="Canter" alt="" />} title={<><strong>Canter</strong> launched a new feature in Projects</>} time="Just now" />
                      <NotificationItem href="#notifications" avatar={<Avatar size="small" name="Darya Lee" alt="" />} title={<><strong>Darya Lee</strong> sent a message</>} time="13 min ago" content="Hi all, sharing the diagram we talked about yesterday." />
                      <NotificationGroupLabel>March</NotificationGroupLabel>
                      <NotificationItem
                        href="#notifications"
                        avatar={<Avatar size="small" name="Ralph Ito" alt="" />}
                        title={<><strong>Ralph Ito</strong> asked to swap the Friday shift</>}
                        time="Mar 4"
                        actions={<><Button size="xsmall">Accept</Button><Button size="xsmall" variant="secondary" appearance="border">Decline</Button></>}
                      />
                    </NotificationList>
                  </TabsContent>
                  <TabsContent value="unread" className="min-h-0 overflow-y-auto">
                    <NotificationList>
                      <NotificationItem unread href="#notifications" avatar={<Avatar size="small" name="Canter" alt="" />} title={<><strong>Canter</strong> launched a new feature in Projects</>} time="Just now" />
                    </NotificationList>
                  </TabsContent>
                  <NotificationsFooter><Button size="small" variant="secondary" appearance="ghost">Show more</Button></NotificationsFooter>
                </Tabs>
              </NotificationsContent>
            </Notifications>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Avatar ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="avatar"
        eyebrow="Data display / 01"
        title="Avatar"
        description="Figma Avatar: Variant (image · initials · icon) × Type (rounded for people, square for organisations) × Size × Selected × Status. Leave variant unset: photo, then initials, then icon."
      >
        <SubBlock id="avatar-variants" title="Variants and type">
          <PreviewFrame>
            <Avatar src="/avatars/sample-person.svg" name="Ada Lovelace" />
            <Avatar name="Ada Lovelace" />
            <Avatar alt="Unknown member" />
            <Avatar type="square" src="/avatars/sample-team.svg" name="Northwind" />
            <Avatar type="square" name="Northwind Traders" />
            <Avatar type="square" alt="Workspace" />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="avatar-sizes" title="Sizes, status and selected">
          <PreviewFrame>
            {(["xsmall", "small", "medium", "large", "xlarge", "xxlarge"] as const).map((size) => (
              <Avatar key={size} size={size} name="Grace Hopper" status />
            ))}
            <Avatar size="large" src="/avatars/sample-person.svg" name="Ada Lovelace" selected />
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Badge ──────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="badge"
        eyebrow="Data display / 02"
        title="Badge"
        description="Figma Status Badge: Status × Emphasis (low · high) × Shape × Size. For categories, use Tag."
      >
        <SubBlock id="badge-variants" title="Statuses, quiet and strong">
          <PreviewFrame align="start">
            <div className="grid gap-gap-7">
              {(["low", "high"] as const).map((emphasis) => (
                <div key={emphasis} className="flex flex-wrap gap-gap-5">
                  {badgeStatuses.map((status) => (
                    <Badge key={status} status={status} emphasis={emphasis}>{cap(status)}</Badge>
                  ))}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="badge-sizes" title="Sizes and shape">
          <PreviewFrame>
            <Badge size="small" status="info">Small</Badge>
            <Badge size="medium" status="info">Medium</Badge>
            <Badge size="large" status="info">Large</Badge>
            <Badge size="medium" status="info" shape="square">Square</Badge>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Tag ────────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="tag"
        eyebrow="Data display / 03"
        title="Tag"
        description="Figma Tag: 13 category colours × Emphasis (filled · border) × Size × Rounded. Colours mean categories, never status."
      >
        <SubBlock id="tag-types" title="Colours">
          <PreviewFrame align="start">
            <div className="grid gap-gap-7">
              {(["filled", "border"] as const).map((emphasis) => (
                <div key={emphasis} className="flex flex-wrap gap-gap-5">
                  {tagColors.map((color) => (
                    <Tag key={color} color={color} emphasis={emphasis}>{cap(color)}</Tag>
                  ))}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="tag-sizes" title="Sizes">
          <PreviewFrame>
            <Tag size="small">Small</Tag>
            <Tag size="medium">Medium</Tag>
            <Tag size="large">Large</Tag>
            <Tag size="medium" rounded>Rounded</Tag>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="tag-dark" title="Dark mode">
          <PreviewFrame dark align="start">
            <div className="flex flex-wrap gap-gap-5">
              {tagColors.map((color) => (
                <Tag key={color} color={color}>{cap(color)}</Tag>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Typography ─────────────────────────────────────────────────────── */}
      <ComponentSection
        id="typography"
        eyebrow="Data display / 04"
        title="Typography"
        description="The Figma text styles, generated from the Typography variables. variant = style name in kebab case."
      >
        <SubBlock id="type-scale" title="Text styles">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-7">
              {typeSamples.map((v) => (
                <div key={v} className="grid grid-cols-[180px_1fr] items-baseline gap-gap-9">
                  <Typography variant="caption-medium" tone="subtle">{v}</Typography>
                  <Typography variant={v}>Design systems at scale</Typography>
                </div>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Table ──────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="table"
        eyebrow="Data display / 05"
        title="Table"
        description="Figma Column + Table Cell as real table markup: sortable headers, selectable rows, names that open a record, and amounts on the right."
      >
        <SubBlock id="table-default" title="Medium">
          <PreviewFrame align="start">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead numeric sort="descending">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell description="adam@example.com">Adam Smith</TableCell>
                  <TableCell><Badge status="positive" size="small">Paid</Badge></TableCell>
                  <TableCell numeric>$4,320.10</TableCell>
                </TableRow>
                <TableRow selected>
                  <TableCell description="bola@example.com">Bola Ade</TableCell>
                  <TableCell><Badge status="notice" size="small">Pending</Badge></TableCell>
                  <TableCell numeric>$990.59</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell description="chen@example.com">Chen Li</TableCell>
                  <TableCell><Badge status="negative" size="small">Overdue</Badge></TableCell>
                  <TableCell numeric>$120.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="table-names-numbers" title="Names that open a record">
          <PreviewFrame align="start">
            <Table className="table-fixed" aria-label="Open deals">
              <TableHeader>
                <TableRow>
                  <TableHead>Deal</TableHead>
                  <TableHead numeric align="start">Contacts</TableHead>
                  <TableHead numeric>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell description="Kestrel Analytics"><TableLink>Annual plan renewal</TableLink></TableCell>
                  <TableCell numeric align="start">12</TableCell>
                  <TableCell numeric>£42,000</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell description="Juniper Labs"><TableLink>Design team seats</TableLink></TableCell>
                  <TableCell numeric align="start">{null}</TableCell>
                  <TableCell numeric>£8,900</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="table-long-text" title="Long text stays on one line">
          <PreviewFrame align="start">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Invoice file</TableHead>
                  <TableHead>Note (wraps)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell description="accounts-payable.procurement.department@harbourandcompanyholdings.co.uk">Harbour &amp; Company Holdings Limited, London and South East regional office</TableCell>
                  <TableCell truncate="middle">invoice-2026-12-0042-harbour-and-company-holdings-limited-london.pdf</TableCell>
                  <TableCell wrap>Paid by bank transfer after the second reminder; the remittance advice is attached to the invoice.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell description="bola@example.com">Bola Ade</TableCell>
                  <TableCell truncate="middle">invoice-2026-12-0043.pdf</TableCell>
                  <TableCell wrap>—</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Thumbnail ───────────────────────────────────────────────────────── */}
      <ComponentSection
        id="thumbnail"
        eyebrow="Data display / 06"
        title="Thumbnail"
        description="Figma Thumbnail: Type × Size (16 · 20 · 24 · 32 · 40px). Radius follows the size: Control/sm, then md, then lg. Decorative next to a file name."
      >
        <SubBlock id="thumbnail-types" title="Types">
          <PreviewFrame>
            <Thumbnail src="/avatars/sample-team.svg" alt="Team photo" />
            <Thumbnail type="pdf" alt="PDF file" />
            <Thumbnail type="spreadsheet" alt="Spreadsheet" />
            <Thumbnail type="document" alt="Document" />
            <Thumbnail type="video" alt="Video" />
            <Thumbnail type="picture" alt="Picture" />
            <Thumbnail type="icon" alt="Report" />
            <Thumbnail type="text" text="W" alt="Word document" />
            <Thumbnail type="logo" icon={<Mail />} alt="Mail app" />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="thumbnail-sizes" title="Sizes">
          <PreviewFrame>
            {(["xsmall", "small", "medium", "large", "xlarge"] as const).map((size) => (
              <Thumbnail key={size} size={size} src="/avatars/sample-team.svg" alt={`Team photo, ${size}`} />
            ))}
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Chip ────────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="chip"
        eyebrow="Data display / 07"
        title="Chip"
        description="Figma Chip: Variant × Style × Size, with a prefix and a remove ×. Filter chips toggle (aria-pressed); input chips have a Remove button. Use Tag for read-only labels."
      >
        <SubBlock id="chip-kinds" title="Filter and removable">
          <PreviewFrame>
            <ChipDemo />
          </PreviewFrame>
        </SubBlock>
        <SubBlock id="chip-sizes" title="Sizes and styles">
          <PreviewFrame>
            <Chip size="small">Small</Chip>
            <Chip>Medium</Chip>
            <Chip size="large" prefix={<Search />}>Large</Chip>
            <Chip variant="primary" appearance="border">Border</Chip>
            <Chip disabled>Disabled</Chip>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Avatar Group ────────────────────────────────────────────────────── */}
      <ComponentSection
        id="avatar-group"
        eyebrow="Data display / 08"
        title="Avatar Group"
        description="Figma Avatar Group: Layout (row · grid) × Size, with a +N counter when there are more people. Name the group with its total."
      >
        <SubBlock id="avatar-group-row" title="Row and grid">
          <PreviewFrame>
            {(["xsmall", "small", "medium", "large"] as const).map((size) => (
              <AvatarGroup key={size} size={size} aria-label="12 members" total={12}>
                <Avatar src="/avatars/sample-person.svg" name="Ada Lovelace" />
                <Avatar name="Grace Hopper" />
                <Avatar name="Alan Turing" />
                <Avatar name="Katherine Johnson" />
              </AvatarGroup>
            ))}
            <AvatarGroup layout="grid" aria-label="8 members" total={8} onMoreClick={() => {}} moreLabel="Show all 8 members">
              <Avatar src="/avatars/sample-person.svg" name="Ada Lovelace" />
              <Avatar name="Grace Hopper" />
              <Avatar name="Alan Turing" />
            </AvatarGroup>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Card ───────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="card"
        eyebrow="Layout / 01"
        title="Card"
        description="Figma Default Card. container={false} groups content without a box."
      >
        <SubBlock id="card-variants" title="With and without container">
          <PreviewFrame align="start">
            <div className="grid w-full grid-cols-1 gap-gap-12 md:grid-cols-2">
              {[true, false].map((container) => (
                <Card key={String(container)} container={container}>
                  <CardHeader>
                    <div>
                      <CardTitle>Sign in</CardTitle>
                      <CardDescription>Use your work email.</CardDescription>
                    </div>
                    <Badge status="info">Beta</Badge>
                  </CardHeader>
                  <CardContent className="grid gap-gap-11">
                    <Input label="Email address" placeholder="e.g. hello@example.com" />
                  </CardContent>
                  <CardFooter>
                    <Button variant="secondary" appearance="border">Cancel</Button>
                    <Button>Sign in</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>

      {/* ─── Divider ─────────────────────────────────────────────────────────── */}
      <ComponentSection
        id="divider"
        eyebrow="Layout / 02"
        title="Divider"
        description="Figma Divider: Style (solid · dashed) × Weight (thin · default · bold) × Emphasis (base · strong · subtle), with an optional label. Use spacing first."
      >
        <SubBlock id="divider-variants" title="Weights, emphasis and labels">
          <PreviewFrame align="start">
            <div className="grid w-full gap-gap-9">
              <Divider />
              <Divider weight="default" emphasis="strong" />
              <Divider appearance="dashed" weight="bold" emphasis="subtle" />
              <Divider label="March" emphasis="subtle" />
              <Divider label="March" labelPosition="left" />
            </div>
          </PreviewFrame>
        </SubBlock>
      </ComponentSection>
    </>
  );
}
