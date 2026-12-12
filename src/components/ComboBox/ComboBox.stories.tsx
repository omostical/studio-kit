import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Globe } from "@/icons";
import { Avatar } from "../Avatar";
import { ComboBox, type ComboBoxOption } from "./ComboBox";

const countries: ComboBoxOption[] = [
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "ca", label: "Canada" },
  { value: "dk", label: "Denmark" },
  { value: "fi", label: "Finland" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "gh", label: "Ghana" },
  { value: "ie", label: "Ireland" },
  { value: "it", label: "Italy" },
  { value: "jp", label: "Japan" },
  { value: "ke", label: "Kenya" },
  { value: "nl", label: "Netherlands" },
  { value: "ng", label: "Nigeria" },
  { value: "no", label: "Norway", disabled: true },
  { value: "pt", label: "Portugal" },
  { value: "es", label: "Spain" },
  { value: "se", label: "Sweden" },
  { value: "gb", label: "United Kingdom" },
  { value: "us", label: "United States" },
];

const people: ComboBoxOption[] = [
  { name: "Amara Okafor", email: "amara@harbour.co" },
  { name: "Ben Thornton", email: "ben@harbour.co" },
  { name: "Chloé Martin", email: "chloe@harbour.co" },
  { name: "Daniel Kim", email: "daniel@harbour.co" },
  { name: "Esi Mensah", email: "esi@harbour.co" },
].map((p) => ({
  value: p.email,
  label: p.name,
  description: p.email,
  icon: <Avatar size="medium" name={p.name} alt="" />,
}));

const meta: Meta<typeof ComboBox> = {
  title: "Components/ComboBox",
  component: ComboBox,
  tags: ["autodocs"],
  args: { label: "Country", placeholder: "Search countries", options: countries, size: "medium", appearance: "border" },
  argTypes: {
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    appearance: { control: "inline-radio", options: ["border", "ghost"] },
  },
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ComboBox>;

/** Type to filter ("an" finds France, Germany, Japan…), ↓ ↑ to move, Enter to pick. Norway is disabled. */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string | null>(null);
    return (
      <div className="flex flex-col gap-gap-7">
        <ComboBox {...args} value={value} onValueChange={setValue} prefix={<Globe />} />
        <p className="m-0 type-caption-medium text-secondary">Value: {value ?? "none"}</p>
      </div>
    );
  },
};

/** Options with an avatar and a second line; typing matches the email too. */
export const People: Story = {
  args: { label: "Assignee", placeholder: "Search people", options: people, helperText: "They'll get an email when you save." },
};

export const WithError: Story = {
  args: { error: "Choose the country on your passport.", defaultValue: null },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "gb" } };
