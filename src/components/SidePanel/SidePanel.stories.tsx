import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Share2 } from "lucide-react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Switch } from "../Switch/Switch";
import { Card, CardContent } from "../Card/Card";
import { Input } from "../Input/Input";
import { SidePanel, SidePanelTrigger, SidePanelContent, SidePanelHeader, SidePanelBody, SidePanelFooter, SidePanelClose, SidePanelActionBar, SidePanelKeyboardFooter } from "./SidePanel";

const meta: Meta<typeof SidePanelContent> = {
  title: "Components/SidePanel",
  component: SidePanelContent,
  tags: ["autodocs"],
  args: { size: "small" },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"], description: "Figma: Size" } },
};
export default meta;
type Story = StoryObj<typeof SidePanelContent>;

/** Details type: read-only info in Cards on the subtle background, no footer. */
export const Details: Story = {
  render: (args) => (
    <SidePanel>
      <SidePanelTrigger asChild><Button>View details</Button></SidePanelTrigger>
      <SidePanelContent {...args}>
        <SidePanelHeader title="Adam Smith" description="adam.smith@example.com" />
        <SidePanelBody type="details">
          <Card><CardContent>First name: Adam · Last name: Smith · Job title: UI Designer</CardContent></Card>
        </SidePanelBody>
      </SidePanelContent>
    </SidePanel>
  ),
};

/** Form type: fields on the panel colour, footer with one Primary action and Cancel. */
export const Form: Story = {
  render: (args) => (
    <SidePanel>
      <SidePanelTrigger asChild><Button>Add employee</Button></SidePanelTrigger>
      <SidePanelContent {...args}>
        <SidePanelHeader title="Add employee" description="Step 1 of 4" />
        <SidePanelBody type="form">
          <Input label="First name" />
          <Input label="Last name" />
        </SidePanelBody>
        <SidePanelFooter>
          <Button>Save</Button>
          <SidePanelClose asChild><Button variant="secondary" appearance="border">Cancel</Button></SidePanelClose>
        </SidePanelFooter>
      </SidePanelContent>
    </SidePanel>
  ),
};

const tasks = ["Write the launch email", "Book the photo shoot", "Brief the agency"];

/** Task type: the action bar above the header, and the keyboard-hint footer. ↑ and ↓ move between tasks, ← goes back to the project. */
export const TaskWithKeyboardFooter: Story = {
  render: (args) => {
    const [i, setI] = React.useState(0);
    const [back, setBack] = React.useState(false);
    return (
      <SidePanel>
        <SidePanelTrigger asChild><Button>Open task</Button></SidePanelTrigger>
        <SidePanelContent {...args}>
          <SidePanelActionBar
            start={<Switch label="Private" />}
            end={<IconButton size="small" appearance="border" icon={<Share2 />} aria-label="Share task" />}
          />
          <SidePanelHeader title={back ? "Spring launch" : tasks[i]} description={back ? "Project · 3 tasks" : `Task ${i + 1} of ${tasks.length} · due 14 April`} />
          <SidePanelBody type="task">
            <p className="m-0">{back ? "You went back to the project." : "Use the arrow keys or the buttons in the footer."}</p>
          </SidePanelBody>
          <SidePanelKeyboardFooter
            onPrevious={!back && i > 0 ? () => setI(i - 1) : undefined}
            onNext={!back && i < tasks.length - 1 ? () => setI(i + 1) : undefined}
            onBack={back ? undefined : () => setBack(true)}
          />
        </SidePanelContent>
      </SidePanel>
    );
  },
};
