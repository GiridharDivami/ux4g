import { type ComponentProps } from "react";
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { cn } from "@/lib/utils";

/**
 * UX4G Collapse — a single show/hide region built on
 * `@radix-ui/react-collapsible`. Use `Collapse` as the root, `CollapseTrigger`
 * (commonly `asChild` around a Button) to toggle, and `CollapseContent` for
 * the revealed area. Content animates its height via the Radix CSS var.
 */
export function Collapse({
  className,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapse"
      className={cn("w-full", className)}
      {...props}
    />
  );
}

export function CollapseTrigger({
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapse-trigger" {...props} />
  );
}

export function CollapseContent({
  className,
  children,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return (
    <CollapsiblePrimitive.Content
      data-slot="collapse-content"
      className={cn(
        "overflow-hidden",
        "data-[state=closed]:h-0 data-[state=open]:h-[var(--radix-collapsible-content-height)]",
        "transition-[height] duration-200 ease-out",
        className,
      )}
      {...props}
    >
      <div className="pt-2">{children}</div>
    </CollapsiblePrimitive.Content>
  );
}
