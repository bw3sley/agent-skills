# Conventions

Defaults for every TypeScript project. In an existing project a consistent local choice wins, including its package manager.

## Code

- **Package manager:** `npm` for new projects. Name the one in use and tell agents not to use another.
- **Files:** `kebab-case`, with one main export or component per file. The parts of one composition, such as `InputRoot` and `InputControl`, share a file.
- **Exports:** named exports only. A file with several components or variants lists them in one `export { … }` at the end. Files that need a default export, such as Next.js pages and tool configs, are the exception.
- **Functions:** named functions use `function fn() {}`, not `const fn = () => {}`. Inline callbacks are unaffected, and so are action members inside a Zustand store object.
- **Imports:** `@/*` maps to `./src/*`. Use `./` only for files in the same folder. Say which config files set the alias.
- **Constants:** shared static values use `UPPER_SNAKE_CASE` and live in `src/constants/`.
- **Tooling:** one lint and format setup, Biome or oxlint/oxfmt. Name the one in use and tell agents not to add another.
- **Prose:** plain and short, with no filler.

## Data and privacy

- Validate external input and external responses with Zod at the boundary.
- Read secrets only on the server.
- When there is analytics, document which data must never be sent, such as free text and user identifiers.

## Tests

Document these only when the project has the tool installed:

- Vitest files live in a separate `tests/` folder: `<name>.test.ts` in React apps, and `<action>.spec.ts` for the e2e tests of an API.
- Wrap cases in `describe()`, use `it()` instead of `test()`, and start names with `should be able to`.
- Say what the tests need to run, such as a database, a build or a browser.

If there are no tests, one line saying so is enough.

## Choices that vary

Detect these in the code. For a new project, choose with the user when it matters:

- Biome or oxlint
- `camelCase` or `snake_case` keys in the Drizzle TypeScript schema (default to `camelCase` keys with explicit `snake_case` columns for new projects)
- `src/store/` or `src/stores/` (default to `src/stores/` for new projects)
- Light, dark, or both themes
