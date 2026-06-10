import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from "lucide-react";
import { ButtonGroup } from "./ButtonGroup";
import { Button } from "@/components/Button/Button";

const meta = {
  title: "Components/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Groups a series of `Button`s into a single attached, segmented control with merged inner borders and radii. Supports horizontal/vertical orientation and a `size` passthrough. Always provide an `aria-label`.",
      },
    },
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    attached: { control: "boolean" },
  },
  args: { orientation: "horizontal", attached: true, "aria-label": "Text actions" },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Left</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical", "aria-label": "Vertical actions" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Top</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Bottom</Button>
    </ButtonGroup>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-4">
      <ButtonGroup {...args} size="sm" aria-label="Small group">
        <Button variant="outline">One</Button>
        <Button variant="outline">Two</Button>
        <Button variant="outline">Three</Button>
      </ButtonGroup>
      <ButtonGroup {...args} size="md" aria-label="Medium group">
        <Button variant="outline">One</Button>
        <Button variant="outline">Two</Button>
        <Button variant="outline">Three</Button>
      </ButtonGroup>
      <ButtonGroup {...args} size="lg" aria-label="Large group">
        <Button variant="outline">One</Button>
        <Button variant="outline">Two</Button>
        <Button variant="outline">Three</Button>
      </ButtonGroup>
    </div>
  ),
};

export const MixedTones: Story = {
  render: (args) => (
    <ButtonGroup {...args} aria-label="Decision">
      <Button tone="success">Approve</Button>
      <Button tone="warning">Hold</Button>
      <Button tone="danger">Reject</Button>
    </ButtonGroup>
  ),
};

export const Toolbar: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div role="toolbar" aria-label="Formatting" className="flex gap-3">
      <ButtonGroup aria-label="Text style">
        <Button variant="outline" size="icon" aria-label="Bold">
          <Bold />
        </Button>
        <Button variant="outline" size="icon" aria-label="Italic">
          <Italic />
        </Button>
        <Button variant="outline" size="icon" aria-label="Underline">
          <Underline />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Alignment">
        <Button variant="outline" size="icon" aria-label="Align left">
          <AlignLeft />
        </Button>
        <Button variant="outline" size="icon" aria-label="Align center">
          <AlignCenter />
        </Button>
        <Button variant="outline" size="icon" aria-label="Align right">
          <AlignRight />
        </Button>
      </ButtonGroup>
    </div>
  ),
};
