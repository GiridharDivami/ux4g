import { type ComponentProps, createContext, useContext } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * UX4G Tabs ("Navs and Tabs") built on `@radix-ui/react-tabs`. The `variant`
 * axis switches between the government-style `underline` (default) and `pills`.
 * Orientation is inherited from the Radix root (`horizontal` | `vertical`).
 */
const TabsVariantContext = createContext<"underline" | "pills">("underline");

const listVariants = cva(
  "inline-flex data-[orientation=vertical]:flex-col",
  {
    variants: {
      variant: {
        underline:
          "gap-1 border-border data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-r",
        pills: "gap-1 rounded-lg bg-muted p-1",
      },
    },
    defaultVariants: { variant: "underline" },
  },
);

const triggerVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium",
    "transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-60",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        underline: [
          "px-4 py-2 text-muted-foreground border-b-2 border-transparent -mb-px",
          "hover:text-foreground",
          "data-[state=active]:border-primary data-[state=active]:text-primary",
          "data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-r-2 data-[orientation=vertical]:-mr-px data-[orientation=vertical]:mb-0",
        ],
        pills: [
          "rounded-md px-3 py-1.5 text-muted-foreground",
          "hover:text-foreground",
          "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        ],
      },
    },
    defaultVariants: { variant: "underline" },
  },
);

export interface TabsProps
  extends ComponentProps<typeof TabsPrimitive.Root>,
    VariantProps<typeof listVariants> {}

export function Tabs({ className, variant, ...props }: TabsProps) {
  return (
    <TabsVariantContext.Provider value={variant ?? "underline"}>
      <TabsPrimitive.Root
        data-slot="tabs"
        className={cn(
          "flex flex-col gap-2 data-[orientation=vertical]:flex-row",
          className,
        )}
        {...props}
      />
    </TabsVariantContext.Provider>
  );
}

export function TabsList({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.List>) {
  const variant = useContext(TabsVariantContext);
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(listVariants({ variant }), className)}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = useContext(TabsVariantContext);
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(triggerVariants({ variant }), className)}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "flex-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    />
  );
}
