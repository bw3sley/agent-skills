# Splitting Broad Notes into Multiple TILs

Use this reference when the source material comes from Notion or any other note-taking system and contains multiple ideas mixed together.

## Goal

Extract **one TIL per independent learning**.

Do not group multiple learnings into a single TIL only because they came from the same note.

## Splitting heuristics

Create separate TILs when the source contains:

- multiple commands with different purposes
- unrelated configuration changes
- separate APIs or hooks
- multiple concepts that can stand on their own
- broad notes organized under one technology name

## Examples

### Example: React note

Input:

- React
- `useMemo`
- `useCallback`
- `React.memo`

Expected outcome:

- one TIL about `useMemo`
- one TIL about `useCallback`
- one TIL about `React.memo`

Do not combine them into one generic React TIL.

### Example: Docker note

Input:

- `docker start`
- `docker exec`
- bind mounts
- bridge network

Expected outcome:

- a TIL about starting an existing container
- a TIL about running commands inside a container
- a TIL about bind mounts
- a TIL about bridge network behavior

Do not turn this into a single Docker overview.

## Decision rule

If each item could be the title of its own useful TIL, split it.

If multiple lines only support the same single learning, keep them together.

## Writing rule after splitting

After splitting, write each TIL independently:

- specific title
- short explanation
- minimal example
- frontmatter included

Each TIL should make sense even when read alone outside the original note.