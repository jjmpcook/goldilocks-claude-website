# Codex handoff: approved hotels, 25 December 2026

Justine approved these 12 on 2026-12-25 for publishing:
- New York: four-seasons-hotel-new-york (3 rooms, 14 photos), the-towers-at-lotte-new-york-palace (6, 43), the-shelburne-sonesta-new-york (2, 8), 1-hotel-brooklyn-bridge (1, 6), the-wall-street-hotel-new-york-city (2, 12), hotel-riu-plaza-manhattan-times-square (1, 1)
- San Francisco: omni-san-francisco (2, 10), fairmont-san-francisco (5, 17; already live, correction)
- Paris: hotel-square-louvois (1, 7), 1-75-paris-la-treve (3, 8), hotel-odeon-saint-germain (2, 11), residence-charles-floquet (6, 24)

Run from `~/Desktop/Sandbox/goldilocks-rooms-found`:
1. `cp -R "$HOME/claude/claude work goldilocks/_ready-for-codex/ready-to-list-approved-2026-12-25" imports/hotels/`
   Keep it directly under `imports/hotels/`: Omni and Fairmont reuse photos through `../nyc-sf-2/media/`.
2. Dry run: `npm run supabase:check-wave -- --dir imports/hotels/ready-to-list-approved-2026-12-25`
   Expect 12 passed, 0 failed, 1 skipped (argonaut-hotel, on hold). Stop and tell Justine if not.
3. Publish: `node --env-file=.env scripts/import-wave.mjs --dir imports/hotels/ready-to-list-approved-2026-12-25 --commit --publish`
4. Fairmont only: the importer never removes rooms. Set `one-bedroom-balcony-suite` in `room_options`, and its `hotel_media` rows, to draft for `fairmont-san-francisco` (the hotel lists it for 4).
   `one-bedroom-suite-king-sofa-bed` stays: this file updates it to sleep 5 with a rollaway, and step 3 publishes it again if it was hidden.
5. `npm run deploy`, once.
6. Check all 12 live pages at `https://goldilockslist.com/?analytics=off`. Fairmont must show 5 rooms, without the Balcony Suite.

Notes
- **argonaut-hotel was withdrawn: do not publish.** If it was already imported, set the hotel, its rooms and its photos to draft before the deploy.
- omni-san-francisco changed: approved with 2 rooms and price level 2. If room `california-suite-and-premier-two-doubles` exists in Supabase, set it and its photos to draft.
- The Towers: the Two Bedroom Corner Suite sleeps 7, and the hotel is price level 3. Re-import it if it was imported before this change.
- Price levels: Four Seasons 5, Towers 3, Omni 2, La Trêve 2, Shelburne 1, Fairmont 1, Louvois 1, 1 Hotel 2, Wall Street 3, Riu 1, Odéon 1, Floquet 1. The Towers also has 19 new photos. Repeat steps 1 to 3 if you ran them before this change.
- 1 Hotel Brooklyn Bridge has one setup. If `connecting-skyline-suite-and-king` or `neighboring-bridge-suite-and-king` exist in Supabase, set them and their photos to draft.
- Shelburne: if `2-bedroom-terrace-apartment` exists in Supabase, set it and its photos to draft.
- The Towers has no `placeId` on purpose, so it stays separate from Lotte New York Palace.
- Don't re-import older files for these slugs from `wave-1` or `nyc-sf-2`.
- No city-area change needed. Never commit `.env` or keys.
