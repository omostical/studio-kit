"use client";

import * as React from "react";
import {
  AccordionGroup,
  Accordion,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CheckboxGroup,
  Divider,
  Input,
  LinkButton,
  ProgressStep,
  ProgressStepper,
  type ProgressStepType,
  RadioButton,
  RadioGroup,
  Select,
  SelectItem,
  StatusModal,
  StatusModalClose,
  StatusModalContent,
  SystemAlert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TextArea,
  Thumbnail,
  type ThumbnailType,
  Typography,
} from "@omostical/studio-kit";

/* ---------- Data ---------- */

type Line = {
  id: string;
  name: string;
  file: string;
  fileType: ThumbnailType;
  spec: string;
  qty: number;
  price: number;
};

const LINES: Line[] = [
  {
    id: "poster",
    name: "A2 poster",
    file: "northern-lights-a2.pdf",
    fileType: "pdf",
    spec: "170 gsm silk",
    qty: 25,
    price: 80,
  },
  {
    id: "cards",
    name: "Business cards",
    file: "fiona-macleod-cards.pdf",
    fileType: "pdf",
    spec: "400 gsm matte, 85 × 55 mm",
    qty: 250,
    price: 34,
  },
  {
    id: "stickers",
    name: "Die-cut stickers",
    file: "thistle-logo.png",
    fileType: "picture",
    spec: "75 mm, gloss vinyl",
    qty: 100,
    price: 42,
  },
];

type Speed = "standard" | "express" | "nextday";
const SPEEDS: Record<Speed, { label: string; price: number; description: string }> = {
  standard: {
    label: "Standard",
    price: 4.95,
    description: "3–5 working days. Arrives by Monday 7 December.",
  },
  express: {
    label: "Express",
    price: 9.95,
    description: "2 working days. Arrives Thursday 3 December.",
  },
  nextday: {
    label: "Next day",
    price: 14.95,
    description: "Next working day. Arrives Wednesday 2 December.",
  },
};

const COUNTRIES = [
  { value: "GB", label: "United Kingdom" },
  { value: "IE", label: "Ireland" },
  { value: "FR", label: "France" },
  { value: "DE", label: "Germany" },
  { value: "NL", label: "Netherlands" },
];
const countryName = (code: string) => COUNTRIES.find((c) => c.value === code)?.label ?? "";

const STEPS = ["Shipping", "Payment", "Review"] as const;
type StepIndex = 0 | 1 | 2;

const gbp = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n);
const SUBTOTAL = LINES.reduce((sum, l) => sum + l.price, 0);

type Shipping = {
  name: string;
  email: string;
  street: string;
  flat: string;
  city: string;
  postcode: string;
  country: string;
  speed: Speed;
};
type Payment = {
  method: "card" | "invoice";
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  company: string;
  vat: string;
  po: string;
  sameBilling: boolean;
  billStreet: string;
  billCity: string;
  billPostcode: string;
  billCountry: string;
};
type Errors = Record<string, string>;

const POSTCODE_HINT = "Enter a postcode, like EH1 1YZ.";

function validateShipping(s: Shipping): Errors {
  const e: Errors = {};
  if (!s.name.trim()) e.name = "Enter the name of the person receiving the parcel.";
  if (!/^\S+@\S+\.\S+$/.test(s.email.trim())) e.email = "Enter an email address like name@example.com, so we can send your confirmation.";
  if (!s.street.trim()) e.street = "Enter the street and house number.";
  if (!s.city.trim()) e.city = "Enter the town or city.";
  if (!s.postcode.trim()) e.postcode = POSTCODE_HINT;
  if (!s.country) e.country = "Choose the country we deliver to.";
  return e;
}

function validatePayment(p: Payment): Errors {
  const e: Errors = {};
  if (p.method === "card") {
    if (!p.cardName.trim()) e.cardName = "Enter the name as it appears on the card.";
    if (p.cardNumber.replace(/\s/g, "").length !== 16 || /\D/.test(p.cardNumber.replace(/\s/g, "")))
      e.cardNumber = "Enter the 16-digit number on the front of the card.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(p.expiry.trim())) e.expiry = "Enter the expiry date as MM/YY, for example 08/28.";
    if (!/^\d{3,4}$/.test(p.cvc.trim())) e.cvc = "Enter the 3-digit code on the back of the card.";
  } else if (!p.company.trim()) {
    e.company = "Enter the company name to put on the invoice.";
  }
  if (!p.sameBilling) {
    if (!p.billStreet.trim()) e.billStreet = "Enter the street and house number of the billing address.";
    if (!p.billCity.trim()) e.billCity = "Enter the town or city of the billing address.";
    if (!p.billPostcode.trim()) e.billPostcode = POSTCODE_HINT;
    if (!p.billCountry) e.billCountry = "Choose the country of the billing address.";
  }
  return e;
}

const withoutKey = (e: Errors, key: string): Errors => {
  const next = { ...e };
  delete next[key];
  return next;
};

/* ---------- Page ---------- */

export default function CheckoutPage() {
  const [bannerOpen, setBannerOpen] = React.useState(true);
  const [step, setStep] = React.useState<StepIndex>(0);
  const [errors, setErrors] = React.useState<Errors>({});
  const [attempt, setAttempt] = React.useState(0);
  const [shipping, setShipping] = React.useState<Shipping>({
    name: "",
    email: "",
    street: "",
    flat: "",
    city: "",
    postcode: "",
    country: "GB",
    speed: "standard",
  });
  const [payment, setPayment] = React.useState<Payment>({
    method: "card",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    company: "",
    vat: "",
    po: "",
    sameBilling: true,
    billStreet: "",
    billCity: "",
    billPostcode: "",
    billCountry: "GB",
  });
  const [note, setNote] = React.useState("");
  const [terms, setTerms] = React.useState(false);
  const [placing, setPlacing] = React.useState(false);
  const [orderNumber, setOrderNumber] = React.useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  const formRef = React.useRef<HTMLFormElement>(null);
  const stepHeadingRef = React.useRef<HTMLHeadingElement>(null);
  const confirmationRef = React.useRef<HTMLHeadingElement>(null);
  const movedStep = React.useRef(false);

  const delivery = SPEEDS[shipping.speed].price;
  const total = SUBTOTAL + delivery;

  // After a failed Continue, focus the first field with an error.
  React.useEffect(() => {
    if (attempt === 0) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [attempt]);

  // After moving between steps, focus the new step's heading so keyboard and screen reader users start there.
  React.useEffect(() => {
    if (!movedStep.current) return;
    stepHeadingRef.current?.focus();
  }, [step]);

  const goTo = (next: StepIndex) => {
    movedStep.current = true;
    setErrors({});
    setStep(next);
  };

  const updateShipping = <K extends keyof Shipping>(key: K, value: Shipping[K]) => {
    setShipping((s) => ({ ...s, [key]: value }));
    setErrors((e) => withoutKey(e, key));
  };
  const updatePayment = <K extends keyof Payment>(key: K, value: Payment[K]) => {
    setPayment((p) => ({ ...p, [key]: value }));
    setErrors((e) => withoutKey(e, key));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found =
      step === 0
        ? validateShipping(shipping)
        : step === 1
          ? validatePayment(payment)
          : terms
            ? {}
            : {
                terms: "Tick the box to accept the terms of sale, then place your order again.",
              };
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setAttempt((n) => n + 1);
      return;
    }
    if (step < 2) {
      goTo((step + 1) as StepIndex);
      return;
    }
    setPlacing(true);
    window.setTimeout(() => {
      setPlacing(false);
      setOrderNumber("PRT-48213");
      setConfirmOpen(true);
    }, 900);
  };

  const startOver = () => {
    setOrderNumber(null);
    setTerms(false);
    setNote("");
    goTo(0);
  };

  const stepType = (i: number): ProgressStepType => (i < step ? "completed" : i === step ? "active" : "incomplete");
  const steps = STEPS.map((label, i) => (
    <ProgressStep key={label} label={label} type={stepType(i)} onClick={i < step ? () => goTo(i as StepIndex) : undefined} />
  ));

  return (
    <main className="min-h-screen bg-canvas">
      {bannerOpen && (
        <SystemAlert
          status="warning"
          emphasis="low"
          message="We're closed on Monday 30 November for St Andrew's Day. Orders placed now ship on Tuesday 1 December."
          dismissible
          onDismiss={() => setBannerOpen(false)}
        />
      )}

      <div className="mx-auto flex max-w-5xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <header className="flex flex-col gap-gap-5">
          <Typography as="h1" variant="title-small" tone="strong">
            Checkout
          </Typography>
          <Typography variant="body-large" tone="subtle">
            Thistle Print Co. · 3 items ready to print
          </Typography>
        </header>

        {orderNumber ? (
          <Card>
            <CardHeader>
              <div>
                <CardTitle ref={confirmationRef} tabIndex={-1} className="outline-none">
                  Order {orderNumber} is confirmed
                </CardTitle>
                <CardDescription>
                  We&apos;ve sent the confirmation to {shipping.email}. Your prints ship on Tuesday 1 December by{" "}
                  {SPEEDS[shipping.speed].label.toLowerCase()} delivery.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <OrderSummaryContent delivery={delivery} speed={shipping.speed} />
            </CardContent>
            <CardFooter>
              <Button variant="secondary" appearance="border" onClick={startOver}>
                Start a new order
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <>
            <div>
              <ProgressStepper position="vertical" aria-label="Checkout steps" className="sm:hidden">
                {steps}
              </ProgressStepper>
              <ProgressStepper position="horizontal" aria-label="Checkout steps" className="hidden sm:flex">
                {steps}
              </ProgressStepper>
            </div>

            <div className="grid grid-cols-1 items-start gap-gap-12 lg:grid-cols-3">
              {/* Order summary: collapsed on phones and tablets, a card beside the form on wide screens. */}
              <div className="min-w-0 lg:hidden">
                <Accordion contained headingLevel={2} title={`Order summary · ${gbp(total)}`}>
                  <OrderSummaryContent delivery={delivery} speed={shipping.speed} />
                </Accordion>
              </div>

              <form ref={formRef} noValidate onSubmit={handleSubmit} className="min-w-0 lg:col-span-2">
                <Card>
                  {step === 0 && <ShippingStep headingRef={stepHeadingRef} shipping={shipping} errors={errors} update={updateShipping} />}
                  {step === 1 && <PaymentStep headingRef={stepHeadingRef} payment={payment} errors={errors} update={updatePayment} />}
                  {step === 2 && (
                    <ReviewStep
                      headingRef={stepHeadingRef}
                      shipping={shipping}
                      payment={payment}
                      delivery={delivery}
                      total={total}
                      note={note}
                      onNoteChange={setNote}
                      terms={terms}
                      onTermsChange={(next) => {
                        setTerms(next);
                        setErrors({});
                      }}
                      error={errors.terms}
                      onEdit={goTo}
                    />
                  )}
                  <CardFooter className="flex-wrap">
                    {step > 0 && (
                      <Button type="button" variant="secondary" appearance="border" onClick={() => goTo((step - 1) as StepIndex)}>
                        Back
                      </Button>
                    )}
                    <Button type="submit" loading={placing}>
                      {step === 0 ? "Continue to payment" : step === 1 ? "Continue to review" : `Place order · ${gbp(total)}`}
                    </Button>
                  </CardFooter>
                </Card>
              </form>

              <Card className="hidden lg:sticky lg:top-gap-12 lg:flex">
                <CardHeader>
                  <CardTitle>Order summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <OrderSummaryContent delivery={delivery} speed={shipping.speed} />
                </CardContent>
              </Card>
            </div>
          </>
        )}

        <section aria-labelledby="faq-heading" className="flex flex-col gap-gap-9">
          <Typography as="h2" id="faq-heading" variant="subtitle-medium" tone="strong">
            Questions about your order
          </Typography>
          <AccordionGroup>
            <Accordion title="How long does shipping take?">
              <p>
                We print within one working day of your order. Standard delivery takes 3–5 working days after that, Express takes 2 and Next
                day arrives the following working day. Orders placed on a weekend or public holiday go to print the next working day.
              </p>
            </Accordion>
            <Accordion title="Can I return or reprint an order?">
              <p>
                Prints are made to order, so we can&apos;t take returns for a change of mind. If something arrives damaged or doesn&apos;t
                match your proof, email us a photo within 14 days and we&apos;ll reprint it free of charge.
              </p>
            </Accordion>
            <Accordion title="Which file formats can I upload?">
              <p>
                Print-ready PDF (PDF/X-1a or PDF/X-4) works best. We also take PNG, JPG and TIFF at 300 dpi or more. Add 3 mm bleed on every
                edge and keep text 3 mm inside the trim line.
              </p>
            </Accordion>
          </AccordionGroup>
        </section>
      </div>

      <StatusModal open={confirmOpen} onOpenChange={setConfirmOpen}>
        <StatusModalContent
          type="success"
          title="Order placed"
          description={`Your order number is ${orderNumber ?? ""}. We've emailed a confirmation to ${shipping.email}, and your prints ship on Tuesday 1 December.`}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            confirmationRef.current?.focus();
          }}
          actions={
            <StatusModalClose asChild>
              <Button size="small">View order</Button>
            </StatusModalClose>
          }
        />
      </StatusModal>
    </main>
  );
}

/* ---------- Steps ---------- */

type HeadingRef = React.RefObject<HTMLHeadingElement | null>;

function StepHeader({ headingRef, title, description }: { headingRef: HeadingRef; title: string; description: string }) {
  return (
    <CardHeader>
      <div>
        <CardTitle ref={headingRef} tabIndex={-1} className="outline-none">
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </div>
    </CardHeader>
  );
}

function ShippingStep({
  headingRef,
  shipping,
  errors,
  update,
}: {
  headingRef: HeadingRef;
  shipping: Shipping;
  errors: Errors;
  update: <K extends keyof Shipping>(key: K, value: Shipping[K]) => void;
}) {
  return (
    <>
      <StepHeader headingRef={headingRef} title="Shipping" description="Where should we send your prints?" />
      <CardContent className="grid gap-gap-11">
        <div className="grid gap-gap-11 sm:grid-cols-2">
          <Input
            label="Full name"
            autoComplete="name"
            value={shipping.name}
            error={errors.name}
            onChange={(e) => update("name", e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            helperText="We send the order confirmation here."
            value={shipping.email}
            error={errors.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </div>
        <Input
          label="Street address"
          autoComplete="address-line1"
          value={shipping.street}
          error={errors.street}
          onChange={(e) => update("street", e.target.value)}
        />
        <Input
          label="Flat, suite or unit"
          optional
          autoComplete="address-line2"
          value={shipping.flat}
          onChange={(e) => update("flat", e.target.value)}
        />
        <div className="grid gap-gap-11 sm:grid-cols-2">
          <Input
            label="Town or city"
            autoComplete="address-level2"
            value={shipping.city}
            error={errors.city}
            onChange={(e) => update("city", e.target.value)}
          />
          <Input
            label="Postcode"
            autoComplete="postal-code"
            value={shipping.postcode}
            error={errors.postcode}
            onChange={(e) => update("postcode", e.target.value)}
          />
        </div>
        <Select label="Country" value={shipping.country} error={errors.country} onValueChange={(v) => update("country", v)}>
          {COUNTRIES.map((c) => (
            <SelectItem key={c.value} value={c.value}>
              {c.label}
            </SelectItem>
          ))}
        </Select>
        <Divider />
        <RadioGroup label="Delivery speed" value={shipping.speed} onValueChange={(v) => update("speed", v as Speed)}>
          {(Object.keys(SPEEDS) as Speed[]).map((key) => (
            <RadioButton
              key={key}
              value={key}
              label={`${SPEEDS[key].label} · ${gbp(SPEEDS[key].price)}`}
              description={SPEEDS[key].description}
            />
          ))}
        </RadioGroup>
      </CardContent>
    </>
  );
}

function PaymentStep({
  headingRef,
  payment,
  errors,
  update,
}: {
  headingRef: HeadingRef;
  payment: Payment;
  errors: Errors;
  update: <K extends keyof Payment>(key: K, value: Payment[K]) => void;
}) {
  return (
    <>
      <StepHeader headingRef={headingRef} title="Payment" description="You won't be charged until you place the order." />
      <CardContent className="grid gap-gap-11">
        <RadioGroup label="Payment method" value={payment.method} onValueChange={(v) => update("method", v as Payment["method"])}>
          <RadioButton value="card" label="Credit or debit card" description="Visa, Mastercard or American Express." />
          <RadioButton value="invoice" label="Invoice" description="For business accounts. Pay by bank transfer within 30 days." />
        </RadioGroup>
        <Divider />
        {payment.method === "card" ? (
          <>
            <Input
              label="Name on card"
              autoComplete="cc-name"
              value={payment.cardName}
              error={errors.cardName}
              onChange={(e) => update("cardName", e.target.value)}
            />
            <Input
              label="Card number"
              inputMode="numeric"
              autoComplete="cc-number"
              value={payment.cardNumber}
              error={errors.cardNumber}
              onChange={(e) => update("cardNumber", e.target.value)}
            />
            <div className="grid gap-gap-11 sm:grid-cols-2">
              <Input
                label="Expiry date"
                helperText="MM/YY"
                inputMode="numeric"
                autoComplete="cc-exp"
                value={payment.expiry}
                error={errors.expiry}
                onChange={(e) => update("expiry", e.target.value)}
              />
              <Input
                label="Security code"
                helperText="3 digits on the back of the card"
                inputMode="numeric"
                autoComplete="cc-csc"
                value={payment.cvc}
                error={errors.cvc}
                onChange={(e) => update("cvc", e.target.value)}
              />
            </div>
          </>
        ) : (
          <>
            <Input
              label="Company name"
              autoComplete="organization"
              value={payment.company}
              error={errors.company}
              onChange={(e) => update("company", e.target.value)}
            />
            <div className="grid gap-gap-11 sm:grid-cols-2">
              <Input label="VAT number" optional value={payment.vat} onChange={(e) => update("vat", e.target.value)} />
              <Input label="Purchase order number" optional value={payment.po} onChange={(e) => update("po", e.target.value)} />
            </div>
          </>
        )}
        <Checkbox
          label="Billing address is the same as shipping"
          checked={payment.sameBilling}
          onCheckedChange={(c) => update("sameBilling", c === true)}
        />
        {!payment.sameBilling && (
          <div className="grid gap-gap-11">
            <Input
              label="Billing street address"
              autoComplete="billing address-line1"
              value={payment.billStreet}
              error={errors.billStreet}
              onChange={(e) => update("billStreet", e.target.value)}
            />
            <div className="grid gap-gap-11 sm:grid-cols-2">
              <Input
                label="Billing town or city"
                autoComplete="billing address-level2"
                value={payment.billCity}
                error={errors.billCity}
                onChange={(e) => update("billCity", e.target.value)}
              />
              <Input
                label="Billing postcode"
                autoComplete="billing postal-code"
                value={payment.billPostcode}
                error={errors.billPostcode}
                onChange={(e) => update("billPostcode", e.target.value)}
              />
            </div>
            <Select
              label="Billing country"
              value={payment.billCountry}
              error={errors.billCountry}
              onValueChange={(v) => update("billCountry", v)}
            >
              {COUNTRIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </Select>
          </div>
        )}
      </CardContent>
    </>
  );
}

function ReviewStep({
  headingRef,
  shipping,
  payment,
  delivery,
  total,
  note,
  onNoteChange,
  terms,
  onTermsChange,
  error,
  onEdit,
}: {
  headingRef: HeadingRef;
  shipping: Shipping;
  payment: Payment;
  delivery: number;
  total: number;
  note: string;
  onNoteChange: (v: string) => void;
  terms: boolean;
  onTermsChange: (v: boolean) => void;
  error?: string;
  onEdit: (step: StepIndex) => void;
}) {
  const last4 = payment.cardNumber.replace(/\s/g, "").slice(-4);
  return (
    <>
      <StepHeader
        headingRef={headingRef}
        title="Review"
        description="Check your files, quantities and details before you place the order."
      />
      <CardContent className="grid gap-gap-11">
        <Table aria-label="Order lines" className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>Print file</TableHead>
              <TableHead numeric align="start" className="hidden w-size-20 sm:table-cell">
                Qty
              </TableHead>
              <TableHead numeric className="w-size-22">
                Price
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {LINES.map((line) => (
              <TableRow key={line.id}>
                <TableCell>
                  <div className="flex items-center gap-gap-7">
                    <Thumbnail type={line.fileType} size="large" />
                    <div className="min-w-0">
                      <div className="truncate">{line.name}</div>
                      <div className="truncate type-body-small text-secondary">
                        <span className="sm:hidden">Qty {line.qty} · </span>
                        {line.file}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell numeric align="start" className="hidden sm:table-cell">
                  {line.qty}
                </TableCell>
                <TableCell numeric>{gbp(line.price)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Totals delivery={delivery} speed={shipping.speed} total={total} />

        <Divider />

        <div className="grid gap-gap-11 sm:grid-cols-2">
          <div className="flex flex-col gap-gap-3">
            <Typography as="h3" variant="label-strong-small" tone="strong">
              Ship to
            </Typography>
            <Typography variant="body-medium">
              {shipping.name}, {shipping.street}
              {shipping.flat ? `, ${shipping.flat}` : ""}, {shipping.city} {shipping.postcode}, {countryName(shipping.country)}
            </Typography>
            <Typography variant="body-medium" tone="subtle">
              {SPEEDS[shipping.speed].label} delivery · {SPEEDS[shipping.speed].description}
            </Typography>
            <div>
              <LinkButton onClick={() => onEdit(0)} aria-label="Change shipping details">
                Change
              </LinkButton>
            </div>
          </div>
          <div className="flex flex-col gap-gap-3">
            <Typography as="h3" variant="label-strong-small" tone="strong">
              Pay with
            </Typography>
            <Typography variant="body-medium">
              {payment.method === "card" ? `Card ending ${last4}` : `Invoice to ${payment.company}`}
            </Typography>
            <Typography variant="body-medium" tone="subtle">
              {payment.sameBilling
                ? "Billing address same as shipping"
                : `Billing: ${payment.billStreet}, ${payment.billCity} ${payment.billPostcode}`}
            </Typography>
            <div>
              <LinkButton onClick={() => onEdit(1)} aria-label="Change payment details">
                Change
              </LinkButton>
            </div>
          </div>
        </div>

        <Divider />

        <TextArea
          label="Note to the printer"
          optional
          helperText="Colour matching, trimming or packing requests."
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
        />

        <CheckboxGroup error={error}>
          <Checkbox
            label="I've checked my proofs and accept the terms of sale"
            checked={terms}
            aria-invalid={error ? true : undefined}
            onCheckedChange={(c) => onTermsChange(c === true)}
          />
        </CheckboxGroup>
      </CardContent>
    </>
  );
}

/* ---------- Order summary ---------- */

function Totals({ delivery, speed, total }: { delivery: number; speed: Speed; total: number }) {
  return (
    <div className="flex flex-col gap-gap-5">
      <dl className="m-0 flex flex-col gap-gap-5">
        <div className="flex items-center justify-between gap-gap-5">
          <Typography as="dt" variant="label-small" tone="subtle">
            Subtotal
          </Typography>
          <Typography as="dd" variant="number-small" className="m-0">
            {gbp(SUBTOTAL)}
          </Typography>
        </div>
        <div className="flex items-center justify-between gap-gap-5">
          <Typography as="dt" variant="label-small" tone="subtle">
            Delivery ({SPEEDS[speed].label})
          </Typography>
          <Typography as="dd" variant="number-small" className="m-0">
            {gbp(delivery)}
          </Typography>
        </div>
        <div className="flex items-center justify-between gap-gap-5">
          <Typography as="dt" variant="label-strong-small" tone="strong">
            Total
          </Typography>
          <Typography as="dd" variant="number-strong-large" tone="strong" className="m-0">
            {gbp(total)}
          </Typography>
        </div>
      </dl>
      <Typography variant="caption-medium" tone="subtle" className="text-right">
        Includes {gbp(total / 6)} VAT
      </Typography>
    </div>
  );
}

function OrderSummaryContent({ delivery, speed }: { delivery: number; speed: Speed }) {
  return (
    <div className="flex w-full flex-col gap-gap-11">
      <ul className="m-0 flex list-none flex-col gap-gap-7 p-gap-0">
        {LINES.map((line) => (
          <li key={line.id} className="flex items-center gap-gap-7">
            <Thumbnail type={line.fileType} size="large" />
            <div className="flex min-w-0 flex-1 flex-col">
              <Typography variant="label-strong-small" tone="strong">
                {line.name}
              </Typography>
              <Typography variant="caption-medium" tone="subtle" className="truncate">
                {line.qty} × {line.spec}
              </Typography>
            </div>
            <Typography variant="number-small" tone="strong">
              {gbp(line.price)}
            </Typography>
          </li>
        ))}
      </ul>
      <Divider />
      <Totals delivery={delivery} speed={speed} total={SUBTOTAL + delivery} />
    </div>
  );
}
