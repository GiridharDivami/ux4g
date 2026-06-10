import { type ComponentProps } from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>;

export type RadioGroupItemProps = ComponentProps<
  typeof RadioGroupPrimitive.Item
>;

/**
 * RadioGroup built on `@radix-ui/react-radio-group`. Renders a set of mutually
 * exclusive options; defaults to a vertical stack. Pair with `RadioGroupItem`.
 */
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-2.5", className)}
      {...props}
    />
  );
}

/** A single radio button. Use `value` to identify the option. */
export function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "aspect-square size-[1.125em] shrink-0 rounded-full border border-gray-500 bg-background text-primary transition-[color,border-color,box-shadow] duration-150",
        // UX4G focus: 4px primary glow
        "focus-visible:outline-none focus-visible:shadow-focus",
        "disabled:cursor-not-allowed disabled:opacity-60",
        "data-[state=checked]:border-primary",
        "aria-[invalid=true]:border-destructive",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center"
      >
        <Circle className="size-2.5 fill-primary text-primary" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}
