# AGENTS.md

## Project

{{One or two sentences: what the product is and who it is for.}}

| Part | What it is | Rules |
|---|---|---|
| `{{folder}}/` | {{framework and purpose}} | `{{folder}}/AGENTS.md` |

{{How the parts depend on each other, in one or two sentences.}}

Read the `AGENTS.md` of a part before working in it. This file holds only what applies to all of them.

## Package Manager

**Always use `{{package manager}}`.** {{One install at the root, or one per folder.}}

```bash
{{commands that run from the root, or the ones to start each part, with a short comment}}
```

## Between the Parts

<!-- Delete what does not apply. -->

- {{who may import whom, and by which name}}
- {{what must be built or running first}}
- {{contract kept in sync by hand: the files on each side}}

## Shared Conventions

<!-- Only rules that every part follows. -->

- {{rule}}

## Before Finishing

- Changes in `{{folder}}/`: {{commands}}

## Documentation Rules

- Keep the table above updated when a part is added, renamed or removed.
- A rule for one part goes in that part's `AGENTS.md`.
- Keep each `CLAUDE.md` as an import of the `AGENTS.md` next to it.
