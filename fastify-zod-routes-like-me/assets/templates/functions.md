import { z } from "zod";
import { type Either, makeLeft, makeRight } from "@/shared/either";
// import { db } from "@/infra/db";
// import { table } from "@/infra/db/schemas/index";

const FUNCTION_NAMEInput = z.object({
	// Define inputs here
});

type FUNCTION_NAMEInput = z.input<typeof FUNCTION_NAMEInput>;

export async function FUNCTION_NAME(input: FUNCTION_NAMEInput): Promise<Either<Error, any>> {
	const { /* fields */ } = FUNCTION_NAMEInput.parse(input);

	// Business logic here

	return makeRight({ /* data */ });
}