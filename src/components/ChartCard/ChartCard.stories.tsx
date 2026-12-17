import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../Table";
import { ChartCard, chartColorClass } from "./ChartCard";

const data = [
  { week: "Week 1", value: 9.2 },
  { week: "Week 2", value: 11.6 },
  { week: "Week 3", value: 10.1 },
  { week: "Week 4", value: 14.4 },
];
const max = Math.max(...data.map((d) => d.value));

const Bars = () => (
  <div aria-hidden="true" className="flex h-size-26 items-end gap-gap-7">
    {data.map((d) => (
      <div key={d.week} className={`flex-1 rounded-control-sm ${chartColorClass("brand")}`} style={{ height: `${(d.value / max) * 100}%` }} />
    ))}
  </div>
);

const meta: Meta<typeof ChartCard> = {
  title: "Components/ChartCard",
  component: ChartCard,
  tags: ["autodocs"],
  args: { title: "Revenue, last 4 weeks", value: "£45,300", change: "Up 12% on the 4 weeks before", legend: [{ label: "Revenue", color: "brand" }] },
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ChartCard>;

export const Default: Story = {
  render: (args) => (
    <ChartCard
      {...args}
      footer="Updated 5 minutes ago"
      table={
        <Table size="small">
          <TableHeader><TableRow><TableHead>Week</TableHead><TableHead numeric>Revenue</TableHead></TableRow></TableHeader>
          <TableBody>{data.map((d) => <TableRow key={d.week}><TableCell>{d.week}</TableCell><TableCell numeric>£{d.value.toFixed(1)}k</TableCell></TableRow>)}</TableBody>
        </Table>
      }
    >
      <Bars />
    </ChartCard>
  ),
};
