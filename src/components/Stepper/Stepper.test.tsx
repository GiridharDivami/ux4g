import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { Stepper, type StepItem } from "./Stepper";
import * as stories from "./Stepper.stories";

const { Playground, WithError } = composeStories(stories);

const steps: StepItem[] = [
  { label: "First", status: "complete" },
  { label: "Second", status: "current" },
  { label: "Third", status: "upcoming" },
];

describe("Stepper", () => {
  it("renders an ordered list of steps", () => {
    render(<Playground />);
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("marks the current step with aria-current=step", () => {
    render(<Stepper steps={steps} />);
    const current = screen.getByText("Second").closest("li");
    expect(current).toHaveAttribute("aria-current", "step");
  });

  it("renders a check icon inside a completed step's marker", () => {
    const { container } = render(<Stepper steps={steps} />);
    const completeItem = screen.getByText("First").closest("li")!;
    const marker = completeItem.querySelector('[data-slot="step-marker"]')!;
    expect(marker.querySelector("svg")).toBeInTheDocument();
    expect(container).toBeTruthy();
  });

  it("shows numbers for non-icon steps", () => {
    render(<Stepper steps={steps} />);
    // upcoming step keeps its 1-based number
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("renders an error step from the WithError story", () => {
    render(<WithError />);
    const errored = screen.getByText("Validation").closest("li")!;
    expect(errored).toHaveAttribute("data-status", "error");
    expect(errored.querySelector('[data-slot="step-marker"] svg')).toBeInTheDocument();
  });
});
