import { render, screen } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { Card, CardTitle, CardContent } from "./Card";
import * as stories from "./Card.stories";

const { Playground } = composeStories(stories);

describe("Card", () => {
  it("renders composed sub-components", () => {
    render(<Playground />);
    expect(screen.getByText("Aadhaar Update")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Update now" })).toBeInTheDocument();
  });

  it("forwards data-slot on each part", () => {
    const { container } = render(
      <Card>
        <CardTitle>T</CardTitle>
        <CardContent>C</CardContent>
      </Card>,
    );
    expect(container.querySelector('[data-slot="card"]')).toBeInTheDocument();
    expect(container.querySelector('[data-slot="card-title"]')).toBeInTheDocument();
  });
});
