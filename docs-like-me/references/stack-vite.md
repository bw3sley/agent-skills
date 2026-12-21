# Vite

Check these and document the ones that apply:

- **Rendering:** client-side SPA or not, and whether there is a router.
- **Alias:** `@/*` must match in both the TypeScript config and `vite.config.ts`. Name the files that set it.
- **Environment:** `VITE_*` values are inlined at build time and visible in the browser. Say which are optional and what happens without them.
- **Tokens:** where the global CSS and theme variables live, usually `src/index.css`.
- **Metadata:** without SSR, social and SEO tags usually live in `index.html`. Document generated images and the script that rebuilds them.
- **Deploy:** the output folder, the SPA fallback, and caching rules, if they are in the repository.
- **React Compiler:** look for it in `vite.config.ts` before writing a memoization rule.
