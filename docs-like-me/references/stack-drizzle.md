# Drizzle

Use these points for `src/db/AGENTS.md`, or for a root section when the database layer is small.

- **Connection:** the driver, the environment variable, and the driver's limits that affect code. Check transaction support for the installed driver and version.
- **Schema:** where tables live, and which file drizzle-kit reads.
- **Naming:** plural `snake_case` tables. State how TypeScript keys map to columns, including any `casing` option.
- **Constraints:** naming patterns for indexes and checks, if the schema has them.
- **Queries:** where helpers live, one per file or grouped, and what they return when nothing is found.
- **Boundary:** the client and queries are server-only.
- **Invariants:** rules the types do not show, such as immutable rows, hashed tokens, and ownership filters.

For migrations, write the project's real scripts in this order:

1. Edit the schema.
2. Generate the migration and review the SQL.
3. Apply it.
4. Commit the SQL together with the Drizzle metadata.

Do not edit an applied migration. Add a new one.
