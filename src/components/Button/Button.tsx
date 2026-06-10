import { type ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * UX4G button. Two independent axes — visual `variant` (solid / outline /
 * ghost / link) and semantic `tone` (primary, success, danger, …) — are
 * combined via compound variants so every tone works with every variant
 * without duplicating class strings.
 */
const buttonVariants = cva(
  [
    // UX4G .btn: font-weight 400, line-height 1.25, padding-based sizing,
    // 1px border (transparent on solid so every variant is the same height),
    // default radius .5rem, 4px primary focus glow, .5 disabled opacity.
    // Height (md) = py .625rem*2 (20px) + line-height 20px + border 2px = 42px.
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "border border-transparent font-normal cursor-pointer",
    "transition-[color,background-color,border-color,box-shadow] duration-150",
    "focus-visible:outline-none focus-visible:shadow-focus",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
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
        solid: "text-white shadow-btn hover:shadow-btn-hover",
        outline: "bg-transparent",
        ghost: "bg-transparent border-transparent",
        link: "bg-transparent border-transparent underline-offset-4 hover:underline p-0",
      },
      size: {
        // text-*/N pins line-height so text-base can't re-couple it (v4).
        sm: "rounded-sm px-2 py-1 text-sm/4",
        md: "rounded-lg px-6 py-2.5 text-base/5",
        lg: "rounded-sm px-6 py-3 text-base/5",
        icon: "rounded-lg p-2.5 aspect-square",
      },
      block: { true: "w-full", false: "" },
    },
    compoundVariants: [
      // Solid
      { variant: "solid", tone: "primary", class: "bg-primary text-primary-foreground hover:bg-primary/90" },
      { variant: "solid", tone: "secondary", class: "bg-secondary text-secondary-foreground hover:bg-secondary/90" },
      { variant: "solid", tone: "success", class: "bg-success text-success-foreground hover:bg-success/90" },
      { variant: "solid", tone: "info", class: "bg-info text-info-foreground hover:bg-info/90" },
      { variant: "solid", tone: "warning", class: "bg-warning text-warning-foreground hover:bg-warning/90" },
      { variant: "solid", tone: "danger", class: "bg-destructive text-destructive-foreground hover:bg-destructive/90" },
      { variant: "solid", tone: "dark", class: "bg-gray-900 text-white hover:bg-gray-800" },
      // Outline
      { variant: "outline", tone: "primary", class: "border-primary text-primary hover:bg-primary hover:text-primary-foreground" },
      { variant: "outline", tone: "secondary", class: "border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground" },
      { variant: "outline", tone: "success", class: "border-success text-success hover:bg-success hover:text-success-foreground" },
      { variant: "outline", tone: "info", class: "border-info text-info hover:bg-info hover:text-info-foreground" },
      { variant: "outline", tone: "warning", class: "border-warning text-warning hover:bg-warning hover:text-warning-foreground" },
      { variant: "outline", tone: "danger", class: "border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground" },
      { variant: "outline", tone: "dark", class: "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white" },
      // Ghost
      { variant: "ghost", tone: "primary", class: "text-primary hover:bg-primary/10" },
      { variant: "ghost", tone: "secondary", class: "text-secondary hover:bg-secondary/10" },
      { variant: "ghost", tone: "success", class: "text-success hover:bg-success/10" },
      { variant: "ghost", tone: "info", class: "text-info hover:bg-info/10" },
      { variant: "ghost", tone: "warning", class: "text-warning hover:bg-warning/10" },
      { variant: "ghost", tone: "danger", class: "text-destructive hover:bg-destructive/10" },
      { variant: "ghost", tone: "dark", class: "text-foreground hover:bg-muted" },
      // Link
      { variant: "link", tone: "primary", class: "text-primary" },
      { variant: "link", tone: "secondary", class: "text-secondary" },
      { variant: "link", tone: "success", class: "text-success" },
      { variant: "link", tone: "info", class: "text-info" },
      { variant: "link", tone: "warning", class: "text-warning" },
      { variant: "link", tone: "danger", class: "text-destructive" },
      { variant: "link", tone: "dark", class: "text-foreground" },
    ],
    defaultVariants: {
      tone: "primary",
      variant: "solid",
      size: "md",
      block: false,
    },
  },
);

export interface ButtonProps
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  /** Render as the child element (e.g. an anchor) while keeping button styles. */
  asChild?: boolean;
}

export function Button({
  className,
  tone,
  variant,
  size,
  block,
  asChild = false,
  type,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : (type ?? "button")}
      className={cn(buttonVariants({ tone, variant, size, block }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
