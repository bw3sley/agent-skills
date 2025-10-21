---
name: draw-diagrams
description: Draw a project's diagrams in Mermaid, such as the ER diagram of the database (MER/DER), sequence diagrams, user and app flows, context and state diagrams, and keep them in a GitHub issue or in Linear. Use when the user asks for a diagram, a MER, an ER model, a sequence or a flow of the app, wants the architecture or database drawn or documented in an issue, or when tables changed and an existing diagram is out of date. For charts of numbers or UI mockups, don't use it.
---

# Draw Diagrams

A diagram answers one question for someone who hasn't read the code. It lives in an issue, as text, so it is easy to find and to edit.

## 1. Get the facts

- **The code exists:** draw what it does. Read the schema for an ER diagram, and the real handlers for a sequence. Don't draw planned parts as if they existed.
- **Only an idea or requirements exist:** draw the agreed behavior, say above the diagram that it is conceptual, and leave open choices marked as open ("sync service, to be defined").
- **Code and an old diagram disagree:** the code wins. Tell the user what changed.

## 2. Pick the diagram

Draw what was asked. When the request is only "the diagrams", start with the ER diagram if there is a database, plus one sequence for the most important flow, and offer the rest.

| Question | Diagram |
|---|---|
| What data exists and how is it connected? | `erDiagram` |
| Who calls whom, in what order, for one action? | `sequenceDiagram` |
| What path does the user or a decision follow? | `flowchart TD` |
| What are the parts of the system and what do they talk to? | `flowchart LR` |
| Which statuses exist and what moves between them? | `stateDiagram-v2` |

Split a diagram when it passes about 12 boxes or 15 messages. Use one sequence per action, with `alt` and `opt` for the failures that matter, opened at the step that fails. Keep messages and labels under about 35 characters and put the detail in the notes below.

### ER from the schema

Use the real table and column names, in `snake_case`. Include every table, its keys, and the columns that explain it. `created_at` and `updated_at` can stay out if you say so once below the diagram.

The side near the parent depends on the foreign key, and the side near the child on whether it is unique:

| Foreign key | Line |
|---|---|
| required | `customers \|\|--o{ orders : places` |
| nullable | `coupons \|o--o{ orders : discounts` |
| required and unique | `users \|\|--o\| profiles : has` |

```mermaid
erDiagram
  customers ||--o{ orders : places
  customers {
    uuid id PK
    text email UK
  }
  orders {
    uuid id PK
    uuid customer_id FK
    text status "pending, paid or canceled"
    integer total_in_cents
  }
```

Below it, list in a few lines the rules a drawing can't show, such as what happens on delete.

### Syntax that breaks

- Quote labels with parentheses, braces or slashes: `a["GET /links/{id}"]`.
- `end` can't be the id of a flowchart node. Use `finish`.
- No `;` in sequence messages.
- ER types are one word: `timestamptz`, not `timestamp with time zone`.
- Don't set colors or a theme. GitHub and Linear have light and dark modes, and fixed colors fail in one of them.

## 3. Write the body

Write a Markdown file with one `##` section per diagram: a title that names the flow or the subject, one sentence of context, the `mermaid` block, and the notes. When it was drawn from code, name the source files, so the next person knows what to compare it with. Link related issues with `#number`. Keep it outside the repository, in a temporary folder, unless the user wants the diagrams in the repo.

Titles and text follow the language of the project's issues, or the user's language when there are none. Table names, columns and code stay as they are.

Render it before showing it, because one syntax error replaces the whole diagram with a red box:

```bash
npx -y @mermaid-js/mermaid-cli -i diagrams.md -o rendered.md
```

It checks every block of the file and fails on the first that doesn't parse. It needs a browser, so to skip the download set `PUPPETEER_SKIP_DOWNLOAD=1` and `PUPPETEER_EXECUTABLE_PATH` to an installed Chrome or Edge. With `-o rendered.png -s 2` it writes `rendered-1.png`, `rendered-2.png` and so on. Look at them, since crossed lines and cut labels are not errors. If the images time out, that is the browser and not the syntax: render each block alone from its own `.mmd` file. If it can't run, say that the diagrams weren't rendered.

## 4. Publish

An issue is visible to others and notifies them. If the user asked for the issue, create it. If they only asked for the diagram, show it and offer the issue.

**One living issue per project** holds the diagrams, so there is a single place to look and it is edited when things change. Follow the split the project already has if its issues are organized another way.

1. Look for it first: `gh issue list --state all --search "diagram in:title,body"`, also in the language of the issues.
2. **None yet:** `gh issue create --title "Diagramas: <subjects>" --body-file diagrams.md`, with the title in the project's language. Use labels only if they exist.
3. **It exists:** save the current text with `gh issue view <n> --json body -q .body > diagrams.md`, change only the affected section, render, and run `gh issue edit <n> --body-file diagrams.md`. Other people may have edited the rest.
4. Give the user the link. If the repo has an `AGENTS.md` with a database section, offer to add the link there.

Check `gh repo view --json visibility,nameWithOwner` before publishing. In a public repo, leave out secrets, internal hosts, customer names and known security gaps. Tell the user about a gap in the chat instead.

### Linear

Use Linear when the user asks for it or the project tracks its work there. It renders the same `mermaid` blocks, so the file doesn't change. Create or edit the issue or document through the Linear connector, with the same steps: search first, edit if it exists. If the connector isn't available, say so and hand over the Markdown ready to paste, rather than choosing GitHub instead.

## Before finishing

- [ ] Every table, route and service in a diagram exists, or is marked as conceptual
- [ ] Every block rendered without errors and is readable
- [ ] Nothing was published that the user didn't ask for
- [ ] An existing issue was edited instead of duplicated
