import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Globe } from "@/icons";
import { Avatar } from "../Avatar";
import { MultiSelect, type MultiSelectOption } from "./MultiSelect";

const regions: MultiSelectOption[] = [
  "Austria", "Belgium", "Canada", "Denmark", "Finland", "France", "Germany", "Ghana", "Ireland", "Italy", "Japan",
  "Kenya", "Netherlands", "Nigeria", "Portugal", "Spain", "Sweden", "United Kingdom", "United States",
].map((label) => ({ value: label.toLowerCase().replace(/\W/g, "-"), label }));

const people: MultiSelectOption[] = [
  ["Ama Owusu", "ama@northwind.studio"],
  ["Ben Thornton", "ben@thorntonhale.com"],
  ["Esi Mensah", "esi@harbourcoffee.co"],
  ["Kenji Watanabe", "kenji@northwind.studio"],
  ["Lucas Moreau", "lucas@northwind.studio"],
  ["Priya Raman", "priya@northwind.studio"],
].map(([label, description]) => ({
  value: description,
  label,
  description,
  icon: <Avatar size="medium" name={label} alt="" />,
}));

const meta: Meta<typeof MultiSelect> = {
  title: "Components/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  args: {
    label: "Shipping regions",
    options: regions,
    placeholder: "Search countries",
    helperText: "We only show the products in these countries.",
    defaultValue: ["ghana", "kenya"],
  },
  argTypes: {
    display: { control: "inline-radio", options: ["tags", "count"], description: "Figma: Filled — Yes (Tags) or Yes (Aggregated)" },
    size: { control: "inline-radio", options: ["small", "medium", "large"], description: "Figma: Size" },
  },
  decorators: [(Story) => <div className="w-full max-w-sm">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof MultiSelect>;

/** Figma Filled=Yes (Tags): each value is a chip with its own remove button. */
export const Default: Story = {};

/** Figma Filled=Yes (Aggregated): a count instead of chips, for narrow fields such as filters. */
export const Count: Story = { args: { display: "count", prefix: <Globe />, label: "Countries" } };

/** Two-line options with avatars, following the list-row rule; typing matches the email too. */
export const People: Story = {
  args: { label: "Assignees", options: people, placeholder: "Search people", helperText: undefined, defaultValue: [] },
};

/** Tags stay on one line: the values that don't fit become a "+N" chip; hover or focus it to see them. */
export const ManyValues: Story = {
  args: { defaultValue: ["ghana", "kenya", "united-kingdom", "netherlands", "portugal", "japan"] },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Free entry: type or paste email addresses; Enter, a comma or a semicolon adds each one. People from the list can
 * still be picked. An address that fails the check stays in the field with the error.
 */
export const TypedValues: Story = {
  args: {
    label: "Invite people",
    options: people,
    defaultValue: [],
    placeholder: "Name or email address",
    helperText: "Separate addresses with commas.",
    allowCustomValues: true,
    validateCustomValue: (text) =>
      EMAIL.test(text) ? undefined : `“${text}” isn't a full email address. Check it has a name, an @ and a domain.`,
  },
};

export const WithError: Story = {
  args: { defaultValue: [], error: "Choose at least one country to ship to." },
};

export const Disabled: Story = { args: { disabled: true } };

/** Controlled, with the value shown below. */
export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = React.useState<string[]>(["france"]);
    return (
      <div className="flex flex-col gap-gap-7">
        <MultiSelect {...args} defaultValue={undefined} value={value} onValueChange={setValue} />
        <p className="m-0 type-caption-medium text-secondary">Value: {JSON.stringify(value)}</p>
      </div>
    );
  },
};
