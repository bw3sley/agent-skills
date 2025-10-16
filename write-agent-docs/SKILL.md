---
name: write-agent-docs
description: Write, update and audit the docs that coding agents read in a TypeScript repo (AGENTS.md at the root, per workspace and per folder, CLAUDE.md, DESIGN.md) in this user's style, for React and Next.js apps, Fastify and other Node.js APIs, and monorepos. Use when the user asks to create or set up AGENTS.md, CLAUDE.md or DESIGN.md, to document a project's structure, rules or conventions for agents, to add docs to a new workspace, or to check whether those docs still match the code. For a README or user-facing documentation, don't use it.
---

# Write Agent Docs

These docs tell a coding agent what it can't see by reading the code: which rules are deliberate, which boundaries matter and which commands to run. This skill supplies the conventions and the shape. The project supplies the facts.

## Core rules

1. **The code wins.** Read the project before writing. Document only what is in the repository or what the user confirmed.
2. **Never copy facts between projects.** Tables, routes, colors, limits, environment variables and file lists come from the current project only.
3. **Only document what exists.** No testing section without a test runner, no database guide without a database. A new project may also document choices the user has made.
4. **One home per rule.** A rule lives in the narrowest file that covers everything it applies to: root, then workspace, then folder. `DESIGN.md` holds visual rules. Link instead of repeating.
5. **Keep it non-obvious.** Skip what an agent can see in `package.json` or the file tree. Every line is read in every session, so it has to earn its place. Leave out status sentences, such as "it only creates customers so far": the next change makes them false.
6. **The docs stand alone.** They are committed to the project and must make sense without this skill, so never mention it in them.
7. Write in English, even when the README or the interface uses another language. Only existing agent docs in another language change that.

## Pick the mode

- No agent docs yet: **Create**.
- Docs exist and the user wants a change, or a part of the repo has none: **Update**.
- The user asks if docs are correct, or wants new conventions applied: **Audit**.

## Identify the project

Read [conventions](references/conventions.md) for every project, then the references that match:

| What you find | Read | Docs it usually needs |
|---|---|---|
| Several `package.json` files | [monorepo](references/monorepo.md) first, then the rows below for each part | root + one `AGENTS.md` per part |
| `react` or `next` | [react](references/react.md) | `AGENTS.md`, `DESIGN.md`, `src/components/AGENTS.md` |
| `fastify` or another HTTP server | [api](references/api.md) | `AGENTS.md` |
| `drizzle-orm` or another ORM | [database](references/database.md) | a section, or `src/db/AGENTS.md` |

A library or CLI has no reference of its own: use the conventions and document its public API, how it is published and what must not break.

## Create

When the user names the files, write those plus the `CLAUDE.md` imports, and offer the others from the table instead of adding them.

1. Read `package.json`, the lockfile, lint, TypeScript and build config, `.env.example`, CI workflows, the file tree, and two real files from each main folder.
2. For an empty project, ask only for choices you cannot infer: what the product is, framework, linter and database.
3. Write the root `AGENTS.md` from [root-agents.md](assets/templates/root-agents.md). In a monorepo, use [monorepo-agents.md](assets/templates/monorepo-agents.md) for the root and `root-agents.md` for each part.
4. Next to each of those, write a `CLAUDE.md` with exactly one line, `@AGENTS.md`. A sentence such as "See AGENTS.md" does not import the file.
5. If there is a UI, write `DESIGN.md` from [design.md](assets/templates/design.md), and `src/components/AGENTS.md` from [components-agents.md](assets/templates/components-agents.md) if it has shared primitives. In a monorepo they go inside the part that has the UI.
6. Write other folder guides from [folder-agents.md](assets/templates/folder-agents.md), only for folders that pass the test below.
7. Run the project's formatter on the new files if it covers Markdown, then the final check.

Templates are starting points. Delete the sections that do not apply, and replace every `{{placeholder}}`. Never overwrite an existing doc from a template: switch to Update.

### When a folder gets its own guide

At least one must be true:

- It has rules that an agent would break by looking only at a nearby file.
- It has a boundary that is easy to cross, such as server and client code in one folder.
- It has a procedure with several steps, such as migrations or adding a route.

`components/`, `db/`, `http/` and `app/api/` often qualify. A folder with a few plain helpers does not. List every folder guide in the `AGENTS.md` above it, because not every agent loads nested files by itself. That list is enough: folder guides don't need a `CLAUDE.md`.

### Running the commands

A command that was never run often turns out to be broken, so try the ones you document. Look at what each script does first: use the check-only form when `lint` or `format` rewrites files, don't run tests or migrations against a database you can't identify, and remove what you installed or built. A copy of the project in a temporary folder is the safest place, with its own database when a step writes to one. For the numbered steps, such as adding a route, follow your own text there once: that is what finds the missing import or the forgotten file. When a command already fails, document how to live with it only if it affects daily work, and report it to the user.

## Update

1. Read the existing doc and the code it describes.
2. Change only what the request needs. Keep the user's wording, order and project-specific rules elsewhere.
3. Update docs that point to the changed rule, then run the final check on the lines you touched.

## Audit

1. Read every `AGENTS.md`, `CLAUDE.md` and `DESIGN.md` in the repo. Include project skills only if the user asks.
2. Read the references that match the project, then follow [the audit checklist](references/audit-checklist.md).
3. Report the findings before editing. For each one give the doc and line, what it says, the evidence in the code, and the proposed fix.
4. Edit after the user approves, unless they already asked for the fixes.

## When sources disagree

- **A doc's description and the code:** fix the doc.
- **A doc's rule and the code:** ask which one is right, unless most of the code clearly follows one side.
- **An established project choice and this skill:** document the project's choice, and mention the difference to the user, not in the doc.
- **Two docs that contradict each other:** the code decides. If it doesn't, ask.
- **The user's current request:** it always wins.

Change docs, not source code. When you find a bug, a broken script or code that breaks a rule that is still wanted, tell the user. Mention it in the docs only if an agent would trip on it today.

## Final check

- [ ] Every path, script, dependency and environment variable named in the docs exists
- [ ] An API's docs have the routes table and the steps to create a table, add a route and write a test, where the project has each of them
- [ ] The commands were tried, and the user was told which ones were not
- [ ] No `{{placeholder}}` or template comment is left
- [ ] No name, value or example comes from another project
- [ ] No rule appears in two files
- [ ] Every folder guide and workspace is listed in the file above it
- [ ] Each `CLAUDE.md` contains only `@AGENTS.md`, plus any Claude-specific rules the user already had
- [ ] No secret values were copied from environment files
