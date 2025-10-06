import { z } from "zod";

const envSchema = z.object({
	// pino-pretty is a dev dependency, so pretty logs are opt-in through .env
	NODE_ENV: z.enum(["development", "production", "test"]).default("production"),
	DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
	PORT: z.coerce.number().default(3333),
});

export const env = envSchema.parse(process.env);
