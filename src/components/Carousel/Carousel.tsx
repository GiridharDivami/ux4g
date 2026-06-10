import {
  type ComponentProps,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/Button/Button";

type EmblaApi = UseEmblaCarouselType[1];
/** embla-carousel options, derived without importing the core package. */
type EmblaOptionsType = NonNullable<Parameters<typeof useEmblaCarousel>[0]>;

interface CarouselContextValue {
  emblaRef: UseEmblaCarouselType[0];
  api: EmblaApi;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  selectedIndex: number;
  scrollSnaps: number[];
  orientation: "horizontal" | "vertical";
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const ctx = useContext(CarouselContext);
  if (!ctx) {
    throw new Error("Carousel subcomponents must be used within <Carousel>.");
  }
  return ctx;
}

export interface CarouselProps extends ComponentProps<"div"> {
  /** embla-carousel options (loop, align, slidesToScroll, …). */
  opts?: EmblaOptionsType;
  /** Scroll axis. */
  orientation?: "horizontal" | "vertical";
  /** Receive the embla API once initialised (e.g. for autoplay control). */
  setApi?: (api: EmblaApi) => void;
}

/**
 * UX4G carousel — an accessible slideshow built on embla-carousel. Compose with
 * `CarouselContent` + `CarouselItem` for slides, and `CarouselPrevious`,
 * `CarouselNext`, `CarouselDots` for controls. Provides a context so the
 * controls stay in sync with the active slide.
 */
export function Carousel({
  opts,
  orientation = "horizontal",
  setApi,
  className,
  children,
  ...props
}: CarouselProps) {
  const [emblaRef, api] = useEmblaCarousel({
    ...opts,
    axis: orientation === "vertical" ? "y" : "x",
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback((embla: EmblaApi) => {
    if (!embla) return;
    setSelectedIndex(embla.selectedScrollSnap());
    setCanScrollPrev(embla.canScrollPrev());
    setCanScrollNext(embla.canScrollNext());
  }, []);

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);
  const scrollTo = useCallback((index: number) => api?.scrollTo(index), [api]);

  useEffect(() => {
    if (!api) return;
    // Sync initial state from the embla instance once it mounts. This is the
    // canonical "subscribe to an external system" effect, so the synchronous
    // setState on init is intentional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setScrollSnaps(api.scrollSnapList());
    onSelect(api);
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    setApi?.(api);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, onSelect, setApi]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
      const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
      if (event.key === prevKey) {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === nextKey) {
        event.preventDefault();
        scrollNext();
      }
    },
    [orientation, scrollPrev, scrollNext],
  );

  return (
    <CarouselContext.Provider
      value={{
        emblaRef,
        api,
        scrollPrev,
        scrollNext,
        scrollTo,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
        orientation,
      }}
    >
      <div
        data-slot="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Carousel"
        className={cn("relative", className)}
        onKeyDownCapture={onKeyDown}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({ className, ...props }: ComponentProps<"div">) {
  const { emblaRef, orientation } = useCarousel();
  return (
    <div
      ref={emblaRef}
      data-slot="carousel-viewport"
      className="overflow-hidden rounded-lg"
    >
      <div
        data-slot="carousel-content"
        className={cn(
          "flex",
          orientation === "vertical" ? "flex-col" : "flex-row",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function CarouselItem({ className, ...props }: ComponentProps<"div">) {
  const { orientation } = useCarousel();
  return (
    <div
      data-slot="carousel-item"
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "vertical" ? "pt-4 first:pt-0" : "pl-4 first:pl-0",
        className,
      )}
      {...props}
    />
  );
}

export interface CarouselButtonProps extends Omit<ButtonProps, "asChild"> {}

export function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: CarouselButtonProps) {
  const { scrollPrev, canScrollPrev, orientation } = useCarousel();
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      aria-label="Previous slide"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      className={cn(
        "absolute z-10 rounded-full",
        orientation === "vertical"
          ? "left-1/2 top-2 -translate-x-1/2"
          : "left-2 top-1/2 -translate-y-1/2",
        className,
      )}
      {...props}
    >
      <ChevronLeft className={orientation === "vertical" ? "rotate-90" : ""} />
    </Button>
  );
}

export function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: CarouselButtonProps) {
  const { scrollNext, canScrollNext, orientation } = useCarousel();
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      aria-label="Next slide"
      disabled={!canScrollNext}
      onClick={scrollNext}
      className={cn(
        "absolute z-10 rounded-full",
        orientation === "vertical"
          ? "bottom-2 left-1/2 -translate-x-1/2"
          : "right-2 top-1/2 -translate-y-1/2",
        className,
      )}
      {...props}
    >
      <ChevronRight className={orientation === "vertical" ? "rotate-90" : ""} />
    </Button>
  );
}

export function CarouselDots({ className, ...props }: ComponentProps<"div">) {
  const { scrollSnaps, selectedIndex, scrollTo } = useCarousel();
  if (scrollSnaps.length === 0) return null;
  return (
    <div
      data-slot="carousel-dots"
      role="tablist"
      aria-label="Slides"
      className={cn("mt-3 flex items-center justify-center gap-2", className)}
      {...props}
    >
      {scrollSnaps.map((_, index) => {
        const selected = index === selectedIndex;
        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => scrollTo(index)}
            className={cn(
              "size-2.5 rounded-full transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              selected ? "bg-primary" : "bg-muted-foreground/40 hover:bg-muted-foreground/70",
            )}
          />
        );
      })}
    </div>
  );
}
