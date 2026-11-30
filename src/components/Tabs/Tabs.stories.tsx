import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../Button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The selected underline (Regular) or fill (Pill) is one indicator that slides between tabs in 200 ms, or moves without animating when reduced motion is on. Click or arrow between tabs to see it.",
      },
    },
  },
  args: { variant: "regular", size: "large", fullWidth: false, defaultValue: "overview" },
  argTypes: {
    variant: { control: "inline-radio", options: ["regular", "pill"], description: "Figma: Variant" },
    size: { control: "inline-radio", options: ["small", "large"], description: "Figma: Size" },
    fullWidth: { control: "boolean", description: "Figma: Full width" },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
        <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="type-body-medium">Overview content.</TabsContent>
      <TabsContent value="activity" className="type-body-medium">Activity content.</TabsContent>
      <TabsContent value="settings" className="type-body-medium">Settings content.</TabsContent>
    </Tabs>
  ),
};
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Regular: Story = {};
export const Pill: Story = { args: { variant: "pill" } };
export const FullWidth: Story = { args: { fullWidth: true } };
export const Small: Story = { args: { size: "small" } };
/** Controlled: buttons outside the tabs change the selection, and the indicator follows. */
export const Controlled: Story = {
  render: function Render(args) {
    const tabs = ["overview", "activity", "settings"];
    const [value, setValue] = React.useState("overview");
    return (
      <div className="flex flex-col gap-gap-9">
        <Tabs {...args} value={value} onValueChange={setValue}>
          <TabsList>
            {tabs.map((t) => (
              <TabsTrigger key={t} value={t} className="capitalize">
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((t) => (
            <TabsContent key={t} value={t} className="type-body-medium capitalize">
              {t} content.
            </TabsContent>
          ))}
        </Tabs>
        <Button
          variant="secondary"
          appearance="border"
          size="small"
          className="self-start"
          onClick={() => setValue(tabs[(tabs.indexOf(value) + 1) % tabs.length])}
        >
          Next tab
        </Button>
      </div>
    );
  },
  args: { variant: "pill" },
};
