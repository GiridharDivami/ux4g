# UX4G Design System 2.0 — React Kit & Storybook

A typed, accessible React component library and Storybook for the
[**UX4G Design System 2.0**](https://doc.ux4g.gov.in) (Universal Experience for
Government — the Government of India's open design system). Tokens are derived
from the official UX4G web kit (`ux4g-min.css` v2.0.8): brand `#613AF5`,
**Noto Sans**, and the Bootstrap-derived semantic palette.

## Stack

- **React 19** + **TypeScript** (strict)
- **Vite 8** build/dev
- **Tailwind CSS v4** — CSS-first `@theme` tokens, themeable via CSS variables
- **Radix UI** primitives + **shadcn** patterns for accessible behaviour
- **class-variance-authority** + **tailwind-merge** for variants
- **React Hook Form** + **Zod** — baked into the form components
- **Zustand** — persisted theme store (light / dark / high-contrast)
- **Storybook 10** — autodocs + a11y (axe) addon
- **Vitest 4** + **Testing Library** — tests via portable stories (`composeStories`)

## Getting started

```bash
pnpm install
pnpm storybook      # dev Storybook at http://localhost:6006
```

## Scripts

| Command                 | Description                                  |
| ----------------------- | -------------------------------------------- |
| `pnpm storybook`        | Run Storybook in dev mode                    |
| `pnpm build-storybook`  | Build the static Storybook site              |
| `pnpm test`             | Run the Vitest suite once                    |
| `pnpm test:watch`       | Watch-mode tests                             |
| `pnpm typecheck`        | `tsc -b --noEmit`                            |
| `pnpm lint`             | ESLint (flat config)                         |
| `pnpm build`            | Type-check + Vite build                      |

## Status

- **35 components** across the full UX4G catalog + a Foundations section.
- ✅ Type-check clean · ✅ ESLint clean · ✅ **131 tests** passing · ✅ Storybook builds.

## Project structure

```
src/
  index.css                 # Tailwind v4 @theme + UX4G token layer (light/dark/contrast)
  index.ts                  # library barrel (public API)
  lib/utils.ts              # cn() class merger
  store/theme-store.ts      # Zustand persisted theme store
  test/setup.ts             # Vitest + Testing Library setup & jsdom polyfills
  foundations/              # Colors, Typography, Spacing & Radius, Introduction.mdx
  components/
    form/Form.tsx           # RHF + Zod form primitives (Form, FormField, ...)
    <Name>/<Name>.tsx       # component
    <Name>/<Name>.stories.tsx
    <Name>/<Name>.test.tsx
```

## Components

**Actions & content:** Button, ButtonGroup, Badge, Chips, Card, CloseButton,
Alert, Spinner, Placeholders (skeletons), Progress (linear + circular),
Stepper, ListGroup, Carousel.

**Navigation:** Navbar, Breadcrumb, Pagination, Tabs (Navs & Tabs), Scrollspy,
Accordion, Collapse.

**Overlays:** Modal, Offcanvas, Dropdown, Popover, Tooltip, Toast.

**Forms** (RHF + Zod): Input, Textarea, Label, Select, Checkbox, RadioGroup,
Search, Date & Time (DatePicker / DateTimePicker), Feedback. Each ships a
`WithValidation` story demonstrating end-to-end validation through the shared
`Form` primitives.

## Theming

All colours are CSS variables bound into Tailwind's `@theme`. Switch themes via
the Storybook toolbar (paintbrush) or, in an app, the Zustand store:

```tsx
import { useThemeStore } from "@/store/theme-store";

const { theme, setTheme, toggleTheme } = useThemeStore();
setTheme("dark"); // "light" | "dark" | "contrast"
```

## Conventions

Component authoring conventions (file layout, tokens, variants, story/test
patterns) are documented in [`AGENT_SPEC.md`](./AGENT_SPEC.md).

> Sources: [UX4G docs](https://doc.ux4g.gov.in), web kit `cdn.ux4g.gov.in/UX4G@2.0.8`.
> This is an independent React re-implementation of the UX4G visual language;
> it is not an official Government of India package.
