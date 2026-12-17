"use client";

/**
 * Template: component prototype. Copy this folder, keep <ComponentFrame>, and replace the card with the component
 * or module you're prototyping. Size it like a section of a real page (a card about max-w-3xl), not a full screen.
 */

import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from "@/components";
import { Mail } from "@/icons";
import { ComponentFrame } from "../../ComponentFrame";

export default function ComponentTemplate() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string>();

  return (
    <ComponentFrame
      title="Invite a teammate"
      description="A small card that sends one invitation by email."
    >
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <div className="flex flex-col gap-gap-3">
            <CardTitle>Invite a teammate</CardTitle>
            <CardDescription>
              They get an email with a link to join Northwind.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Input
            label="Email"
            type="email"
            prefix={<Mail />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />
        </CardContent>
        <CardFooter className="justify-end">
          <Button
            onClick={() =>
              setError(
                email.includes("@")
                  ? undefined
                  : "Enter an email address, like sam@northwind.com.",
              )
            }
          >
            Send invite
          </Button>
        </CardFooter>
      </Card>
    </ComponentFrame>
  );
}
