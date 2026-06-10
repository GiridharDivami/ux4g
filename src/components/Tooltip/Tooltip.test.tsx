import { beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "./Tooltip";

// Radix Tooltip's arrow measures itself with ResizeObserver, which jsdom lacks.
beforeAll(() => {
  if (!("ResizeObserver" in globalThis)) {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

function Fixture() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger>Hover target</TooltipTrigger>
        <TooltipContent>Helpful hint</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

describe("Tooltip", () => {
  it("hides content initially", () => {
    render(<Fixture />);
    expect(screen.queryByText("Helpful hint")).not.toBeInTheDocument();
  });

  it("shows content on hover", async () => {
    render(<Fixture />);
    await userEvent.hover(screen.getByText("Hover target"));
    // Radix renders the visible content plus an a11y aria-describedby copy.
    expect((await screen.findAllByText("Helpful hint")).length).toBeGreaterThan(0);
  });

  it("shows content on focus", async () => {
    render(<Fixture />);
    await userEvent.tab();
    expect((await screen.findAllByText("Helpful hint")).length).toBeGreaterThan(0);
  });
});
