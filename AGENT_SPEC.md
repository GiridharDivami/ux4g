# UX4G Storybook — Component Authoring Spec (READ FIRST)

You are adding components to an existing, working React + TS + Tailwind v4 +
Storybook 10 + Vitest 4 design-system repo. Follow this spec EXACTLY so every
component is consistent. The reference implementation is
`src/components/Button/Button.tsx` (+ `.stories.tsx` + `.test.tsx`) and
`src/components/form/Form.tsx`. Study them before writing.

## File layout (one folder per component)

```
src/components/<Name>/<Name>.tsx          // component(s)
src/components/<Name>/<Name>.stories.tsx  // CSF3 stories
src/components/<Name>/<Name>.test.tsx     // vitest + RTL
```

PascalCase folder + file names. Compound components live in the same file
(e.g. Card, CardHeader, CardContent all in `Card.tsx`).

## Imports & conventions

- Class merging: `import { cn } from "@/lib/utils";` — ALWAYS use `cn()`.
- Path alias `@/` → `src/`.
- Variants: use `class-variance-authority` (`cva`, `VariantProps`) like Button.
- Add `data-slot="<name>"` to each root element (matches shadcn convention).
- Props: extend the right `ComponentProps<"…">`; export the prop interface.
- Icons: `lucide-react` only.
- `asChild` via `@radix-ui/react-slot` when it makes sense.
- NO new dependency installs — everything you need is already installed.

## Design tokens (Tailwind utilities already wired to UX4G CSS vars)

Semantic colors (use these, never hex):
`bg-background text-foreground bg-card text-card-foreground bg-popover
bg-muted text-muted-foreground border-border bg-input ring-ring
bg-primary text-primary-foreground bg-secondary text-secondary-foreground
bg-accent text-accent-foreground bg-success text-success-foreground
bg-success-subtle bg-info text-info-foreground bg-info-subtle
bg-warning text-warning-foreground bg-warning-subtle
bg-destructive text-destructive-foreground bg-destructive-subtle`
Neutral ramp: `gray-50…gray-900`. Radii: `rounded-sm|md|lg|xl`, plus
`rounded-[--radius-pill]` for pills. Font is Noto Sans (default `font-sans`).

Semantic "tone" set used across components (Bootstrap-derived UX4G palette):
`primary | secondary | success | info | warning | danger | dark`.

Focus ring pattern (reuse):
`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`

## Accessibility

- Interactive widgets MUST use the installed Radix primitive when one exists
  (accordion, dialog, dropdown-menu, tabs, tooltip, popover, checkbox,
  radio-group, select, progress, collapsible, separator, avatar).
- Provide `aria-*` and roles where building from native elements.
- Icon-only controls need `aria-label` (or `sr-only` text).

## Stories (CSF3)

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Components/<Name>",   // form controls use "Forms/<Name>"
  component: <Name>,
  tags: ["autodocs"],
  parameters: { layout: "centered", docs: { description: { component: "…" } } },
  argTypes: { /* controls for each prop */ },
  args: { /* sensible defaults */ },
} satisfies Meta<typeof <Name>>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
// + variant showcase stories (Tones, Sizes, States, real recipes)
```

Use `layout: "centered"` for small components, `"padded"` for wide ones.
Write meaningful docs descriptions. Showcase ALL variants.

## Tests (vitest + React Testing Library, jsdom)

- Use globals (`describe/it/expect` are global; `vi` import from "vitest").
- Test composed stories by RENDERING them as components (RTL cleanup-safe):
  ```tsx
  import { composeStories } from "@storybook/react-vite";
  import * as stories from "./<Name>.stories";
  const { Playground } = composeStories(stories);
  // render(<Playground />)  — DO NOT use Story.run()
  ```
- Cover: renders/role, key interaction (userEvent), variant class or aria state.
- Keep 3–6 focused tests per component.

## Form components (Input, Select, Checkbox, Radio, Textarea, Switch, Search,
## DatePicker, etc.)

- Build the bare control first (controlled, forwards props/ref-less is fine in
  React 19 — pass `ref` as a normal prop only if needed by Radix).
- Provide a `…Field` recipe story that uses the `Form` primitives from
  `@/components/form/Form` with `react-hook-form` + `zod` +
  `@hookform/resolvers/zod` to show validation. Example pattern:
  ```tsx
  const schema = z.object({ email: z.string().email() });
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { email: "" } });
  <Form {...form}>
    <form onSubmit={form.handleSubmit(...)}>
      <FormField control={form.control} name="email" render={({ field }) => (
        <FormItem><FormLabel>Email</FormLabel>
          <FormControl><Input {...field} /></FormControl>
          <FormMessage/></FormItem>
      )}/>
    </form>
  </Form>
  ```

## Quality gates (run before you report done)

From repo root (`/Users/pulicharagiridhar/Gov/ux4g-storybook`):
- `pnpm exec tsc --noEmit -p tsconfig.app.json`  → must be clean for your files
- `pnpm exec vitest run src/components/<Name>`    → all green

Report which files you created and the test result. Keep code clean and DRY —
no dead code, no duplicated class strings (use cva/compound variants).
