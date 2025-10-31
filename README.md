# Agent Skills

<a href="https://github.com/bw3sley/agent-skills/blob/main/LICENSE.md">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License"/>
</a>

</br>

## 💻 About this project

Agent Skills is a set of [Agent Skills](https://agentskills.io) that teach coding agents how I build things: how to structure a React app, write a Fastify API, model a database, ship a Docker image, document a repo and write commits. Each folder is one skill, with a `SKILL.md` and the `references/` and `assets/` an agent reads only when the task needs them.

| Skill | What it does |
|---|---|
| [`write-react`](write-react) | React apps with Vite or Next.js: folders, components, UI primitives, data fetching, forms, stores and tests |
| [`write-fastify`](write-fastify) | Fastify APIs with Zod-typed routes, one file per action, shared error handler, Swagger and Vitest e2e tests |
| [`write-fastapi`](write-fastapi) | FastAPI APIs with Rocketseat-inspired layers, Pydantic, async SQLAlchemy and pytest |
| [`write-drizzle`](write-drizzle) | Postgres layer with Drizzle: naming, one file per table, safe migrations and renames |
| [`write-prisma`](write-prisma) | Same job for projects that use Prisma: models, relations, migrations, seeds and queries |
| [`draw-diagrams`](draw-diagrams) | Mermaid diagrams (ER, sequence, flows) kept in one living GitHub issue or in Linear |
| [`write-agent-docs`](write-agent-docs) | `AGENTS.md`, `CLAUDE.md` and `DESIGN.md` for apps, APIs and monorepos |
| [`dockerize`](dockerize) | Production Docker images for Vite, Next.js standalone, Fastify and NestJS |
| [`add-seo`](add-seo) | Meta tags, canonical URLs, robots, sitemaps and link previews in HTML, Vite and Next.js |
| [`write-readme`](write-readme) | READMEs for apps, monorepos (root plus one per package), libraries and collections of exercises |
| [`write-commits`](write-commits) | Commit messages with gitmoji and semantic types |
| [`write-til`](write-til) | Short "Today I Learned" posts in Brazilian Portuguese |

The skills encode the choices I repeat in every project, so an agent starts from them instead of guessing. I wrote and tested them one by one: each ran on real tasks with and without the skill, and the differences went back into the text.

I'll be happy if you could send me any feedback about the project, code, structure or anything that you can report that could make me better as a developer!

And you can use this project as you wish!

## :octocat: Cloning repo

```bash
$ git clone https://github.com/bw3sley/agent-skills.git

$ cd agent-skills

$ cp -r write-react write-fastify write-fastapi ~/.claude/skills/
```

Use `~/.codex/skills/` instead for Codex, and copy the skills you want. To check one against the spec, run `pip install skills-ref` and then `agentskills validate write-react`.

## 🚀 Built with

This project was built with:

- Agent Skills format
- Markdown
- Mermaid

## 📩 Reach me out

You can reach me at bw3sley@gmail.com or connect with me at [LinkedIn](https://www.linkedin.com/in/bw3sley)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE.md](./LICENSE.md) file for details.
