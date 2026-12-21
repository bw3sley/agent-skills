---
name: docs-like-me
description: Creates, updates, and audits the agent docs of a TypeScript project (AGENTS.md, folder-level AGENTS.md, CLAUDE.md, DESIGN.md) in this user's style, covering folder structure, code conventions, UI component rules, and design system layout. Use when the user asks to create or set up AGENTS.md, CLAUDE.md, or DESIGN.md, to document a project's structure or conventions for agents, or to check whether those docs still match the code.
---

# Docs Like Me

Writes the docs that coding agents follow in a project. The skill supplies the conventions and the shape. The project supplies the facts.

## Core rules

1. **The code wins.** Read the project before writing. Document only what is in the repository or what the user confirmed.
2. **Never copy facts between projects.** Tables, colors, limits, environment variables, and file lists come from the current project only.
3. **Only document what exists.** No testing section without a test runner, no `src/db` guide without a database. A new project may also document choices the user has made.
4. **One home per rule.** The root file holds project-wide rules, folder files hold local rules, and `DESIGN.md` holds visual rules. Link instead of repeating.
5. **Keep it non-obvious.** Skip what an agent can see in `package.json` or the file tree.
6. **The docs stand alone.** They are committed to the project and must make sense without this skill, so never mention it in them.
7. Write the docs in English unless the project's docs already use another language.

## Pick the mode

- No agent docs yet: **Create**.
- Docs exist and the user wants a change: **Update**.
- The user asks if docs are correct, or wants new conventions applied: **Audit**.

## Create

1. Read `package.json`, the lockfile, lint, TypeScript, and build config, `.env.example`, the file tree, and one or two real files from each main folder.
2. Read [conventions](references/conventions.md) and [folder structure](references/folder-structure.md).
3. Read only the stack references that apply:
   - [Vite](references/stack-vite.md)
   - [Next.js](references/stack-nextjs.md)
   - [Drizzle](references/stack-drizzle.md)
4. For an empty project, ask only for choices you cannot infer: what the product is, framework, linter, and database.
5. Write the root `AGENTS.md` from [root-agents.md](assets/templates/root-agents.md).
6. Write `CLAUDE.md` with exactly one line, `@AGENTS.md`. A sentence such as "See AGENTS.md" does not import the file.
7. If the project has a UI, write `DESIGN.md` from [design.md](assets/templates/design.md), and `src/components/AGENTS.md` from [components-agents.md](assets/templates/components-agents.md) if it has shared primitives.
8. Write other folder guides from [folder-agents.md](assets/templates/folder-agents.md), only for folders that pass the test in the folder structure reference.
9. Run the final check.

Templates are starting points. Delete the sections that do not apply, and replace every `{{placeholder}}`. Never overwrite an existing doc from a template: switch to Update.

## Update

1. Read the existing doc and the code it describes.
2. Change only what the request needs. Keep the user's wording, order, and project-specific rules elsewhere.
3. Update docs that point to the changed rule, then run the final check on the lines you touched.

## Audit

1. Read every `AGENTS.md`, `CLAUDE.md`, and `DESIGN.md` in the project. Include project skills only if the user asks.
2. Read [conventions](references/conventions.md), [folder structure](references/folder-structure.md), and the stack references that apply, then follow [the audit checklist](references/audit-checklist.md).
3. Report the findings before editing. For each one give the doc and line, what it says, the evidence in the code, and the proposed fix.
4. Edit after the user approves, unless they already asked for the fixes.

Change docs, not source code. When code breaks a rule that is still wanted, report it as a code issue.

## When sources disagree

- **A doc's description and the code:** fix the doc.
- **A doc's rule and the code:** ask which one is right, unless most of the code clearly follows one side.
- **An established project choice and this skill:** keep the project's choice and mention the difference.
- **The user's current request:** it always wins.

## Final check

- [ ] Every path, script, dependency, and environment variable named in the docs exists
- [ ] Commands match `package.json`
- [ ] No `{{placeholder}}` or template comment is left
- [ ] No name, value, or example comes from another project
- [ ] Every folder guide is listed in the root file
- [ ] `CLAUDE.md` contains only `@AGENTS.md`, plus any Claude-specific rules the user already had
- [ ] No secret values were copied from environment files
