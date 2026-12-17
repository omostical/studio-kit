"use client";

import * as React from "react";
import { Globe } from "@omostical/studio-kit/icons";
import {
  Avatar,
  FileUpload,
  FileUploadItem,
  formatFileSize,
  MultiSelect,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ComboBox,
  DatePicker,
  Input,
  Select,
  SelectItem,
  TextArea,
  ToastProvider,
  Typography,
  useToast,
  type ComboBoxOption,
} from "@omostical/studio-kit";

/* ---------- Data ---------- */

const customers: ComboBoxOption[] = [
  { name: "Amara Okafor", company: "Lagoon Studio", email: "amara@lagoon.studio" },
  { name: "Ben Thornton", company: "Thornton & Hale", email: "ben@thorntonhale.co.uk" },
  { name: "Chloé Martin", company: "Atelier Martin", email: "chloe@ateliermartin.fr" },
  { name: "Daniel Kim", company: "Northwind Labs", email: "daniel@northwind.dev" },
  { name: "Esi Mensah", company: "Harbour Coffee", email: "esi@harbourcoffee.com" },
  { name: "Farid Haddad", company: "Cedar Logistics", email: "farid@cedarlogistics.ae" },
  { name: "Grace Liu", company: "Peak Outdoor", email: "grace@peakoutdoor.com" },
  { name: "Hugo Larsen", company: "Fjord Design", email: "hugo@fjord.design" },
].map((c) => ({
  value: c.email,
  label: `${c.company} · ${c.name}`,
  description: c.email,
  icon: <Avatar size="medium" name={c.name} alt="" />,
}));

const countries: ComboBoxOption[] = [
  ["au", "Australia"], ["at", "Austria"], ["be", "Belgium"], ["br", "Brazil"], ["ca", "Canada"], ["dk", "Denmark"],
  ["fi", "Finland"], ["fr", "France"], ["de", "Germany"], ["gh", "Ghana"], ["in", "India"], ["ie", "Ireland"],
  ["it", "Italy"], ["jp", "Japan"], ["ke", "Kenya"], ["nl", "Netherlands"], ["nz", "New Zealand"], ["ng", "Nigeria"],
  ["no", "Norway"], ["pt", "Portugal"], ["sg", "Singapore"], ["za", "South Africa"], ["es", "Spain"],
  ["se", "Sweden"], ["ch", "Switzerland"], ["ae", "United Arab Emirates"], ["gb", "United Kingdom"],
  ["us", "United States"],
].map(([value, label]) => ({ value, label }));

const terms = [
  { value: "7", label: "Net 7 days" },
  { value: "14", label: "Net 14 days" },
  { value: "30", label: "Net 30 days" },
  { value: "60", label: "Net 60 days" },
  { value: "custom", label: "Custom date" },
];

const today = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 86_400_000);
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

/* ---------- Form ---------- */

// People who get a copy of the invoice email: the customer's other contacts and your own finance team.
const copyTo: ComboBoxOption[] = [
  ["Ama Owusu", "accounts@harbourcoffee.co", "Harbour Coffee · Accounts"],
  ["Daniel Brooks", "daniel@thorntonhale.com", "Thornton & Hale · Finance"],
  ["Kenji Watanabe", "kenji@northwind.studio", "Northwind · Finance"],
  ["Lucas Moreau", "lucas@northwind.studio", "Northwind · Bookkeeping"],
  ["Priya Raman", "priya@northwind.studio", "Northwind · Founder"],
].map(([name, email, org]) => ({
  value: email,
  label: name,
  description: `${email} · ${org.split(" · ")[1]}`,
  icon: <Avatar size="medium" name={name} alt="" />,
}));

type Attachment = { id: number; name: string; size: number; status: "uploading" | "success" | "danger"; left?: string };
const MAX_BYTES = 10 * 1024 * 1024;
const ACCEPT = /\.(pdf|png|jpe?g)$/i;

type Errors = { customer?: string; country?: string; issue?: string; due?: string; amount?: string };

function InvoiceForm() {
  const { show } = useToast();
  const formRef = React.useRef<HTMLFormElement>(null);
  const [customer, setCustomer] = React.useState<string | null>(null);
  const [country, setCountry] = React.useState<string | null>("gb");
  const [issue, setIssue] = React.useState<Date | null>(today);
  const [term, setTerm] = React.useState("30");
  const [due, setDue] = React.useState<Date | null>(() => addDays(today(), 30));
  const [amount, setAmount] = React.useState("");
  const [note, setNote] = React.useState("");
  const [cc, setCc] = React.useState<string[]>(["kenji@northwind.studio"]);
  const [errors, setErrors] = React.useState<Errors>({});
  const [files, setFiles] = React.useState<Attachment[]>([]);
  const nextFile = React.useRef(1);
  const timers = React.useRef(new Map<number, ReturnType<typeof setTimeout>[]>());
  React.useEffect(() => {
    const all = timers.current;
    return () => all.forEach((list) => list.forEach(clearTimeout));
  }, []);

  // A pretend upload: a few seconds of "uploading", then done. Real code would send the file and report progress.
  const upload = (id: number) => {
    const set = (patch: Partial<Attachment>) => setFiles((list) => list.map((f) => (f.id === id ? { ...f, ...patch } : f)));
    set({ status: "uploading", left: "3 seconds left" });
    timers.current.set(id, [
      setTimeout(() => set({ left: "2 seconds left" }), 1000),
      setTimeout(() => set({ left: "1 second left" }), 2000),
      setTimeout(() => set({ status: "success", left: undefined }), 3000),
    ]);
  };
  const removeFile = (id: number) => {
    timers.current.get(id)?.forEach(clearTimeout);
    timers.current.delete(id);
    setFiles((list) => list.filter((f) => f.id !== id));
  };
  const addFiles = (picked: File[]) => {
    const added: Attachment[] = picked.map((file) => ({
      id: nextFile.current++,
      name: file.name,
      size: file.size,
      status: !ACCEPT.test(file.name) || file.size > MAX_BYTES ? "danger" : "uploading",
    }));
    setFiles((list) => [...list, ...added]);
    added.filter((f) => f.status === "uploading").forEach((f) => upload(f.id));
  };
  const [saving, setSaving] = React.useState(false);
  const [number, setNumber] = React.useState(1042);

  const clear = (key: keyof Errors) => errors[key] && setErrors((e) => ({ ...e, [key]: undefined }));

  function onIssueChange(next: Date | null) {
    setIssue(next);
    clear("issue");
    // Keep the payment terms: move the due date with the issue date.
    if (next && term !== "custom") setDue(addDays(next, Number(term)));
  }

  function onTermChange(next: string) {
    setTerm(next);
    if (next !== "custom" && issue) {
      setDue(addDays(issue, Number(next)));
      clear("due");
    }
  }

  function onDueChange(next: Date | null) {
    setDue(next);
    clear("due");
    const match = next && issue ? terms.find((t) => t.value === String(daysBetween(issue, next))) : undefined;
    setTerm(match?.value ?? "custom");
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!customer) next.customer = "Choose the customer to bill. Type a company or a person's name to search.";
    if (!country) next.country = "Choose the country on the customer's billing address.";
    if (!issue) next.issue = "Enter the date the invoice is issued, like 12 December 2026.";
    if (!due) next.due = "Enter the date payment is due, or pick payment terms.";
    else if (issue && due < issue) next.due = "Choose a due date on or after the issue date.";
    const value = Number(amount.replace(/[£,\s]/g, ""));
    if (!amount.trim() || !Number.isFinite(value) || value <= 0) next.amount = "Enter the amount to bill, like 1,250.00.";
    return next;
  }

  function reset() {
    setCustomer(null);
    setCountry("gb");
    setIssue(today());
    setTerm("30");
    setDue(addDays(today(), 30));
    setAmount("");
    setNote("");
    setCc(["kenji@northwind.studio"]);
    files.forEach((f) => removeFile(f.id));
    setErrors({});
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSaving(true);
    setTimeout(() => {
      const who = customers.find((c) => c.value === customer)?.label.split(" · ")[0];
      const total = money.format(Number(amount.replace(/[£,\s]/g, "")));
      show({
        status: "positive",
        title: `Invoice INV-${number} created`,
        description: `${total} for ${who}, due ${due ? longDate.format(due) : ""}.`,
      });
      setSaving(false);
      setNumber((n) => n + 1);
      reset();
    }, 700);
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit}>
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Invoice details</CardTitle>
            <CardDescription>Who you&apos;re billing, when it&apos;s due and how much.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-gap-11 sm:grid-cols-2">
          <ComboBox
            label="Customer"
            placeholder="Search companies or people"
            options={customers}
            value={customer}
            onValueChange={(v) => {
              setCustomer(v);
              clear("customer");
            }}
            error={errors.customer}
          />
          <ComboBox
            label="Billing country"
            placeholder="Search countries"
            prefix={<Globe />}
            options={countries}
            value={country}
            onValueChange={(v) => {
              setCountry(v);
              clear("country");
            }}
            error={errors.country}
            helperText="Sets the tax rules on the invoice."
          />
          <Input
            label="Amount"
            inputMode="decimal"
            prefix="£"
            placeholder="0.00"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              clear("amount");
            }}
            error={errors.amount}
            helperText="Before VAT."
          />
          <Select label="Payment terms" value={term} onValueChange={onTermChange}>
            {terms.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </Select>
          <DatePicker
            label="Issue date"
            locale="en-GB"
            value={issue}
            onValueChange={onIssueChange}
            error={errors.issue}
            calendarProps={{ weekStartsOn: 1 }}
          />
          <DatePicker
            label="Due date"
            locale="en-GB"
            value={due}
            onValueChange={onDueChange}
            min={issue ?? undefined}
            error={errors.due}
            helperText={issue && due ? `${daysBetween(issue, due)} days after the issue date.` : undefined}
            calendarProps={{ weekStartsOn: 1 }}
          />
          <MultiSelect
            label="Send a copy to"
            optional
            options={copyTo}
            value={cc}
            onValueChange={setCc}
            placeholder="Search people or emails"
            helperText="They get the same email as the customer."
            wrapperClassName="sm:col-span-2"
          />
          <TextArea
            label="Note to customer"
            optional
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Thanks for your business. Bank details are on page 2."
            wrapperClassName="sm:col-span-2"
          />
          <FileUpload
            label="Attachments"
            optional
            type="dropzone"
            accept=".pdf,.png,.jpg,.jpeg"
            helperText="PDF, PNG or JPG, up to 10 MB each. Customers see them with the invoice."
            onFilesSelected={addFiles}
            className="sm:col-span-2"
          >
            {files.map((f) => {
              const wrongType = !ACCEPT.test(f.name);
              return (
                <FileUploadItem
                  key={f.id}
                  name={f.name}
                  size={formatFileSize(f.size)}
                  status={f.status}
                  description={f.left}
                  error={wrongType ? "This file type can't be attached" : "File is larger than 10 MB"}
                  errorDescription={
                    wrongType
                      ? "Save it as a PDF, PNG or JPG, then add it again."
                      : "Compress it or split it into smaller files, then add it again."
                  }
                  onCancel={() => removeFile(f.id)}
                  onRemove={() => removeFile(f.id)}
                />
              );
            })}
          </FileUpload>
        </CardContent>
        <CardFooter>
          <Button type="button" variant="secondary" appearance="border" onClick={reset}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Create invoice
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

/* ---------- Page ---------- */

export default function NewInvoicePage() {
  return (
    <ToastProvider>
      <main className="min-h-screen bg-canvas">
        <div className="mx-auto flex max-w-3xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
          <div className="flex flex-col gap-gap-3">
            <Typography as="h1" variant="title-small">
              New invoice
            </Typography>
            <Typography variant="body-large" tone="subtle">
              Pick the customer and dates, then send it from the invoice page.
            </Typography>
          </div>
          <InvoiceForm />
        </div>
      </main>
    </ToastProvider>
  );
}
