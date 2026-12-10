"use client";

/**
 * Template: sign in. Copy this folder to src/app/prototypes/<slug>/, add the screen to ../../catalog.ts, then
 * replace the content. Shows: field errors that say how to fix them, focus on the first invalid field, a loading
 * button, and an alert after a failed attempt (any password except "studio-kit" fails).
 */

import * as React from "react";
import { KeyRound } from "@omostical/studio-kit/icons";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Checkbox,
  Divider,
  Input,
  LinkButton,
  Typography,
} from "@omostical/studio-kit";

export default function SignInTemplate() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState(true);
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({});
  const [failed, setFailed] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);
  const alertRef = React.useRef<HTMLDivElement>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter the email address you signed up with, like name@company.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    setFailed(false);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (password === "studio-kit") {
        setSignedIn(true);
      } else {
        setFailed(true);
        requestAnimationFrame(() => alertRef.current?.focus());
      }
    }, 900);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-gap-9 py-gap-14 sm:px-gap-12">
      <div className="flex w-full max-w-md flex-col gap-gap-12">
        <header className="text-center">
          <Typography as="h1" variant="title-small">
            {signedIn ? "You're signed in" : "Sign in to Harbour"}
          </Typography>
          <Typography variant="body-large" tone="subtle" className="mt-gap-5">
            {signedIn ? `Welcome back, ${email}.` : "Pick up where your team left off."}
          </Typography>
        </header>

        {!signedIn && (
          <Card>
            <CardContent className="flex flex-col gap-gap-11">
              {failed && (
                <div ref={alertRef} tabIndex={-1} className="rounded-container-md focus-visible:outline-none">
                  <Alert
                    status="error"
                    titleAs="h2"
                    title="That email and password don't match"
                    description="Check for typos, or reset your password. After 5 tries we pause sign-in for 15 minutes."
                  />
                </div>
              )}
              <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-gap-9">
                <Input
                  label="Email"
                  type="email"
                  autoComplete="email"
                  size="large"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                />
                <div className="grid gap-gap-3">
                  <Input
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    size="large"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={errors.password}
                  />
                  <LinkButton className="justify-self-end">Forgot your password?</LinkButton>
                </div>
                <Checkbox label="Keep me signed in on this device" checked={remember} onCheckedChange={(c) => setRemember(c === true)} />
                <Button type="submit" size="large" loading={loading} className="w-full">
                  Sign in
                </Button>
              </form>
              <Divider label="or" />
              <Button variant="secondary" appearance="border" size="large" prefixIcon={<KeyRound />} className="w-full">
                Continue with single sign-on
              </Button>
            </CardContent>
          </Card>
        )}

        {signedIn ? (
          <Button variant="secondary" appearance="border" className="self-center" onClick={() => { setSignedIn(false); setPassword(""); }}>
            Sign out
          </Button>
        ) : (
          <Typography variant="body-medium" tone="subtle" align="center">
            New to Harbour? <LinkButton size="small">Create an account</LinkButton>
          </Typography>
        )}
      </div>
    </main>
  );
}
