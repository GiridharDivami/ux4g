import type { Meta, StoryObj } from "@storybook/react-vite";
import { Settings } from "lucide-react";
import { Button } from "@/components/Button/Button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
} from "./Popover";

const meta = {
  title: "Components/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Radix-powered **Popover**: a floating panel anchored to a trigger. Compose `Popover` + `PopoverTrigger` + `PopoverContent`. Content portals to `document.body`, supports `align`/`side`, and animates on `data-[state]`.",
      },
    },
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="text-sm text-muted-foreground">
          This is a popover. It floats above the page and closes on outside
          click or Escape.
        </p>
      </PopoverContent>
    </Popover>
  ),
};

export const WithForm: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Settings">
          <Settings />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="space-y-4">
        <div className="space-y-1">
          <h4 className="text-sm font-medium">Display settings</h4>
          <p className="text-xs text-muted-foreground">
            Adjust how the dashboard is shown.
          </p>
        </div>
        <div className="space-y-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs font-medium">Width</span>
            <input
              defaultValue="100%"
              className="h-9 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked className="size-4" />
            Compact mode
          </label>
        </div>
        <div className="flex justify-end gap-2">
          <PopoverClose asChild>
            <Button variant="ghost" tone="secondary" size="sm">
              Cancel
            </Button>
          </PopoverClose>
          <PopoverClose asChild>
            <Button size="sm">Save</Button>
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

export const Positions: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-4 p-16">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-auto">
            <p className="text-sm">Opens on the {side}.</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
};
