import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info } from "lucide-react";
import { Button } from "@/components/Button/Button";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  SimpleTooltip,
} from "./Tooltip";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Radix-powered **Tooltip**: a small hint shown on hover or focus. Compose `TooltipProvider` + `Tooltip` + `TooltipTrigger` + `TooltipContent`, or use the `SimpleTooltip` convenience wrapper that bundles them all.",
      },
    },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Add to your library</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const Sides: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <TooltipProvider delayDuration={0}>
      <div className="flex flex-wrap items-center justify-center gap-4 p-16">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline" className="capitalize">
                {side}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};

export const SimpleTooltipExample: Story = {
  render: () => (
    <SimpleTooltip label="More information" delayDuration={0}>
      <Button variant="ghost" size="icon" aria-label="Info">
        <Info />
      </Button>
    </SimpleTooltip>
  ),
};
