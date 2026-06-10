import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = ComponentProps<"textarea">;

/**
 * Multi-line text input. Mirrors `Input` styling (border, focus ring,
 * `aria-invalid` state) with a sensible min-height and vertical resize so it
 * pairs with the `Form` primitives.
 */
export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full resize-y rounded-lg border border-input bg-background px-3 py-[0.6rem] text-base/6 text-foreground transition-[color,border-color,box-shadow] duration-150",
        "placeholder:text-muted-foreground",
        // UX4G focus: primary border + 4px primary glow
        "focus-visible:outline-none focus-visible:border-primary focus-visible:shadow-focus",
        "disabled:cursor-not-allowed disabled:opacity-60 disabled:resize-none",
        "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:shadow-[0_0_0_4px_rgba(183,19,26,0.3)]",
        className,
      )}
      {...props}
    />
  );
}
