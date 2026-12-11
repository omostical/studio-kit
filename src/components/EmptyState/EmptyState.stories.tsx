import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Box, Plus, Search as SearchIcon } from "@/icons";
import { Button } from "../Button/Button";
import { Card, CardHeader, CardTitle } from "../Card/Card";
import { EmptyState } from "./EmptyState";

const meta: Meta<typeof EmptyState> = {
  title: "Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    size: "small",
    title: "No orders yet",
    description: "Orders show up here as soon as a customer checks out.",
  },
  argTypes: { size: { control: "inline-radio", options: ["small", "large"] } },
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  render: (args) => <EmptyState {...args} icon={<Box />} action={<Button prefixIcon={<Plus />}>Create order</Button>} />,
};

/** Inside a titled Card: the title is an h3 under the Card's h2. */
export const InCard: Story = {
  render: () => (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Recent orders</CardTitle>
      </CardHeader>
      <EmptyState
        titleAs="h3"
        icon={<Box />}
        title="No orders yet"
        description="Orders show up here as soon as a customer checks out."
        action={<Button variant="secondary" appearance="border">Share your shop link</Button>}
      />
    </Card>
  ),
};

/** A search or filter that found nothing: say what was searched, and offer the way back. */
export const NoResults: Story = {
  render: () => (
    <EmptyState
      icon={<SearchIcon />}
      title="No results for “acme”"
      description="Check the spelling, or search by order number or email instead."
      action={<Button variant="secondary" appearance="border">Clear search</Button>}
    />
  ),
};

/** A whole page with nothing in it yet. */
export const Page: Story = {
  render: () => (
    <EmptyState
      size="large"
      icon={<Box />}
      title="Add your first product"
      description="Products you add here can be sold in your shop and on invoices."
      action={
        <>
          <Button variant="secondary" appearance="border">Import from a file</Button>
          <Button prefixIcon={<Plus />}>Add product</Button>
        </>
      }
    />
  ),
};
