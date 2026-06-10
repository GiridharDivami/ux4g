import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { Collapse, CollapseContent, CollapseTrigger } from "./Collapse";

const meta = {
  title: "Components/Collapse",
  component: Collapse,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UX4G **Collapse** — a single expand/collapse region built on `@radix-ui/react-collapsible`. Wrap any control (commonly a Button via `asChild`) in `CollapseTrigger` to reveal `CollapseContent`.",
      },
    },
  },
} satisfies Meta<typeof Collapse>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Collapse {...args} className="max-w-md">
      <CollapseTrigger asChild>
        <Button variant="outline">
          Toggle details <ChevronsUpDown />
        </Button>
      </CollapseTrigger>
      <CollapseContent>
        <div className="rounded-md border border-border bg-muted p-4 text-sm text-muted-foreground">
          Additional information is revealed here when the trigger is toggled.
        </div>
      </CollapseContent>
    </Collapse>
  ),
};

export const DefaultOpen: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <Collapse {...args} className="max-w-md">
      <CollapseTrigger asChild>
        <Button variant="outline">
          Toggle details <ChevronsUpDown />
        </Button>
      </CollapseTrigger>
      <CollapseContent>
        <div className="rounded-md border border-border bg-muted p-4 text-sm text-muted-foreground">
          This region starts expanded because `defaultOpen` is set.
        </div>
      </CollapseContent>
    </Collapse>
  ),
};
