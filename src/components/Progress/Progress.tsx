import { type ComponentProps, type ReactNode } from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

type Tone = "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "dark";

const toneFill: Record<Tone, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  danger: "bg-destructive",
  dark: "bg-gray-900",
};

const toneStroke: Record<Tone, string> = {
  primary: "stroke-primary",
  secondary: "stroke-secondary",
  success: "stroke-success",
  info: "stroke-info",
  warning: "stroke-warning",
  danger: "stroke-destructive",
  dark: "stroke-gray-900",
};

const clamp = (v: number) => Math.min(100, Math.max(0, v));

/* ------------------------------------------------------------------ */
/* Linear progress                                                     */
/* ------------------------------------------------------------------ */

const trackVariants = cva("relative w-full overflow-hidden rounded-[--radius-progress] bg-muted", {
  variants: {
    // UX4G .progress height = .5rem (h-2); sm/lg scale around it.
    size: { sm: "h-1.5", md: "h-2", lg: "h-4" },
  },
  defaultVariants: { size: "md" },
});

export interface ProgressProps
  extends Omit<ComponentProps<typeof ProgressPrimitive.Root>, "value">,
    VariantProps<typeof trackVariants> {
  /** Completion 0–100. Omit / null for an indeterminate (animated) bar. */
  value?: number | null;
  tone?: Tone;
  /** Optional caption rendered above the bar. */
  label?: ReactNode;
  /** Show the numeric percentage next to the label. */
  showValue?: boolean;
}

export function Progress({
  className,
  value,
  tone = "primary",
  size,
  label,
  showValue = false,
  ...props
}: ProgressProps) {
  const indeterminate = value === null || value === undefined;
  const pct = indeterminate ? 0 : clamp(value);

  return (
    <div data-slot="progress" className="w-full">
      {(label || showValue) && (
        <div className="mb-1 flex items-center justify-between text-sm">
          {label && <span className="text-foreground">{label}</span>}
          {showValue && !indeterminate && (
            <span className="text-muted-foreground tabular-nums">{Math.round(pct)}%</span>
          )}
        </div>
      )}
      <ProgressPrimitive.Root
        value={indeterminate ? null : pct}
        className={cn(trackVariants({ size }), className)}
        {...props}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className={cn(
            "h-full rounded-[--radius-progress] transition-[width,transform] duration-500 ease-out",
            toneFill[tone],
            indeterminate && "animate-pulse",
          )}
          style={
            indeterminate
              ? { width: "40%", animation: "ux4g-indeterminate 1.4s ease-in-out infinite" }
              : { width: `${pct}%` }
          }
        />
        {/* keyframes scoped inline so no shared CSS edit is required */}
        {indeterminate && (
          <style>{`@keyframes ux4g-indeterminate{0%{transform:translateX(-110%)}100%{transform:translateX(310%)}}`}</style>
        )}
      </ProgressPrimitive.Root>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Circular progress                                                   */
/* ------------------------------------------------------------------ */

export interface CircularProgressProps extends Omit<ComponentProps<"div">, "children"> {
  /** Completion 0–100. */
  value: number;
  tone?: Tone;
  /** Diameter in px. */
  size?: number;
  /** Stroke width in px. */
  thickness?: number;
  /** Centered content. Pass `false` to hide; defaults to the percentage. */
  label?: ReactNode | false;
}

export function CircularProgress({
  value,
  tone = "primary",
  size = 64,
  thickness = 6,
  label,
  className,
  ...props
}: CircularProgressProps) {
  const pct = clamp(value);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div
      data-slot="circular-progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={thickness}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn("transition-[stroke-dashoffset] duration-500 ease-out", toneStroke[tone])}
        />
      </svg>
      {label !== false && (
        <span className="absolute text-sm font-semibold tabular-nums text-foreground">
          {label ?? `${Math.round(pct)}%`}
        </span>
      )}
    </div>
  );
}
