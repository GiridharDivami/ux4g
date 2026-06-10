import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// Unit + portable-story tests run in jsdom (no browser binaries required).
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    // Don't process real CSS in jsdom — tests assert on className strings, and
    // jsdom can't parse Tailwind v4 output (noisy "Could not parse" warnings).
    css: false,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    coverage: {
      provider: "v8",
      include: ["src/components/**/*.{ts,tsx}"],
      exclude: ["src/**/*.stories.tsx", "src/**/*.{test,spec}.{ts,tsx}"],
    },
  },
});
