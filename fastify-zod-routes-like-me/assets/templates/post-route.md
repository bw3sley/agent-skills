import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { FUNCTION_NAME } from "@/app/functions/FUNCTION_NAME";
import { isRight, unwrapEither } from "@/shared/either";

export const ROUTE_NAME_Route: FastifyPluginAsyncZod = async (server) => {
	server.post(
		"/PATH",
		{
			schema: {
				summary: "SUMMARY",
				tags: ["TAG"],
				body: z.object({
					// fields
				}),
				response: {
					201: z.object({
						// success shape
					}),
					400: z.object({ message: z.string() }),
				},
			},
		},
		async (request, reply) => {
			const { /* fields */ } = request.body;

			const result = await FUNCTION_NAME({ /* fields */ });

			if (isRight(result)) {
				return reply.status(201).send(unwrapEither(result));
			}

			const error = unwrapEither(result);

			switch (error.constructor.name) {
				case "KNOWN_ERROR_NAME":
					return reply.status(400).send({ message: error.message });
				default:
					throw error; // Let global error handler handle unknown errors
			}
		},
	);
};