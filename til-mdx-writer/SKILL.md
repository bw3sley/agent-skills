---
name: til-mdx-writer
description: Create or rewrite short Today I Learned (TIL) posts for a GitHub repository or MDX blog from raw notes, Notion content, documentation snippets, or existing TILs. Use when the task is to turn one or more technical learnings into concise pt-BR Markdown files with frontmatter, practical examples, non-generic wording, and a URL-friendly English slug.
---

# TIL MDX Writer

## Purpose

Use this skill to turn technical learnings into short, practical **Today I Learned** entries for a TIL repository and an MDX-based blog.

The output content must be written in **pt-BR**.

Use this skill when the user wants to:

- create a new TIL from raw notes
- rewrite an existing TIL into a cleaner format
- convert Notion notes into one or more TILs
- standardize TILs for a GitHub repository
- prepare short Markdown/MDX entries for a blog section
- extract concrete technical learnings from broader notes

## Output contract

Return **only the final Markdown content** for the TIL.

Do not include:

- explanations about your process
- commentary before or after the Markdown
- filename suggestions
- folder suggestions
- multiple alternatives unless explicitly requested

## Required frontmatter

Every TIL must start with this YAML frontmatter structure:

```yaml

---
title: "..."
author: "bw3sley"
slug: "english-url-friendly-slug"
tags:
  - tag1
created_at: "YYYY-MM-DD"

---
```

Then write the body in **pt-BR**.

Read `references/editorial-rules.md` before writing.

Read `references/examples.md` when you need calibrated examples.

Read `references/splitting-notion-notes.md` when the input comes from broad notes, mixed notes, or Notion pages with multiple learnings.

## Workflow

Follow this procedure:

1. Identify the single most valuable technical learning in the input.
2. Check whether the input contains multiple independent learnings.
3. If it does, split them into multiple TILs instead of combining them.
4. Write a specific `title` in pt-BR.
5. Write an English, URL-friendly `slug`.
6. Choose 1 to 4 short technical `tags`.
7. Set `author` to `bw3sley`.
8. Set `created_at` to the user-provided date, or use the current date if none is provided.
9. Write a short pt-BR body.
10. Add a minimal practical example.
11. Validate for brevity, specificity, and non-generic wording.
12. Return only the final Markdown.

## Frontmatter rules

### `title`

- Must be in **pt-BR**
- Must be specific and concrete
- Must describe the learning itself, not just the topic
- Must be short enough to work well in a TIL list or blog card

### `author`

- Always use exactly `bw3sley`

### `slug`

- Must be in **English**
- Must be **URL-friendly**
- Use lowercase letters and hyphens only
- No spaces
- No accents
- No code formatting
- No punctuation other than hyphens
- Keep it specific to the learning

### `tags`

- Always output as a YAML array
- Use short technical tags
- Prefer 1 to 4 tags
- Keep tags lowercase
- Avoid generic tags like `tech`, `dev`, `programming`

### `created_at`

- Format must be `YYYY-MM-DD`
- Use the user-provided date if available
- Otherwise use the current date

## Body rules

- Write the body in **pt-BR**
- Keep it short and practical
- Focus on one learning
- Prefer 1 to 3 short paragraphs
- Include a minimal useful example
- Use a code block when the learning is best shown through code, commands, or configuration
- If code is not necessary, provide a short textual example instead

## Rewriting rules

When rewriting an existing TIL:

- preserve the original learning
- improve clarity and consistency
- reduce unnecessary words
- strengthen a vague title
- improve the example if needed
- do not add unsupported technical claims

## Non-duplication rule

If the context includes existing TILs, avoid creating duplicates.

Treat entries as duplicates when they express the same core learning with only superficial wording changes.

In those cases:

- refine the existing idea instead of restating it
- only create a new TIL if the angle is genuinely different

## Gotchas

- Do not omit the frontmatter
- Do not output tags as a plain string if an array is possible
- Do not write the slug in pt-BR
- Do not make the title too broad
- Do not turn the TIL into a tutorial
- Do not combine unrelated learnings into one TIL
- Do not add a `description` field unless explicitly requested
- Do not expand beyond what the source material supports
- Do not return anything except the final Markdown content

## Validation checklist

Before finalizing, verify:

- [ ] The TIL contains exactly one main learning
- [ ] The `title` is in pt-BR and is specific
- [ ] The `author` is exactly `bw3sley`
- [ ] The `slug` is English and URL-friendly
- [ ] The `tags` are relevant and formatted as a YAML array
- [ ] `created_at` exists and is formatted as `YYYY-MM-DD`
- [ ] The body is concise and useful
- [ ] The wording is not generic
- [ ] The final response contains only the Markdown

## Output template

Use this template:

```md

---
title: "[pt-BR title]"
author: "bw3sley"
slug: "[english-url-friendly-slug]"
tags:
  - [tag]
created_at: "[YYYY-MM-DD]"

---

# [pt-BR title]

[Short pt-BR explanation of the learning.]

```[language]
[minimal useful example]
```
```

If code is unnecessary:

```md

---
title: "[pt-BR title]"
author: "bw3sley"
slug: "[english-url-friendly-slug]"
tags:
  - [tag]
created_at: "[YYYY-MM-DD]"

---

# [pt-BR title]

[Short pt-BR explanation of the learning.]

Exemplo: [short practical example]
```

## Final rule

Always produce the shortest useful version of the TIL that preserves the main learning, includes valid frontmatter, and is ready to be stored as Markdown or MDX.