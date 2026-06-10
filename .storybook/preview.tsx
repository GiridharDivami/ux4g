import type { Preview, Decorator } from "@storybook/react-vite";
import { useEffect, type ReactNode } from "react";
import "../src/index.css";
import { applyTheme, type ThemeMode } from "../src/store/theme-store";

/** Syncs the document theme attribute as a proper component (so hooks are valid). */
function ThemedStory({
  theme,
  children,
}: {
  theme: ThemeMode;
  children: ReactNode;
}) {
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <div data-theme={theme} className="ux4g-root bg-background text-foreground">
      <div className="p-6">{children}</div>
    </div>
  );
}

/** Applies the selected theme to the story root and document. */
const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme as ThemeMode) ?? "light";
  return (
    <ThemedStory theme={theme}>
      <Story />
    </ThemedStory>
  );
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Foundations",
          ["Colors", "Typography", "Spacing", "Radius", "Elevation"],
          "Components",
          "Forms",
          "*",
        ],
      },
    },
    a11y: { test: "todo" },
    layout: "fullscreen",
  },
  globalTypes: {
    theme: {
      description: "UX4G theme",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
          { value: "contrast", title: "High contrast", icon: "contrast" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [withTheme],
};

export default preview;
