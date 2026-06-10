import { type ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * UX4G list group — a flexible container for a series of related content.
 * `ListGroup` is the `ul`/`ol` wrapper; `ListGroupItem` renders each row and
 * supports an `active`/`disabled` state, a contextual `tone`, links/buttons via
 * `asChild`, and a trailing slot (e.g. a Badge count).
 */
const listGroupVariants = cva("flex flex-col rounded-md text-sm", {
  variants: {
    flush: {
      true: "rounded-none",
      false: "border border-border overflow-hidden",
    },
    numbered: { true: "list-decimal", false: "" },
  },
  defaultVariants: { flush: false, numbered: false },
});

export interface ListGroupProps
  extends ComponentProps<"ul">,
    VariantProps<typeof listGroupVariants> {
  /** Render an ordered list (`ol`) instead of `ul`. Implied when `numbered`. */
  ordered?: boolean;
}

export function ListGroup({
  className,
  flush,
  numbered,
  ordered,
  ...props
}: ListGroupProps) {
  const Comp = ordered || numbered ? "ol" : "ul";
  return (
    <Comp
      data-slot="list-group"
      data-flush={flush ? "" : undefined}
      data-numbered={numbered ? "" : undefined}
      className={cn(listGroupVariants({ flush, numbered }), className)}
      {...(props as ComponentProps<"ol">)}
    />
  );
}

const listGroupItemVariants = cva(
  [
    "relative flex items-center gap-2 px-4 py-2 text-left",
    "border-b border-border last:border-b-0",
    "transition-colors",
    "[&_svg]:size-4 [&_svg]:shrink-0",
    // numbered: show list marker inside (works on ol > li)
    "[ol[data-numbered]>&]:list-item [ol[data-numbered]>&]:list-inside",
    // flush variant: only horizontal rules, no rounding
    "[ul[data-flush]>&]:px-0 [ol[data-flush]>&]:px-0",
  ],
  {
    variants: {
      tone: {
        none: "",
        primary: "bg-primary/10 text-primary",
        secondary: "bg-secondary/10 text-secondary",
        success: "bg-success-subtle text-success",
        info: "bg-info-subtle text-info",
        warning: "bg-warning-subtle text-warning",
        danger: "bg-destructive-subtle text-destructive",
        dark: "bg-muted text-foreground",
      },
      active: {
        true: "bg-primary text-primary-foreground border-primary z-10",
        false: "",
      },
      disabled: {
        true: "pointer-events-none text-muted-foreground opacity-60",
        false: "",
      },
      interactive: {
        true: "cursor-pointer hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        false: "",
      },
    },
    compoundVariants: [
      // active wins over interactive hover
      { active: true, interactive: true, class: "hover:bg-primary/90" },
    ],
    defaultVariants: {
      tone: "none",
      active: false,
      disabled: false,
      interactive: false,
    },
  },
);

export interface ListGroupItemProps
  extends Omit<ComponentProps<"li">, "onClick">,
    Omit<VariantProps<typeof listGroupItemVariants>, "interactive"> {
  /** Render the item as its single child (e.g. an `<a>` or `<button>`). */
  asChild?: boolean;
  /** Click handler — turns the item into an interactive `role="button"`. */
  onClick?: ComponentProps<"li">["onClick"];
  /** Trailing content rendered at the end of the row (e.g. a Badge). */
  trailing?: React.ReactNode;
}

export function ListGroupItem({
  className,
  tone,
  active,
  disabled,
  asChild = false,
  onClick,
  trailing,
  children,
  ...props
}: ListGroupItemProps) {
  const interactive = asChild || !!onClick;
  const Comp = asChild ? Slot : "li";

  const content = (
    <>
      <span className="flex-1 min-w-0">{children}</span>
      {trailing != null && (
        <span data-slot="list-group-item-trailing" className="ml-auto shrink-0">
          {trailing}
        </span>
      )}
    </>
  );

  return (
    <Comp
      data-slot="list-group-item"
      aria-current={active ? "true" : undefined}
      aria-disabled={disabled ? "true" : undefined}
      role={!asChild && onClick ? "button" : undefined}
      tabIndex={!asChild && onClick && !disabled ? 0 : undefined}
      onClick={disabled ? undefined : onClick}
      className={cn(
        listGroupItemVariants({ tone, active, disabled, interactive }),
        className,
      )}
      {...props}
    >
      {asChild ? children : content}
    </Comp>
  );
}

export { listGroupVariants, listGroupItemVariants };
