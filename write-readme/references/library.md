# Library README

For a package people install. English. The shape of radix-tour: lean, the example first.

````markdown
# <name-as-published>

![<Alt text that describes what the preview shows, in a sentence.>](https://raw.githubusercontent.com/bw3sley/<repo>/main/<preview>.gif)

<One sentence: what it is, for which framework, built on what.>

## Usage

To start using the library, install it in your project:

```bash
npm install <name-as-published>
```

<One line on how to use it, then the shortest example that works when pasted.>

```tsx
import * as Tour from "<name-as-published>";
```

## Documentation

Find the full API reference, styling and examples at [<docs host>](<docs url>).

## License

Licensed under the [MIT License](./LICENSE.md). If <name> helps your project, leave feedback or ⭐ the repo.
````

- The preview is a GIF or screenshot hosted by an absolute `raw.githubusercontent.com` URL, so it also renders on npm. Its alt text describes what a person sees.
- Name the peer dependencies in one line under the install block (`react` and `react-dom` 18 or 19) when `package.json` has them.
- The example is real code that compiles against the current API. Copy it from the repo's tests, docs or demo, and keep it under 40 lines.
- Keep the example's imports complete, so the snippet runs when pasted (`import * as React from "react"` when it uses hooks).
- When the repo ships an Agent Skill (a `skills/` folder), find the install command with `grep -r "skills add"` and add `Using an AI coding agent? Install the [Agent Skill](https://agentskills.io) with ` followed by the real install command, right after the install block.
- No "Built with", "Cloning repo" or "Reach me out": contributors read `CONTRIBUTING.md` or `AGENTS.md`. Link them in one line when they exist.
- Check that the README ships in the package: `npm pack --dry-run` lists it, since npm adds it even when `files` names only `dist`.
- A library without a docs site documents its API in a `## API` section: one heading per export, its options and what it returns.
