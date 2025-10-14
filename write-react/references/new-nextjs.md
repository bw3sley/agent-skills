# New Next.js app

1. Scaffold with the official CLI:

   ```bash
   npx create-next-app@latest my-app --ts --tailwind --biome --app --src-dir --import-alias "@/*" --use-npm --react-compiler --empty --yes --disable-git
   cd my-app
   ```

2. Read the `AGENTS.md` it creates and leave its generated blocks alone. Before using a Next.js API, check the guide in `node_modules/next/dist/docs/`, which matches the installed version.
3. From this skill's `assets/`, copy into the app:
   - everything in [shared](../assets/shared)
   - everything in [nextjs](../assets/nextjs), replacing the scaffolded `biome.json`
   - [tokens.css](../assets/tokens.css) as `src/app/globals.css`
4. In `next.config.ts`, add `output: "standalone"`, which keeps the Docker image small. Keep the entries the CLI wrote. `npm start` then prints a warning: it still works locally, and production runs `.next/standalone/server.js`.
5. Install:

   ```bash
   npm install clsx tailwind-merge tailwind-variants radix-ui lucide-react
   npm install -D vitest @types/node@latest
   npm pkg set scripts.lint:fix="biome check --write" scripts.test="vitest run"
   ```

   Vitest needs a newer `@types/node` than the CLI pins, so install both together.

6. In `src/app/layout.tsx`, set `lang`, `metadataBase` and a real title and description. Read the site's address from `NEXT_PUBLIC_SITE_URL`, and tell the user when it is still a placeholder, because canonical URLs and the sitemap depend on it. Still in the layout, load fonts with `next/font`. Replace the README.
7. Adjust the token values in `src/app/globals.css` to the product. If there is only one theme, delete `.dark` and the `@custom-variant dark` line.
8. Run `npm run lint:fix`, `npm run lint` and `npm run build`. The first one reformats the copied files to this project's 2 spaces.

Add these only when a feature needs them: `zod`, `react-hook-form` with `@hookform/resolvers`, `@tanstack/react-query`, `zustand`, `immer`, `dayjs`, `sonner`, `next-themes` and `server-only`.

## Rules

- `src/app/` holds only what Next.js requires: pages, layouts, route handlers and metadata files. Everything else goes to the folders in SKILL.md, and there is no `src/pages/`, which Next.js would read as routes.
- Components are Server Components. Add `"use client"` to the smallest component that needs state, effects or browser APIs, not to the page.
- Read data in Server Components. Use TanStack Query only for data that changes after the page loads.
- Modules with secrets or database access start with `import "server-only"`, so importing them in the browser fails the build.
- Route handlers validate with Zod, call a function and return. Errors go through one shared helper.
- With `cacheComponents` on, which is the CLI's default, reading request data or uncached data outside `<Suspense>` fails the build. Wrap the part that reads it and give it a fallback. Data that is the same for everyone can be cached with `"use cache"` instead.
- In that mode, `notFound()` on a `[slug]` page answers 200 for a slug that wasn't prerendered, so search engines index the error. When every slug is known at build time, export `ensureStatic = "navigation"` from the page and it answers 404.
- Public pages each have their own title, description and canonical URL, plus `sitemap.ts` and `robots.ts` for the site. Images made with `ImageResponse` can't read CSS variables, so repeating the hex values there is fine.
