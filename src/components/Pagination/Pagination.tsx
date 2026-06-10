import { type ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * UX4G Pagination — native `<nav role="navigation" aria-label="pagination">`
 * with a list of page links. Compose `PaginationContent` › `PaginationItem`
 * with `PaginationLink` (active state, `asChild`), `PaginationPrevious` /
 * `PaginationNext`, and `PaginationEllipsis`.
 */
export function Pagination({ className, ...props }: ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

export function PaginationContent({
  className,
  ...props
}: ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  );
}

export function PaginationItem({ ...props }: ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

const paginationLinkVariants = cva(
  [
    "inline-flex items-center justify-center gap-1 rounded-md border text-base/6 font-medium transition-colors cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      active: {
        true: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        false: "border-border text-foreground hover:bg-muted",
      },
      size: {
        icon: "px-3 py-1.5",
        default: "px-3 py-1.5",
      },
    },
    defaultVariants: { active: false, size: "icon" },
  },
);

export interface PaginationLinkProps
  extends ComponentProps<"a">,
    VariantProps<typeof paginationLinkVariants> {
  asChild?: boolean;
  isActive?: boolean;
}

export function PaginationLink({
  className,
  asChild = false,
  isActive = false,
  size,
  ...props
}: PaginationLinkProps) {
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="pagination-link"
      aria-current={isActive ? "page" : undefined}
      data-active={isActive || undefined}
      className={cn(
        paginationLinkVariants({ active: isActive, size }),
        className,
      )}
      {...props}
    />
  );
}

export function PaginationPrevious({
  className,
  children,
  ...props
}: PaginationLinkProps) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1 pl-2.5", className)}
      {...props}
    >
      <ChevronLeft />
      {children ?? <span>Previous</span>}
    </PaginationLink>
  );
}

export function PaginationNext({
  className,
  children,
  ...props
}: PaginationLinkProps) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1 pr-2.5", className)}
      {...props}
    >
      {children ?? <span>Next</span>}
      <ChevronRight />
    </PaginationLink>
  );
}

export function PaginationEllipsis({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden="true"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
