---
name: write-til
description: Write, rewrite or split Today I Learned (TIL) posts in Brazilian Portuguese for a Markdown repository or MDX blog. Use for raw technical notes, Notion pages, snippets or existing TILs when the goal is a short publishable entry with YAML frontmatter.
---

# Write a TIL

Read [editorial rules](references/editorial-rules.md) for tone and [examples](references/examples.md) when you need a model for length or formatting.

## Choose the learning

- Keep one concrete learning per entry. For mixed notes, follow [the splitting guide](references/splitting-notion-notes.md). Keep steps that only make sense together in the same entry.
- Compare against supplied posts by meaning. Refine an existing entry when the learning is the same. Preserve its publication date and slug on rewrites unless the user asks to change them or they are invalid.
- Use only claims supported by the source. If the notes contain only a topic, ask for the missing observation.

## Write the entry

Return only the finished Markdown, starting at the first `---`, without an outer code fence or commentary. Each independent post gets its own complete document. When writing files, use the repository's layout and one file per post.

````md
---
title: "Remover espaços nas pontas de uma string com `trim()`"
author: "bw3sley"
slug: "trim-whitespace-from-string-ends"
tags:
  - javascript
  - strings
created_at: "2026-07-01"
---

# Remover espaços nas pontas de uma string com `trim()`

O método `trim()` remove os espaços no início e no fim da string e mantém os espaços entre as palavras.

```js
"  Ana Silva  ".trim() // "Ana Silva"
```
````

Use the five fields above unless the user requests extra metadata. Keep `bw3sley` as author. Use an English slug with lowercase words separated by hyphens, retaining digits in technical terms like `1xx`. Pick one to four lowercase technical tags. Use the supplied date or, for a new undated post, today's date in YYYY-MM-DD format.

Match the H1 to the specific pt-BR title. Write one to three short paragraphs in pt-BR and give a minimal working example. A sentence is enough when code adds nothing.
