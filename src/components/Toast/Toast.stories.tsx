import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Toast, ToastProvider, useToast } from "./Toast";
import * as React from "react";
import { Button } from "../Button/Button";
import { SidePanel, SidePanelBody, SidePanelContent, SidePanelFooter, SidePanelHeader, SidePanelTrigger } from "../SidePanel/SidePanel";

const statuses = ["neutral", "info", "positive", "error"] as const;

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  tags: ["autodocs"],
  args: { title: "Changes saved", status: "positive", emphasis: "high", dismissible: true },
  argTypes: {
    status: { control: "select", options: statuses, description: "Figma: Status" },
    emphasis: { control: "inline-radio", options: ["high", "low"], description: "Figma: Emphasis" },
  },
};
export default meta;
type Story = StoryObj<typeof Toast>;

export const Playground: Story = {};

export const AllStatuses: Story = {
  render: (args) => (
    <div className="grid gap-gap-7">
      {statuses.map((status) => (
        <Toast key={status} {...args} status={status} title={`${status} message`} actionLabel="Undo" />
      ))}
      {statuses.map((status) => (
        <Toast key={`low-${status}`} {...args} emphasis="low" status={status} title={`${status} message`} description="Supporting detail goes here." />
      ))}
    </div>
  ),
};

/** Real usage: wrap the app once in ToastProvider, then call show(). */
export const Live: Story = {
  render: () => {
    const Demo = () => {
      const { show } = useToast();
      return <Button onClick={() => show({ status: "positive", title: "Message sent", actionLabel: "Undo" })}>Send message</Button>;
    };
    return (
      <ToastProvider>
        <Demo />
      </ToastProvider>
    );
  },
};

/**
 * Undo over a modal SidePanel. Approve shows a toast; pressing Undo (mouse) keeps the panel open, and from inside
 * the panel F8 moves focus to Undo — Enter runs it, Escape or F8 returns to the panel. The action closes its toast.
 */
export const OverASidePanel: Story = {
  render: () => {
    const Demo = () => {
      const { show } = useToast();
      const [state, setState] = React.useState<"Waiting" | "Approved">("Waiting");
      return (
        <SidePanel>
          <SidePanelTrigger asChild>
            <Button>Open request</Button>
          </SidePanelTrigger>
          <SidePanelContent>
            <SidePanelHeader title="Fix the boiler at 14 Ashgrove" description={`Status: ${state}`} />
            <SidePanelBody>
              <p className="m-0 type-body-medium text-body">The agent wants to book a plumber for Thursday morning.</p>
            </SidePanelBody>
            <SidePanelFooter>
              <Button
                disabled={state === "Approved"}
                onClick={() => {
                  setState("Approved");
                  show({ status: "positive", title: "Request approved", actionLabel: "Undo", onAction: () => setState("Waiting") });
                }}
              >
                Approve
              </Button>
            </SidePanelFooter>
          </SidePanelContent>
        </SidePanel>
      );
    };
    return (
      <ToastProvider>
        <Demo />
      </ToastProvider>
    );
  },
};
