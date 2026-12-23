import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StatCard } from "./StatCard";

const meta: Meta<typeof StatCard> = {
  title: "Components/StatCard",
  component: StatCard,
  tags: ["autodocs"],
  args: { label: "Revenue", value: "£48,210", change: "12%", trend: "up", goodWhen: "up", comparison: "vs last month", loading: false },
  argTypes: {
    trend: { control: "inline-radio", options: ["up", "down", "flat"] },
    goodWhen: { control: "inline-radio", options: ["up", "down"] },
    sentiment: { control: "inline-radio", options: [undefined, "success", "danger", "warning", "neutral"] },
  },
  decorators: [(Story) => <div className="w-size-28"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof StatCard>;

export const Default: Story = {};

/** A row of key numbers. Refunds and open tickets are good when they go down (`goodWhen="down"`). */
export const Grid: Story = {
  decorators: [(Story) => <div className="w-screen max-w-4xl p-gap-9"><Story /></div>],
  render: () => (
    <ul className="m-0 grid list-none grid-cols-2 gap-gap-9 p-0 lg:grid-cols-4">
      <li className="flex"><StatCard label="Revenue" value="£48,210" change="12%" trend="up" comparison="vs last month" /></li>
      <li className="flex"><StatCard label="New customers" value="312" change="4%" trend="down" comparison="vs last month" /></li>
      <li className="flex"><StatCard label="Refund rate" value="2.1%" change="0.4 pts" trend="up" goodWhen="down" sentiment="warning" comparison="vs last month" /></li>
      <li className="flex"><StatCard label="Open tickets" value="27" change="0" trend="flat" comparison="vs last month" /></li>
    </ul>
  ),
};

/** While the number loads, the label stays and the value and change are placeholders. */
export const Loading: Story = { args: { loading: true } };
