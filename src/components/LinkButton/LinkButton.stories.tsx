import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowRight, Check, Copy, Download, Plus } from "@/icons";
import { LinkButton } from "./LinkButton";

const variants = ["primary", "secondary", "danger", "success", "inverse"] as const;

const meta: Meta<typeof LinkButton> = {
  title: "Components/LinkButton",
  component: LinkButton,
  tags: ["autodocs"],
  args: { children: "View all", variant: "primary", size: "small" },
  argTypes: {
    variant: { control: "inline-radio", options: variants, description: "Figma: Variant" },
    size: { control: "inline-radio", options: ["small", "large"], description: "Figma: Size" },
  },
};
export default meta;
type Story = StoryObj<typeof LinkButton>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-gap-5">
      {variants.filter((v) => v !== "inverse").map((v) => <LinkButton key={v} {...args} variant={v}>{v}</LinkButton>)}
      <span className="rounded-control-md bg-surface-inverse p-gap-3"><LinkButton {...args} variant="inverse">inverse</LinkButton></span>
    </div>
  ),
};

/** Navigation renders a real link through asChild. */
export const AsLink: Story = {
  render: (args) => (
    <LinkButton {...args} asChild suffixIcon={<ArrowRight />}>
      <a href="#invoices">View invoice</a>
    </LinkButton>
  ),
};

export const WithIcon: Story = { args: { prefixIcon: <Plus />, children: "Add another address" } };

function CopyLink() {
  const [copied, setCopied] = React.useState(false);
  return (
    <LinkButton prefixIcon={copied ? <Check /> : <Copy />} onClick={() => setCopied((c) => !c)}>
      {copied ? "Copied" : "Copy link"}
    </LinkButton>
  );
}

/** The icon plays its own motion on press, and cross-fades when it changes. `hover` is for one standalone link. */
export const IconMotion: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-gap-9">
      <LinkButton {...args} prefixIcon={<Download />}>Download receipt</LinkButton>
      <CopyLink />
      <LinkButton {...args} asChild suffixIcon={<ArrowRight />} iconMotion="hover">
        <a href="#guide">Read the guide</a>
      </LinkButton>
    </div>
  ),
};
export const Disabled: Story = { args: { disabled: true } };
