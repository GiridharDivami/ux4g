import { type ComponentProps, type ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

/**
 * UX4G Tooltip — a Radix-powered hover/focus hint. Re-exports the Radix parts
 * (Provider, Root, Trigger) and provides a pre-styled {@link TooltipContent}
 * with an arrow and `data-[state]` animations, plus a {@link SimpleTooltip}
 * convenience wrapper that bundles Provider + Root + Trigger + Content.
 */
export function TooltipProvider({
  delayDuration = 200,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

export function Tooltip(props: ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

export function TooltipTrigger(
  props: ComponentProps<typeof TooltipPrimitive.Trigger>,
) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

export type TooltipContentProps = ComponentProps<
  typeof TooltipPrimitive.Content
>;

export function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          // UX4G tooltip uses gray-dark (#212121) on all themes.
          "z-50 max-w-[200px] rounded-sm bg-[#212121] px-2 py-1 text-sm text-white shadow-md",
          "origin-[--radix-tooltip-content-transform-origin] transition-all duration-150",
          "data-[state=delayed-open]:scale-100 data-[state=delayed-open]:opacity-100",
          "data-[state=closed]:scale-95 data-[state=closed]:opacity-0",
          className,
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="fill-[#212121]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export interface SimpleTooltipProps
  extends Omit<TooltipContentProps, "content"> {
  /** The tooltip text/content shown on hover or focus. */
  label: ReactNode;
  /** The trigger element (rendered via `asChild`). */
  children: ReactNode;
  /** Delay (ms) before the tooltip opens. */
  delayDuration?: number;
  /** Side to render the tooltip on. */
  side?: TooltipContentProps["side"];
}

/**
 * One-line tooltip helper: wrap any focusable element to show `label` on
 * hover/focus. Bundles Provider + Root + Trigger(asChild) + Content.
 */
export function SimpleTooltip({
  label,
  children,
  delayDuration,
  side,
  ...contentProps
}: SimpleTooltipProps) {
  return (
    <TooltipProvider delayDuration={delayDuration}>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side={side} {...contentProps}>
          {label}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
