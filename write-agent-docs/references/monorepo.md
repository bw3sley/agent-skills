# Monorepos

A part is any folder with its own `package.json`: an app, an API, a package or a test app.

## Find out how the parts are connected

- **Workspaces:** `workspaces` in the root `package.json`, or `pnpm-workspace.yaml`. One install at the root, one lockfile.
- **Folders side by side:** no root `package.json`, and each part has its own lockfile. Commands run inside each folder. Don't write root commands that don't exist, and don't propose workspaces in the docs.
- **Task runner:** `turbo.json` or `nx.json`. Document the root commands it provides, not each task.

## Which file gets what

| File | Holds |
|---|---|
| Root `AGENTS.md` | what the repo is, the parts and how they depend on each other, commands that run from the root, conventions shared by all parts |
| `<part>/AGENTS.md` | that part's stack, structure, commands, environment and rules |
| `<part>/DESIGN.md` | only in a part with a UI |
| `<part>/src/…/AGENTS.md` | folder guides, as in a single project |

- An agent working in a part reads the root file and the part's file. Say at the top of the part's file that the shared rules are in the root one, and don't repeat them.
- A rule that only one part follows goes in that part, even if it feels general. When all but one follow it, keep it in the root and write the exception in the part that differs.
- A part with nothing of its own to say needs no file. A shared config package is the usual case.
- Each part with an `AGENTS.md` also gets a `CLAUDE.md` with `@AGENTS.md`. When a `CLAUDE.md` exists above, Claude Code doesn't load a nested `AGENTS.md` by itself.

## Document in the root

- **Direction of dependencies:** who may import whom, and by which name. Apps import a package by its name, never by a path into its `src`.
- **What has to be built first:** for example, a site that reads the library's `dist/`.
- **Contracts between parts:** where the API's types or schemas come from on the frontend. If they are copied by hand, say that both sides change together, and name the files.
- **Shared ports, containers and environment files**, when running one part requires another.
- **Checks:** which commands to run for a change in each part, and what CI runs.
- **Publishing:** which parts are private, and how versions are released.
