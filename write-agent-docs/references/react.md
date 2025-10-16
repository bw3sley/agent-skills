# React apps

What to look for and document in a Vite or Next.js app. How to write the components themselves is a matter for the code, so document rules, not tutorials.

## Structure

The usual layout, to compare with what the project has:

```
src/
  app/            # Next.js routes only
  components/     # feature components, flat
    ui/           # generic primitives
  constants/      # static values, one subject per file
  contexts/       # React providers
  hooks/          # shared hooks
  http/           # requests, one file each
  lib/            # utils.ts, configured libraries, pure logic
  pages/          # one file per screen, in Vite apps only
  stores/         # Zustand stores
```

Boundaries worth writing down, when the project follows them:

- Components do not fetch. Requests live in `http/`, and hooks connect them to the UI.
- Stores hold client state. Server data belongs to the data-fetching library.
- Generic primitives live in `components/ui/`. Anything with product meaning lives above that folder.
- Server-only modules never reach client code.

## Interface rules

- Tailwind CSS v4 with semantic tokens (`bg-background`, `text-foreground`). No hardcoded colors in components.
- Tailwind's default scale on an 8px grid, with 4px as the half step. No fixed values such as `size-[32px]`. Brackets are fine for what has no scale, such as `nth-[3n]`.
- `tailwind-variants` for variants, and `cn()` from `src/lib/utils.ts` for merging classes.
- Radix for dialogs, menus, popovers and other controls with focus or keyboard behavior.
- Lucide for icons.
- With React 19, `ref` is a regular prop. With React Compiler on, no `useMemo`, `useCallback` or `memo` by default. Check the config before writing this rule.

Token values and visual rules go to `DESIGN.md`. Primitive code rules go to `src/components/AGENTS.md`.

## Vite

- **Rendering:** client-side only or not, and whether there is a router. Without one, say what decides the current screen.
- **Environment:** `VITE_*` values are inlined at build time and visible in the browser. Say which are optional and what happens without them.
- **Tokens:** which CSS file holds them, usually `src/index.css`.
- **Metadata:** social and SEO tags usually live in `index.html`. Document generated images and the script that rebuilds them.
- **Deploy:** the output folder, the SPA fallback and caching rules, if they are in the repository.

## Next.js

Check the installed version first, and prefer the docs in `node_modules/next/dist/docs/` over memory.

- **Generated blocks:** keep anything between `BEGIN:nextjs-…` and `END:nextjs-…` unchanged. Next.js manages them. Do not write one by hand.
- **Server and client:** where the `"use client"` boundary sits, which modules import `server-only`, and which browser helpers must not import them.
- **Route handlers:** how they validate and the shared way to return errors. A project with several qualifies for `src/app/api/AGENTS.md`, with a table of the routes.
- **Environment:** `NEXT_PUBLIC_*` values are inlined at build time. Note the ones a Docker build needs as arguments.
- **Config:** explain unusual entries, such as external packages, rewrites and `cacheComponents`.
