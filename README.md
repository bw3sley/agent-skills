# Agent Skills

A set of [Agent Skills](https://agentskills.io) that teach coding agents how I build things: how to structure a React app, write a Fastify API, model a database, ship a Docker image, document a repo and write commits.

Each folder is one skill. It follows the agentskills.io format: a `SKILL.md` with `name` and `description`, plus `references/` and `assets/` the agent reads only when the task needs them.

## About

The skills encode the choices I repeat in every project, so an agent starts from them instead of guessing. They were written and tested one by one: each ran on real tasks with and without the skill, and the differences fed back into the text.

| Skill | What it does |
|---|---|
| [`write-react`](write-react) | React apps with Vite or Next.js: folders, components, UI primitives, data fetching, forms, stores and tests |
| [`write-fastify`](write-fastify) | Fastify APIs with Zod-typed routes, one file per action, shared error handler, Swagger and Vitest e2e tests |
| [`write-drizzle`](write-drizzle) | Postgres layer with Drizzle: naming, one file per table, safe migrations and renames |
| [`write-prisma`](write-prisma) | Same job for projects that use Prisma: models, relations, migrations, seeds and queries |
| [`draw-diagrams`](draw-diagrams) | Mermaid diagrams (ER, sequence, flows) kept in one living GitHub issue or in Linear |
| [`write-agent-docs`](write-agent-docs) | `AGENTS.md`, `CLAUDE.md` and `DESIGN.md` for apps, APIs and monorepos |
| [`dockerize`](dockerize) | Production Docker images for Vite, Next.js standalone, Fastify and NestJS |
| [`add-seo`](add-seo) | Meta tags, canonical URLs, robots, sitemaps and link previews in HTML, Vite and Next.js |
| [`write-readme`](write-readme) | READMEs for apps, monorepos (root plus one per package), libraries and collections of exercises |
| [`write-commits`](write-commits) | Commit messages with gitmoji and semantic types |
| [`write-til`](write-til) | Short "Today I Learned" posts in Brazilian Portuguese |

## Cloning repo

```bash
git clone https://github.com/bw3sley/agent-skills.git
cd agent-skills
```

Copy the skills you want into the folder your agent reads:

```bash
# Claude Code
cp -r write-react write-fastify ~/.claude/skills/

# Codex
cp -r write-react write-fastify ~/.codex/skills/
```

To check a skill against the spec:

```bash
pip install agentskills
agentskills validate write-react
```

## Built with

- [Agent Skills](https://agentskills.io) format
- Markdown, with a few TypeScript, Dockerfile and config templates under `assets/`
- Mermaid, for the diagrams the skills draw

## Reach me out

- GitHub: [@bw3sley](https://github.com/bw3sley)

## License

No license file yet. Add one before accepting contributions or reuse.
