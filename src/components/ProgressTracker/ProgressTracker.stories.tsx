import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProgressTracker } from "./ProgressTracker";

const meta: Meta<typeof ProgressTracker> = {
  title: "Components/ProgressTracker",
  component: ProgressTracker,
  tags: ["autodocs"],
  args: { label: "Invoice status", stages: ["Draft", "In review", "Approved", "Paid"], current: 2, status: "in-progress" },
  argTypes: { status: { control: "inline-radio", options: ["in-progress", "danger", "completed"] } },
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ProgressTracker>;

export const InProgress: Story = {};
export const Danger: Story = { args: { current: 3, status: "danger" } };
export const Completed: Story = { args: { status: "completed" } };
