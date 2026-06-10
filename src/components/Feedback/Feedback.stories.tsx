import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { FeedbackWidget } from "./Feedback";

const meta = {
  title: "Components/Feedback",
  component: FeedbackWidget,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "UX4G feedback widget: a keyboard-accessible 1–5 star rating, an optional comment field and a submit button, wired with react-hook-form + zod. Rating is required; comment is optional (max length). Shows a thank-you state after submitting.",
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    showComment: { control: "boolean" },
    maxLength: { control: "number" },
  },
  args: {
    title: "Was this page helpful?",
    showComment: true,
    maxLength: 500,
    onSubmit: fn(),
  },
} satisfies Meta<typeof FeedbackWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-96">
      <FeedbackWidget {...args} />
    </div>
  ),
};

/** Rating only — no comment field. */
export const Compact: Story = {
  args: { showComment: false, title: "Rate your experience" },
  render: (args) => (
    <div className="w-80">
      <FeedbackWidget {...args} />
    </div>
  ),
};

/**
 * After submitting (pick a rating, then Submit) the widget swaps to its
 * internal thank-you state.
 */
export const Submitted: Story = {
  render: (args) => (
    <div className="w-96">
      <FeedbackWidget {...args} />
    </div>
  ),
};
