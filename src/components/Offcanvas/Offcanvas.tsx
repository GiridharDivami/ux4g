import { type ComponentProps } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * UX4G offcanvas / side-panel built on `@radix-ui/react-dialog` (shadcn
 * "Sheet" pattern). Compose `Offcanvas` (root) with `OffcanvasTrigger`,
 * `OffcanvasContent` and the header/footer sub-components. `OffcanvasContent`
 * accepts a `side` variant (left / right / top / bottom) with matching slide
 * transitions, and is portalled to `document.body`.
 */
export function Offcanvas(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="offcanvas" {...props} />;
}

export function OffcanvasTrigger(
  props: ComponentProps<typeof DialogPrimitive.Trigger>,
) {
  return <DialogPrimitive.Trigger data-slot="offcanvas-trigger" {...props} />;
}

export function OffcanvasClose(
  props: ComponentProps<typeof DialogPrimitive.Close>,
) {
  return <DialogPrimitive.Close data-slot="offcanvas-close" {...props} />;
}

function OffcanvasOverlay({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="offcanvas-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/50 transition-opacity duration-300",
        "data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

const offcanvasContentVariants = cva(
  [
    "fixed z-50 flex flex-col gap-4 bg-card p-4 text-card-foreground shadow-modal",
    "transition-transform duration-300 ease-in-out",
  ],
  {
    variants: {
      side: {
        right:
          "inset-y-0 right-0 h-full w-[400px] max-w-full border-l data-[state=closed]:translate-x-full data-[state=open]:translate-x-0",
        left: "inset-y-0 left-0 h-full w-[400px] max-w-full border-r data-[state=closed]:-translate-x-full data-[state=open]:translate-x-0",
        top: "inset-x-0 top-0 h-[30vh] w-full border-b data-[state=closed]:-translate-y-full data-[state=open]:translate-y-0",
        bottom:
          "inset-x-0 bottom-0 h-[30vh] w-full border-t data-[state=closed]:translate-y-full data-[state=open]:translate-y-0",
      },
    },
    defaultVariants: { side: "right" },
  },
);

export interface OffcanvasContentProps
  extends ComponentProps<typeof DialogPrimitive.Content>,
    VariantProps<typeof offcanvasContentVariants> {
  /** Hide the built-in close (X) button. */
  hideCloseButton?: boolean;
}

export function OffcanvasContent({
  className,
  side = "right",
  hideCloseButton = false,
  children,
  ...props
}: OffcanvasContentProps) {
  return (
    <DialogPrimitive.Portal>
      <OffcanvasOverlay />
      <DialogPrimitive.Content
        data-slot="offcanvas-content"
        className={cn(offcanvasContentVariants({ side }), className)}
        {...props}
      >
        {children}
        {!hideCloseButton && (
          <DialogPrimitive.Close
            aria-label="Close"
            className={cn(
              "absolute right-4 top-4 rounded-sm text-muted-foreground transition-colors",
              "hover:text-foreground disabled:pointer-events-none",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            )}
          >
            <X className="size-4" />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function OffcanvasHeader({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="offcanvas-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function OffcanvasFooter({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="offcanvas-footer"
      className={cn("mt-auto flex flex-col gap-2", className)}
      {...props}
    />
  );
}

export function OffcanvasTitle({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="offcanvas-title"
      className={cn("text-lg font-semibold text-foreground", className)}
      {...props}
    />
  );
}

export function OffcanvasDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="offcanvas-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export { offcanvasContentVariants };
