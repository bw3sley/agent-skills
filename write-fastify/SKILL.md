---
name: write-fastify
description: How to write a Fastify API in this user's style, with Zod-typed routes, one file per action, a shared error handler, Swagger docs, Postgres through Drizzle (or Prisma when the project uses it), and e2e tests with Vitest. Use when creating a Node.js + TypeScript API or backend, adding or changing an endpoint in a Fastify project, handling API errors, or testing a route, even if the user only says "create the API" or "add a route" and never mentions Fastify by name.
---

# Write Fastify

An API is a set of small files, one per action. Each file holds the whole route: the schema, the query and the response. There is no controller, service or repository layer, because a reader should understand an endpoint by opening one file.

## Which path

- **No API yet:** start at [New API](#new-api).
- **Fastify project that already has routes:** read two of them, `package.json` and the error handler first, then go to [Add a route](#add-a-route). The project's own choices win: ORM, folders, package manager, test setup, provider package. Don't migrate any of them unless asked. If the pattern there differs from this one, mention it in one line. When it has no tests, check the route against the running API, say so, and offer the setup from this skill instead of adding it to a one-route change.

## New API

Choose the ORM before copying files. The numbered setup below assumes Drizzle, the default for new APIs. For Prisma, follow `write-prisma` instead for the database steps. Copy the shared API files, omit `src/db/` and `drizzle.config.ts`, replace the template's database scripts and dependencies, and adapt `tests/setup.ts` to run Prisma migrations while retaining the `_test` guard. Keep the route and test layout. Adapt the Drizzle queries and error handling in the examples to the Prisma client.

1. Copy everything in [assets/template](assets/template), dotfiles included, to the API's folder. Replace `PROJECT_NAME` with the project's name in kebab-case.
2. Install the current versions instead of pinning from memory.

   ```bash
   npm install fastify @fastify/cors @fastify/swagger @fastify/swagger-ui @fastify/type-provider-zod openapi-types zod drizzle-orm postgres
   npm install -D typescript @types/node tsx tsup vitest drizzle-kit pino-pretty @biomejs/biome
   ```

3. Write the tables in `src/db/schema/`, one per file, and export each from its `index.ts`. If the `write-drizzle` skill is available, follow it for them. Then copy `.env.example` to `.env`.
4. Run `docker compose up -d`, `npm run db:generate` and `npm run db:migrate`. If port 5432 is taken, change it in `docker-compose.yml`, `.env.example`, `.env` and `.env.test`.
5. Add the routes below.

```
src/
  server.ts          # listens, nothing else
  app.ts             # plugins, error handler, route registration
  env.ts             # Zod-parsed environment, the only reader of process.env
  error-handler.ts
  errors/client-error.ts
  http/              # one file per action and colocated spec: create-link.ts, create-link.spec.ts
  http/middlewares/  # shared hooks such as verify-jwt.ts, when needed
  db/                # client.ts, schema/ (one file per table), migrations/
tests/setup.ts       # shared database setup, when needed
```

`app.ts` and `server.ts` are separate so that tests can import the app without opening a port.

## Add a route

1. Create `src/http/<action>.ts`, named after what it does: `create-link.ts` exports `createLink`.
2. Register it in `src/app.ts`.
3. Write `src/http/<action>.spec.ts` next to the route.
4. Run the [checks](#before-finishing).

```ts
// src/http/create-link.ts
import type { ZodTypeProvider } from "@fastify/type-provider-zod";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { db } from "@/db/client";
import { links } from "@/db/schema";
import { ClientError } from "@/errors/client-error";

export async function createLink(app: FastifyInstance) {
	app.withTypeProvider<ZodTypeProvider>().post(
		"/links",
		{
			schema: {
				summary: "Create a link",
				tags: ["links"],
				body: z.object({
					code: z.string().min(3),
					url: z.url(),
				}),
				response: {
					201: z.object({ linkId: z.uuid() }),
					409: z.object({ message: z.string() }),
				},
			},
		},
		async (request, reply) => {
			const { code, url } = request.body;

			const [link] = await db
				.insert(links)
				.values({ code, url })
				.onConflictDoNothing({ target: links.code })
				.returning({ id: links.id });

			if (!link) {
				throw new ClientError("Code already in use", 409);
			}

			return reply.status(201).send({ linkId: link.id });
		},
	);
}
```

- Validate `body`, `params` and `querystring` in the schema, never by hand in the handler.
- Declare the success response and each `ClientError` status the route throws.
- Name the payload: `{ link }`, `{ linkId }`, `{ links, total }`. Never `data` or `items`.
- Edit with `PUT` and the full body. Keep `PATCH` for changing one thing, such as a click count.
- Status codes: 200 for reads, 201 for creation, 204 for edits and deletes. Declare the last one as `204: z.null()` and answer with `reply.status(204).send(null)`.
- Let the database settle uniqueness, as above. A `select` before the `insert` lets two requests through at once.
- Move code out of the handler only when a second route needs it.

### Lists

Every list is paginated and has a stable order. The `id` breaks ties, so a row never shows up on two pages.

```ts
querystring: z.object({
	page: z.coerce.number().int().min(1).default(1),
	pageSize: z.coerce.number().int().min(1).max(100).default(20),
}),

// handler
const { page, pageSize } = request.query;

const [rows, total] = await Promise.all([
	db
		.select()
		.from(links)
		.orderBy(desc(links.createdAt), desc(links.id))
		.limit(pageSize)
		.offset((page - 1) * pageSize),
	db.$count(links),
]);

return { links: rows, total };
```

### Unique columns on update

`UPDATE` has no `ON CONFLICT`, so the violation arrives as an error. Drizzle wraps it, which is why the code is in `error.cause`:

```ts
const [link] = await db
	.update(links)
	.set({ code, url })
	.where(eq(links.id, linkId))
	.returning({ id: links.id })
	.catch((error) => {
		if (
			error instanceof DrizzleQueryError && // from "drizzle-orm"
			error.cause instanceof postgres.PostgresError && // from "postgres"
			error.cause.code === "23505"
		) {
			throw new ClientError("Code already in use", 409);
		}

		throw error;
	});

if (!link) {
	throw new ClientError("Link not found", 404);
}
```

## Errors

Throw, and let `error-handler.ts` answer:

| Situation | What to do | Response |
|---|---|---|
| Input fails the schema | nothing | 400 `{ message: "Invalid input", errors }` |
| Expected failure | `throw new ClientError("Link not found", 404)` | that status, `{ message }` |
| Anything else | let it throw | 500 `{ message: "Internal server error" }`, logged |

The default status is 400. Use 401, 403, 404 or 409 when it says more. Don't wrap handlers in `try/catch` to build responses.

Log with `request.log` in handlers and `app.log` elsewhere, never `console`. Logs are pretty in development, JSON in production, and only errors in tests.

In an older project, `ClientError` may take only a message and always answer 400. Add the optional status to the class and the handler, with 400 as the default, so the existing routes keep their behavior.

## Tests

Keep each route test next to its route; exclude `**/*.spec.ts` from production TypeScript builds. Tests are e2e only: the real app and a real Postgres, through `app.inject`, which is part of Fastify, so there is no need for supertest or an open port. Don't mock the database, and don't add unit tests unless asked.

```ts
// src/http/create-link.spec.ts
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "@/app";
import { db } from "@/db/client";
import { links } from "@/db/schema";

describe("POST /links", () => {
	beforeEach(async () => {
		await db.delete(links);
	});

	it("should be able to create a link", async () => {
		const response = await app.inject({
			method: "POST",
			url: "/links",
			body: { code: "docs", url: "https://example.com" },
		});

		expect(response.statusCode).toBe(201);
		expect(await db.select().from(links)).toEqual([
			expect.objectContaining({ id: response.json().linkId, code: "docs" }),
		]);
	});

	it("should not be able to reuse a code", async () => {
		await db.insert(links).values({ code: "docs", url: "https://example.com" });

		const response = await app.inject({
			method: "POST",
			url: "/links",
			body: { code: "docs", url: "https://example.org" },
		});

		expect(response.statusCode).toBe(409);
		expect(response.json()).toEqual({ message: "Code already in use" });
	});
});
```

Cover the success case and each `ClientError` the route throws. Insert rows with `db`, not through other routes, so a failure points at one endpoint.

`tests/setup.ts` applies the migrations and refuses any database whose name doesn't end in `_test`, because the specs delete rows. Keep that guard.

## Gotchas

- The Zod provider is `@fastify/type-provider-zod`. Older projects have it as `fastify-type-provider-zod`.
- In the current provider, request validation errors are not `ZodError` instances. Detect them with `hasZodFastifySchemaValidationErrors`. In version 2 of the old package `instanceof ZodError` is correct, so leave it there.
- A response schema drops the fields it doesn't declare. That keeps columns such as `passwordHash` private, and it also hides a new field until you add it.
- Because of that, declaring `400: z.object({ message })` strips `errors` from the validation response. Leave 400 undeclared, or include `errors` in it.
- The template's CORS allows every origin. Set the real origin once the API uses cookies. `app.inject` never runs a preflight, so a method missing from `methods` only fails in the browser.
- `pino-pretty` is a dev dependency and `NODE_ENV` defaults to `production`. Without `NODE_ENV=development` in `.env`, logs come out as JSON.
- `npm start` doesn't read `.env`. In production the platform provides the variables.

## Before finishing

Run these and fix what fails:

```bash
npm run check
npm run typecheck
npm test
```

In a project with other scripts, run its equivalents. If Docker or the database isn't available, say that the tests were not run.
