import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./Accordion.stories";

const { Playground, Multiple } = composeStories(stories);

describe("Accordion", () => {
  it("expands content when its trigger is clicked", async () => {
    render(<Playground type="single" collapsible defaultValue={undefined} />);
    const trigger = screen.getByRole("button", { name: /is it accessible/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps only one panel open in single mode", async () => {
    render(<Playground type="single" collapsible defaultValue={undefined} />);
    const first = screen.getByRole("button", { name: /what is the ux4g/i });
    const second = screen.getByRole("button", { name: /is it accessible/i });
    await userEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("allows multiple panels open in multiple mode", async () => {
    render(<Multiple defaultValue={[]} />);
    const first = screen.getByRole("button", { name: /what is the ux4g/i });
    const second = screen.getByRole("button", { name: /is it accessible/i });
    await userEvent.click(first);
    await userEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });
});
