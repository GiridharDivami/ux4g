import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper, type StepItem } from "./Stepper";

const meta = {
  title: "Components/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UX4G stepper visualises progress through a sequence of process milestones. Renders semantically as an `ol`/`li` list with `aria-current=\"step\"` on the active milestone. Completed steps show a check, errored steps an X, others their number. Supports `horizontal` and `vertical` orientations.",
      },
    },
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps: StepItem[] = [
  { label: "Account", description: "Create your login", status: "complete" },
  { label: "Profile", description: "Personal details", status: "complete" },
  { label: "Verification", description: "Aadhaar / OTP", status: "current" },
  { label: "Review", description: "Confirm & submit", status: "upcoming" },
];

export const Playground: Story = {
  args: { orientation: "horizontal", steps },
};

export const Vertical: Story = {
  args: { orientation: "vertical", steps },
};

export const WithError: Story = {
  args: {
    orientation: "horizontal",
    steps: [
      { label: "Upload", description: "Documents received", status: "complete" },
      { label: "Validation", description: "Signature mismatch", status: "error" },
      { label: "Approval", description: "Pending officer", status: "upcoming" },
    ],
  },
};
