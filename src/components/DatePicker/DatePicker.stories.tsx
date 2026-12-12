import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DatePicker } from "./DatePicker";

const meta: Meta<typeof DatePicker> = {
  title: "Components/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  args: { label: "Due date", size: "medium", appearance: "border" },
  argTypes: {
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    appearance: { control: "inline-radio", options: ["border", "ghost"] },
  },
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof DatePicker>;

/** Type "aug 17 2024", "8/17/2024" or "2024-08-17" and press Enter, or open the calendar with the button (or Alt + ↓). */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<Date | null>(null);
    return (
      <div className="flex flex-col gap-gap-7">
        <DatePicker {...args} value={value} onValueChange={setValue} helperText="When the invoice must be paid." />
        <p className="m-0 type-caption-medium text-secondary">Value: {value ? value.toDateString() : "none"}</p>
      </div>
    );
  },
};

export const Filled: Story = { args: { defaultValue: new Date(2024, 7, 17) } };

/** Only the next 60 days; type a date outside them to see the error. */
export const WithLimits: Story = {
  render: (args) => {
    const today = new Date();
    return (
      <DatePicker
        {...args}
        label="Delivery date"
        min={today}
        max={new Date(today.getFullYear(), today.getMonth(), today.getDate() + 60)}
        calendarProps={{ helperText: "We deliver within 60 days." }}
      />
    );
  },
};

export const WithError: Story = { args: { error: "Choose a due date after the invoice date." } };

export const Disabled: Story = { args: { disabled: true, defaultValue: new Date(2024, 7, 17) } };

/** British English: 17/08/2024 reads as 17 August, and the field shows 17 August 2024. */
export const British: Story = { args: { locale: "en-GB", calendarProps: { weekStartsOn: 1 } } };
