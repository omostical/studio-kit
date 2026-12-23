import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Calendar } from "./Calendar";

const meta: Meta<typeof Calendar> = {
  title: "Components/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  args: { container: true, yearButtons: true, weekStartsOn: 0 },
  argTypes: { weekStartsOn: { control: { type: "number", min: 0, max: 6 } } },
};
export default meta;
type Story = StoryObj<typeof Calendar>;

/** Click a day, or Tab into the grid and use the arrow keys, Page Up / Page Down and Home / End. */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<Date | null>(null);
    return (
      <div className="flex flex-col items-start gap-gap-7">
        <Calendar {...args} value={value} onValueChange={setValue} />
        <p className="m-0 type-caption-medium text-secondary">Picked: {value ? value.toDateString() : "none"}</p>
      </div>
    );
  },
};

/** The Figma example: August 2023, the 17th picked, a time-zone note under the grid. */
export const FigmaExample: Story = {
  args: { defaultValue: new Date(2023, 7, 17), helperText: "Based on Pacific Time zone." },
};

/** Only the next 30 days can be picked; weekends are off. Arrows stop at the limits. */
export const WithLimits: Story = {
  render: (args) => {
    const today = new Date();
    return (
      <Calendar
        {...args}
        min={today}
        max={new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30)}
        isDateDisabled={(d) => d.getDay() === 0 || d.getDay() === 6}
        helperText="Weekdays in the next 30 days."
      />
    );
  },
};

/** No panel, for a calendar that is the main content of a page. Weeks start on Monday. */
export const Plain: Story = { args: { container: false, weekStartsOn: 1, locale: "en-GB" } };
