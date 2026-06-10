import { type ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  // UX4G .badge: font-weight 400, line-height 1, em-based padding, radius .375rem.
  "inline-flex items-center gap-1 border font-normal leading-none w-fit whitespace-nowrap [&_svg]:size-3 [&_svg]:pointer-events-none",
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
        // text-*/N pins line-height to 1 (UX4G .badge), defeating the
        // font-size utility's coupled line-height.
        sm: "px-2 py-0.5 text-[0.7rem]/[1]",
        md: "px-[0.61em] py-[0.35em] text-xs/[1]",
        lg: "px-3 py-1 text-sm/[1]",
      },
      pill: { true: "rounded-[--radius-pill]", false: "rounded-md" },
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
    defaultVariants: { tone: "primary", variant: "solid", size: "md", pill: false },
  },
);

export interface BadgeProps
  extends ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

export function Badge({
  className,
  tone,
  variant,
  size,
  pill,
  asChild = false,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ tone, variant, size, pill }), className)}
      {...props}
    />
  );
}

export { badgeVariants };
