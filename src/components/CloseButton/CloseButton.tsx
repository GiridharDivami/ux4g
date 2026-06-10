import { type ComponentProps } from "react";
import { X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * UX4G close button — a standalone, accessible "dismiss" (X) control used by
 * alerts, modals, toasts, and offcanvas panels. Defaults to an `aria-label` of
 * "Close" (overridable) and ships with a visible focus ring.
 */
const closeButtonVariants = cva(
  [
    // UX4G .btn-close: 1.5em icon box + .5em padding, small radius, focus glow.
    "inline-flex items-center justify-center rounded-sm transition-colors cursor-pointer",
    "focus-visible:outline-none focus-visible:shadow-focus",
    "disabled:pointer-events-none disabled:opacity-60",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      size: {
        sm: "size-6 [&_svg]:size-3.5",
        md: "size-8 [&_svg]:size-4",
        lg: "size-10 [&_svg]:size-5",
      },
      tone: {
        default: "text-foreground hover:bg-muted",
        muted: "text-muted-foreground hover:bg-muted hover:text-foreground",
        danger: "text-destructive hover:bg-destructive/10",
        onSurface:
          "text-white/80 hover:bg-white/20 hover:text-white focus-visible:ring-white focus-visible:ring-offset-0",
      },
    },
    defaultVariants: { size: "md", tone: "default" },
  },
);

export interface CloseButtonProps
  extends ComponentProps<"button">,
    VariantProps<typeof closeButtonVariants> {}

export function CloseButton({
  className,
  size,
  tone,
  type,
  "aria-label": ariaLabel = "Close",
  ...props
}: CloseButtonProps) {
  return (
    <button
      data-slot="close-button"
      type={type ?? "button"}
      aria-label={ariaLabel}
      className={cn(closeButtonVariants({ size, tone }), className)}
      {...props}
    >
      <X aria-hidden="true" />
    </button>
  );
}

export { closeButtonVariants };
