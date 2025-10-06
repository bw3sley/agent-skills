import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

export default async function setup() {
	const url = process.env.DATABASE_URL ?? "";

	// Specs delete rows. A DATABASE_URL exported in the shell wins over .env.test.
	if (!new URL(url).pathname.endsWith("_test")) {
		throw new Error("Tests only run on a database whose name ends in _test");
	}

	const client = postgres(url, { max: 1, onnotice: () => {} });

	await migrate(drizzle(client), { migrationsFolder: "./src/db/migrations" });
	await client.end();
}
