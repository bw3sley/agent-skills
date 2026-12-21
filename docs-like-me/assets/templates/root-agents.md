# AGENTS.md

## Project

{{One or two sentences: what the app does, who it is for, and what it deliberately does not have.}}

## Package Manager

**Always use `npm`.** Never use `pnpm` or `yarn`.

```bash
npm install           # install deps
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

## Design Reference

<!-- Delete if there is no UI. -->

For UI, layout, and styling work, read and follow `DESIGN.md` before making changes.

## Key Conventions

- Use named exports only. {{Framework exceptions, if any.}}
- Write named functions as `function fn() {}` declarations, not `const fn = () => {}`. Inline callbacks are unaffected.
- Name files in `kebab-case`.
- {{UI: reusable primitives belong in `src/components/ui/`, use `cn()` for class merging, and use semantic tokens instead of hardcoded colors.}}
- {{Linter}} is the only lint and format tool. Do not add another.
- {{project-specific rule}}

## Folder Rules

<!-- Delete if there are no folder guides. -->

Read the matching file before working in one of these folders:

- `{{src/components/AGENTS.md}}` - {{scope}}

## Before Finishing

- Run `{{lint command}}` and `{{build or type-check command}}`.

## Documentation Rules

- Keep this file updated when scripts, conventions, or folder structure change.
- Keep folder-level `AGENTS.md` files updated when their folder's rules change.
- Keep `DESIGN.md` updated when the visual language, layout rules, or tokens change.
- Keep `CLAUDE.md` as an import of this file only.
