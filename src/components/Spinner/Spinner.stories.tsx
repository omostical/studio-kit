import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card, CardContent } from "../Card/Card";
import { Spinner } from "./Spinner";

const meta: Meta<typeof Spinner> = {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  args: { size: "small", label: "Loading" },
  argTypes: { size: { control: "inline-radio", options: ["xsmall", "small", "medium", "large"] } },
};
export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-gap-9">
      <Spinner size="xsmall" />
      <Spinner size="small" />
      <Spinner size="medium" />
      <Spinner size="large" />
    </div>
  ),
};

/** Next to text that already says what's happening: `decorative`, so it isn't read twice. */
export const WithText: Story = {
  render: () => (
    <p className="m-0 flex items-center gap-gap-3 type-body-medium text-secondary">
      <Spinner decorative size="xsmall" />
      Saving changes…
    </p>
  ),
};

/** A panel that loads in place, when the shape of the content isn't known (otherwise use Skeleton). */
export const InPanel: Story = {
  render: () => (
    <Card className="w-size-28">
      <CardContent className="flex h-size-26 items-center justify-center">
        <Spinner size="large" label="Loading comments" />
      </CardContent>
    </Card>
  ),
};
