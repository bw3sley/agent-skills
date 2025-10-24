---
name: dockerize
description: Create, review or fix production Docker images for Node.js apps and APIs, including React with Vite, Next.js standalone, Fastify and NestJS. Use for requests like “cria a imagem”, “dockeriza a API”, or “ajusta o Dockerfile”, including .dockerignore, Nginx, build context and health checks. A request for a local database alone belongs to the project's Compose setup.
---

# Dockerize an app

Read the target package's scripts, lockfile, Node version, framework config, environment validation and deployment files. Check the actual output of the production build. Preserve existing ports, health paths, base paths and deployment conventions. For a review, report findings without rewriting files unless requested.

## Choose the runtime

Copy the matching files, including the hidden `.dockerignore`, into the build context. Adapt them to the package before building. These examples use npm and Node 24 Alpine. Match the project's package manager and supported Node version. For native binaries that require glibc, use compatible Debian stages and replace the Alpine wget probe with one available in the runtime.

| App | Files | Default |
| --- | --- | --- |
| Vite or static export | [Dockerfile](assets/vite/Dockerfile), [ignore](assets/vite/.dockerignore), [Nginx](assets/vite/nginx.conf) | Nginx on 80, /health |
| Next.js server | [Dockerfile](assets/next/Dockerfile), [ignore](assets/next/.dockerignore) | Node on 3000, / |
| Compiled Node API | [Dockerfile](assets/api/Dockerfile), [ignore](assets/api/.dockerignore) | Fastify defaults to 3333 and /health in this template |

**Vite.** Check the allowlist against every build input, including referenced tsconfigs and scripts. Keep `--ignore-scripts` only if the build works without lifecycle scripts. Copy the actual output directory. For client-side routes add `location / { try_files $uri $uri/ /index.html; }` to the server block. Keep missing assets at 404. Only fingerprinted files get long caching. For a static export serve the exported HTML paths instead of a SPA fallback.

**Next.js.** Merge `output: "standalone"` into the existing config. Copy standalone, static and, when present, public. Remove the public COPY if missing. Check that traced runtime files include fonts and native bindings. Use a cheap, unauthenticated health path that returns 200 even without a user session.

**Fastify.** Check the actual entry point and bind to `0.0.0.0`. Keep production dependencies for external imports. Ensure the health endpoint exists. If the API uses Prisma, copy the schema before any install hook that reads it. Generate the client for the target platform and include its generated output, engines and required driver in the final image. The production-deps stage is separate from build, so a client generated only in build may be missing. Verify a real query against a disposable database. Run migrations separately from image builds and replica startup.

**NestJS.** Read `nest-cli.json`, the build tsconfig, `start:prod` and the bootstrap file. Check which file the compiler emitted and whether it imports external packages. For example, if `start:prod` runs `node dist/main` and the app listens on 3000, adapt the API template to that command and port. Keep any preload flags and instrumentation. A typical Nest build still imports `@nestjs/core`. Installing production dependencies in a discarded stage leaves the final image unable to start unless you copy them across.

When deployment manifests define probes, compare them with the registered routes. Use the liveness path (e.g. `/healthz`) for the container health check and test readiness (e.g. `/readyz`) separately. Avoid probing routes that write data or log configuration.

## Adapt the build

- For npm APIs, install with `npm ci` in the build stage and `npm ci --omit=dev` in a separate stage based on the same manifests. Copy that stage's `node_modules` into runtime. Check install hooks for required inputs in both stages.
- Copy manifests and lockfile before source so source edits reuse dependency layers. For workspaces build from the lockfile root, include workspace manifests at their original paths and build only the target and its dependencies. Check the emitted paths. A traced Next app under `website/` may need `website/server.js`, `website/.next/static` and `website/public`.
- Keep secrets, local dependencies and build artifacts outside the context. Check the ignore rules against nested packages. Only pass public build-time values such as used `VITE_*` or `NEXT_PUBLIC_*` variables as build arguments before the build command. Inject database URLs and private tokens at runtime. Use a BuildKit secret mount for private registry credentials.
- Keep Node runtimes non-root. Copy only runtime files and grant write access where the app needs it. Match the health probe to the runtime port. Keep the original startup command in exec form.

## Verify locally

Build from the intended context. Run a disposable container with a unique name and a loopback-only port, for example:

```sh
docker build -t my-app:check .
docker run -d --rm --name my-app-check -p 127.0.0.1::80 my-app:check
docker port my-app-check
docker inspect --format '{{.State.Health.Status}}' my-app-check
```

Wait for healthy. Request a real route and an asset or API response from the host. For SPAs, reload a deep link and request a missing asset. Check the runtime user, logs and image contents. Stop only the test containers you created. Report the build context, required variables by name, ports and any unverified behavior. Publish only when asked.

If a dependency download fails, distinguish a missing package from a network or certificate error. For a trusted private CA, mount its PEM bundle as a build secret and set `NODE_EXTRA_CA_CERTS` for the install step, keeping TLS verification on. A build with a warm cache can hide a broken download path. Next.js may also fetch fonts while compiling, so the builder needs that network access.
