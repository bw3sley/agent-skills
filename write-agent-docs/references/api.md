# APIs

What to look for and document in a Fastify API, or in another Node.js HTTP server. For the route handlers of a Next.js app, use the React reference.

## Structure

New Fastify projects use one file per action, with the schema, the query and the response together:

```
src/
  server.ts       # listens, nothing else
  app.ts          # plugins, error handler, route registration
  env.ts          # Zod-parsed environment, the only reader of process.env
  error-handler.ts
  errors/
  http/           # one file per action
  db/
tests/            # e2e, one spec per route
```

Older ones may split `src/app/functions` from `src/infra/http/routes` and return an `Either`. Document the layout that is there. Don't describe a migration nobody asked for.

## Document

- **Request flow:** what a request passes through, in one line, such as route schema, handler, database, error handler.
- **Where logic lives:** in the handler, or in functions the handler calls. This is the rule agents break most, because both are common.
- **Validation:** which provider types the routes, and that input is validated in the schema and not by hand.
- **Errors:** how to signal an expected failure, who turns it into a response, and the response shape. List the error classes and statuses in a table when there are more than three.
- **Response shape:** names of payload keys, pagination parameters and defaults, and the status codes for creating, editing and deleting.
- **Authentication:** which hook protects a route, how to apply it and where the user ends up on the request.
- **Docs:** where Swagger is served, and what a route needs to show up in it.
- **External services:** the only module that calls each one, its limits, timeouts, and how its failures are translated.
- **Environment:** each variable's purpose, and what breaks without it. Never the values.
- **Local setup:** which containers have to be up, and the order of install, migrate and run.
- **Tests:** the kind, the database they use, and how it is prepared and cleaned.

## Procedures

Creating a table, adding a route and testing it are what agents do most in an API, so the docs always carry the three as numbered steps, in this order. Leave out the ones the project can't do: no table steps without a database, no test steps without a test runner. Each step names a real file, script or helper from the project. Copy the steps from how the newest route was built, not from this list. When the project has no example of something yet, such as a route that reads data, leave it out of the docs and tell the user that the choice is open.

**Creating a table**, with the ORM in use. See the [database reference](database.md) for what belongs in each step.

**Adding a route:**

1. Create the file: where, how it is named and what it exports.
2. Declare the schema: input, success response and each error status.
3. Write the handler: where the query goes and how to signal an expected failure.
4. Register it: the exact file.
5. Write its test.
6. Update the routes table.
7. Run the checks.

**Writing a test:**

1. Create the file: where and how it is named.
2. Prepare the data: which helper or client inserts rows, how the tables are cleaned, and how to get an authenticated user if routes need one.
3. Call the route: `app.inject`, supertest or a real port.
4. Cover the success case and each expected failure.
5. Run it: the command for one file and for all of them, and what has to be up first.

When the project has one route or test that shows the pattern well, name it as the file to follow. Don't paste its code: the copy gets old and the file doesn't.

## Routes table

One line per route, so an agent finds the right file without opening all of them:

| Route | File | Purpose |
|---|---|---|
| `POST /links` | `create-link.ts` | Creates a link. 409 when the slug is taken. |

The purpose says what the path doesn't: side effects, cost, cache, who may call it. Fields and types stay in the schema and in Swagger. If there are more than about 20 routes, group the table by resource and move it to `src/http/AGENTS.md`.

Where each part goes: keep all of it in the main `AGENTS.md` while it is short. When `src/db/` or `src/http/` has its own guide, its steps and tables live there, and the main file links to them.
