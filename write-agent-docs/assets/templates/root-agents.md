# AGENTS.md

<!-- For a single project, or for one part of a monorepo. In a part, start by saying that the shared rules are in the root AGENTS.md, and delete what that file already covers. -->

## Project

{{One or two sentences: what the app does, who it is for, and what it deliberately does not have.}}

## Package Manager

**Always use `{{npm}}`.** Never use {{the others}}.

```bash
{{npm install}}           # install deps
{{one line per useful script in package.json, with a short comment}}
```

## Stack Notes

<!-- Only what package.json and the file tree do not make obvious. -->

- {{framework and rendering model}}
- {{styling and where tokens live}}
- {{state, data, or integration choice and its constraint}}

## Project Structure

<!-- Main folders and special files only. Do not list every file. -->

```
src/
  {{folder}}/         # {{purpose}}
```

## Path Aliases

`@/*` maps to `./src/*` (set in {{config files}}).

## Environment

<!-- Delete if there are no variables. Names and purpose only, never values. -->

- `{{VARIABLE}}` - {{purpose, required or optional, server or browser}}

## Database

<!-- Delete if there is none, or if src/db has its own guide. -->

- {{naming, where tables live, connection limits and rules the types do not show}}

### Creating a table

1. {{create the file, export it, generate, review, apply, update what depends on it, commit}}

## Routes

<!-- APIs only. -->

| Route | File | Purpose |
|---|---|---|
| `{{POST /links}}` | `{{create-link.ts}}` | {{what it does, side effects, expected failures}} |

### Adding a route

<!-- For another step agents repeat, such as adding a page or a command, rename this section. -->

1. {{create the file, declare the schema, write the handler, register it, write its test, update the table above, run the checks}}

## Tests

<!-- Without a test runner, one line saying so. -->

- {{kind of tests, what they need to run, where they live}}

### Writing a test

1. {{create the file, prepare the data, call the route, cover each failure, run it}}

## Design Reference

<!-- Delete if there is no UI. -->

For UI, layout, and styling work, read and follow `DESIGN.md` before making changes.

## Key Conventions

- Use named exports only. {{Framework exceptions, if any.}}
- Write named functions as `function fn() {}` declarations, not `const fn = () => {}`. Inline callbacks are unaffected.
- Name files in `kebab-case`.
- {{API: where logic lives, how to signal an expected failure, and the names of payload keys.}}
- {{UI: reusable primitives belong in `src/components/ui/`, use `cn()` for class merging, and use semantic tokens instead of hardcoded colors.}}
- {{Linter}} is the only lint and format tool. Do not add another.
- {{project-specific rule}}

## Folder Rules

<!-- Delete if there are no folder guides. -->

Read the matching file before working in one of these folders:

- `{{src/components/AGENTS.md}}` - {{scope}}

## Before Finishing

- Run {{the lint, type-check, test and build commands that exist}}.
- {{What they need, such as the database container.}}

## Documentation Rules

- Keep this file updated when scripts, conventions, {{routes,}} or folder structure change.
- Keep folder-level `AGENTS.md` files updated when their folder's rules change.
- {{UI: keep `DESIGN.md` updated when the visual language, layout rules, or tokens change.}}
- Keep `CLAUDE.md` as an import of this file only.
