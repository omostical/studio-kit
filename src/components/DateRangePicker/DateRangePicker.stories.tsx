import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DateRangePicker, defaultDateRangePresets, lastDaysPresets, type DateRange } from "./DateRangePicker";

const meta: Meta<typeof DateRangePicker> = {
  title: "Components/DateRangePicker",
  component: DateRangePicker,
  tags: ["autodocs"],
  args: { label: "Report period", size: "medium", appearance: "border" },
  argTypes: {
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    appearance: { control: "inline-radio", options: ["border", "ghost"] },
  },
  decorators: [(Story) => <div className="w-full max-w-md"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof DateRangePicker>;

/** Open the calendar, pick a start day, then an end day; the band follows the pointer. Or pick a preset on the left. */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<DateRange>({ start: null, end: null });
    return (
      <div className="flex flex-col gap-gap-7">
        <DateRangePicker {...args} value={value} onValueChange={setValue} helperText="Sales in this period go in the report." />
        <p className="m-0 type-caption-medium text-secondary">
          Value: {value.start ? value.start.toDateString() : "none"} → {value.end ? value.end.toDateString() : "none"}
        </p>
      </div>
    );
  },
};

/** Filled, with Figma's helper text under the calendars. */
export const Filled: Story = {
  args: {
    defaultValue: { start: new Date(2023, 7, 17), end: new Date(2023, 8, 17) },
    calendarHelperText: "Based on Pacific Time zone.",
  },
};

/** Reporting windows for a dashboard: Last 7 / 30 / 90 days, then calendar periods. Nothing after today. */
export const DashboardPresets: Story = {
  args: {
    label: "Date range",
    presets: [...lastDaysPresets(7, 30, 90), ...defaultDateRangePresets.slice(4)],
    formatOptions: { month: "short", day: "numeric", year: "numeric" },
    max: new Date(),
  },
};

/** No presets: just the two months. */
export const WithoutPresets: Story = { args: { presets: false, label: "Stay" } };

/** Type an end date before the start date to see the error. */
export const TypingErrors: Story = {
  args: { defaultValue: { start: new Date(2024, 7, 17), end: null }, label: "Booking" },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: { start: new Date(2024, 7, 1), end: new Date(2024, 7, 31) } },
};
