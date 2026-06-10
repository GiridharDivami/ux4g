import { Toaster as SonnerToaster, toast } from "sonner";
import { cn } from "@/lib/utils";

export type ToasterProps = React.ComponentProps<typeof SonnerToaster>;

/**
 * UX4G Toaster — themed wrapper around sonner's `<Toaster/>`. Mount once near
 * the app root; fire notifications imperatively with the re-exported
 * {@link toast} (e.g. `toast.success("Saved")`). Toasts are styled with UX4G
 * popover/border tokens and default to the bottom-right position.
 */
export function Toaster({
  position = "bottom-right",
  toastOptions,
  ...props
}: ToasterProps) {
  return (
    <SonnerToaster
      data-slot="toaster"
      position={position}
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast: cn(
            "group w-full max-w-[350px] rounded-lg border border-gray-100 bg-popover p-3 text-sm text-popover-foreground shadow-toast",
            toastOptions?.classNames?.toast,
          ),
          title: cn("text-sm font-medium", toastOptions?.classNames?.title),
          description: cn(
            "text-muted-foreground text-sm",
            toastOptions?.classNames?.description,
          ),
          actionButton: cn(
            "rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground",
            toastOptions?.classNames?.actionButton,
          ),
          cancelButton: cn(
            "rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground",
            toastOptions?.classNames?.cancelButton,
          ),
          success: cn("text-success", toastOptions?.classNames?.success),
          error: cn("text-destructive", toastOptions?.classNames?.error),
          info: cn("text-info", toastOptions?.classNames?.info),
          warning: cn("text-warning", toastOptions?.classNames?.warning),
        },
      }}
      {...props}
    />
  );
}

export { toast };
