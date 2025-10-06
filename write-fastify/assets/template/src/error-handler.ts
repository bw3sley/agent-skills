import { hasZodFastifySchemaValidationErrors } from "@fastify/type-provider-zod";
import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { ClientError } from "@/errors/client-error";

export function errorHandler(
	error: FastifyError | Error,
	request: FastifyRequest,
	reply: FastifyReply,
) {
	if (hasZodFastifySchemaValidationErrors(error)) {
		return reply.status(400).send({
			message: "Invalid input",
			errors: error.validation.map(({ instancePath, message }) => ({
				path: instancePath,
				message,
			})),
		});
	}

	if (error instanceof ClientError) {
		return reply.status(error.statusCode).send({ message: error.message });
	}

	// Fastify's own client errors, such as malformed JSON or an oversized body
	if ("statusCode" in error && error.statusCode && error.statusCode < 500) {
		return reply.status(error.statusCode).send({ message: error.message });
	}

	request.log.error(error);

	return reply.status(500).send({ message: "Internal server error" });
}
