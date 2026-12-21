# Conventions

Defaults for new projects. In an existing project, a consistent local choice wins.

## Every project

- **Package manager:** `npm`. Never `pnpm` or `yarn`.
- **Files:** `kebab-case`, with one main export or component per file.
- **Exports:** named exports only. Framework files that require a default export, such as Next.js pages and layouts, are the exception.
- **Functions:** named functions use `function fn() {}`, not `const fn = () => {}`. Inline callbacks are unaffected, and so are action members inside a Zustand store object.
- **Imports:** `@/*` maps to `./src/*`. Use `./` only for files in the same folder.
- **Constants:** shared static values use `UPPER_SNAKE_CASE` and live in `src/constants/`.
- **Tooling:** one lint and format setup, Biome or oxlint/oxfmt. Name the one in use and tell agents not to add another.
- **Prose:** plain and short, with no filler.

## React and UI

- Tailwind CSS v4 with semantic CSS variable tokens (`bg-background`, `text-foreground`, `border-border`). No hardcoded colors in components.
- `cn()` from `src/lib/utils.ts` for class merging, and `tailwind-variants` for variants.
- Radix primitives for accessibility-sensitive controls such as dialogs, menus, popovers, and selects.
- Lucide for icons. No unicode glyphs as icons.
- Generic primitives live in `src/components/ui/`. Anything with product meaning lives above that folder.
- Create a primitive only when it is generic and the live UI renders it.
- With React 19, use `ComponentProps` and pass `ref` as a regular prop. For older versions, follow the code.
- With React Compiler enabled, do not add `useMemo`, `useCallback`, or `memo` by default.

## Data and privacy

- Validate external input and external responses with Zod at the boundary.
- Read secrets only on the server. Client-exposed variables (`VITE_*`, `NEXT_PUBLIC_*`) never hold secrets.
- When there is analytics, document which data must never be sent, such as free text and user identifiers.

## Tests

Include these only when the project has the tool installed:

- Vitest specs sit next to the source as `<name>.spec.ts(x)`.
- Wrap cases in `describe()`, use `it()` instead of `test()`, and start names with `should be able to`.
- Add `data-testid` in `kebab-case` only to elements an E2E test targets.

If there are no tests, one line saying so is enough.

## Choices that vary

Detect these in the code. For a new project, choose with the user when it matters:

- Biome or oxlint
- `snake_case` or `camelCase` keys in the Drizzle TypeScript schema
- `src/store/` or `src/stores/` (default to `src/stores/` for new projects)
- Light, dark, or both themes
