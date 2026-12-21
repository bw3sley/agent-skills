# Folder structure

Default layout for a frontend or full-stack TypeScript app. Create a folder when the first file needs it, never in advance.

```
src/
  app/            # Next.js routes only
  components/     # feature components, flat
    ui/           # generic primitives
  constants/      # static values, one concern per file
  contexts/       # React providers
  db/             # schema, validators, queries
  hooks/          # shared hooks
  http/           # external API clients, request helpers, errors, schemas
  lib/            # utils.ts and configured libraries
  stores/         # Zustand stores
  types/          # shared types
  utils/          # standalone helpers
```

For a standalone Fastify backend, document its existing `src/app/functions` and `src/infra` layout instead of forcing this one.

## Boundaries

- Components do not fetch directly. Requests live in `http/`, and hooks connect them to the UI.
- Route handlers stay thin: validate, call functions, return.
- `constants/` does not import from UI, state, or HTTP code.
- Stores hold client state. Server data belongs to the data-fetching library, when there is one.
- Server-only modules never reach client code.

Write a boundary into the docs only when the project follows it or the user wants to adopt it.

## When a folder gets its own AGENTS.md

At least one must be true:

- It has rules that an agent would break by looking only at a nearby file.
- It has a boundary that is easy to cross, such as server and client code in one folder.
- It has a multi-step procedure, such as migrations or adding a route.

`components/`, `db/`, `http/`, and `app/api/` often qualify. A folder with a few plain helpers does not.

List every folder guide in the root `AGENTS.md`, since not every agent loads nested files by itself.
