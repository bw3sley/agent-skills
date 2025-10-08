---
name: write-drizzle
description: How to write a Postgres database layer with Drizzle ORM in this user's style, covering English snake_case tables, one file per table, camelCase keys with explicit column names, indexes and checks, safe migrations and queries. Use when the target package uses Drizzle or the user selects it for schema changes, migrations, queries or seeds. For Prisma projects use write-prisma.
---

# Write Drizzle

The schema files are the source of truth. Migrations are generated from them, reviewed, and never edited after they were applied.

In a project that already has tables, read two of them, `drizzle.config.ts` and the latest migration first. Its choices win: key style, ids, one file or many. Don't rename or restructure what exists unless asked.

## Files

```
drizzle.config.ts
src/db/
  client.ts          # the only place that opens a connection
  schema/
    index.ts         # export * from each table file; drizzle-kit reads this one
    customers.ts     # one table per file, named after the table
    orders.ts
  migrations/        # generated SQL and meta/, both committed
```

For a new setup, install `drizzle-orm` and `postgres`, plus `drizzle-kit` as a dev dependency, point `schema` in the config at `./src/db/schema/index.ts`, and add the scripts `db:generate` (`drizzle-kit generate`) and `db:migrate` (`drizzle-kit migrate`).

## Tables

```ts
// src/db/schema/orders.ts
import { sql } from "drizzle-orm";
import {
	check,
	index,
	integer,
	pgTable,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";
import { customers } from "./customers";

export const orders = pgTable(
	"orders",
	{
		id: uuid("id").primaryKey().defaultRandom(),
		customerId: uuid("customer_id")
			.notNull()
			.references(() => customers.id, { onDelete: "restrict" }),
		status: text("status", { enum: ["pending", "paid", "canceled"] })
			.notNull()
			.default("pending"),
		totalInCents: integer("total_in_cents").notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.notNull()
			.defaultNow()
			.$onUpdate(() => new Date()),
	},
	(table) => [
		index("orders_customer_id_idx").on(table.customerId),
		check(
			"orders_status_check",
			sql`${table.status} in ('pending', 'paid', 'canceled')`,
		),
		check("orders_total_in_cents_check", sql`${table.totalInCents} >= 0`),
	],
);
```

- **Language:** tables and columns are always in English, even when the product or the request is in another language: "pedidos" becomes `orders`.
- **Names:** plural `snake_case` tables, `snake_case` columns, `camelCase` keys. Write the column name out every time, `uuid("customer_id")`, even when it equals the key. Nobody has to know a `casing` option to read the SQL name, and renaming a key in TypeScript can't rename a column.
- **Join tables:** both names, such as `order_products`, with a composite primary key when the pair is unique.
- **Every table** has `id` and `created_at`. Add `updated_at` when rows are edited.
- **Not null** is the default. Leave a column nullable only when "unknown" or "not yet" means something, as in `paid_at`.
- **Time** always has a timezone. **Money** is an integer in cents, with the unit in the name.
- **Statuses** are `text` with `enum` for TypeScript and a `check` for the database, because a check is easier to change than a Postgres enum. The two lists are separate, so change both. Reuse the first in validation with `z.enum(orders.status.enumValues)`.
- **Foreign keys** always say what happens on delete: `cascade` when the child means nothing alone, `restrict` when it is a record worth keeping, `set null` when the link is optional. Index them, because Postgres doesn't.
- **Uniqueness** lives in the database, with `.unique()` or `uniqueIndex`, and not in a `select` before the `insert`.
- **Other indexes** follow a query that exists. A list by status and date gets `orders_status_created_at_idx`.
- **Constraint names:** `<table>_<columns>_idx` and `<table>_<rule>_check`.

## Change the schema

1. Edit the table file, and export a new one from `schema/index.ts`. A table missing there is silently left out of the migration.
2. Run `npm run db:generate -- --name=<what-changes>`, such as `create-orders`.
3. Check that a new `.sql` file appeared, then read it. Look for `DROP`, for a `NOT NULL` column without a default, and for changes you didn't make.
4. Find out which database `DATABASE_URL` points to. Run `npm run db:migrate` only on a local or test one. For any other, stop and ask.
5. Update what depends on the table: queries and routes, seeds, test cleanup, the table steps or lists in `AGENTS.md`, and the ER diagram. If the project has a diagram issue, draft the update with `draw-diagrams` when it is available, or tell the user that it is out of date.
6. The SQL and `meta/` belong in the same commit.

Never edit or delete a migration that another database has applied. Fix it with a new one. Don't use `drizzle-kit push` in a project with migrations, since it changes the database without leaving a file.

### Required column on a table with rows

`ADD COLUMN … NOT NULL` fails when the table has rows. If no default makes sense, edit the generated SQL before applying it. The schema snapshot stays correct because the end result is the same:

```sql
ALTER TABLE "customers" ADD COLUMN "full_name" text;--> statement-breakpoint
UPDATE "customers" SET "full_name" = "name";--> statement-breakpoint
ALTER TABLE "customers" ALTER COLUMN "full_name" SET NOT NULL;
```

### Renames

drizzle-kit can't tell a rename from a drop plus an add, so it asks. In an agent's shell the command prints `Interactive prompts require a TTY terminal`, exits with code 0 and writes no file. Answer the question from Bash, where the arrow key picks the second option, the rename:

```bash
(sleep 4; printf '\033[B'; sleep 1; printf '\r'; sleep 3) | node --import 'data:text/javascript,process.stdin.isTTY=process.stdout.isTTY=true;process.stdin.setRawMode=()=>process.stdin' node_modules/drizzle-kit/bin.cjs generate --name=rename-<table>-<column>
```

Rename one thing per migration, so there is one question. The SQL must have the `RENAME` and no `ADD COLUMN`, `DROP COLUMN`, `CREATE TABLE` or `DROP TABLE`. Renaming a table also recreates its constraints under the new name, which is fine. If the SQL is wrong, delete that new, unapplied migration with its snapshot and journal entry, and ask the user to run `npm run db:generate` in their terminal.

The same prompt appears when one change drops a column and adds an unrelated one. Generate them separately.

Then update the code that uses the column. A rename in the database doesn't have to reach the API: keep the names in requests and responses unless the user wants to change them, since that breaks clients.

If the old version of the app keeps running during the deploy, any rename breaks it. Tell the user, and offer the slow way: add a nullable column, write to both, copy the data, move the reads, and drop the old one in a later deploy.

### Data changes

For SQL that the schema can't express, such as a backfill or an extension, run `npm run db:generate -- --custom --name=<what-it-does>` and fill in the empty file.

## Queries

- Use the SQL-like builder with joins. Add `relations` only when the project uses `db.query`, since they create nothing in the database.
- Select the columns you need when a table has private or large ones. A `password_hash` that was never selected can't leak.
- Don't query inside a loop. Use a join or `inArray`.
- Put writes that must succeed together in `db.transaction`, and use `tx` for every query inside it.
- Always filter by owner when rows belong to a user or an organization, with the id from the session and never from the request.
- `returning()` tells whether an update or delete found a row, so there is no need to select first.
- Infer types with `typeof orders.$inferSelect` and `$inferInsert`. Don't write them by hand.

## Gotchas

- `drizzle-kit migrate` prints Postgres notices such as `already exists, skipping` that look like errors. Trust the exit code.
- `drizzle-kit migrate` can fail with exit code 1 and no reason. First check that the database is up. Then run the pending SQL with `psql` between `BEGIN` and `ROLLBACK` to see the real error.
- Drizzle wraps database errors in `DrizzleQueryError`. The Postgres code is in `error.cause.code`: `23505` for unique, `23503` for foreign key.
- `$onUpdate` runs in Drizzle, not in Postgres. A manual SQL update has to set `updated_at` itself.
- `numeric` and `bigint` don't come back as plain numbers by default. Check before doing math with them.
- These notes were checked on `drizzle-kit` 0.31 and `drizzle-orm` 0.45. Version 1 changes the relations API, the migration folder and how renames are answered, so read its docs if the project uses it.

## Before finishing

- [ ] `npm run db:generate` again says there is nothing to migrate
- [ ] The migration was applied to a local database, or the user knows it wasn't
- [ ] Type-check and tests pass
- [ ] Names are in English and every foreign key has an index and an `onDelete`
