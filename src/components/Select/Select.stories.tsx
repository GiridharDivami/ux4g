import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "./Select";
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
  title: "Forms/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Select built on Radix with a styled trigger (ChevronDown), grouped items, selected-item check icon and three trigger sizes. Integrates with the `Form` primitives (react-hook-form + zod).",
      },
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-64" aria-label="State">
        <SelectValue placeholder="Select a state" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="dl">Delhi</SelectItem>
        <SelectItem value="mh">Maharashtra</SelectItem>
        <SelectItem value="ka">Karnataka</SelectItem>
        <SelectItem value="tn">Tamil Nadu</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((s) => (
        <Select key={s}>
          <SelectTrigger size={s} className="w-64" aria-label={`Size ${s}`}>
            <SelectValue placeholder={`Size ${s}`} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      ))}
    </div>
  ),
};

export const Grouped: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-64" aria-label="Region">
        <SelectValue placeholder="Select a city" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North</SelectLabel>
          <SelectItem value="delhi">Delhi</SelectItem>
          <SelectItem value="chandigarh">Chandigarh</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>South</SelectLabel>
          <SelectItem value="chennai">Chennai</SelectItem>
          <SelectItem value="bengaluru">Bengaluru</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-64" aria-label="Disabled">
        <SelectValue placeholder="Unavailable" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
  ),
};

const schema = z.object({
  state: z.string().min(1, "Please select a state"),
});
type FormValues = z.infer<typeof schema>;

/** Required select validated with zod via the Form primitives. */
export const WithValidation: Story = {
  render: () => {
     
    const form = useForm<FormValues>({
      resolver: zodResolver(schema),
      defaultValues: { state: "" },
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
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>State</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  name={field.name}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a state" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="dl">Delhi</SelectItem>
                    <SelectItem value="mh">Maharashtra</SelectItem>
                    <SelectItem value="ka">Karnataka</SelectItem>
                  </SelectContent>
                </Select>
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
