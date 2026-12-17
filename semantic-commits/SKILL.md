---
name: semantic-commits
description: 'Creates git commit messages combining gitmoji emoji prefixes with semantic/conventional commit types (e.g. ":sparkles: feat: add user login"). Use when the user asks to commit changes, write a commit message, or create a git commit in this style.'
---

# Semantic Commits

Generates git commit messages in this user's personal style: a gitmoji code, a semantic commit type, and a short English message.

## Format

```
:emoji-code: type: message in english, lowercase, imperative
```

- Message is always in English, lowercase after the type, short and imperative (e.g. "add user login", "update readme").
- One logical change per commit — don't bundle unrelated changes to fit one message.

## Type → emoji table

| Type | Code | Emoji | When to use |
|---|---|---|---|
| feat | `:sparkles:` | ✨ | new feature |
| fix | `:white_check_mark:` | ✅ | bug fix |
| docs | `:memo:` | 📝 | documentation only |
| refactor | `:recycle:` | ♻️ | code restructuring, no behavior change |
| ci | `:green_heart:` | 💚 | CI configuration/pipeline changes |
| chore (initial commit) | `:tada:` | 🎉 | the repository's very first commit |
| chore (everything else) | `:axe:` | 🪓 | maintenance tasks that aren't the initial commit — always `:axe:` alone, never combined with `:builder:` |
| style | `:art:` | 🎨 | formatting/structure, no logic change |
| perf | `:zap:` | ⚡️ | performance improvement |
| test | `:test_tube:` | 🧪 | adding or adjusting tests |
| build | `:package:` | 📦️ | build system, deps, packaging |
| revert | `:rewind:` | ⏪️ | reverting a previous commit |

Gotcha: this user's `fix` uses `:white_check_mark:` (✅), not gitmoji's canonical `:bug:`. Because `:white_check_mark:` is already taken by `fix`, `test` uses `:test_tube:` (🧪) instead of the more common `:white_check_mark:` mapping.

## Examples

```
:sparkles: feat: create challenge 40 project
:memo: docs: create challenge 40 readme.md
:white_check_mark: fix: correct off-by-one error in pagination
:recycle: refactor: extract validation into helper function
:axe: chore: update dependencies
:tada: chore: initial commit
```

## Applying the emoji code

Write the literal `:code:` text (e.g. `:sparkles:`) in the commit message unless the user's environment is confirmed to render actual emoji characters in git log — GitHub renders `:code:` shortcodes automatically, matching this user's existing repositories.
