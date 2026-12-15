import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Building2, User, Users } from "@/icons";
import { Badge } from "../Badge";
import { SelectTile, SelectTileGroup } from "./SelectTile";

const meta: Meta<typeof SelectTileGroup> = {
  title: "Components/SelectTile",
  component: SelectTileGroup,
  tags: ["autodocs"],
  decorators: [(Story) => <div className="w-screen max-w-3xl p-gap-9"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof SelectTileGroup>;

function Plans() {
  const [plan, setPlan] = useState("team");
  return (
    <SelectTileGroup label="Choose a plan" value={plan} onValueChange={setPlan}>
      <SelectTile value="solo" entity={<User />} title="Solo" suffix="£0" description="One person, up to 3 projects." />
      <SelectTile value="team" entity={<Users />} title="Team" suffix="£12 / seat" description="Shared projects, roles and comments." />
      <SelectTile value="business" entity={<Building2 />} title="Business" suffix={<Badge status="info" size="small">Talk to us</Badge>} description="SSO, audit log and a named contact." />
    </SelectTileGroup>
  );
}
export const Single: Story = { render: () => <Plans /> };

export const Multiple: Story = {
  render: () => (
    <SelectTileGroup type="multiple" label="What will you use it for?" columns={2} defaultValue={["design"]}>
      <SelectTile value="design" title="Design reviews" description="Comment on screens with your team." />
      <SelectTile value="handoff" title="Developer handoff" description="Specs, tokens and code snippets." />
      <SelectTile value="research" title="Research" description="Collect and tag interview notes." />
      <SelectTile value="docs" title="Docs" disabled description="Coming soon." />
    </SelectTileGroup>
  ),
};
