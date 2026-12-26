# Codex handoff: 1.75 Paris La Trêve update, 25 December 2026

Hotel: 1.75 Paris La Trêve (`1-75-paris-la-treve`), Paris. Already live; this updates it. 3 rooms, 17 photos, price level 2.
Do nothing until Justine tells you to publish it.

Run from `~/Desktop/Sandbox/goldilocks-rooms-found`:
1. `cp -R "$HOME/claude/claude work goldilocks/_ready-for-codex/la-treve-update-2026-12-25" imports/hotels/`
2. Dry run: `npm run supabase:check-hotel -- --file imports/hotels/la-treve-update-2026-12-25/1-75-paris-la-treve.json`
   Expect 3 room options and 17 media records. Stop and tell Justine if not.
3. `node --env-file=.env scripts/import-hotel.mjs --file imports/hotels/la-treve-update-2026-12-25/1-75-paris-la-treve.json --commit --publish`
4. `npm run deploy`, following the release checks in AGENTS.md.
5. Check the live page at `https://goldilockslist.com/?analytics=off`, then /destinations/paris/1-75-paris-la-treve: each room card names its floors, and each suite shows its size, beds, bathroom and any confirmed view.

Notes
- This replaces the La Trêve files in `ready-to-list-approved-2026-12-25` and `wave-1`. Don't re-import those.
- Room slugs are unchanged, so rooms update in place.
- `enclosedBedrooms` is left out of the four-bedroom apartment on purpose: `src/data/room-layout.ts` labels any 3+ as "Three-bedroom suite".
- No code change or migration is expected. Never commit `.env` or keys.
