import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  ArrowUpRight,
  BarChart3,
  Box,
  ChevronDown,
  Copy,
  Download,
  MoreHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  Share2,
  Trash2,
} from "@/icons";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuProgress,
  DropdownMenuSearch,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./DropdownMenu";

const meta: Meta<typeof DropdownMenu> = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof DropdownMenu>;

/** Row actions behind one "More" button, destructive action last. */
export const RowActions: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton
          icon={<MoreHorizontal />}
          aria-label="More actions for order 1042"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem icon={<RotateCcw />}>Reorder</DropdownMenuItem>
        <DropdownMenuItem icon={<Download />} shortcut="⌘D">
          Download invoice
        </DropdownMenuItem>
        <DropdownMenuItem
          icon={<Box />}
          suffix={<ArrowUpRight />}
          aria-label="Track parcel, opens the courier's site"
        >
          Track parcel
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} description="Copies the order number">
          Copy order ID
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={<Share2 />}>
            Share
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem icon={<Pencil />} disabled>
          Edit (shipped orders are locked)
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" icon={<Trash2 />}>
          Cancel order
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

function Options() {
  const [sort, setSort] = React.useState("newest");
  const [columns, setColumns] = React.useState({
    date: true,
    amount: true,
    status: false,
  });
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" appearance="border">
          View options
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="newest">
            Newest first
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="oldest">
            Oldest first
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="amount">Amount</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Columns</DropdownMenuLabel>
        {(Object.keys(columns) as (keyof typeof columns)[]).map((key) => (
          <DropdownMenuCheckboxItem
            key={key}
            checked={columns[key]}
            onCheckedChange={(on) =>
              setColumns((c) => ({ ...c, [key]: on === true }))
            }
            onSelect={(e) => e.preventDefault()}
          >
            {key[0].toUpperCase() + key.slice(1)}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Single Select (radio, check on the right) and Multi Select (checkbox on the left) groups. */
export const SelectionGroups: Story = { render: () => <Options /> };

const labels = [
  "Bug",
  "Design",
  "Docs",
  "Feature",
  "Marketing",
  "Performance",
  "Research",
  "Security",
];

/**
 * Figma Type=Selection: Search at the top, Select All (indeterminate when only some are on), multi-select options,
 * and Create at the end. Typing filters; ↓ moves from the field to the first option.
 */
export const SearchableSelection: Story = {
  render: () => {
    const [query, setQuery] = React.useState("");
    const [picked, setPicked] = React.useState<string[]>(["Design"]);
    const shown = labels.filter((l) =>
      l.toLowerCase().includes(query.toLowerCase()),
    );
    const all =
      picked.length === labels.length
        ? true
        : picked.length === 0
          ? false
          : "indeterminate";
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="secondary"
            appearance="border"
            suffixIcon={<ChevronDown />}
          >
            Labels{picked.length ? ` (${picked.length})` : ""}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuSearch
            label="Filter labels"
            placeholder="Search labels"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query === "" && (
            <>
              <DropdownMenuCheckboxItem
                checked={all}
                onCheckedChange={() => setPicked(all === true ? [] : labels)}
                onSelect={(e) => e.preventDefault()}
              >
                Select all
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
            </>
          )}
          {shown.map((l) => (
            <DropdownMenuCheckboxItem
              key={l}
              checked={picked.includes(l)}
              onCheckedChange={(on) =>
                setPicked((p) => (on ? [...p, l] : p.filter((x) => x !== l)))
              }
              onSelect={(e) => e.preventDefault()}
            >
              {l}
            </DropdownMenuCheckboxItem>
          ))}
          {shown.length === 0 && (
            <p className="m-0 px-gap-5 py-gap-3 type-body-medium text-secondary">
              No labels match “{query}”.
            </p>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem icon={<Plus />}>
            {query ? `Create “${query}”` : "Create label"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

/** Figma Menu Item Type=Progress: a read-only usage line, e.g. in an account menu. */
export const WithProgress: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          appearance="border"
          prefixIcon={<BarChart3 />}
        >
          Usage
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuProgress
          label="Views"
          value={71}
          valueText="8,495 / 12K"
          description="Monthly usage resets in 14 days."
        />
        <DropdownMenuSeparator />
        <DropdownMenuItem>Upgrade plan</DropdownMenuItem>
        <DropdownMenuItem>View billing</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
