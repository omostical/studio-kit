import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Typography, type TypographyVariant } from "./Typography";

const roles: TypographyVariant[] = ["page-title", "dialog-title", "metric", "section-title", "card-title", "field-label", "description", "cell", "table-head", "group-label", "helper", "meta"];
const styles: TypographyVariant[] = ["heading-5xl", "heading-4xl", "heading-3xl", "heading-3xl-medium", "heading-2xl", "heading-xl", "text-lg", "text-lg-medium", "text-md", "text-md-medium", "text-sm", "text-sm-medium", "text-sm-semibold", "text-xs", "text-xs-medium", "text-xs-semibold", "text-2xs", "text-2xs-medium", "paragraph-md", "paragraph-md-semibold"];
const old: TypographyVariant[] = [
  "title-large", "title-medium", "title-small",
  "subtitle-large", "subtitle-medium", "subtitle-small", "subtitle-xsmall",
  "label-large", "label-medium", "label-small", "label-strong-large", "label-strong-medium", "label-strong-small",
  "body-large", "body-medium", "body-small", "body-strong-large", "body-strong-medium", "body-strong-small",
  "number-large", "number-medium", "number-small", "number-xsmall",
  "number-strong-large", "number-strong-medium", "number-strong-small", "number-strong-xsmall",
  "caption-medium", "caption-small", "caption-strong-medium", "caption-strong-small",
];

const meta: Meta<typeof Typography> = {
  title: "Components/Typography",
  component: Typography,
  tags: ["autodocs"],
  args: { variant: "text-sm", tone: "base", children: "The quick brown fox jumps over the lazy dog" },
  argTypes: {
    variant: { control: "select", options: [...roles, ...styles, ...old], description: "Role, or style when no role fits" },
    tone: { control: "inline-radio", options: ["strong", "base", "subtle"] },
  },
};
export default meta;
type Story = StoryObj<typeof Typography>;

export const Playground: Story = {};

const Specimens = ({ names }: { names: TypographyVariant[] }) => (
  <div className="grid gap-gap-7">
    {names.map((v) => (
      <div key={v} className="grid grid-cols-[200px_1fr] items-baseline gap-gap-9">
        <Typography variant="meta">{v}</Typography>
        <Typography as="p" variant={v}>{v.startsWith("number") || v === "metric" ? "1,234,567.89" : "Design systems at scale"}</Typography>
      </div>
    ))}
  </div>
);

/** What the text is for. Use a role if there is one. */
export const Roles: Story = { render: () => <Specimens names={roles} /> };

/** Group, size, weight: for text that no role covers. A size word means the same size in every group. */
export const TextStyles: Story = { render: () => <Specimens names={styles} /> };

/** `numeric` gives every digit the same width, so amounts line up. */
export const Numeric: Story = {
  render: () => (
    <div className="grid w-fit gap-gap-3 text-right">
      {["1,111.11", "980.40", "12,045.00"].map((n) => (
        <Typography key={n} variant="cell" numeric>{n}</Typography>
      ))}
    </div>
  ),
};

/** The old Figma names. They look the same as their new name and stay until the code has moved over. */
export const OldNames: Story = { render: () => <Specimens names={old} /> };
