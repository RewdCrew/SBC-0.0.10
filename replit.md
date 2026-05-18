# Swedish Beatbox Community (SBC)

Full-stack website for the Swedish Beatbox Community — all content in Swedish. Booking system, shop, presskit, admin dashboard, and more.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/sbc-website run dev` — run the frontend (proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages (run `typecheck:libs` first if DB schema changed)
- `pnpm run typecheck:libs` — rebuild composite lib packages (db, api-spec, api-client-react, api-zod)
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Required env: `CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` — Clerk auth keys
- Optional env: `VITE_CLERK_PROXY_URL` — Clerk proxy URL (set by Clerk middleware setup)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind v4 + shadcn/ui
- API: Express 5
- Auth: Clerk (cookie-based web auth, `@clerk/express` + `@clerk/react`)
- DB: PostgreSQL + Drizzle ORM
- Routing: Wouter
- Data fetching: TanStack Query v5
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/db/src/schema/` — all 8 Drizzle table definitions (bookings, products, videos, presskit_assets, site_content, seo_metadata, analytics_events, beatboxers)
- `lib/api-spec/openapi.yaml` — OpenAPI 3.1 spec (source of truth for all API contracts)
- `lib/api-spec/orval.config.mjs` — Orval codegen config (ESM, not TS — required for `import.meta.url`)
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod schemas
- `artifacts/api-server/src/routes/` — Express route handlers (one folder per resource)
- `artifacts/sbc-website/src/pages/` — all page components
- `artifacts/sbc-website/src/components/` — Navbar, Footer, shadcn components
- `artifacts/sbc-website/src/index.css` — SBC dark theme (crimson primary `hsl(354 80% 50%)`)
- `artifacts/sbc-website/public/logo.svg` — SBC logo (SVG)

## Architecture decisions

- **Contract-first API**: OpenAPI spec → Orval codegen generates both React Query hooks and Zod validators. Never write client-side fetchers by hand.
- **Orval config is `.mjs` not `.ts`**: jiti can't handle `import.meta.url` in TS mode; ESM config avoids the issue.
- **OpenAPI path params must be quoted**: `"/bookings/{id}":` not `/bookings/{id}:` — unquoted braces parse as YAML flow mappings.
- **Clerk proxy middleware**: API server runs a Clerk proxy so the frontend can use a same-origin URL; configured in `app.ts`.
- **Admin dashboard** at `/admin` — protected by Clerk auth (redirect to `/sign-in` if not signed in).

## Product

- **Hem** — hero, feature grid, featured video, call-to-action sections
- **Om Beatboxing** — educational content about beatboxing history and techniques
- **Boka oss** — booking request form (saves to DB, admin reviews via dashboard)
- **Shop** — product listing (populated via admin dashboard)
- **Presskit** — press bio, logo download, contact info for media
- **Admin Dashboard** (`/admin`, auth-protected) — manage bookings (confirm/reject), products (CRUD), videos (CRUD), analytics overview
- **Legal pages** — Integritetspolicy (privacy), Villkor (terms)

## User preferences

- All user-facing content in Swedish
- Dark theme with crimson red accent (`hsl(354 80% 50%)`)
- No silent fallbacks — be explicit about failures

## Gotchas

- After changing `lib/db/src/schema/`, run `pnpm run typecheck:libs` before typechecking artifacts.
- `pnpm --filter @workspace/db run push` to push schema to local Postgres.
- Do not run `pnpm dev` at workspace root — no root dev script by design.
- Verify artifacts with `typecheck`, not `build` (build needs workflow-injected `PORT`/`BASE_PATH`).

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See the `clerk-auth` skill for Clerk setup reference
