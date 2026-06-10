import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Checkbox } from "./Checkbox";
import { Label } from "../Label/Label";
import { Button } from "../Button/Button";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormDescription,
  FormMessage,
} from "../form/Form";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Checkbox built on Radix. Supports checked, unchecked, indeterminate and disabled states, and integrates with the `Form` primitives (react-hook-form + zod).",
      },
    },
  },
  argTypes: {
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: { disabled: false },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <Checkbox {...args} aria-label="Playground checkbox" />,
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2">
        <Checkbox aria-label="unchecked" /> Unchecked
      </label>
      <label className="flex items-center gap-2">
        <Checkbox defaultChecked aria-label="checked" /> Checked
      </label>
      <label className="flex items-center gap-2">
        <Checkbox checked="indeterminate" aria-label="indeterminate" />{" "}
        Indeterminate
      </label>
      <label className="flex items-center gap-2 opacity-90">
        <Checkbox disabled aria-label="disabled" /> Disabled
      </label>
      <label className="flex items-center gap-2 opacity-90">
        <Checkbox disabled defaultChecked aria-label="disabled checked" />{" "}
        Disabled checked
      </label>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex max-w-sm items-start gap-2.5">
      <Checkbox id="newsletter" defaultChecked className="mt-0.5" />
      <div className="grid gap-1.5">
        <Label htmlFor="newsletter">Subscribe to the newsletter</Label>
        <p className="text-sm text-muted-foreground">
          Get monthly updates about new UX4G components and guidelines.
        </p>
      </div>
    </div>
  ),
};

const schema = z.object({
  terms: z.boolean().refine((v) => v === true, {
    message: "You must accept the terms to continue",
  }),
});
type FormValues = z.infer<typeof schema>;

/** Boolean field that must be `true`, validated with zod `refine`. */
export const WithValidation: Story = {
  render: () => {
     
    const form = useForm<FormValues>({
      resolver: zodResolver(schema),
      defaultValues: { terms: false },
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
            name="terms"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-start gap-2.5">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      name={field.name}
                      className="mt-0.5"
                    />
                  </FormControl>
                  <div className="grid gap-1.5">
                    <Label htmlFor={field.name}>I accept the terms</Label>
                    <FormDescription>
                      You agree to the UX4G usage guidelines.
                    </FormDescription>
                  </div>
                </div>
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
