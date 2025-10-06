import { defineConfig } from "vitest/config";

process.loadEnvFile(".env.test");

export default defineConfig({
	resolve: { tsconfigPaths: true },
	test: {
		globalSetup: "./tests/setup.ts",
		// specs share one database
		fileParallelism: false,
	},
});
