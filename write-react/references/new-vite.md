# New Vite app

1. Scaffold with the official CLI, so versions and TypeScript config are current:

   ```bash
   npm create vite@latest my-app -- --template react-ts --no-interactive
   cd my-app
   ```

2. Delete `src/App.tsx`, `src/App.css`, `src/assets/` and `public/icons.svg`.
3. From this skill's `assets/`, copy into the app, dotfiles included:
   - everything in [shared](../assets/shared)
   - everything in [vite](../assets/vite), replacing the scaffolded files
   - [tokens.css](../assets/tokens.css) as `src/index.css`
4. In `tsconfig.app.json`, add `"paths": { "@/*": ["./src/*"] }` to `compilerOptions` and change `include` to `["src", "tests"]`.
5. Install:

   ```bash
   npm install clsx tailwind-merge tailwind-variants radix-ui lucide-react
   npm install -D tailwindcss @tailwindcss/vite oxfmt vitest
   npm pkg set scripts.format="oxfmt" scripts.format:check="oxfmt --check" scripts.test="vitest run"
   ```

6. Replace `PROJECT_NAME` in `src/pages/home.tsx`. In `index.html`, set `lang` to the app's language and write a real `title`. Replace the README and the favicon.
7. Adjust the token values in `src/index.css` to the product. If there is only one theme, delete `.dark` and the `@custom-variant dark` line.
8. Run `npm run format`, `npm run lint` and `npm run build`.

Add these only when a feature needs them: `zod`, `react-hook-form` with `@hookform/resolvers`, `@tanstack/react-query`, `zustand`, `immer`, `dayjs`, `sonner`, and `next-themes`, which also works in Vite.

## Screens

- Without shareable screens, keep the current page in a store and let `src/app.tsx` choose the page. No router.
- When screens need their own address or the back button, add TanStack Router. Keep `src/pages/` for the page components.

`src/app.tsx` holds the providers and picks the page. Layout and logic belong in pages and components.
