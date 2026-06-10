import { useState, type ComponentProps, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  CheckCircle2,
  Info,
  AlertTriangle,
  XCircle,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  // UX4G .alert: padding 1rem, radius .25rem (rounded-sm), 1px border.
  "relative flex w-full gap-3 rounded-sm border p-4 text-sm [&>svg]:size-5 [&>svg]:shrink-0",
  {
    variants: {
      tone: {
        primary: "border-primary/30 bg-primary/10 text-primary",
        secondary: "border-border bg-muted text-foreground",
        success: "border-success/30 bg-success-subtle text-success",
        info: "border-info/30 bg-info-subtle text-info",
        warning: "border-warning/30 bg-warning-subtle text-warning",
        danger: "border-destructive/30 bg-destructive-subtle text-destructive",
      },
    },
    defaultVariants: { tone: "info" },
  },
);

const toneIcon: Record<NonNullable<VariantProps<typeof alertVariants>["tone"]>, LucideIcon> = {
  primary: Info,
  secondary: Info,
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  danger: XCircle,
};

export interface AlertProps
  extends Omit<ComponentProps<"div">, "title">,
    VariantProps<typeof alertVariants> {
  /** Optional heading shown above the body. */
  title?: ReactNode;
  /** Show the tone's default status icon. Defaults to true. */
  icon?: boolean;
  /** Render a dismiss button; calls `onDismiss` and self-hides. */
  dismissible?: boolean;
  onDismiss?: () => void;
}

export function Alert({
  className,
  tone,
  title,
  icon = true,
  dismissible = false,
  onDismiss,
  children,
  ...props
}: AlertProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  const Icon = toneIcon[tone ?? "info"];

  return (
    <div
      role="alert"
      data-slot="alert"
      className={cn(alertVariants({ tone }), className)}
      {...props}
    >
      {icon && <Icon aria-hidden="true" />}
      <div className="flex-1">
        {title && <div className="mb-0.5 font-semibold">{title}</div>}
        <div className="text-foreground/90">{children}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss alert"
          onClick={() => {
            setOpen(false);
            onDismiss?.();
          }}
          className="shrink-0 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

export { alertVariants };
