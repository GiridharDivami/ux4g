import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { Spinner } from "./Spinner";
import * as stories from "./Spinner.stories";

const { Playground } = composeStories(stories);

describe("Spinner", () => {
  it("renders with role=status", () => {
    render(<Playground />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("has a default accessible label", () => {
    render(<Spinner />);
    expect(screen.getByText("Loading")).toBeInTheDocument();
  });

  it("supports an overridden label", () => {
    render(<Spinner label="Fetching data" />);
    expect(screen.getByRole("status")).toHaveTextContent("Fetching data");
  });

  it("applies tone and variant classes", () => {
    render(<Spinner tone="success" variant="grow" />);
    const indicator = screen.getByRole("status").querySelector("[aria-hidden]")!;
    expect(indicator.className).toContain("text-success");
    expect(indicator.className).toContain("animate-ping");
  });
});
