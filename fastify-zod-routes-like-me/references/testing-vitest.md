# Testing Patterns (Vitest)

Every application function in `src/app/functions/` must have a colocated `.spec.ts` file. We focus on testing the business logic (App Functions) rather than the HTTP transport layer.

## Core Principles
- **Colocation**: `src/app/functions/my-action.ts` -> `src/app/functions/my-action.spec.ts`.
- **Factory Driven**: Always use factories under `src/test/factories/` to create database state.
- **Outcome Focused**: Assert on the `Either` result (`isRight` vs `isLeft`) and the unwrapped payload.

## Using Factories
Factories (like `makeUpload`) help seed the database for tests.

```typescript
import { randomUUID } from "node:crypto";
import { makeUpload } from "@/test/factories/make-upload";

it("should be able to filter by name", async () => {
    const uniqueName = randomUUID();
    await makeUpload({ name: uniqueName }); // Seeds DB
    
    const result = await getUploads({ searchQuery: uniqueName });
    
    expect(isRight(result)).toBe(true);
    expect(unwrapEither(result).total).toBe(1);
});
```

## Mocking External Dependencies

Infrastructure boundaries (Storage, External APIs) should be mocked using Vitest mocks or spies. Do not mock the Database (Drizzle) unless explicitly instructed; keep it real if the test environment supports it.

### Example: Mocking Storage

```typescript
import { vi } from "vitest";
import * as storage from "@/infra/storage/upload-file-to-storage";

// Spy on the storage helper
vi.spyOn(storage, "uploadFileToStorage").mockResolvedValue({
    remoteKey: "any-key",
    remoteUrl: "http://example.com/file.jpg"
});
```

## Common Test Assertions

Use `expect.objectContaining` to verify parts of objects without typing every field.

```typescript
expect(unwrapEither(sut).uploads).toEqual([
    expect.objectContaining({ id: upload1.id }),
    expect.objectContaining({ id: upload2.id }),
]);
```

### Pagination Testing

Always test the "edge" cases of pagination:

1. Empty results.
2. Page 1 with partial filling.
3. Page 2 showing the remainder.

### Sorting Testing

Verify that dates or strings are correctly ordered (using dayjs or native Date comparisons).

## Test Lifecycle

- The test environment uses .env.test.
- Migrations are usually run before tests (check package.json).
- If you add a new database table, you might need to create a new factory under src/test/factories/.