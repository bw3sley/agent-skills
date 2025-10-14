---
name: write-react
description: How to write React apps in this user's style, with Vite or Next.js - folder structure, components, UI primitives with tailwind-variants and Radix, design tokens, data fetching, forms, stores and tests. Use when creating a React, Vite or Next.js app, site or landing page, adding a page, component, hook, form or store to one, or deciding where a file goes, even if the user only says "create the frontend" or "add a screen". For visual direction use a design skill, and for the API behind the app use write-fastify.
---

# Write React

Every app has the same folders and the same few patterns, so any file can be found without searching. Components stay small, and each kind of code has one place.

## Which path

- **New app:** use Next.js when pages must be found by search engines or shared with their own preview, or when the app needs server code. Use Vite for everything else, such as tools, games and apps behind a login. Then follow [new-vite.md](references/new-vite.md) or [new-nextjs.md](references/new-nextjs.md).
- **Existing app:** read its `AGENTS.md` files and `DESIGN.md` if it has them, since they decide where this skill and the project differ, and update them when the change makes them wrong. Then read `package.json`, the lint config, the global CSS and two components close to the change first. The project's own choices win: folders, state library, component style. Don't migrate any of them unless asked. Run the checks once before editing, so you fix only what your change breaks.

Before creating or changing a file in `components/ui/`, read [ui-primitives.md](references/ui-primitives.md).

## Structure

Create a folder when its first file needs it, never in advance.

```
src/
  app.tsx         # Vite: providers and the current page
  app/            # Next.js: routes only, see new-nextjs.md
  components/     # feature components, flat; a subfolder when one feature has many
    ui/           # generic primitives, no product meaning
  constants/      # static values, one subject per file, UPPER_SNAKE_CASE
  contexts/       # React providers
  hooks/          # use-links.ts exports useLinks
  http/           # one file per request: get-links.ts exports getLinks
  lib/            # utils.ts (cn), configured libraries and pure logic
  pages/          # Vite: one file per screen, home.tsx exports HomePage
  stores/         # Zustand: ui-store.ts exports useUiStore
tests/            # <name>.test.ts, outside src
```

- Components never call `fetch`. The request lives in `http/`, a hook connects it to the UI, and the component uses the hook.
- `lib/` and `constants/` don't import from components, hooks or stores, so their logic can be tested without React.
- Move a component to `ui/` only when it is generic and something renders it today.

## Code

- `npm` only.
- Code in English, interface text in the language of the app's users.
- Files in `kebab-case`, one component per file. Break a component up when a part has its own state or name, not because of its length.
- Named exports only. Next.js special files are the exception, because Next.js needs the default export.
- `function Name() {}` for components, hooks and helpers. Arrow functions are for inline callbacks and store actions.
- Import with `@/`. Use `./` only inside the same folder.
- Always use braces, and leave a blank line after a guard clause and before the final `return`.
- `ref` is a regular prop in React 19, so no `forwardRef`. With React Compiler on, no `useMemo`, `useCallback` or `memo`.

## Styling

- Tailwind CSS v4 with semantic tokens: `bg-background`, `text-muted-foreground`, `border-border`. A raw color such as `bg-zinc-900` breaks the dark theme, so add a token instead.
- Tailwind's own scale on an 8px grid, with 4px as the half step. No `w-[184px]` and no `text-15`: use the closest step. Brackets are fine for what has no scale, such as `nth-[3n]`.
- Merge classes with `cn` from `@/lib/utils`.
- Icons come from `lucide-react`. No hand-drawn SVG icons and no unicode glyphs.
- Dialogs, menus, popovers, tooltips and custom selects use Radix (`radix-ui`), which already handles focus and keyboard. A native `select` or radio group is enough for a short plain list.

## State

Take the first that fits:

1. Computed from props or state: a plain `const`, no `useEffect`.
2. One component: `useState`.
3. Should be shared by link, such as a filter or a tab: the URL.
4. Server data: TanStack Query, or a Server Component in Next.js. Never copy it into a store.
5. Client state that distant components share, or that must be saved in this browser: a Zustand store. To save it, wrap it in the `persist` middleware with a `name` and a `version`, and add `migrate` when the shape changes, so an update doesn't erase what the person saved. A second open tab overwrites newer data unless it listens for the browser's `storage` event and calls `useHabitsStore.persist.rehydrate()`.

```ts
// src/stores/ui-store.ts
import { create } from "zustand";

interface UiState {
	isMenuOpen: boolean;
	setMenuOpen(isMenuOpen: boolean): void;
}

export const useUiStore = create<UiState>()((set) => ({
	isMenuOpen: false,
	setMenuOpen: (isMenuOpen) => set({ isMenuOpen }),
}));
```

Read stores with a selector, `useUiStore((state) => state.isMenuOpen)`, so a component only renders when its own slice changes. Add the `immer` middleware when updates are nested.

## Requests

Parse every response with Zod. The API can change without this app knowing, and a parse error points at the field.

```ts
// src/http/get-links.ts
import { z } from "zod";

const getLinksResponse = z.object({
	links: z.array(z.object({ id: z.uuid(), code: z.string(), url: z.url() })),
	total: z.number(),
});

export async function getLinks(page: number) {
	const response = await fetch(
		`${import.meta.env.VITE_API_URL}/links?page=${page}`,
	);

	if (!response.ok) {
		throw new Error(`Could not load the links (${response.status})`);
	}

	return getLinksResponse.parse(await response.json());
}
```

```ts
// src/hooks/use-links.ts
import { useQuery } from "@tanstack/react-query";
import { getLinks } from "@/http/get-links";

export function useLinks(page: number) {
	return useQuery({
		queryKey: ["links", { page }],
		queryFn: () => getLinks(page),
	});
}
```

In Next.js the browser variable is `process.env.NEXT_PUBLIC_API_URL`. Mutations follow the same split, and their hook invalidates the queries they change. Every screen that loads data shows its loading, empty and error states.

## Forms

React Hook Form with a Zod schema. Fields have a visible label, and errors are tied to the field:

```tsx
// src/components/create-link-form.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useCreateLink } from "@/hooks/use-create-link";

const createLinkSchema = z.object({
	url: z.url("Enter a full address, such as https://example.com"),
});

type CreateLinkValues = z.infer<typeof createLinkSchema>;

export function CreateLinkForm() {
	const { mutate, isPending, error } = useCreateLink();
	const { register, handleSubmit, formState } = useForm<CreateLinkValues>({
		resolver: zodResolver(createLinkSchema),
		defaultValues: { url: "" },
	});
	const urlError = formState.errors.url?.message;

	return (
		<form
			className="flex flex-col gap-2"
			noValidate
			onSubmit={handleSubmit((values) => mutate(values))}
		>
			<label htmlFor="url">Address</label>
			<input
				id="url"
				type="url"
				aria-invalid={urlError ? true : undefined}
				aria-describedby={urlError ? "url-error" : undefined}
				{...register("url")}
			/>
			{urlError && (
				<p id="url-error" className="text-sm text-destructive">
					{urlError}
				</p>
			)}
			{error && (
				<p role="alert" className="text-sm text-destructive">
					{error.message}
				</p>
			)}
			<Button type="submit" disabled={isPending}>
				Create link
			</Button>
		</form>
	);
}
```

Use the project's input primitive instead of the plain tags once it exists. For a number field, register it with `{ valueAsNumber: true }`. After a successful submit, show the result on the page and move the focus to it, in the submit handler: wrap the state change in `flushSync`, then call `.focus()`.

## Tests

Vitest, in `tests/<name>.test.ts`, for logic: `lib/`, stores and anything with branches. Wrap cases in `describe`, use `it`, and start names with "should be able to". Don't test markup or class names. If the project has no test runner and the change is only UI, don't add one.

## Gotchas

- `VITE_*` and `NEXT_PUBLIC_*` are written into the bundle at build time. They are public, and changing them needs a new build.
- `tailwind-variants` also exports a `cn`. Use the one from `@/lib/utils`, so there is only one in the project.
- `Slot` from `radix-ui` is a namespace: render `Slot.Root`.
- `persist` reads `window.localStorage`. In a Vitest test without a DOM, stub `window`, not only `localStorage`, and load the store after that with `await import(...)`. Otherwise `store.persist` is undefined.
- `document.body` and `localStorage` don't exist on the server. In Next.js read them in an effect or event handler, not while rendering.

## Before finishing

Run the project's format, lint, test and build scripts, and fix what fails. Then open the changed screen in a browser at a phone and a desktop width, in both themes if there are two. If you can't open a browser, say that the screen was not checked.
