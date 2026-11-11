# Hotel import kit

Each hotel is described in one JSON file. The importer creates or updates its hotel row, room options, media rows, and Storage objects without requiring you to manage UUID relationships by hand.

`1-hotel-san-francisco.json` is the working reference. Copy `_template.json` for each new property.

## Prepare a hotel

1. Copy `_template.json` and rename it to the hotel slug, such as `hotel-name.json`.
2. Replace every placeholder. Slugs use lowercase letters, numbers, and hyphens only.
3. Add as many room options as needed. Use the exact bookable room-category names.
4. Put the image files in an adjacent `media` folder, or change each `file` value to the correct relative path.
5. Use a unique `storagePath` under `hotels/{hotel-slug}/` for every image or floor plan.
6. Keep `connectingStatus` as `unknown` until it has been verified. Allowed values are `connecting`, `adjoining`, `not_connecting`, `single_unit`, and `unknown`. Use `single_unit` when one room, suite, villa or apartment sleeps the whole family on its own (no connecting door needed). The site shows it as "Whole family in one room or suite". The site hides any room still marked `unknown`.
7. Optional: add `placeId` (Google place_id), `address`, `lat`, `lng` and `phoneNumber` to the `hotel` block. With a `placeId`, the importer updates a hotel that is already in Supabase with that place_id (for example a hidden row from the old spreadsheet) instead of creating a duplicate.
8. Photos are optional for drafts. A hotel needs at least one `hotel_photo` or `room_photo` before it can be published.

The destination must already exist in the `destinations` table. Current destination slugs are `paris`, `london`, `tokyo`, `san-francisco`, and `new-york`.

## Validate without changing Supabase

```sh
npm run supabase:check-hotel -- --file imports/hotels/hotel-name.json
```

The dry run checks required fields, slugs, room/media relationships, Storage paths, image types, and whether local image files exist. It does not need a Supabase key and never writes data.

## Import as a draft

Set `SUPABASE_SERVICE_ROLE_KEY` in your local environment, then run:

```sh
npm run supabase:import-hotel -- --file imports/hotels/hotel-name.json
```

New records are drafts and will not appear on the public site. Re-importing an existing hotel preserves its current publication status unless you explicitly change it.

Never commit the service-role key to Git or expose it in a `VITE_` environment variable.

## Publish after review

After confirming the hotel details and images, publish all records in that import together:

```sh
npm run supabase:import-hotel -- --file imports/hotels/hotel-name.json --publish
```

The importer will refuse to publish into an unpublished destination. To take a hotel and the records in its import off the public site, run the import with `--draft`.

## Safe re-import behavior

- Hotels are matched by destination plus hotel slug.
- Room options are matched by hotel plus room-option slug.
- Media is matched by its Storage path.
- Existing records not present in an import file are not deleted.
- Local image files are uploaded with `upsert`, so corrected images can replace earlier versions at the same path.

## Import a whole wave

Hotel files for each wave live in their own folder, such as `imports/hotels/wave-1/`, with photos in `imports/hotels/wave-1/media/<hotel-slug>/`.

```sh
npm run supabase:check-wave -- --dir imports/hotels/wave-1             # dry run, writes nothing
npm run supabase:import-wave -- --dir imports/hotels/wave-1            # import or update as drafts
npm run supabase:import-wave -- --dir imports/hotels/wave-1 --publish  # publish the hotels that have photos
```

Each file runs through the same importer as above. A failure in one hotel does not stop the others, and the summary lists any that failed. With `--publish`, hotels without a photo are skipped and stay as drafts.

Photos: drop images into `imports/hotels/<wave>/media/<hotel-slug>/` named `hotel.jpg`, `room.jpg` or `room-<room-slug>.jpg`, then run `npm run photos:attach -- --dir imports/hotels/wave-1` to add them to the hotel files. `PHOTO_CHECKLIST.md` in each wave folder lists what is still needed.

Run `supabase/migrations/20261010120000_room_single_unit_and_place_id.sql` in the Supabase SQL Editor once before the first wave import.

## Public photo copies

The website shows photos from the public `hotel-photos` bucket, not from the private `listing-media` bucket the importer uploads to. Published photos are copied across automatically at the end of each import (resized to 1600px, floor plans to 2000px, with a one-year cache header and a 320px thumbnail). Drafts are never copied.

If you publish, unpublish or remove something in the Supabase dashboard instead of through the importer, run the sync yourself:

```sh
npm run photos:sync                      # dry run: lists what would be copied and the sizes
npm run photos:sync -- --commit          # copy anything missing
npm run photos:sync -- --commit --prune  # also remove public copies that are no longer published
```

The sync updates `src/data/media-dimensions.json` (image sizes the site uses to reserve space). Commit that file with the next site deploy.

## Photo captions and credits

Each media entry has two text fields:

- `caption`: what the photo shows, written for families ("Two queens: the kids' side"). Shown under the photo.
- `credit`: who supplied it ("Photo courtesy of Pavillon de la Reine"). Shown smaller, apart from the caption.

Put a `credit.txt` file in a hotel's media folder and `photos:attach` fills in the credit for every new photo of that hotel. Captions are written by hand in the hotel file. Run `supabase/migrations/20261011090000_hotel_media_credit.sql` once before importing files that use `credit`.

## Price level ($–$$$$$)

`hotel.priceLevel` is a whole number from 1 to 5, shown on the site as $ to $$$$$.
It is the nightly rate for the hotel's most affordable family setup (the room, suite or
connecting rooms we list for five or more), at a refundable rate before tax, in USD:

| Level | Shown | Family setup per night |
| --- | --- | --- |
| 1 | $ | under $1,000 |
| 2 | $$ | $1,000–2,000 |
| 3 | $$$ | $2,000–3,500 |
| 4 | $$$$ | $3,500–6,000 |
| 5 | $$$$$ | over $6,000 |

Rates come from the price_check tab in the Goldilocks Google Sheet. Leave the field out if
unknown; the importer never blanks a level already set in Supabase.

## Family-friendly highlights

`hotel.familyHighlights` is a list of short lines shown in a "Family-friendly touches" section on the hotel page:

```json
"familyHighlights": [
  "24-hour babysitting on request",
  "Kids' menus in the restaurants and in-room dining"
]
```

Write them in your own words from the hotel's family page (don't copy its text). Leave the field out to keep what's already in Supabase; the section is hidden when the list is empty.
