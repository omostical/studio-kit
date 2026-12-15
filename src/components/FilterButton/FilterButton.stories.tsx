import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FilterButton } from "./FilterButton";

const meta: Meta<typeof FilterButton> = {
  title: "Components/FilterButton",
  component: FilterButton,
  tags: ["autodocs"],
  args: { label: "Status" },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"] } },
};
export default meta;
type Story = StoryObj<typeof FilterButton>;

export const Default: Story = {};
/** Active: the value is in the button's text, not only its colour. */
export const Active: Story = { args: { value: "Open", onClear: () => {} } };
/** A combined filter button with the number of active filters. */
export const Count: Story = { args: { label: "Filters", count: 2 } };
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-gap-5">
      <FilterButton size="small" label="Owner" />
      <FilterButton size="medium" label="Owner" value="Me" />
      <FilterButton size="large" label="Owner" />
      <FilterButton label="Owner" disabled />
    </div>
  ),
};
