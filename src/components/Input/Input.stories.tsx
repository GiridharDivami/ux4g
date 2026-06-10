import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "./Input";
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
  title: "Forms/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Text input with three sizes. Integrates with the `Form` primitives (react-hook-form + zod) and reflects validation state via `aria-invalid`.",
      },
    },
  },
  argTypes: {
    inputSize: { control: "inline-radio", options: ["sm", "md", "lg"] },
    type: { control: "text" },
    disabled: { control: "boolean" },
    placeholder: { control: "text" },
  },
  args: { placeholder: "Enter text…", inputSize: "md" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: (args) => <Input {...args} className="w-72" /> };

export const Sizes: Story = {
  render: (args) => (
    <div className="flex w-72 flex-col gap-3">
      <Input {...args} inputSize="sm" placeholder="Small" />
      <Input {...args} inputSize="md" placeholder="Medium" />
      <Input {...args} inputSize="lg" placeholder="Large" />
    </div>
  ),
};

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="email" required>
        Email
      </Label>
      <Input {...args} id="email" type="email" placeholder="you@gov.in" />
    </div>
  ),
};

export const Disabled: Story = {
  render: (args) => <Input {...args} disabled className="w-72" value="Read only" />,
};

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
});
type FormValues = z.infer<typeof schema>;

/** Validated field wired with react-hook-form + zod via the Form primitives. */
export const WithValidation: Story = {
  render: () => {
     
    const form = useForm<FormValues>({
      resolver: zodResolver(schema),
      defaultValues: { email: "" },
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
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@gov.in" {...field} />
                </FormControl>
                <FormDescription>We will never share your email.</FormDescription>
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
