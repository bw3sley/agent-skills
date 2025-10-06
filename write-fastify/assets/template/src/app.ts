import { fastifyCors } from "@fastify/cors";
import { fastifySwagger } from "@fastify/swagger";
import { fastifySwaggerUi } from "@fastify/swagger-ui";
import {
	jsonSchemaTransform,
	serializerCompiler,
	validatorCompiler,
} from "@fastify/type-provider-zod";
import { fastify } from "fastify";
import { env } from "@/env";
import { errorHandler } from "@/error-handler";

const loggers = {
	development: {
		transport: {
			target: "pino-pretty",
			options: { translateTime: "HH:MM:ss", ignore: "pid,hostname" },
		},
	},
	production: true,
	// Quiet, except for unexpected 500s
	test: { level: "error" },
};

export const app = fastify({ logger: loggers[env.NODE_ENV] });

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.setErrorHandler(errorHandler);

app.register(fastifyCors, {
	origin: "*",
	// The plugin only allows GET, HEAD and POST by default
	methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"],
});

app.register(fastifySwagger, {
	openapi: {
		info: { title: "PROJECT_NAME", version: "1.0.0" },
	},
	transform: jsonSchemaTransform,
});

app.register(fastifySwaggerUi, { routePrefix: "/reference" });

app.get("/health", { schema: { hide: true } }, () => "ok");

// Routes go last, so they show up in /reference: app.register(createLink);
