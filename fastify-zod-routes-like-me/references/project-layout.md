# Project Layout & Naming Conventions

This reference defines where each piece of code must be placed and how files/folders should be named to maintain consistency in the project.

## Directory Structure

All source code lives inside `src/`.

### 1. Business Logic: `src/app/functions/`
- **Purpose**: Contains the application "use-cases" or "functions". Each file represents one action.
- **Content**: Business logic, Zod input validation, and Either-based outputs.
- **Naming**: kebab-case (e.g., `upload-image.ts`, `get-uploads.ts`).
- **Tests**: Colocated in the same folder with `.spec.ts` suffix (e.g., `upload-image.spec.ts`).

### 2. Transport Layer (HTTP): `src/infra/http/`
- **Routes**: `src/infra/http/routes/`
    - Contains Fastify route plugins (`FastifyPluginAsyncZod`).
    - Naming: kebab-case (e.g., `upload-image.ts`, `get-uploads.ts`).
- **Server Entrypoint**: `src/infra/http/server.ts`
    - Where all routes are registered via `server.register(...)`.

### 3. Database Layer: `src/infra/db/`
- **Schemas**: `src/infra/db/schemas/` (Drizzle table definitions).
- **Client**: `src/infra/db/index.ts` (Exported database instance).
- **Migrations**: `src/infra/db/migrations/`.

### 4. Infrastructure/Integrations: `src/infra/`
- **Storage**: `src/infra/storage/` (e.g., S3/R2 clients and upload helpers).
- Place any other external service integrations (emails, external APIs) in a dedicated folder under `src/infra/`.

### 5. Shared Utilities: `src/shared/`
- Tiny, generic helpers.
- Example: `src/shared/either.ts` for functional error handling.

### 6. Test Support: `src/test/`
- **Factories**: `src/test/factories/` (Builders for DB fixtures like `make-upload.ts`).

## Naming Standards within Files

- **Exported Functions**: camelCase with verb prefix (e.g., `exportUploads`, `getUploads`).
- **Input Types/Schemas**: 
    - Constant: `<action>Input` (e.g., `getUploadsInput`).
    - Type: `type <Action>Input = z.input<typeof <action>Input>`.
- **Database Tables**: Usually plural or according to DB convention, but exported as singular constants from schemas.
- **Error Classes**: PascalCase ending in `Error` (e.g., `InvalidFileFormatError`).

## Path Aliases
- Use `@/` as a prefix for `src/` in all imports.
- **Example**: `import { unwrapEither } from "@/shared/either";`

## Formatting Gotchas
- The project uses **Tabs** for indentation.
- Double quotes for strings.
- Files should be formatted using **Biome**.