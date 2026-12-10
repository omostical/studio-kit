import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import * as React from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableLink } from "./Table";
import { Badge } from "../Badge/Badge";
import { Checkbox } from "../Checkbox/Checkbox";
import { Avatar } from "../Avatar/Avatar";

const rows = [
  { name: "Adam Smith", email: "adam@example.com", status: "Paid", amount: 990.59 },
  { name: "Bola Ade", email: "bola@example.com", status: "Pending", amount: 120 },
  { name: "Chen Li", email: "chen@example.com", status: "Overdue", amount: 4320.1 },
];
const tone = { Paid: "positive", Pending: "notice", Overdue: "negative" } as const;

const meta: Meta<typeof Table> = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  args: { size: "medium" },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"], description: "Figma: Size" } },
};
export default meta;
type Story = StoryObj<typeof Table>;

export const Playground: Story = {
  render: (args) => {
    const Demo = () => {
      const [selected, setSelected] = React.useState<string[]>(["Bola Ade"]);
      const [desc, setDesc] = React.useState(true);
      const sorted = [...rows].sort((a, b) => (desc ? b.amount - a.amount : a.amount - b.amount));
      const toggle = (n: string) => setSelected((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
      return (
        <Table {...args}>
          <TableHeader>
            <TableRow>
              <TableHead className="w-size-17"><Checkbox size="small" aria-label="Select all" checked={selected.length === rows.length ? true : selected.length ? "indeterminate" : false} onCheckedChange={(v) => setSelected(v === true ? rows.map((r) => r.name) : [])} /></TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead numeric align="end" sort={desc ? "descending" : "ascending"} onSort={() => setDesc(!desc)}>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((r) => (
              <TableRow key={r.name} selected={selected.includes(r.name)}>
                <TableCell><Checkbox size="small" aria-label={`Select ${r.name}`} checked={selected.includes(r.name)} onCheckedChange={() => toggle(r.name)} /></TableCell>
                <TableCell description={r.email}>{r.name}</TableCell>
                <TableCell><Badge status={tone[r.status as keyof typeof tone]}>{r.status}</Badge></TableCell>
                <TableCell numeric align="end">${r.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      );
    };
    return <Demo />;
  },
};

/**
 * Figma Table Cell Type=Person: `leading` puts the avatar before the name, and the description lines up with the name.
 * The name is a `TableLink` (text height, so the row stays 56px). Badges default to small + square inside a table.
 * Amounts compared down the column are `align="end"`; a missing value (Bola's amount) shows an en dash.
 */
export const People: Story = {
  args: { size: "medium" },
  render: (args) => (
    <Table {...args} className="table-fixed">
      <TableHeader>
        <TableRow>
          <TableHead className="sm:w-1/2">Customer</TableHead>
          <TableHead className="w-size-25">Status</TableHead>
          <TableHead numeric align="end" className="w-size-25">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            <TableCell leading={<Avatar size="small" name={r.name} alt="" />} description={<span className="block truncate">{r.email}</span>}>
              <TableLink href={`#${r.email}`}>{r.name}</TableLink>
            </TableCell>
            <TableCell><Badge status={tone[r.status as keyof typeof tone]}>{r.status}</Badge></TableCell>
            <TableCell numeric align="end">{r.name === "Bola Ade" ? null : `$${r.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};
