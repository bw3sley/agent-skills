---
name: fastify-zod-routes-like-me
description: Use when creating or changing Fastify HTTP routes in a Node.js + TypeScript backend that uses `fastify-type-provider-zod`, thin route plugins, Zod boundary validation, Either-based domain errors, and colocated Vitest specs.
---

## Scope & outcomes
This skill produces backend code in a consistent “my style”:
- **Routes** are thin adapters (no business logic, no raw DB/storage integration).
- **Use-cases / app functions** contain business rules and call infra modules.
- **Zod** validates at boundaries (routes and app functions).
- **Either** represents expected domain outcomes; unexpected errors throw.
- **Tests**: one Vitest spec per app function.

## Default deliverables (in this order)
When implementing a new endpoint or changing an existing one, produce:
1) `src/app/functions/<use-case>.ts`
2) `src/app/functions/<use-case>.spec.ts`
3) `src/infra/http/routes/<route>.ts`
4) `src/infra/http/server.ts` registration (if required by the project structure)

If the project’s folder layout differs, ask or load `references/project-layout.md` (if available).

## Non-negotiable conventions (must follow)
### 1) Zod at boundaries (including app function input)
- In app functions, define an input schema near the top:
  - `const <action>Input = z.object({...})`
  - `type <Action>Input = z.input<typeof <action>Input>`
- Parse immediately inside the exported function:
  - `const parsed = <action>Input.parse(input)`

Load `references/zod-boundary-patterns.md` if available/needed.

### 2) Routes stay thin (one use-case call)
A route file should:
- define `schema` with `summary`, `tags`, request validation as needed, and `response`
- parse `request.query` / `request.params` / `request.body` / multipart file
- call exactly one app function
- map result into `reply.status(...).send(...)`

Do not:
- write DB queries in routes
- upload to storage in routes
- implement domain branching logic beyond mapping known errors

Load `assets/templates/route-plugins.md` if available.

### 3) Either + HTTP mapping rules
- Use `Either` for expected domain failures (e.g., invalid input that is not a Zod validation error).
- Route handling pattern:
  - if `isRight(result)`: send success payload from `unwrapEither(result)`
  - else: `const error = unwrapEither(result)` and map known errors with:
    - `switch (error.constructor.name) { ... }`
  - if the error is not mapped: **throw** it so the global Fastify error handler handles it (500)

Load `references/either-and-http-mapping.md` if available.

### 4) List endpoint response shape
For list endpoints, return:
- `total: number`
- `<pluralResourceKey>: array(...)` (never `items`)

Use pagination defaults when relevant:
- `page: z.coerce.number().optional().default(1)`
- `pageSize: z.coerce.number().optional().default(20)`

Load `references/list-endpoints.md` if available.

### 5) Testing expectations
- Each app function has a colocated `*.spec.ts` (Vitest).
- Tests assert behavior:
  - Either branch (`isRight`)
  - payload contents (`unwrapEither`)
  - ordering/pagination/filtering when applicable
- Prefer factories when they exist; mock only external network/storage edges when needed.

Load `references/testing-vitest.md` if available.

## Minimal questions to ask (only if missing)
Ask only what’s required to avoid guessing:
- method + path
- query/params/body/file fields and types
- status codes + response payload shape
- expected domain errors to map (class names + HTTP codes/messages)
- plural resource key for list responses

## Progressive disclosure (what to load when)
Load these files only when needed (if they exist in the skill folder):
- layout/paths: `references/project-layout.md`
- GET route skeleton: `assets/templates/get-route.md`
- POST route skeleton: `assets/templates/post-route.md`
- PATCH route skeleton: `assets/templates/patch-route.md`
- PUT route skeleton: `assets/templates/put-route.md`
- DELETE route skeleton: `assets/templates/delete-route.md`
- Zod patterns: `references/zod-boundary-patterns.md`
- Either mapping details: `references/either-and-http-mapping.md`
- list conventions: `references/list-endpoints.md`
- Drizzle patterns (optional): `references/drizzle-query-patterns.md`
- testing patterns: `references/testing-vitest.md`
- commands/tooling (optional): `references/commands.md`

## Output formatting (when responding)
Separate by file and label each block with its intended path:
- `src/app/functions/<name>.ts`
- `src/app/functions/<name>.spec.ts`
- `src/infra/http/routes/<name>.ts`
- `src/infra/http/server.ts` (minimal diff)

## Final self-check
- [ ] Zod parsing exists at app function boundary
- [ ] Route uses FastifyPluginAsyncZod and has `schema.response` for each status code used
- [ ] List endpoints return `{ total, <pluralResourceKey> }`
- [ ] Either handled with `isRight` + `unwrapEither`; known errors mapped via switch; unknown errors thrown
- [ ] Vitest spec exists and asserts behavior
