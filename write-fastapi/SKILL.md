---
name: write-fastapi
description: Build or change Python FastAPI APIs using the user's Rocketseat-inspired layered style, Pydantic validation, async SQLAlchemy and pytest. Use when creating a FastAPI or Python API backend, or adding or changing its endpoints, persistence, errors or tests, even if the user only says "create the API in Python" or "add a route" and never mentions FastAPI by name. For Node.js APIs use write-fastify.
---

# Write FastAPI

Use the [Rocketseat FastAPI course project](https://github.com/rocketseat-education/python-fastapi-commits) as the starting point for the separation of responsibilities below. Its code is a teaching example, not a template to copy verbatim. The link is optional context; the rules here are enough. Target current APIs in new code: Pydantic v2 (`model_validate`, `ConfigDict`), SQLAlchemy 2.0 async (`async_sessionmaker`, `Mapped`) and FastAPI `lifespan` instead of `on_event`. Consult current framework documentation for anything else version-sensitive.

## Choose the path

- **Existing API:** inspect its dependencies, a couple of existing routes, persistence, error handling and tests first. Follow its established architecture, database, sync/async approach and tooling; do not introduce layers or migrate a stack for a single endpoint.
- **New API:** use FastAPI, Pydantic, async SQLAlchemy and pytest. Choose the database and driver to fit the request; the course uses SQLite with aiosqlite. Declare dependencies and development commands using the project's chosen Python tooling, with compatible versions and a lockfile where supported. Configure the database URL outside source code.

## Shape

For a new API, organize by responsibility, keeping each action easy to trace:

```text
src/
  main/server/       # app and router registration
  main/routes/       # HTTP endpoints and Pydantic input/output models
  main/composer/     # assemble the action's dependencies
  views/             # translate the HTTP boundary to the action
  controllers/       # use cases and business rules
  models/            # entities, connection/session and repositories
  errors/            # expected errors and HTTP mapping
tests/
```

The course uses repository and controller interfaces to isolate dependencies. Define a small protocol or interface when it enables a real substitution or focused test; avoid empty abstractions. Compose dependencies at the boundary. Use FastAPI dependencies when they simplify session lifetime and overrides. Keep business rules out of routes and database queries out of controllers. Adapt folder names and grouping to the project rather than forcing this tree onto existing code.

## Add an endpoint

1. Define typed request, path and query inputs with Pydantic and FastAPI. Use separate response models that expose only intended fields; document success and expected error responses in OpenAPI. Let FastAPI return its normal validation response unless the project has another contract.
2. Add the use case and its repository operations, connect them through the project's composition mechanism, and register an `APIRouter`. Keep HTTP status and serialization at the HTTP boundary; keep domain errors independent of FastAPI.
3. Use 200 for reads, 201 for creation, and 204 with no response body for deletion or updates that return nothing. Preserve an existing API contract. Return 404 for missing resources and 409 for uniqueness conflicts when appropriate.
4. Add focused tests and run the project's checks.

For lists, use bounded pagination and deterministic ordering with a unique tie-breaker.

## Persistence and errors

- Pair async routes and repository operations with an async driver and session; do not run blocking database calls on the event loop. Close sessions reliably, commit successful writes, and roll back failed transactions. Do not share one mutable session between concurrent requests.
- Use migrations for schema changes in persistent projects. Do not copy the course's hard-coded database path, credentials, or committed database into a new application.
- Map expected domain errors to consistent HTTP responses in one place. Preserve framework validation and HTTP exceptions. Log unexpected exceptions server-side and return a generic 500 without exposing internals; never swallow an exception or return `None` as an error response.
- Enforce uniqueness with a database constraint; a prior lookup alone cannot prevent concurrent duplicates. Treat unique-constraint failures narrowly, roll back the failed transaction before reuse, and re-raise unrelated database errors.

## Tests and finish

Use pytest. Test business rules through the controller with a small repository fake where useful, as in the course, and exercise the HTTP boundary with FastAPI's test client. Cover a successful request, invalid input, expected failures, and the actual response contract. For persistence changes, include integration coverage against an isolated test database with the same relevant constraints; never point destructive cleanup at a development or production database. Override dependencies and clean up resources between tests.

Run the project's formatter/linter, type checker if configured, and relevant pytest suite. If a required service or dependency is unavailable, report which checks were not run and why.
