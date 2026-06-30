import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { FUNCTION_NAME } from "@/app/functions/FUNCTION_NAME";
import { unwrapEither } from "@/shared/either";

export const ROUTE_NAME_Route: FastifyPluginAsyncZod = async (server) => {
	server.get(
		"/PATH",
		{
			schema: {
				summary: "SUMMARY",
				tags: ["TAG"],
				querystring: z.object({
					searchQuery: z.string().optional(),
					sortBy: z.enum(["createdAt"]).optional(),
					sortDirection: z.enum(["asc", "desc"]).optional(),
					page: z.coerce.number().optional().default(1),
					pageSize: z.coerce.number().optional().default(20),
				}),
				response: {
					200: z.object({
						PLURAL_RESOURCE: z.array(
							z.object({
								id: z.string(),
								// other fields
								createdAt: z.date(),
							}),
						),
						total: z.number(),
					}),
				},
			},
		},
		async (request, reply) => {
			const { searchQuery, sortBy, sortDirection, page, pageSize } = request.query;

			const result = await FUNCTION_NAME({
				searchQuery,
				sortBy,
				sortDirection,
				page,
				pageSize,
			});

			const { total, PLURAL_RESOURCE } = unwrapEither(result);

			return reply.status(200).send({ total, PLURAL_RESOURCE });
		},
	);
};