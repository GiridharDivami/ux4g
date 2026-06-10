import { useState, type ComponentProps } from "react";
import {
  DayPicker,
  type DayPickerProps,
} from "react-day-picker";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/Button/Button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";

/* ------------------------------------------------------------------ */
/* Calendar — thin styled wrapper over react-day-picker's DayPicker    */
/* ------------------------------------------------------------------ */

export type CalendarProps = DayPickerProps;

/**
 * Calendar built on `react-day-picker`'s `DayPicker`, styled with UX4G
 * semantic tokens. Use directly or inside the `DatePicker` popover.
 */
export function Calendar({ className, classNames, ...props }: CalendarProps) {
  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays
      className={cn("p-3", className)}
      classNames={{
        months: "relative flex flex-col gap-4 sm:flex-row",
        month: "flex flex-col gap-4",
        month_caption: "flex h-9 items-center justify-center px-9",
        caption_label: "text-sm font-medium text-foreground",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous: cn(
          buttonVariants({ tone: "primary", variant: "ghost", size: "icon" }),
          "size-9 text-muted-foreground hover:text-foreground",
        ),
        button_next: cn(
          buttonVariants({ tone: "primary", variant: "ghost", size: "icon" }),
          "size-9 text-muted-foreground hover:text-foreground",
        ),
        month_grid: "w-full border-collapse space-y-1",
        weekdays: "flex",
        weekday:
          "w-9 rounded-md text-[0.8rem] font-normal text-muted-foreground",
        week: "mt-2 flex w-full",
        day: cn(
          "relative size-9 p-0 text-center text-sm",
          "focus-within:relative focus-within:z-20",
        ),
        day_button: cn(
          buttonVariants({ tone: "primary", variant: "ghost", size: "icon" }),
          "size-9 rounded-md p-0 font-normal aria-selected:opacity-100",
        ),
        selected:
          "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary [&>button]:hover:text-primary-foreground",
        today: "[&>button]:bg-accent [&>button]:text-accent-foreground",
        outside: "text-muted-foreground opacity-50",
        disabled: "text-muted-foreground opacity-50",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: cls }) => {
          const Icon = orientation === "left" ? ChevronLeft : ChevronRight;
          return <Icon className={cn("size-4", cls)} />;
        },
      }}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ */
/* DatePicker — single date in a popover                               */
/* ------------------------------------------------------------------ */

export interface DatePickerProps {
  /** Controlled selected date. */
  value?: Date;
  /** Fires when a day is selected (or cleared). */
  onChange?: (date: Date | undefined) => void;
  /** Placeholder shown when no date is selected. */
  placeholder?: string;
  /** date-fns format string for the trigger label. */
  dateFormat?: string;
  disabled?: boolean;
  /** Accessible label / id wiring for the trigger button. */
  id?: string;
  "aria-invalid"?: ComponentProps<"button">["aria-invalid"];
  "aria-describedby"?: string;
  className?: string;
}

/**
 * Single-date picker: an outline `Button` trigger showing the formatted date
 * (with a calendar icon) that opens a `Calendar` inside a Radix popover.
 */
export function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  dateFormat = "PPP",
  disabled,
  id,
  className,
  ...aria
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          tone="secondary"
          disabled={disabled}
          data-slot="date-picker-trigger"
          data-empty={!value}
          className={cn(
            "w-[16rem] justify-start gap-2 font-normal data-[empty=true]:text-muted-foreground",
            className,
          )}
          {...aria}
        >
          <CalendarIcon className="size-4" />
          {value ? format(value, dateFormat) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={4}
        className={cn(
          "z-50 w-auto rounded-lg border border-border bg-popover p-0 text-popover-foreground shadow-dropdown outline-none",
        )}
      >
        <Calendar
          mode="single"
          autoFocus
          selected={value}
          onSelect={(date) => {
            onChange?.(date);
            if (date) setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

/* ------------------------------------------------------------------ */
/* DateTimePicker — single date + a time input                         */
/* ------------------------------------------------------------------ */

export interface DateTimePickerProps extends DatePickerProps {
  /** Controlled time value as `HH:mm`. */
  time?: string;
  /** Fires when the time changes. */
  onTimeChange?: (time: string) => void;
}

/**
 * Date + time picker: the `DatePicker` popover with a native `<input
 * type="time">` rendered below the calendar.
 */
export function DateTimePicker({
  value,
  onChange,
  time = "",
  onTimeChange,
  placeholder = "Pick date & time",
  dateFormat = "PPP",
  disabled,
  id,
  className,
  ...aria
}: DateTimePickerProps) {
  const [open, setOpen] = useState(false);
  const label =
    value != null
      ? `${format(value, dateFormat)}${time ? ` · ${time}` : ""}`
      : placeholder;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          tone="secondary"
          disabled={disabled}
          data-slot="date-time-picker-trigger"
          data-empty={!value}
          className={cn(
            "w-[18rem] justify-start gap-2 font-normal data-[empty=true]:text-muted-foreground",
            className,
          )}
          {...aria}
        >
          <CalendarIcon className="size-4" />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={4}
        className="z-50 w-auto rounded-lg border border-border bg-popover p-0 text-popover-foreground shadow-dropdown outline-none"
      >
        <Calendar
          mode="single"
          autoFocus
          selected={value}
          onSelect={(date) => onChange?.(date)}
        />
        <div className="border-t border-border p-3">
          <label
            htmlFor={`${id ?? "datetime"}-time`}
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Time
          </label>
          <input
            id={`${id ?? "datetime"}-time`}
            type="time"
            value={time}
            disabled={disabled}
            onChange={(e) => onTimeChange?.(e.target.value)}
            className={cn(
              "flex w-full rounded-lg border border-input bg-background px-3 py-[0.6rem] text-base/6 text-foreground transition-[color,border-color,box-shadow] duration-150",
              "focus-visible:outline-none focus-visible:border-primary focus-visible:shadow-focus",
              "disabled:cursor-not-allowed disabled:opacity-60",
            )}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
