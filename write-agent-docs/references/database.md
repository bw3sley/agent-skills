# Database

Written for Drizzle. With Prisma or another ORM, document the same points with its own files and commands.

Use these points for `src/db/AGENTS.md`, or for a root section when the database layer is small.

- **Connection:** the driver, the environment variable, and the driver's limits that affect code. Check transaction support for the installed driver and version.
- **Schema:** where tables live, and which file drizzle-kit reads.
- **Naming:** the pattern for tables, columns and TypeScript keys. New projects use plural English `snake_case` tables, and `camelCase` keys with the column name written out: `originalUrl: text("original_url")`.
- **Constraints:** naming patterns for indexes and checks, if the schema has them.
- **Queries:** where helpers live, one per file or grouped, and what they return when nothing is found.
- **Boundary:** the client and queries are server-only.
- **Diagram:** the link to the ER diagram, when there is an issue or document with it.
- **Invariants:** rules the types do not show, such as immutable rows, hashed tokens, and ownership filters.

## Creating or changing a table

Write these as numbered steps with the project's real files and scripts:

1. Create or edit the table: the file, the naming, and the columns every table has, such as `id` and `created_at`.
2. Export it where the ORM reads the schema, when there is an `index.ts` or a similar list.
3. Generate the migration and review the SQL.
4. Apply it, and say which database that command reaches.
5. Update what depends on the table: seeds, test cleanup, the ER diagram.
6. Commit the SQL together with the Drizzle metadata.

Add the rule that an applied migration is never edited: a new one fixes it.
