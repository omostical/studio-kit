import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Spreadsheet, type SpreadsheetColumn } from "./Spreadsheet";

type Product = {
  name: string;
  sku: string;
  price: number;
  stock: number;
  live: boolean;
  status: string;
  tags: string[];
  owner: { name: string };
  [key: string]: unknown;
};

const columns: SpreadsheetColumn<Product>[] = [
  { key: "name", header: "Product", width: "large", validate: (v) => (String(v ?? "").trim() ? undefined : "Enter a product name.") },
  { key: "sku", header: "SKU", readOnly: true, width: "small" },
  { key: "price", header: "Price (£)", type: "number", width: "small", validate: (v) => (v == null || Number(v) < 0 || Number.isNaN(Number(v)) ? "Enter a price of 0 or more." : undefined) },
  { key: "stock", header: "Stock", type: "progress", width: "small" },
  { key: "live", header: "Live", type: "switch", width: "small" },
  {
    key: "status",
    header: "Status",
    type: "status",
    options: [
      { value: "active", label: "Active", status: "positive" },
      { value: "draft", label: "Draft", status: "neutral" },
      { value: "archived", label: "Archived", status: "notice" },
    ],
  },
  { key: "tags", header: "Tags", type: "tags" },
  { key: "owner", header: "Owner", type: "person" },
];

const initial: Product[] = [
  { name: "Linen shirt", sku: "LS-014", price: 48, stock: 72, live: true, status: "active", tags: ["Summer"], owner: { name: "Ana Ruiz" } },
  { name: "Canvas tote", sku: "CT-201", price: 22, stock: 35, live: false, status: "draft", tags: ["Bags"], owner: { name: "Ben Thornton" } },
  { name: "Wool scarf", sku: "WS-090", price: 35, stock: 8, live: true, status: "archived", tags: ["Winter", "Sale"], owner: { name: "Chloé Martin" } },
];

function Demo({ size }: { size?: "small" | "medium" }) {
  const [rows, setRows] = useState(initial);
  return (
    <Spreadsheet
      aria-label="Products"
      size={size}
      columns={columns}
      rows={rows}
      onCellChange={(r, key, value) => setRows((all) => all.map((row, i) => (i === r ? { ...row, [key]: value } : row)))}
    />
  );
}

const meta: Meta<typeof Spreadsheet> = {
  title: "Components/Spreadsheet",
  component: Spreadsheet,
  tags: ["autodocs"],
  decorators: [(Story) => <div className="w-screen max-w-4xl p-gap-9"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Spreadsheet>;

/** Click a cell or Tab in, then use the arrow keys. Enter or typing edits; Space toggles Live; Enter on Status opens its options. */
export const Default: Story = { render: () => <Demo /> };
export const Small: Story = { render: () => <Demo size="small" /> };

type Order = { item: string; invoice: string; card: { brand: string; last4: string }; cardEnd: { brand: string; last4: string }; note: string };
const orderColumns: SpreadsheetColumn<Order>[] = [
  { key: "item", header: "Item" },
  { key: "invoice", header: "Invoice file", truncate: "middle", readOnly: true },
  { key: "card", header: "Paid with (keeps last 4)", type: "payment-method" },
  { key: "cardEnd", header: "Paid with (cut at end)", type: "payment-method", truncate: "end" },
  { key: "note", header: "Note (wraps)", width: "large", wrap: true },
];
const orders: Order[] = [
  {
    item: "Organic cotton oversized hoodie, charcoal",
    invoice: "invoice-2026-12-0042.pdf",
    card: { brand: "Mastercard", last4: "4444" },
    cardEnd: { brand: "Mastercard", last4: "4444" },
    note: "Gift wrap requested. Leave with the concierge if nobody answers.",
  },
  {
    item: "Canvas tote",
    invoice: "invoice-2026-12-0043.pdf",
    card: { brand: "American Express", last4: "0005" },
    cardEnd: { brand: "American Express", last4: "0005" },
    note: "—",
  },
];

/** Cells stay on one line. Long text is cut off with "…"; hover or arrow onto it to see the whole value in a tooltip. */
export const LongText: Story = {
  render: function LongTextStory() {
    const [rows, setRows] = useState(orders);
    return (
      <Spreadsheet
        aria-label="Orders"
        columns={orderColumns}
        rows={rows}
        onCellChange={(r, key, value) => setRows((all) => all.map((row, i) => (i === r ? { ...row, [key]: value } : row)))}
      />
    );
  },
};
