import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { DatePicker, DateTimePicker } from "./DatePicker";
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
  title: "Forms/Date and Time",
  component: DatePicker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Date pickers built on `react-day-picker` inside a Radix popover. The trigger is an outline `Button` showing the formatted date (via date-fns `format`). `DatePicker` selects a single date; `DateTimePicker` adds a native time input below the calendar.",
      },
    },
  },
  argTypes: {
    placeholder: { control: "text" },
    dateFormat: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: { placeholder: "Pick a date", dateFormat: "PPP" },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | undefined>(undefined);
    return <DatePicker {...args} value={date} onChange={setDate} />;
  },
};

/** Opens with a date already selected. */
export const Preselected: Story = {
  render: (args) => {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 26));
    return <DatePicker {...args} value={date} onChange={setDate} />;
  },
};

/** Date + time selection via the `DateTimePicker`. */
export const DateTime: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(undefined);
    const [time, setTime] = useState("09:30");
    return (
      <DateTimePicker
        value={date}
        onChange={setDate}
        time={time}
        onTimeChange={setTime}
      />
    );
  },
};

const schema = z.object({
  date: z.date({ error: "Please select a date" }),
});
type FormValues = z.infer<typeof schema>;

/** Required-date validation wired with react-hook-form + zod. */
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
          className="w-72 space-y-4"
          noValidate
        >
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Appointment date</FormLabel>
                <FormControl>
                  <DatePicker value={field.value} onChange={field.onChange} />
                </FormControl>
                <FormDescription>Choose a working day.</FormDescription>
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
