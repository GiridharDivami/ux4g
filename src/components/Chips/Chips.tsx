import { type ComponentProps, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * UX4G chip / tag. Two axes — semantic `tone` and visual `variant`
 * (solid / subtle / outline), combined via compound variants like Badge.
 * Supports an optional leading icon/avatar slot, a removable X button, a
 * toggleable `selected` state and a `disabled` state. When interactive
 * (`selectable` or `onClick`) the chip renders as a `button`.
 */
const chipVariants = cva(
  [
    "inline-flex items-center gap-1.5 border font-medium w-fit whitespace-nowrap rounded-[--radius-pill]",
    "transition-colors [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:pointer-events-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-60",
  ],
  {
    variants: {
      tone: {
        primary: "",
        secondary: "",
        success: "",
        info: "",
        warning: "",
        danger: "",
        dark: "",
      },
      variant: {
        solid: "border-transparent text-white",
        subtle: "border-transparent",
        outline: "bg-transparent",
      },
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },
    },
    compoundVariants: [
      { variant: "solid", tone: "primary", class: "bg-primary text-primary-foreground" },
      { variant: "solid", tone: "secondary", class: "bg-secondary text-secondary-foreground" },
      { variant: "solid", tone: "success", class: "bg-success text-success-foreground" },
      { variant: "solid", tone: "info", class: "bg-info text-info-foreground" },
      { variant: "solid", tone: "warning", class: "bg-warning text-warning-foreground" },
      { variant: "solid", tone: "danger", class: "bg-destructive text-destructive-foreground" },
      { variant: "solid", tone: "dark", class: "bg-gray-900 text-white" },
      { variant: "subtle", tone: "primary", class: "bg-primary/10 text-primary" },
      { variant: "subtle", tone: "secondary", class: "bg-secondary/10 text-secondary" },
      { variant: "subtle", tone: "success", class: "bg-success-subtle text-success" },
      { variant: "subtle", tone: "info", class: "bg-info-subtle text-info" },
      { variant: "subtle", tone: "warning", class: "bg-warning-subtle text-warning" },
      { variant: "subtle", tone: "danger", class: "bg-destructive-subtle text-destructive" },
      { variant: "subtle", tone: "dark", class: "bg-muted text-foreground" },
      { variant: "outline", tone: "primary", class: "border-primary text-primary" },
      { variant: "outline", tone: "secondary", class: "border-secondary text-secondary" },
      { variant: "outline", tone: "success", class: "border-success text-success" },
      { variant: "outline", tone: "info", class: "border-info text-info" },
      { variant: "outline", tone: "warning", class: "border-warning text-warning" },
      { variant: "outline", tone: "danger", class: "border-destructive text-destructive" },
      { variant: "outline", tone: "dark", class: "border-gray-900 text-foreground" },
    ],
    defaultVariants: { tone: "primary", variant: "subtle", size: "md" },
  },
);

export interface ChipProps
  extends Omit<ComponentProps<"button">, "onClick">,
    VariantProps<typeof chipVariants> {
  /** Leading icon or avatar element rendered before the label. */
  icon?: ReactNode;
  /** Render a trailing X button that fires `onRemove`. */
  removable?: boolean;
  /** Called when the remove (X) button is activated. */
  onRemove?: () => void;
  /** Make the chip a toggle; reflected via `aria-pressed`. */
  selectable?: boolean;
  /** Selected (pressed) state when `selectable`. */
  selected?: boolean;
  /** Fired when an interactive chip is activated. */
  onClick?: () => void;
}

export function Chip({
  className,
  tone,
  variant,
  size,
  icon,
  removable = false,
  onRemove,
  selectable = false,
  selected = false,
  disabled,
  onClick,
  children,
  ...props
}: ChipProps) {
  const interactive = selectable || !!onClick;
  const Comp = interactive ? "button" : "span";

  return (
    <Comp
      data-slot="chip"
      type={interactive ? "button" : undefined}
      aria-pressed={selectable ? selected : undefined}
      disabled={interactive ? disabled : undefined}
      data-selected={selected ? "" : undefined}
      onClick={interactive ? onClick : undefined}
      className={cn(
        chipVariants({ tone, variant, size }),
        selectable && selected && "ring-2 ring-ring ring-offset-1 ring-offset-background",
        className,
      )}
      {...props}
    >
      {icon && <span className="flex shrink-0 items-center [&>svg]:size-3.5">{icon}</span>}
      {children}
      {removable && (
        <span
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label="Remove"
          aria-disabled={disabled || undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (!disabled) onRemove?.();
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !disabled) {
              e.preventDefault();
              e.stopPropagation();
              onRemove?.();
            }
          }}
          className="-mr-1 ml-0.5 inline-flex shrink-0 cursor-pointer items-center rounded-full opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-3.5" />
        </span>
      )}
    </Comp>
  );
}

export interface ChipGroupProps extends ComponentProps<"div"> {}

export function ChipGroup({ className, ...props }: ChipGroupProps) {
  return (
    <div
      data-slot="chip-group"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

export { chipVariants };
