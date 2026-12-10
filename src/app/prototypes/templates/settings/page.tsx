"use client";

/**
 * Template: settings. Copy this folder to src/app/prototypes/<slug>/, add the screen to ../../catalog.ts, then
 * replace the content. Shows: tabs for sections, a validated form with Cancel + Save, rows of switches that apply
 * at once (with a toast), and a danger zone behind a confirmation.
 */

import * as React from "react";
import { Trash2 } from "@omostical/studio-kit/icons";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Select,
  SelectItem,
  StatusModal,
  StatusModalClose,
  StatusModalContent,
  StatusModalTrigger,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToastProvider,
  Typography,
  useToast,
} from "@omostical/studio-kit";

/* ---------- Profile form ---------- */

const savedProfile = { name: "Ada Mensah", email: "ada@harbour.example", timezone: "Europe/London" };

function ProfileForm() {
  const { show } = useToast();
  const [values, setValues] = React.useState(savedProfile);
  const [errors, setErrors] = React.useState<{ name?: string; email?: string }>({});
  const [saving, setSaving] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);

  function validate() {
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = "Enter your name as you'd like teammates to see it.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter an email address like name@company.com.";
    return next;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      show({ status: "positive", title: "Profile saved" });
    }, 800);
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit}>
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Profile</CardTitle>
            <CardDescription>How you appear to people in this workspace.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-gap-9 sm:grid-cols-2">
          <Input
            label="Full name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            error={errors.name}
          />
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            error={errors.email}
            helperText="We send sign-in links and receipts here."
          />
          <Select
            label="Time zone"
            value={values.timezone}
            onValueChange={(timezone) => setValues({ ...values, timezone })}
            helperText="Used for due dates and reminders."
          >
            <SelectItem value="Europe/London">London (GMT)</SelectItem>
            <SelectItem value="Europe/Berlin">Berlin (CET)</SelectItem>
            <SelectItem value="America/New_York">New York (EST)</SelectItem>
            <SelectItem value="Asia/Singapore">Singapore (SGT)</SelectItem>
          </Select>
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            variant="secondary"
            appearance="border"
            onClick={() => {
              setValues(savedProfile);
              setErrors({});
            }}
          >
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save changes
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

/* ---------- Notifications ---------- */

const notificationRows = [
  { id: "mentions", label: "Mentions", description: "When someone mentions you in a comment.", on: true },
  { id: "assigned", label: "Assigned to you", description: "When a task or review is assigned to you.", on: true },
  { id: "digest", label: "Weekly digest", description: "A Monday summary of what changed in your projects.", on: false },
  { id: "product", label: "Product news", description: "New features and tips, about once a month.", on: false },
];

function NotificationSettings() {
  const { show } = useToast();
  const [state, setState] = React.useState(() => Object.fromEntries(notificationRows.map((r) => [r.id, r.on])));

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Email notifications</CardTitle>
          <CardDescription>Changes apply straight away.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="py-gap-0">
        <ul className="m-0 list-none p-0">
          {notificationRows.map((row) => (
            <li key={row.id} className="border-b border-default py-gap-9 last:border-b-0">
              <Switch
                label={row.label}
                description={row.description}
                labelPosition="left"
                className="w-full justify-between"
                checked={state[row.id]}
                onCheckedChange={(on) => {
                  setState((s) => ({ ...s, [row.id]: on }));
                  show({ status: "neutral", emphasis: "high", title: `${row.label} ${on ? "on" : "off"}` });
                }}
              />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/* ---------- Security and danger zone ---------- */

function SecuritySettings() {
  const { show } = useToast();
  const [twoFactor, setTwoFactor] = React.useState(false);

  return (
    <div className="flex flex-col gap-gap-12">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Sign-in</CardTitle>
            <CardDescription>Keep your account secure.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="py-gap-0">
          <div className="flex items-start justify-between gap-gap-9 border-b border-default py-gap-9">
            <div>
              <Typography as="p" variant="label-strong-medium" tone="strong">
                Password
              </Typography>
              <Typography variant="body-small" tone="subtle">
                Last changed 3 months ago.
              </Typography>
            </div>
            <Button variant="secondary" appearance="border" size="small">
              Change password
            </Button>
          </div>
          <div className="py-gap-9">
            <Switch
              label="Two-step verification"
              description="Ask for a code from your authenticator app when you sign in."
              labelPosition="left"
              className="w-full justify-between"
              checked={twoFactor}
              onCheckedChange={setTwoFactor}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Delete workspace</CardTitle>
            <CardDescription>
              Removes Harbour &amp; Co. with its 14 projects and 1,208 files for everyone. You can&rsquo;t undo this.
            </CardDescription>
          </div>
        </CardHeader>
        <CardFooter className="justify-start">
          <StatusModal>
            <StatusModalTrigger asChild>
              <Button variant="danger" appearance="border" prefixIcon={<Trash2 />}>
                Delete workspace
              </Button>
            </StatusModalTrigger>
            <StatusModalContent
              type="danger"
              title="Delete Harbour & Co.?"
              description="14 projects and 1,208 files will be deleted for all 9 members. This can't be undone."
              actions={
                <>
                  <StatusModalClose asChild>
                    <Button variant="secondary" appearance="border">
                      Cancel
                    </Button>
                  </StatusModalClose>
                  <StatusModalClose asChild>
                    <Button variant="danger" onClick={() => show({ status: "neutral", title: "Workspace scheduled for deletion" })}>
                      Delete workspace
                    </Button>
                  </StatusModalClose>
                </>
              }
            />
          </StatusModal>
        </CardFooter>
      </Card>
    </div>
  );
}

/* ---------- Page ---------- */

export default function SettingsTemplate() {
  return (
    <ToastProvider>
      {/* Content width for this project: 896px (max-w-4xl); padding sits outside the cap (.agents/rules/screens.md). */}
      <main className="min-h-screen bg-canvas px-gap-9 py-gap-12 sm:px-gap-13 sm:py-gap-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-gap-12">
          <header>
            <Typography as="h1" variant="subtitle-medium" tone="strong">
              Settings
            </Typography>
            <Typography variant="body-medium" tone="subtle" className="mt-gap-3">
              Your profile, notifications and workspace security.
            </Typography>
          </header>
          <Tabs defaultValue="profile">
            <TabsList aria-label="Settings sections">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
            <TabsContent value="profile" className="pt-gap-12">
              <ProfileForm />
            </TabsContent>
            <TabsContent value="notifications" className="pt-gap-12">
              <NotificationSettings />
            </TabsContent>
            <TabsContent value="security" className="pt-gap-12">
              <SecuritySettings />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </ToastProvider>
  );
}
