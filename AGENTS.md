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

## Preserve the live design during deployment

- Before every deployment, compare the proposed release with the current live site and inspect local design, component and route changes, including untracked files. Follow the analytics exclusion policy for live browser checks.
- Treat design and behavior already live as part of the release baseline, even when their source changes are still uncommitted. A clean Git checkout or archive of `HEAD` is not proof that a release preserves the live site.
- If live design depends on uncommitted changes, preserve those changes and their required dependencies in the release, with a focused commit after review. Keep unrelated hotel data, media and unfinished work out of the release. If the live baseline cannot be reconciled safely, stop before deployment and explain the specific discrepancy.
- Do not replace a live design with an older committed version unless Justine explicitly requests that rollback.
- Before release, compare representative preview pages with the live baseline on desktop and mobile. After deployment, verify that existing layouts (including the “At a glance” room cards) and the requested changes both remain visible after client hydration, on direct visits and internal navigation. A successful build or correct prerendered HTML alone is insufficient.

## Analytics during testing

- Before any live-site browser testing, open `https://goldilockslist.com/?analytics=off` in that browser/profile and confirm the exclusion notice. Do this even when using automation.
- Use local or preview hosts for development; never re-enable tracking during automated QA.
- Preserve manual Cloudflare Web Analytics setup. See `docs/analytics.md` for the exclusion policy.
