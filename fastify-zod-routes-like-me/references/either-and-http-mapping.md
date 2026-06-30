# Either & HTTP Error Mapping

This project uses a functional approach to error handling. This guide defines how to translate application outcomes into HTTP responses.

## Outcomes Classification

### 1. Expected Domain Failures (Either)
Use `makeLeft(new Error())` for failures that are part of the business logic and are **expected** to happen.
- **Examples**: `InvalidFileFormatError`, `UserAlreadyExistsError`, `InsufficientPermissionsError`.
- **Handling**: These MUST be caught in the Route Plugin using a `switch` statement on `error.constructor.name`.

### 2. Validation Failures (Zod)
- **Automatic**: `fastify-type-provider-zod` handles validation of `querystring`, `params`, and `body` automatically.
- **Manual**: Inside App Functions, `Input.parse(input)` will throw a `ZodError`. These are NOT wrapped in `Either` and should bubble up to the global error handler in `server.ts`.

### 3. Unexpected/Infrastructure Failures (Exceptions)
- **Examples**: Database connection timeout, Storage R2 auth failure, Runtime null pointers.
- **Handling**: These should simply **throw**. The global `server.setErrorHandler` is responsible for logging and returning a generic `500 Internal Server Error`.

## In-Route Mapping Pattern

When a function returns an `Either`, follow this exact pattern in the route handler:

```typescript
const result = await myAppFunction(input);

// 1. Handle Success
if (isRight(result)) {
    return reply.status(200).send(unwrapEither(result));
}

// 2. Extract Error
const error = unwrapEither(result);

// 3. Map Mapped Errors via Switch (use Error Class Name as string)
switch (error.constructor.name) {
    case "InvalidFileFormatError":
    case "FileSizeLimitError":
        return reply.status(400).send({ message: error.message });
    
    case "ResourceNotFoundError":
        return reply.status(404).send({ message: error.message });

    // 4. Critical: Default must THROW to hit global error handler
    default:
        throw error; 
}

## Creating new Domain Errors

When you need a new expected failure:

1. Create a class in src/app/errors/ that extends Error.
2. Give it a descriptive name (e.g., ExportAlreadyInProgressError).
3. Return it using makeLeft() in your function.
4. Add it to the route's switch case.

## Global Error Handler Logic

The server.ts handler already manages:

- Zod Errors: Returns 400 with Validation error and details.
- Unmapped Errors: Returns 500 with Internal server error.

Rule of thumb: If the route doesn't know how to handle an error specifically, THROW it.