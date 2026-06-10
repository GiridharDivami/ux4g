import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
} from "./Carousel";

const slideColors = [
  "bg-primary text-primary-foreground",
  "bg-success text-success-foreground",
  "bg-info text-info-foreground",
  "bg-warning text-warning-foreground",
  "bg-destructive text-destructive-foreground",
];

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Accessible carousel/slideshow built on embla-carousel. Compose `CarouselContent` + `CarouselItem` for slides and add `CarouselPrevious`, `CarouselNext`, and `CarouselDots` controls. Supports keyboard arrows and `aria-roledescription`.",
      },
    },
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
  args: { orientation: "horizontal" },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Carousel {...args} className="mx-auto w-full max-w-md">
      <CarouselContent>
        {slideColors.map((color, i) => (
          <CarouselItem key={i}>
            <div
              className={`flex h-48 items-center justify-center text-2xl font-semibold ${color}`}
            >
              Slide {i + 1}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const WithDots: Story = {
  render: (args) => (
    <Carousel {...args} opts={{ loop: true }} className="mx-auto w-full max-w-md">
      <CarouselContent>
        {slideColors.map((color, i) => (
          <CarouselItem key={i}>
            <div
              className={`flex h-48 items-center justify-center text-2xl font-semibold ${color}`}
            >
              Slide {i + 1}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  ),
};

export const MultipleSlides: Story = {
  render: (args) => (
    <Carousel
      {...args}
      opts={{ align: "start", slidesToScroll: 2 }}
      className="mx-auto w-full max-w-lg"
    >
      <CarouselContent>
        {Array.from({ length: 8 }).map((_, i) => (
          <CarouselItem key={i} className="basis-1/3">
            <div className="flex h-32 items-center justify-center rounded-lg border border-border bg-card text-xl font-semibold text-card-foreground">
              {i + 1}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  ),
};
