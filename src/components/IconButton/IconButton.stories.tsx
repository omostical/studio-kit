import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bell, Check, Copy, Download, Moon, MoreHorizontal, Pencil, RefreshCw, Settings, Sun, Trash2, X } from "@/icons";
import { IconButton } from "./IconButton";

const variants = ["primary", "secondary", "danger", "success", "inverse"] as const;
const appearances = ["filled", "border", "ghost"] as const;
const sizes = ["xsmall", "small", "medium", "large"] as const;

const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: { icon: <Pencil />, "aria-label": "Edit", variant: "secondary", appearance: "ghost", size: "medium" },
  argTypes: {
    variant: { control: "select", options: variants, description: "Figma: Variant" },
    appearance: { control: "inline-radio", options: appearances, description: "Figma: Style" },
    size: { control: "inline-radio", options: sizes, description: "Figma: Size" },
    disabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof IconButton>;

export const Playground: Story = {};

export const Matrix: Story = {
  render: (args) => (
    <div className="grid gap-gap-7">
      {appearances.map((appearance) => (
        <div key={appearance} className="flex items-center gap-gap-7">
          <span className="w-20 type-caption-medium text-secondary">{appearance}</span>
          {variants.map((variant) => (
            <span key={variant} className={variant === "inverse" ? "rounded-control-lg bg-surface-inverse p-gap-3" : ""}>
              <IconButton {...args} variant={variant} appearance={appearance} aria-label={`${variant} ${appearance}`} />
            </span>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Toolbar: Story = {
  render: () => (
    <div className="flex gap-gap-3">
      <IconButton icon={<Pencil />} aria-label="Edit" />
      <IconButton icon={<Trash2 />} aria-label="Delete" variant="danger" />
      <IconButton icon={<MoreHorizontal />} aria-label="More actions" />
      <IconButton icon={<X />} aria-label="Close" />
    </div>
  ),
};

/** Press an icon to see its own motion. Copy and theme cross-fade to another icon; Refresh turns while it works. */
export const IconMotion: Story = {
  render: function Render() {
    const [copied, setCopied] = React.useState(false);
    const [night, setNight] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    React.useEffect(() => {
      if (!copied) return;
      const t = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(t);
    }, [copied]);
    React.useEffect(() => {
      if (!busy) return;
      const t = setTimeout(() => setBusy(false), 1500);
      return () => clearTimeout(t);
    }, [busy]);
    return (
      <div className="flex gap-gap-3">
        <IconButton icon={copied ? <Check /> : <Copy />} aria-label={copied ? "Copied" : "Copy"} onClick={() => setCopied(true)} />
        <IconButton icon={<RefreshCw />} aria-label={busy ? "Refreshing" : "Refresh"} aria-busy={busy} onClick={() => setBusy(true)} />
        <IconButton icon={night ? <Sun /> : <Moon />} aria-label={night ? "Use light theme" : "Use dark theme"} onClick={() => setNight(!night)} />
        <IconButton icon={<Trash2 />} aria-label="Delete" />
        <IconButton icon={<Bell />} aria-label="Notifications" />
        <IconButton icon={<Download />} aria-label="Download" />
        <IconButton icon={<Settings />} aria-label="Settings" />
      </div>
    );
  },
};
