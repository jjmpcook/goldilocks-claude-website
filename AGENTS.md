# Working in this repo

TanStack Start (React 19, Vite 8, Tailwind v4), server-rendered, deployed to
Cloudflare Workers via Nitro's `cloudflare-module` preset.

## Commands

- `npm run dev` — dev server on port 8080
- `npm run build` — production build into `.output/`
- `npm run deploy` — build, then `wrangler deploy`
- `npm run lint` / `npm run format`

## Things worth knowing

- **No Lovable.** This project was generated in Lovable and has since been fully
  detached: plain `vite.config.ts` instead of `@lovable.dev/vite-tanstack-config`,
  all images self-hosted under `src/assets/` (no CDN URLs), no editor telemetry
  hooks. Don't reintroduce `@lovable.dev/*` packages or `__l5e/` asset URLs — the
  build must stand on its own.
- **Deploy config.** `wrangler.jsonc` at the root holds only what Nitro doesn't
  own (worker name, observability). Nitro writes `main`, `assets`, and
  `compatibility_flags` into `.output/server/wrangler.json` at build time and
  ignores those keys if you set them at the root.
- **Env vars.** `VITE_SUPABASE_*` are inlined into both bundles at build time, so
  the build machine needs `.env`. The non-prefixed `SUPABASE_*` are the SSR
  fallback and must exist as Worker vars/secrets.
- **`src/server.ts`** wraps the SSR entry to recover errors h3 swallows into a
  generic 500. `src/lib/error-capture.ts` is what makes that work — it patches
  `console.error` to stash the last real Error. Both are ours, not framework code.

## Analytics during testing

- Before any live-site browser testing, open `https://goldilockslist.com/?analytics=off` in that browser/profile and confirm the exclusion notice. Do this even when using automation.
- Use local or preview hosts for development; never re-enable tracking during automated QA.
- Preserve manual Cloudflare Web Analytics setup. See `docs/analytics.md` for the exclusion policy.
