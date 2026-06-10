import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Textarea } from "./Textarea";
import { Label } from "../Label/Label";
import { Button } from "../Button/Button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "../form/Form";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Multi-line text input mirroring `Input` styling, with a min-height and vertical resize. Reflects validation via `aria-invalid` and integrates with the `Form` primitives (react-hook-form + zod).",
      },
    },
  },
  argTypes: {
    disabled: { control: "boolean" },
    placeholder: { control: "text" },
    rows: { control: "number" },
  },
  args: { placeholder: "Enter a message…" },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <Textarea {...args} className="w-80" />,
};

export const Rows: Story = {
  render: (args) => (
    <div className="flex w-80 flex-col gap-3">
      <Textarea {...args} rows={2} placeholder="2 rows" />
      <Textarea {...args} rows={4} placeholder="4 rows" />
      <Textarea {...args} rows={6} placeholder="6 rows" />
    </div>
  ),
};

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="bio">Bio</Label>
      <Textarea {...args} id="bio" placeholder="Tell us about yourself" />
    </div>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <Textarea {...args} disabled className="w-80" value="Read only content" />
  ),
};

const schema = z.object({
  feedback: z
    .string()
    .min(10, "Feedback must be at least 10 characters"),
});
type FormValues = z.infer<typeof schema>;

/** Validated field with a zod minimum-length rule via the Form primitives. */
export const WithValidation: Story = {
  render: () => {
     
    const form = useForm<FormValues>({
      resolver: zodResolver(schema),
      defaultValues: { feedback: "" },
      mode: "onTouched",
    });
    return (
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(() => {})}
          className="w-80 space-y-4"
          noValidate
        >
          <FormField
            control={form.control}
            name="feedback"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Feedback</FormLabel>
                <FormControl>
                  <Textarea placeholder="Share your thoughts" {...field} />
                </FormControl>
                <FormDescription>At least 10 characters.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </form>
      </Form>
    );
  },
};
