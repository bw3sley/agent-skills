---
name: write-commits
description: Draft git commit messages or commit requested changes using this user's gitmoji shortcodes and semantic types. Use for staged diffs, commit suggestions and requests to split work into logical commits.
---

# Write commits

For a message request, return only the subject for each logical change. Leave the index and history untouched. Create commits only when asked.

Read the staged diff first. If nothing is staged, inspect the requested changes or use the supplied summary. Before committing, verify the exact files and hunks in scope. Keep unrelated work intact. When changes are independent, propose separate subjects.

Write one literal shortcode, a type and a short lowercase English imperative. Pick the type by the purpose of the change. Tests accompanying a fix belong with that fix. Use `test` for test-only work.

| Type | Code | Emoji | When to use |
|---|---|---|---|
| feat | `:sparkles:` | ✨ | new feature |
| fix | `:white_check_mark:` | ✅ | bug fix |
| docs | `:memo:` | 📝 | documentation only |
| refactor | `:recycle:` | ♻️ | code restructuring, no behavior change |
| ci | `:green_heart:` | 💚 | CI configuration/pipeline changes |
| chore (initial commit) | `:tada:` | 🎉 | the repository's very first commit |
| chore (everything else) | `:axe:` | 🪓 | maintenance tasks that aren't the initial commit |
| style | `:art:` | 🎨 | formatting/structure, no logic change |
| perf | `:zap:` | ⚡️ | performance improvement |
| test | `:test_tube:` | 🧪 | adding or adjusting tests |
| build | `:package:` | 📦️ | build system, deps, packaging |
| revert | `:rewind:` | ⏪️ | reverting a previous commit |

## Examples

```text
:sparkles: feat: add order tracking
:white_check_mark: fix: handle empty search results
:test_tube: test: cover pagination boundaries
:memo: docs: document the setup steps
:recycle: refactor: extract email validation
:package: build: upgrade typescript
:axe: chore: remove stale editor settings
:tada: chore: initial commit
```
