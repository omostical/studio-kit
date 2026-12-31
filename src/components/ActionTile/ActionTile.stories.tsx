import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Download, Plus, UserPlus } from "@/icons";
import { ActionTile } from "./ActionTile";

const meta: Meta<typeof ActionTile> = {
  title: "Components/ActionTile",
  component: ActionTile,
  tags: ["autodocs"],
  args: { title: "Create project", description: "Start from a blank board or a template.", entity: <Plus />, appearance: "border" },
  argTypes: { appearance: { control: "inline-radio", options: ["border", "filled"] } },
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ActionTile>;

export const Border: Story = {};
export const Filled: Story = { args: { appearance: "filled" } };
/** Without an entity, the arrow plays on press. */
export const TitleOnly: Story = { args: { title: "Open settings", description: undefined, entity: undefined } };
export const Set: Story = {
  render: () => (
    <div className="flex flex-col gap-gap-5">
      <ActionTile title="Create project" description="Start from a blank board or a template." entity={<Plus />} />
      <ActionTile title="Import data" description="CSV, Excel or another tool." entity={<Download />} href="#import" />
      <ActionTile title="Invite your team" description="Add people by email." entity={<UserPlus />} disabled />
    </div>
  ),
};
