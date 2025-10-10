---
name: write-prisma
description: Create or change Prisma ORM models, relations, migrations, seeds and queries in TypeScript apps and APIs. Use when the user picks Prisma or the target package already uses Prisma, including requests like “adiciona um campo em pedidos”. Skip packages using another ORM unless the user requests a migration.
---

# Write Prisma

Work in the package that owns the data. Check its scripts, lockfile, Prisma configuration, schema, latest migration, client import and a nearby test. A monorepo may use different ORMs in different apps. Keep the installed version, provider, generator, output path and naming conventions unless the task changes them.

## Model a table

For new schemas use singular PascalCase models, camelCase fields and plural English snake_case tables. Map names explicitly where they differ. For example, inside a project that uses UUIDs:

```prisma
model Customer {
  id        String   @id @default(uuid())
  email     String   @unique
  createdAt DateTime @default(now()) @map("created_at")

  @@map("customers")
}
```

- Match the referenced key's type and native database type. Define both sides of a relation and the foreign key on the owning side. Choose deletion behavior from the business rule. Check existing indexes before adding one for a frequent lookup.
- For a client-only rename, keep the physical name mapped and verify there is no database change. Update queries, seeds and tests. Keep public response keys stable unless changing the API is part of the task.
- Where existing fields use `created_at` directly, follow that convention. A new field is no reason to rewrite existing clients.

## Apply and verify

1. For a new app, use the setup documented for its Prisma version and database provider. Configure the generator, connection and any required driver adapter. Reuse one client per application process. Keep credentials in the project's environment configuration.
2. Format and validate the schema with the local Prisma CLI. Use the project's migration workflow to generate a reviewable change against a development database. For projects using Prisma Migrate with `migrate dev`, use `migrate dev --create-only --name <change>` first.
3. Inspect the SQL before applying. Stop on an unexpected drop, reset or data loss. For a physical rename, preserve rows in the new, unapplied migration. For required fields on populated tables, plan a backfill before enforcing the constraint. Preserve applied migration history.
4. Apply locally, regenerate the client explicitly and type-check its consumers. Exercise the query and its failure cases. For a rename, verify a pre-existing row survives. Report any checks skipped and why.
5. For Fastify, keep route schemas and error handling in the API. Translate expected Prisma failures to the existing HTTP contract. Run migrations against the isolated test database before e2e tests, keeping the database-name guard. Verify the migration process and client use the same test URL.

Update affected agent docs and use `draw-diagrams` for the MER when requested. Keep the project's existing diagram issue.
