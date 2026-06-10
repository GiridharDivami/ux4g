import { type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * UX4G button group — visually merges a series of `Button`s into a single
 * attached control. Inner radii and adjacent borders are collapsed via
 * `[&>button]` selectors so the group reads as one segmented unit. Renders with
 * `role="group"`; always pass an `aria-label` for assistive tech.
 */
const buttonGroupVariants = cva("inline-flex", {
  variants: {
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
    size: {
      sm: "[&>button]:h-8 [&>button]:px-3 [&>button]:text-sm",
      md: "",
      lg: "[&>button]:h-12 [&>button]:px-6 [&>button]:text-base",
    },
    attached: { true: "", false: "gap-2" },
  },
  compoundVariants: [
    // Horizontal attached: collapse left radii/borders of inner buttons.
    {
      orientation: "horizontal",
      attached: true,
      class: [
        "[&>button:not(:first-child)]:rounded-l-none",
        "[&>button:not(:last-child)]:rounded-r-none",
        "[&>button:not(:first-child)]:-ml-px",
      ],
    },
    // Vertical attached: collapse top radii/borders of inner buttons.
    {
      orientation: "vertical",
      attached: true,
      class: [
        "[&>button:not(:first-child)]:rounded-t-none",
        "[&>button:not(:last-child)]:rounded-b-none",
        "[&>button:not(:first-child)]:-mt-px",
      ],
    },
  ],
  defaultVariants: {
    orientation: "horizontal",
    attached: true,
  },
});

export interface ButtonGroupProps
  extends ComponentProps<"div">,
    VariantProps<typeof buttonGroupVariants> {}

export function ButtonGroup({
  className,
  orientation,
  size,
  attached,
  role = "group",
  ...props
}: ButtonGroupProps) {
  return (
    <div
      data-slot="button-group"
      role={role}
      data-orientation={orientation ?? "horizontal"}
      className={cn(
        buttonGroupVariants({ orientation, size, attached }),
        className,
      )}
      {...props}
    />
  );
}

export { buttonGroupVariants };
