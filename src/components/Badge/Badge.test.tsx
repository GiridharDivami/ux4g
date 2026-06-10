import { render, screen } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import { Badge } from "./Badge";
import * as stories from "./Badge.stories";

const { Playground } = composeStories(stories);

describe("Badge", () => {
  it("renders its content", () => {
    render(<Playground />);
    expect(screen.getByText("Badge")).toBeInTheDocument();
  });

  it("applies subtle tone classes", () => {
    render(
      <Badge tone="success" variant="subtle">
        Active
      </Badge>,
    );
    expect(screen.getByText("Active").className).toContain("bg-success-subtle");
  });

  it("renders as child element with asChild", () => {
    render(
      <Badge asChild>
        <a href="/x">Link badge</a>
      </Badge>,
    );
    expect(screen.getByRole("link", { name: "Link badge" })).toBeInTheDocument();
  });
});
