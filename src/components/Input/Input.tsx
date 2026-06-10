import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends ComponentProps<"input"> {
  /** Visual size of the control. */
  inputSize?: "sm" | "md" | "lg";
}

const sizeClasses: Record<NonNullable<InputProps["inputSize"]>, string> = {
  // UX4G .form-control sizing (padding-based, line-height 1.5).
  sm: "min-h-[calc(1.5em+0.5rem+2px)] rounded-sm px-2 py-1 text-sm",
  md: "px-3 py-[0.6rem] text-base",
  lg: "min-h-[calc(1.5em+1rem+2px)] rounded-lg px-4 py-2 text-xl",
};

/**
 * Text input. Sets `aria-invalid` styling automatically so it pairs with the
 * `Form` primitives (which toggle `aria-invalid` on validation errors).
 */
export function Input({
  className,
  type = "text",
  inputSize = "md",
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex w-full rounded-lg border border-input bg-background leading-normal text-foreground",
        "transition-[color,border-color,box-shadow] duration-150",
        "placeholder:text-muted-foreground",
        "file:border-0 file:bg-transparent file:text-sm file:font-medium",
        // UX4G focus: primary border + 4px primary glow
        "focus-visible:outline-none focus-visible:border-primary focus-visible:shadow-focus",
        "disabled:cursor-not-allowed disabled:opacity-60",
        "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:shadow-[0_0_0_4px_rgba(183,19,26,0.3)]",
        sizeClasses[inputSize],
        className,
      )}
      {...props}
    />
  );
}
