# Graffiti Index

A universal, centralized reference library for graffiti lettering. Six categories, twenty-two styles, seven archives, and a typed brush-preset dataset in one place.

Live: https://graffiti-styles-library.vercel.app/
Source: https://github.com/stussysenik/graffiti-styles-library

## Structure

```
apps/web        Expo web app — encyclopedia UI, specimen generator, SVG specimens in public/art
apps/api        Hono API — serves the same library over HTTP (:8787)
packages/data   Typed dataset + query helpers + JSON emitter
```

## Run

| Command | Surface |
| --- | --- |
| `pnpm dev` | Web + API together |
| `pnpm dev:web` | Web only (:8081) |
| `pnpm dev:api` | API only (:8787) |
| `pnpm build` | Production build of all packages |
| `pnpm typecheck` | Strict TypeScript check |
| `pnpm test` | Data and API assertions |
| `pnpm data:json` | Emit `packages/data/graffitiStyles.json` |
| `pnpm art:generate` | Regenerate all 22 SVG specimens |

`dev:*` commands own their process tree; Ctrl+C releases the port.

## API

| Route | Returns |
| --- | --- |
| `GET /health` | Status + counts |
| `GET /library` | Full dataset |
| `GET /styles?category=&difficulty=&cap=&q=` | Filtered styles |
| `GET /styles/:id` | One style |
| `GET /categories` | Categories with counts |
| `GET /categories/:id` | Category + its styles |
| `GET /archives` | Archives and taxonomies |
| `GET /archives/:id` | Archive + related styles |

CORS is open for local development.

## Data model

Each style record carries `id`, `name`, `image`, `category`, `difficulty` (1–5), `origin`, `era`, `description`, `keyTraits`, `anatomy`, `palette`, `recommendedCap` (`type`, `sprayRadius`, `dripFactor`, `opacity`), and `archiveRefs`. The web app bundles this dataset for offline use and prefers the API when reachable.

## Specimens

Every style has a locally generated SVG letterform specimen in `apps/web/public/art/<id>.svg`. The generator in `apps/web/art/generate.mjs` converts glyph outlines from `apps/web/art/LiberationSans-Bold.ttf` (SIL OFL 1.1) with `opentype.js`; it has no network dependency and produces deterministic paths. `pnpm build` regenerates the dataset and specimens before bundling.

## Design

Scandinavian visual system: white canvas, alpha-black ink ladder, Inter, 8px rhythm, hairline separators, restrained radii, no decorative color. Palette swatches are data, not chrome. Specimens use the same monochrome surface and carry a category label in the footer band.
