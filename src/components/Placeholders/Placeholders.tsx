import { type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * UX4G placeholder / skeleton (Bootstrap "placeholders"). A muted shimmering
 * block used to reserve layout while content loads. `aria-hidden` so screen
 * readers skip the decorative placeholder.
 */
const skeletonVariants = cva("block bg-muted", {
  variants: {
    shape: {
      line: "h-4 w-full rounded-sm",
      circle: "rounded-full",
      rect: "rounded-md",
    },
    animation: {
      pulse: "animate-pulse",
      wave: "ux4g-skeleton-wave",
      none: "",
    },
  },
  defaultVariants: { shape: "line", animation: "pulse" },
});

export interface SkeletonProps
  extends ComponentProps<"span">,
    VariantProps<typeof skeletonVariants> {}

export function Skeleton({ className, shape, animation, style, ...props }: SkeletonProps) {
  return (
    <>
      <span
        data-slot="skeleton"
        aria-hidden="true"
        className={cn(skeletonVariants({ shape, animation }), className)}
        style={style}
        {...props}
      />
      {animation === "wave" && (
        <style>{`.ux4g-skeleton-wave{position:relative;overflow:hidden}.ux4g-skeleton-wave::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent);animation:ux4g-skeleton-wave 1.6s ease-in-out infinite}@keyframes ux4g-skeleton-wave{100%{transform:translateX(100%)}}`}</style>
      )}
    </>
  );
}

export interface SkeletonTextProps extends ComponentProps<"div"> {
  /** Number of placeholder lines. */
  lines?: number;
  animation?: VariantProps<typeof skeletonVariants>["animation"];
}

export function SkeletonText({
  lines = 3,
  animation = "pulse",
  className,
  ...props
}: SkeletonTextProps) {
  return (
    <div
      data-slot="skeleton-text"
      aria-hidden="true"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          shape="line"
          animation={animation}
          // last line is shorter to mimic a paragraph
          className={i === lines - 1 && lines > 1 ? "w-3/5" : "w-full"}
        />
      ))}
    </div>
  );
}

export interface SkeletonCardProps extends ComponentProps<"div"> {
  animation?: VariantProps<typeof skeletonVariants>["animation"];
}

export function SkeletonCard({ animation = "pulse", className, ...props }: SkeletonCardProps) {
  return (
    <div
      data-slot="skeleton-card"
      aria-hidden="true"
      className={cn("w-72 rounded-lg border border-border p-4", className)}
      {...props}
    >
      <Skeleton shape="rect" animation={animation} className="mb-4 h-32 w-full" />
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" animation={animation} className="size-10" />
        <div className="flex-1">
          <Skeleton shape="line" animation={animation} className="mb-2 h-3 w-3/4" />
          <Skeleton shape="line" animation={animation} className="h-3 w-1/2" />
        </div>
      </div>
      <SkeletonText lines={2} animation={animation} className="mt-4" />
    </div>
  );
}

export { skeletonVariants };
