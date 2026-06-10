import type { Meta, StoryObj } from "@storybook/react-vite";
import { Download, ArrowRight } from "lucide-react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "UX4G button with independent **tone** (semantic colour) and **variant** (solid / outline / ghost / link) axes, four sizes, and full-width support. Use `asChild` to render links styled as buttons.",
      },
    },
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["primary", "secondary", "success", "info", "warning", "danger", "dark"],
    },
    variant: {
      control: "inline-radio",
      options: ["solid", "outline", "ghost", "link"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "icon"] },
    block: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Button",
    tone: "primary",
    variant: "solid",
    size: "md",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {(["primary", "secondary", "success", "info", "warning", "danger", "dark"] as const).map(
        (tone) => (
          <Button key={tone} {...args} tone={tone}>
            {tone}
          </Button>
        ),
      )}
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {(["solid", "outline", "ghost", "link"] as const).map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button {...args}>
        <Download /> Download
      </Button>
      <Button {...args} variant="outline">
        Continue <ArrowRight />
      </Button>
      <Button {...args} size="icon" aria-label="Download">
        <Download />
      </Button>
    </div>
  ),
};

export const Block: Story = {
  args: { block: true, children: "Full-width button" },
  parameters: { layout: "padded" },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
};

export const AsLink: Story = {
  args: { asChild: true, children: undefined },
  render: (args) => (
    <Button {...args}>
      <a href="https://ux4g.gov.in" target="_blank" rel="noreferrer">
        Visit UX4G
      </a>
    </Button>
  ),
};
