# Next.js

Check the installed version first. Prefer the docs bundled in `node_modules/next/dist/docs/`, when present, over memory.

- **Generated block:** keep anything between `BEGIN:nextjs-agent-rules` and `END:nextjs-agent-rules` unchanged. Next.js manages it. Do not write one by hand.
- **Server and client:** components are Server Components by default. Add `"use client"` only for state, effects, browser APIs, or stateful primitives, and keep the boundary narrow.
- **Server-only code:** list the modules that import `server-only`, and the browser helpers that must not import them.
- **Route handlers:** thin, validated with Zod, with one shared way to return errors.
- **Exports:** pages, layouts, and other special files are the exception to named exports only.
- **Environment:** `NEXT_PUBLIC_*` values are inlined at build time. Note the ones a Docker build needs as arguments.
- **Config:** explain unusual entries in the Next.js config, such as external packages, rewrites, and React Compiler.
