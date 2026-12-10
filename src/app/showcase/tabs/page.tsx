"use client";

import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger, Typography } from "@omostical/studio-kit";
import { Stage } from "../Stage";

const sections = [
  { value: "payroll", label: "Payroll", text: "Next run on 28 December: £4,820.00 gross, paid to the account ending 4471." },
  { value: "time-off", label: "Time off", text: "14 of 25 days left this year. One request waiting for approval." },
  { value: "expenses", label: "Expenses", text: "Two claims this month, £186.40 in total, both approved." },
  { value: "documents", label: "Documents", text: "Contract, right-to-work check and three payslips." },
];

/** Scene: Regular tabs across a profile, and Pill tabs filtering the people list; the indicator slides on both. */
export default function TabsScene() {
  return (
    <Stage title="A person's profile" description="Tabs: underline tabs across a profile, pill tabs filtering a list.">
      <div className="flex w-full max-w-md flex-col gap-gap-14">
        <Tabs defaultValue="payroll">
          <TabsList aria-label="Profile sections" divider>
            {sections.map((section) => (
              <TabsTrigger key={section.value} value={section.value}>
                {section.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {sections.map((section) => (
            <TabsContent key={section.value} value={section.value} className="pt-gap-9">
              <Typography variant="body-medium" tone="subtle">
                {section.text}
              </Typography>
            </TabsContent>
          ))}
        </Tabs>

        <Tabs defaultValue="contractor" variant="pill" size="small">
          <TabsList aria-label="People">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="employee">Employees</TabsTrigger>
            <TabsTrigger value="contractor">Contractors</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="pt-gap-9">
            <Typography variant="body-medium" tone="subtle">8 people in the Lisbon team.</Typography>
          </TabsContent>
          <TabsContent value="employee" className="pt-gap-9">
            <Typography variant="body-medium" tone="subtle">5 employees on the UK payroll.</Typography>
          </TabsContent>
          <TabsContent value="contractor" className="pt-gap-9">
            <Typography variant="body-medium" tone="subtle">3 contractors, invoiced monthly.</Typography>
          </TabsContent>
        </Tabs>
      </div>
    </Stage>
  );
}
