import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import * as React from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableLink } from "./Table";
import { Badge } from "../Badge/Badge";
import { Checkbox } from "../Checkbox/Checkbox";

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
              <TableHead className="w-12"><Checkbox size="small" aria-label="Select all" checked={selected.length === rows.length ? true : selected.length ? "indeterminate" : false} onCheckedChange={(v) => setSelected(v === true ? rows.map((r) => r.name) : [])} /></TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead numeric sort={desc ? "descending" : "ascending"} onSort={() => setDesc(!desc)}>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((r) => (
              <TableRow key={r.name} selected={selected.includes(r.name)}>
                <TableCell><Checkbox size="small" aria-label={`Select ${r.name}`} checked={selected.includes(r.name)} onCheckedChange={() => toggle(r.name)} /></TableCell>
                <TableCell description={r.email}>{r.name}</TableCell>
                <TableCell><Badge status={tone[r.status as keyof typeof tone]} size="small">{r.status}</Badge></TableCell>
                <TableCell numeric>${r.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      );
    };
    return <Demo />;
  },
};

/** A name that opens something is a TableLink. Amounts sit on the right, counts on the left, and a missing value is a dash. */
export const NamesAndNumbers: Story = {
  render: () => (
    <Table className="table-fixed" aria-label="Open deals">
      <TableHeader>
        <TableRow>
          <TableHead>Deal</TableHead>
          <TableHead>Stage</TableHead>
          <TableHead numeric align="start">Contacts</TableHead>
          <TableHead numeric>Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell description="Kestrel Analytics"><TableLink href="#renewal">Annual plan renewal</TableLink></TableCell>
          <TableCell><Badge status="positive">Won</Badge></TableCell>
          <TableCell numeric align="start">12</TableCell>
          <TableCell numeric>£42,000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell description="Juniper Labs"><TableLink href="#seats">Design team seats</TableLink></TableCell>
          <TableCell><Badge status="notice">At risk</Badge></TableCell>
          <TableCell numeric align="start">{null}</TableCell>
          <TableCell numeric>£8,900</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

/** Column Divider: the first column is frozen. Scroll sideways; once content passes under it, the divider gets its shadow. */
export const FrozenColumn: Story = {
  render: () => (
    <div className="w-full max-w-xs">
      <Table size="small">
        <TableHeader>
          <TableRow>
            <TableHead freeze>Customer</TableHead>
            {["Plan", "Seats", "Country", "Owner", "Renewal"].map((h) => <TableHead key={h} className="whitespace-nowrap">{h}</TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {["Acme Ltd", "Northwind", "Globex"].map((c) => (
            <TableRow key={c}>
              <TableCell freeze className="whitespace-nowrap">{c}</TableCell>
              {["Team", "24", "United Kingdom", "Ana Ruiz", "12 Mar 2027"].map((v) => <TableCell key={v} className="whitespace-nowrap">{v}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};

/** Text stays on one line. Long values are cut off with "…"; hover or Tab to them to see the whole value in a tooltip. */
export const LongText: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead>Invoice file</TableHead>
          <TableHead>Note (wraps)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell description="accounts-payable.procurement.department@harbourandcompanyholdings.co.uk">Harbour &amp; Company Holdings Limited, London and South East regional office</TableCell>
          <TableCell truncate="middle">invoice-2026-12-0042-harbour-and-company-holdings-limited-london.pdf</TableCell>
          <TableCell wrap>Paid by bank transfer after the second reminder; the remittance advice is attached to the invoice.</TableCell>
        </TableRow>
        <TableRow>
          <TableCell description="bola@example.com">Bola Ade</TableCell>
          <TableCell truncate="middle">invoice-2026-12-0043.pdf</TableCell>
          <TableCell wrap>—</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
