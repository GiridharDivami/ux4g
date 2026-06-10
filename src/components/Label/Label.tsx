import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export interface LabelProps extends ComponentProps<"label"> {
  /** Renders a red asterisk to mark the associated field as required. */
  required?: boolean;
}

/**
 * Accessible form label. Pair with a control via `htmlFor`/`id`.
 */
export function Label({ className, children, required, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium leading-none text-foreground select-none",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      )}
      {...props}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      )}
    </label>
  );
}
