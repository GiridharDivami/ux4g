import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";
import { Label } from "../Label/Label";
import { Button } from "../Button/Button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../form/Form";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "RadioGroup built on Radix for mutually exclusive options. Supports vertical and horizontal layouts, disabled state, and integrates with the `Form` primitives (react-hook-form + zod).",
      },
    },
  },
  args: { disabled: false },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push notification" },
];

export const Playground: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="email">
      {options.map((o) => (
        <label key={o.value} className="flex items-center gap-2">
          <RadioGroupItem value={o.value} id={`pg-${o.value}`} />
          <Label htmlFor={`pg-${o.value}`}>{o.label}</Label>
        </label>
      ))}
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="email" className="flex gap-6">
      {options.map((o) => (
        <label key={o.value} className="flex items-center gap-2">
          <RadioGroupItem value={o.value} id={`hz-${o.value}`} />
          <Label htmlFor={`hz-${o.value}`}>{o.label}</Label>
        </label>
      ))}
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="email" disabled>
      {options.map((o) => (
        <label key={o.value} className="flex items-center gap-2">
          <RadioGroupItem value={o.value} id={`db-${o.value}`} />
          <Label htmlFor={`db-${o.value}`}>{o.label}</Label>
        </label>
      ))}
    </RadioGroup>
  ),
};

const schema = z.object({
  channel: z.enum(["email", "sms", "push"], {
    message: "Please select a contact method",
  }),
});
type FormValues = z.infer<typeof schema>;

/** Required single-select validated with a zod enum. */
export const WithValidation: Story = {
  render: () => {
     
    const form = useForm<FormValues>({
      resolver: zodResolver(schema),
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
            name="channel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred contact method</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    value={field.value}
                    name={field.name}
                  >
                    {options.map((o) => (
                      <label
                        key={o.value}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem
                          value={o.value}
                          id={`vl-${o.value}`}
                        />
                        <Label htmlFor={`vl-${o.value}`}>{o.label}</Label>
                      </label>
                    ))}
                  </RadioGroup>
                </FormControl>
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
