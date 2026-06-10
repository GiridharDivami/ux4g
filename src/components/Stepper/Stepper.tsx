import { type ComponentProps, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type StepStatus = "complete" | "current" | "upcoming" | "error";

export interface StepItem {
  /** Short label shown beside / below the milestone marker. */
  label: ReactNode;
  /** Optional supporting text. */
  description?: ReactNode;
  /** Milestone state. Drives marker icon, colour and `aria-current`. */
  status?: StepStatus;
}

export interface StepperProps extends Omit<ComponentProps<"ol">, "children"> {
  /** Ordered list of process milestones. */
  steps: StepItem[];
  /** Layout direction. */
  orientation?: "horizontal" | "vertical";
}

const markerStyles: Record<StepStatus, string> = {
  complete: "border-primary bg-primary text-primary-foreground",
  current: "border-primary bg-primary text-white",
  upcoming: "border-border bg-background text-muted-foreground",
  error: "border-destructive bg-destructive text-destructive-foreground",
};

/** Connector colour is driven by whether the step is done (filled) or not. */
const connectorFilled = "bg-primary";
const connectorEmpty = "bg-border";

const labelStyles: Record<StepStatus, string> = {
  complete: "text-foreground",
  current: "text-primary font-semibold",
  upcoming: "text-muted-foreground",
  error: "text-destructive font-semibold",
};

function Marker({ status, index }: { status: StepStatus; index: number }) {
  return (
    <span
      data-slot="step-marker"
      className={cn(
        "z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors [&_svg]:size-4",
        markerStyles[status],
      )}
    >
      {status === "complete" ? (
        <Check aria-hidden="true" />
      ) : status === "error" ? (
        <X aria-hidden="true" />
      ) : (
        index + 1
      )}
    </span>
  );
}

/**
 * UX4G stepper — visualises progress through a sequence of process
 * milestones. Renders as an ordered list (`ol`/`li`); the active milestone is
 * marked with `aria-current="step"`. Completed steps show a check, errored
 * steps show an X, others show their 1-based number.
 */
export function Stepper({
  steps,
  orientation = "horizontal",
  className,
  ...props
}: StepperProps) {
  const isVertical = orientation === "vertical";

  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn("flex w-full", isVertical ? "flex-col" : "items-start", className)}
      {...props}
    >
      {steps.map((step, i) => {
        const status = step.status ?? "upcoming";
        const isLast = i === steps.length - 1;
        const done = status === "complete";
        return (
          <Step
            key={i}
            index={i}
            status={status}
            label={step.label}
            description={step.description}
            isLast={isLast}
            connected={done}
            orientation={orientation}
          />
        );
      })}
    </ol>
  );
}

interface StepProps {
  index: number;
  status: StepStatus;
  label: ReactNode;
  description?: ReactNode;
  isLast: boolean;
  /** Whether the connector trailing this step should read as completed. */
  connected: boolean;
  orientation: "horizontal" | "vertical";
}

export function Step({
  index,
  status,
  label,
  description,
  isLast,
  connected,
  orientation,
}: StepProps) {
  const isVertical = orientation === "vertical";

  if (isVertical) {
    return (
      <li
        data-slot="step"
        data-status={status}
        aria-current={status === "current" ? "step" : undefined}
        className="relative flex gap-3 pb-8 last:pb-0"
      >
        <div className="flex flex-col items-center">
          <Marker status={status} index={index} />
          {!isLast && (
            <span
              aria-hidden="true"
              className={cn("mt-1 w-0.5 flex-1", connected ? connectorFilled : connectorEmpty)}
            />
          )}
        </div>
        <div className="pt-1 pb-1">
          <div className={cn("text-sm leading-tight", labelStyles[status])}>{label}</div>
          {description && (
            <div className="mt-0.5 text-xs text-muted-foreground">{description}</div>
          )}
        </div>
      </li>
    );
  }

  return (
    <li
      data-slot="step"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn("relative flex flex-col items-center", isLast ? "flex-none" : "flex-1")}
    >
      <div className="flex w-full items-center">
        <Marker status={status} index={index} />
        {!isLast && (
          <span
            aria-hidden="true"
            className={cn("h-0.5 flex-1", connected ? connectorFilled : connectorEmpty)}
          />
        )}
      </div>
      <div className="mt-2 max-w-[9rem] self-start text-left">
        <div className={cn("text-sm leading-tight", labelStyles[status])}>{label}</div>
        {description && (
          <div className="mt-0.5 text-xs text-muted-foreground">{description}</div>
        )}
      </div>
    </li>
  );
}
