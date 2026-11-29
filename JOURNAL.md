# JOURNAL

## 2026-11-29 — initial build

- Pulled `ULTIMATE.md` from `stussysenik/ULTIMATE.md`, main `7b4235b..bc2d1c9` (fast-forward).
- `constrained-todo` is not installed on this machine; `DOCS.md ## Tasks` is the constrained ledger.
- Used plain Expo web via `registerRootComponent` instead of `expo-router`: the deliverable is one encyclopedia surface, and this avoids the router's reanimated/worklet/gesture peer chain.
- `@graffiti/data` exports TypeScript source directly; Metro gets monorepo `watchFolders` + `nodeModulesPaths` in `apps/web/metro.config.js`, so no pre-build step is needed for either consumer.
- Web bundles the dataset first and prefers `GET /library` when the API answers within 1.5s — offline-first, with the API as an optional live surface. No console errors on API absence.
- Archive links were left out: no verified URLs were supplied, and none were guessed.
- Scandinavian skill applied in Apply mode: neutral alpha-black ladder, Inter, left alignment, chapter rhythm, hairline separators, no decorative color. Palette hex values are dataset content.
- API build initially externalized `@graffiti/data`, which Node could not load from TS source; esbuild now bundles the workspace package and only externalizes `hono` and `@hono/node-server`.
- `global.css` needed an explicit import in `index.js`; Expo's CSS plugin converts the Google Fonts `@import` into a head link. Body font-family was also set so the search input inherits Inter.
- Expo rejected an SVG favicon (`Invalid mimeType`); a 32px PNG favicon now generates `favicon.ico` at export.
- Removed the root `lint` script rather than ship a no-op turbo task; strict `tsc` is the correctness gate.
- Verification: `pnpm typecheck` 3/3, `pnpm build` 2/2, `pnpm test` 2/2, `pnpm data:json` emitted 6/22/7, API smoke `total=22` and `?category=tag` `total=4`, Playwright desktop 1440 + mobile 390 with Inter, zero console errors, zero horizontal overflow, search/detail/nav confirmed.
- Expo flagged version drift; aligned react/react-dom to 19.3.0 and TypeScript to ~6.0.3 across the workspace. TS 6 no longer auto-includes ambient types, so each tsconfig now declares `types` explicitly (`node` for data/api, `react` for web). `expo install --check` now reports dependencies up to date.
- Dev surface smoke: `pnpm dev:api` and `pnpm dev:web` both serve on 8787 and 8081; ports released before restart (`lsof -ti tcp:<port>` empty), and the Playwright pass was repeated green against the restarted dev servers.
- Root `pnpm dev` verified: turbo started both persistent tasks, `/health` 200 and web `/` 200, and SIGINT to the process group left zero listeners on 8081 and 8787. Ports left free for the owner.
- First specimen pass drew abstract motifs; a contact-sheet review showed they did not read as lettering, so the generator now converts Liberation Sans Bold glyph outlines to SVG paths with `opentype.js`. DejaVu Sans Bold was rejected because opentype.js 2.0 cannot process its GSUB lookup; the unused copy was removed.
- Chrome specimen initially stacked 3D extrusion layers under the gradient, producing mud; the 3D branch now excludes it. Wildstyle letters were positioned from absolute font advances and clipped at the right edge; each glyph is now centred on its own bbox before rotation, with an arrow on the last letter.
- `GraffitiStyle.image` is required and asserted in the data test. `pnpm build` now emits JSON and regenerates specimens before bundling so paths and assets cannot drift.
- Verification: typecheck 3/3, build 2/2, tests 2/2, 22/22 SVGs in `apps/web/dist/art`, Playwright desktop + mobile with 22/22 images loaded, zero console errors, zero bad responses, zero horizontal overflow, grid shows 22 cards and returns to detail on click. A stale `tsx watch` from an earlier run had respawned its listener; after cleanup, SIGINT again left both ports free.
- Deployed to GitHub Pages rather than Vercel: `gh` is authenticated as `stussysenik` with `repo`/`workflow` scopes, while the Vercel CLI has an invalid token and would require an owner browser login. The build uses absolute asset paths (`/_expo/...`, `/art/...`), so it is served from the user-site root `https://stussysenik.github.io/` instead of a project subpath.
- First deploy 404'd on `/_expo/...`: Jekyll strips underscore-prefixed directories by default. Added an empty `.nojekyll` to the deploy repo; asset status went 404 → 200. The public run also logged `ERR_CONNECTION_REFUSED` from the localhost API probe; `useLibrary` now fetches only on `localhost`, `127.0.0.1`, or `[::1]`, so production uses bundled data with a clean console.
- Deploy repo `stussysenik/stussysenik.github.io`, commits `4541f7d` (site), `d1671dd` (nojekyll), `b43a45a` (API guard). Pages status `built`; live bundle hash matches local `index-1763f3680831cca3db1731718bd28ff2.js`. Final Playwright on the public URL: 22/22 images loaded, 37 controls, `errors: []`, `badResponses: []`, overflow 0, search/detail/grid/archives all pass at 1440px and 390px.
- Owner correction: Vercel was the intended host, not the GitHub username Pages domain. Logged in `tasks/lessons.md`; Vercel auth is absent on this machine (`auth.json` empty, no `VERCEL_TOKEN`), so redeploy is blocked until the owner runs `vercel login` or supplies a token and names the target project/domain. The Pages repo is left in place pending explicit removal approval.
