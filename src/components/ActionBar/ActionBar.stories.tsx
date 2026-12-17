import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../Button";
import { DropdownMenuItem } from "../DropdownMenu";
import { ActionBar } from "./ActionBar";

const meta: Meta<typeof ActionBar> = {
  title: "Components/ActionBar",
  component: ActionBar,
  tags: ["autodocs"],
  args: { count: 3, floating: false, onClear: () => {} },
};
export default meta;
type Story = StoryObj<typeof ActionBar>;

/** Three rows selected: clear, count, actions and a More menu. Danger last. */
export const Default: Story = {
  render: (args) => (
    <ActionBar {...args} moreActions={<><DropdownMenuItem>Duplicate</DropdownMenuItem><DropdownMenuItem>Move to…</DropdownMenuItem></>}>
      <Button size="small" variant="secondary" appearance="border">Export</Button>
      <Button size="small" variant="secondary" appearance="border">Archive</Button>
      <Button size="small" variant="danger" appearance="border">Delete</Button>
    </ActionBar>
  ),
};

/** At 0 the bar is gone; only the live region stays in the page. */
export const NothingSelected: Story = { args: { count: 0 } };
