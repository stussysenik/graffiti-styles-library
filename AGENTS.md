# Project rules — graffiti-styles-library

This file carries deltas only and outranks `ULTIMATE.md`.

## Structure

- `apps/web` — Expo web (Metro, `registerRootComponent`), single-page encyclopedia
- `apps/api` — Hono on Node, port 8787
- `packages/data` — typed dataset, query helpers, JSON emitter; source exports, no build step
- Root owns commands: `dev`, `dev:web`, `dev:api`, `build`, `typecheck`, `test`, `data:json`
- Root files: `README.md`, `DOCS.md`, `JOURNAL.md`, `AGENTS.md`, `turbo.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`

## Verification

- `pnpm typecheck && pnpm build && pnpm test`
- API smoke: `curl -s localhost:8787/styles | jq .total` → `22`
- Visual: Playwright desktop 1440px and mobile 390px, console clean

## Manual markdown

- No owner-kept manual markdown at this time.
