# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A TypeScript/Express example app demonstrating Clean Architecture principles, built for Kubernetes deployment demos (health probes, config via env vars, graceful shutdown, Docker multi-stage builds).

## Commands

```bash
npm run dev              # ts-node-dev with hot reload, http://localhost:3000
npm run build             # tsc compile to dist/
npm start                 # run compiled dist/server.js
npm run lint              # eslint . --ext .ts
npm run format             # prettier --write "src/**/*.ts"
npm test                  # jest (no test files exist yet in the repo)
npm run docker:build      # or ./scripts/docker-build.sh
npm run docker:run        # or ./scripts/docker-run.sh
./scripts/test-probes.sh  # curl-based smoke test of health/readiness endpoints
```

There is no test suite currently in the repo despite the `jest` script being wired up — if adding tests, there's no existing config/pattern to follow, so set up `jest.config.js` and colocate `*.test.ts` files as needed.

## Architecture

Strict Clean Architecture with dependencies pointing inward only. Path aliases are configured in `tsconfig.json` (`@domain/*`, `@application/*`, `@infrastructure/*`, `@presentation/*`) though existing code currently uses relative imports.

- **`src/domain/`** — innermost layer, no dependencies on other layers. `entities/` (AppInfo, HealthStatus, ProbeStatus) and `repositories/` (interfaces only: `IAppInfoRepository`, `IHealthRepository`).
- **`src/application/use-cases/`** — one class per action (`GetAppInfoUseCase`, `GetHealthStatusUseCase`, `GetLivenessStatusUseCase`, `GetReadinessStatusUseCase`), each takes a repository interface via constructor injection and exposes `execute()`.
- **`src/infrastructure/`** — concrete implementations: `repositories/` (`AppInfoRepository`, `HealthRepository` implement the domain interfaces), `config/config.ts` (single source of truth for env-derived config, reads `.env` via dotenv), `logging/Logger.ts` (Winston).
- **`src/presentation/`** — HTTP layer: `controllers/` call use cases and shape responses, `routes/Routes.ts` wires controllers+use-cases+repositories together (manual DI, no container) and defines all endpoints, `middlewares/` (`LoggerMiddleware`, `ErrorMiddleware`), `swagger/` (OpenAPI doc served at `/api-docs`, gated by `ENABLE_SWAGGER` feature flag).
- **`src/app.ts`** — Express app assembly (middleware, static files from `public/`, routes, error handling).
- **`src/server.ts`** — entry point; starts the HTTP server and handles `SIGTERM`/`SIGINT` for graceful shutdown.

Wiring pattern: `Routes.setup()` manually constructs repository → use case → controller chains at module load time (no DI framework). Follow this same pattern when adding new endpoints.

To add a new endpoint: define/extend a domain entity and repository interface if needed → add a use case in `application/use-cases/` → implement/extend the repository in `infrastructure/repositories/` → add a controller method in `presentation/controllers/` → wire it up and register the route in `presentation/routes/Routes.ts`.

## Endpoints

- `GET /` — landing page (static `public/index.html`)
- `GET /api/info`, `GET /api/env` — app info from env-derived config
- `GET /health` — detailed health check
- `GET /healthz` — liveness probe
- `GET /readyz` — readiness probe
- `GET /api-docs` — Swagger UI (only when `ENABLE_SWAGGER=true`)

## Configuration

All runtime config flows through `src/infrastructure/config/config.ts`, which reads env vars once at import time (see `.env.example` for the full list: `APP_NAME`, `APP_VERSION`, `NODE_ENV`, `PORT`, `APP_MESSAGE`, `APP_AUTHOR`, `CLUSTER_NAME`, `NAMESPACE`, `ENABLE_SWAGGER`, `ENABLE_METRICS`). Don't read `process.env` directly elsewhere — extend the `Config` interface and the exported `config` object instead.

## Kubernetes Manifests

Example manifests live in `docs/k8s-examples/` (configmap, deployment, service, ingress, hpa). See [docs/kubernetes.md](docs/kubernetes.md) for the full deployment guide and [docs/COMMANDS.md](docs/COMMANDS.md) for a cheat sheet of kubectl/docker commands used in demos.
