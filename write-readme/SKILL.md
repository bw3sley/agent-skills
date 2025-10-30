---
name: write-readme
description: Write or update a README.md in this user's style for an app, a monorepo (a root README plus one inside each package), a library or a repository that collects exercises or courses. Use when the user asks to create, redo, translate or fix a README, to document how to run a project, or when a repo or a new package has none, even if the request only says "documenta esse projeto". For AGENTS.md, CLAUDE.md or DESIGN.md use write-agent-docs.
---

# Write a README

The README is the first page a visitor and a recruiter see. It says what the project is, shows it, and gets it running in a few commands. Every README here follows one of four shapes, so the user's repos look like one family.

## 1. Read the project first

A README with a wrong command or an invented feature is worse than none, so collect facts before writing:

- `package.json`: name, scripts, dependencies and their major versions.
- `.env.example`, `docker-compose.yml`, `Dockerfile`, migrations folder: what the setup really needs.
- `git remote get-url origin` for the clone URL, `LICENSE*`, any `cover.png`, `logo.*` or screenshot (`assets/`, `src/assets/`, `.github/`).
- `DESIGN.md`, code in `src/`, the existing README and `AGENTS.md`, to learn what the product does. Keep what the old README says that is still true. When two docs disagree, the code and `package.json` win, and the claim stays out.
- The published URL, if any, from `homepage`, a CNAME, docs or the old README.

What you can't find stays out of the README or becomes a question to the user: the reason the project exists, the live URL, the language of the audience. Don't write a motivation, a feature or a link from imagination.

## 2. Pick the shape

| The repo is | Read |
|---|---|
| One app or site (one deployable) | `references/app.md` |
| Two or more packages or apps (`api` + `web`, `apps/*`, `packages/*`) | `references/monorepo.md` |
| A package people install | `references/library.md` |
| Exercises, challenges, courses, study notes | `references/collection.md` |

## 3. Rules for all shapes

- **Language.** Keep the language of the README that already exists. For a new one use English: the language of the product doesn't decide, and Palavreco has a Brazilian Portuguese interface and an English README. Use Portuguese for repos that follow a Brazilian course, community challenge or NGO project (brev.ly, T21 Arena Park), or when the user asks. Each reference lists the Portuguese headings.
- **Short.** A visitor decides in ten seconds. Two paragraphs of "About", real commands, nothing else. Features go in prose, not in a checklist of badges.
- **Commands must work.** Read each command against `package.json` and the compose file. Use the package manager the project uses (the lockfile or `devEngines` says which), not `npm` by habit. List the env vars to fill by name, with the example values from `.env.example` and empty strings for keys, and say which address the app runs at. When the project isn't finished (a disabled checkout, a form that doesn't send), say so in one sentence.
- **Built with** lists what the project directly depends on, with major versions (React 19, Next.js 16, Tailwind CSS v4), related tools grouped on one line, linters and formatters last. Not every dependency.
- **License.** Link `LICENSE.md`. When the repo has none, create an MIT `LICENSE.md` with the current year and the holder `Wesley Bernardes`, and tell the user.
- **Images.** Link only files that exist. A logo that exists in several packages is used from the folder of the README that shows it. When the cover is missing, leave the line out and tell the user which path to add it at (`src/assets/cover.png` or `assets/cover.png`).
- **Anchors.** GitHub builds an anchor from the heading text: lowercase, spaces to hyphens, an emoji becomes a leading `-`, and the `:octocat:` shortcode becomes `octocat-`. Write the nav links from the final headings and check each one, since a copied nav often points to a heading that was renamed.
- **Tone.** The user writes plainly and in the first person. In the app shape, keep the fixed blocks from the template word for word: the feedback paragraph, "Reach me out" and the license sentence.

## 4. Before finishing

- Every relative link and image path exists, every anchor matches a heading.
- The clone URL is the real `origin`, and the folder name in `cd` matches it.
- Each script named in the README exists in `package.json`.
- No secret, token or private URL is in the text.
- In a monorepo, each package README repeats nothing from the root beyond the logo, the tagline and the nav.
- Say in the reply what you could not confirm (live URL, motivation, screenshot).
