import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { FUNCTION_NAME } from "@/app/functions/FUNCTION_NAME";
import { isRight, unwrapEither } from "@/shared/either";

export const ROUTE_NAME_Route: FastifyPluginAsyncZod = async (server) => {
	server.patch(
		"/PATH/:id",
		{
			schema: {
				summary: "SUMMARY",
				tags: ["TAG"],
				params: z.object({
					id: z.string(),
				}),
				body: z.object({
					// fields
				}),
				response: {
					200: z.object({
						// success shape
					}),
					400: z.object({ message: z.string() }),
					404: z.object({ message: z.string() }),
				},
			},
		},
		async (request, reply) => {
			const { id } = request.params;
			const { /* fields */ } = request.body;

			const result = await FUNCTION_NAME({
				id,
				/* fields */
			});

			if (isRight(result)) {
				return reply.status(200).send(unwrapEither(result));
			}

			const error = unwrapEither(result);

			switch (error.constructor.name) {
				case "KNOWN_ERROR_NAME":
					return reply.status(400).send({ message: error.message });
				case "RESOURCE_NOT_FOUND_ERROR_NAME":
					return reply.status(404).send({ message: error.message });
				default:
					throw error; // Let global error handler handle unknown errors
			}
		},
	);
};
