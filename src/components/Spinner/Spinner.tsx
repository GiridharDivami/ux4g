import { type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const spinnerVariants = cva("inline-block", {
  variants: {
    tone: {
      primary: "text-primary",
      secondary: "text-secondary",
      success: "text-success",
      info: "text-info",
      warning: "text-warning",
      danger: "text-destructive",
      dark: "text-gray-900",
    },
    size: {
      // UX4G --bs-spinner-width: md 2rem (size-8), sm 1rem (size-4); lg scales up.
      sm: "size-4",
      md: "size-8",
      lg: "size-12",
    },
    variant: {
      /** Spinning border ring. */
      border: "animate-spin rounded-full border-2 border-current border-r-transparent",
      /** Pulsing/growing solid dot. */
      grow: "animate-ping rounded-full bg-current opacity-75",
    },
  },
  defaultVariants: { tone: "primary", size: "md", variant: "border" },
});

export interface SpinnerProps
  extends Omit<ComponentProps<"span">, "children">,
    VariantProps<typeof spinnerVariants> {
  /** Accessible status text (visually hidden). */
  label?: string;
}

/**
 * UX4G loading spinner. `role="status"` with a visually-hidden label so
 * assistive tech announces the loading state. Two variants: a spinning
 * `border` ring and a `grow` pulsing dot.
 */
export function Spinner({
  className,
  tone,
  size,
  variant,
  label = "Loading",
  ...props
}: SpinnerProps) {
  return (
    <span data-slot="spinner" role="status" {...props}>
      <span
        aria-hidden="true"
        className={cn(spinnerVariants({ tone, size, variant }), className)}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export { spinnerVariants };
