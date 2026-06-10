import { type ComponentProps, useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export interface UseScrollspyOptions {
  /** Root scroll container; defaults to the viewport. */
  root?: Element | null;
  /** IntersectionObserver rootMargin — shift the "active" trigger line. */
  rootMargin?: string;
  /** One or more thresholds at which the callback fires. */
  threshold?: number | number[];
}

/**
 * Track which section is currently in view. Returns the id of the active
 * section, initialised to the first id so navigation always has a selection.
 */
export function useScrollspy(
  sectionIds: string[],
  options: UseScrollspyOptions = {},
): string {
  const { root = null, rootMargin = "0px 0px -60% 0px", threshold = 0 } = options;
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");
  // Keep the latest order so the observer callback can resolve ties.
  const idsRef = useRef(sectionIds);

  useEffect(() => {
    idsRef.current = sectionIds;
    if (sectionIds.length === 0) return;
    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visible.set(id, entry.intersectionRatio);
          } else {
            visible.delete(id);
          }
        }
        if (visible.size === 0) return;
        // Pick the earliest section (document order) currently visible.
        const next = idsRef.current.find((id) => visible.has(id));
        if (next) setActiveId(next);
      },
      { root, rootMargin, threshold },
    );

    const elements = sectionIds
      .map((id) => (root ?? document).querySelector(`#${CSS.escape(id)}`))
      .filter((el): el is Element => el != null);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join("|"), root, rootMargin, JSON.stringify(threshold)]);

  return activeId;
}

const scrollspyLinkVariants = cva(
  [
    "block rounded-md px-3 py-1.5 text-sm transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  ],
  {
    variants: {
      active: {
        true: "bg-primary/10 font-medium text-primary",
        false: "text-muted-foreground hover:bg-muted hover:text-foreground",
      },
    },
    defaultVariants: { active: false },
  },
);

export interface ScrollspyItem {
  /** Target section id (without the leading `#`). */
  id: string;
  /** Link label. */
  label: string;
}

export interface ScrollspyProps
  extends Omit<ComponentProps<"nav">, "onChange">,
    Pick<VariantProps<typeof scrollspyLinkVariants>, never> {
  /** Sections to track, in document order. */
  items: ScrollspyItem[];
  /** Scroll container the sections live in; defaults to the viewport. */
  scrollRoot?: Element | null;
  /** Options forwarded to the underlying IntersectionObserver. */
  options?: UseScrollspyOptions;
  /** Called with the active id whenever it changes. */
  onActiveChange?: (id: string) => void;
}

/**
 * UX4G scrollspy — a navigation list whose active link tracks the section
 * currently in view. Clicking a link smoothly scrolls its section into view.
 */
export function Scrollspy({
  items,
  scrollRoot = null,
  options,
  onActiveChange,
  className,
  ...props
}: ScrollspyProps) {
  const ids = items.map((i) => i.id);
  const activeId = useScrollspy(ids, { root: scrollRoot, ...options });
  const lastNotified = useRef<string | null>(null);

  useEffect(() => {
    if (activeId && activeId !== lastNotified.current) {
      lastNotified.current = activeId;
      onActiveChange?.(activeId);
    }
  }, [activeId, onActiveChange]);

  return (
    <nav
      data-slot="scrollspy"
      aria-label="Section navigation"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-slot="scrollspy-link"
            aria-current={isActive ? "true" : undefined}
            className={scrollspyLinkVariants({ active: isActive })}
            onClick={(e) => {
              const target = (scrollRoot ?? document).querySelector(
                `#${CSS.escape(item.id)}`,
              );
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}

export { scrollspyLinkVariants };
