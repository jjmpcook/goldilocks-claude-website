---
name: "goldilocks-add-hotel"
description: "Use for every new Goldilocks List hotel listing, individually or in a batch. Prepare the research, photos, import JSON, clickable hotel pins on every applicable map, image request draft and import handoff."
---

# Add a hotel to Goldilocks List

Goldilocks List is Justine's curated guide to upscale hotels that genuinely work for families of five or more. Each listing is a JSON file plus photos, imported into Supabase by a script that Justine runs herself.

## Rules that never bend
- 4–5 star hotels only, with a verified way to sleep 5 (one room or a confirmed connecting pair).
- Refundable rates only when judging price.
- Keep the hotel's own descriptions. Don't invent room categories or guess which rooms connect.
- No phone numbers, perk offers or Fora commission details in listings.
- Photos: only images the hotel or Fora provides. No phone shots, no other advisors' photos, no photos with people in them.
- Emails are drafts only. Never send.
- Never read, paste or store the Supabase service-role key or .env. Justine exports the key in Terminal and runs imports and deploys herself.
- Browser research: never book or enter personal data, and never go past room selection.

## Steps

### 1. Research the rooms
Follow the goldilocks-room-research skill: read the hotel's family and room pages, then probe the booking engine with both 1 room / 5 guests and 2 rooms / connecting.
- Note the max occupancy, beds, bathrooms and extra-bed policy for each room.
- List only the rooms that verifiably sleep 5. Set `connectingStatus` to `single_unit`, `connecting` or `not_connecting`.
- Record the refundable nightly rate to set `priceLevel`.

### 1a. Write the hotel introduction (required for every hotel)
Use Pavillon de la Reine’s short introduction as the style reference: one compact paragraph (roughly 40–80 words) that gives a sense of the hotel’s location, setting, character and a few distinctive features. This belongs in `hotel.description`, separately from room descriptions and `familyHighlights[]`.

Read the hotel’s official homepage, About or overview page. Base the introduction on that source, using concise original wording that faithfully reflects the hotel’s description. Avoid copying a long marketing passage, generic praise, unverified claims, promotional offers or booking advice. Do not substitute room occupancy details for an introduction to the hotel itself. Keep the official source URL and verification date in the research notes. Never leave the introduction null, blank or as internal placeholder text in a finished listing; if the official source cannot be verified, flag the gap and keep the listing in draft until resolved.

### 1b. Verify the property location

For every new hotel, confirm the exact branch and full street address on its official site. Cross-check the property or guest entrance on an independent geographic source. Record the latitude, longitude, address, neighborhood, source URLs and date in the research notes. Check nearby streets and the correct side of a river or railway. Never use a city center, neighborhood centroid or another branch. Resolve conflicting evidence before placing the pin. If the location remains uncertain, keep that listing in draft and flag the missing evidence.

### 2. Research the family-friendly touches
Read the hotel's families or kids page, its room and suite pages, its dining and amenities pages, and its FAQ. Fora's hotel notes are worth a look too. Collect what the hotel itself says it offers families, such as:
- **In the room:** cots, fold-away or rollaway beds and their age limits, whether extras cost anything, kitchenettes, kids' bathrobes, slippers and toiletries, and complimentary snacks or drinks.
- **Around the hotel:** kids' clubs, games rooms, pools, family activities, babysitting, and strollers or other baby gear on loan.
- **Food:** kids' menus, children's afternoon teas, and free breakfast for young children.
- **Location:** family sights within walking distance.

Write these as `familyHighlights[]` (about 5–7 short lines) in the hotel's own terms. Lead with what matters most to a family of five, such as extra beds and space. Leave out anything paid or promotional: family packages, discounts and perks go in internal notes only, never on the site. Put bed rules that apply to only one room (age limits, one cot or fold-away per room) in that room's `fifthBedDetails` rather than the highlights.

### 3. Pick the photos
Photos live in Justine's "Claude Work Goldilocks" folder, in a subfolder per hotel.
- Stage them and make contact sheets.
- Drop duplicates (a 16×16 dHash works), phone shots, people photos and unlisted room categories.
- Look at every photo and match it to a listed room using the photo-matching step in the goldilocks-room-research skill. Check it against the hotel's gallery for that room and its written description (beds, bathroom, kitchenette, view, decor). Never place a room photo on a guess.
- Anything that shows the hotel but not a specific listed room goes in the hotel carousel.
- Order the carousel starting with the exterior, then lobby and public spaces, dining, kids' features, nearby sights, and gym or spa last.

### 4. Build the listing JSON
Save it as `imports/hotels/<batch-folder>/<slug>.json`. Put photos in `media/<slug>/` beside it.
- **hotel:** destinationSlug, slug, name, neighborhood, address, description (required short hotel introduction based on its official website; see step 1a), bookingUrl, featured:false, sortOrder:100, lastVerifiedAt, familyHighlights[], priceLevel.
- **roomOptions[]:** slug, roomType, maxOccupancy, beds, bathrooms, connectingStatus, fifthBedDetails, description, sortOrder, lastVerifiedAt.
- **media[]:**
  - kind; file `media/<slug>/<file>`
  - storagePath `hotels/<slug>/<file>`, which must be unique (if one image is used for several rooms, use `hotels/<slug>/rooms/<room>/<file>`)
  - altText "<Hotel>: <caption>", caption, credit "Photo courtesy of <Hotel>"
  - roomOptionSlug (null for hotel photos), sortOrder, lastVerifiedAt
- Floor plans attach to their room via roomOptionSlug so they show inside that room card.
- **Neighborhood and area sections:** use `src/data/city-areas.ts` for the hotel list. The ten-hotel guideline below concerns list sections only. Step 4a applies from the first hotel.
  - Count the city's hotels, including this one.
  - If the city already has areas, write `neighborhood` so it matches one of them. A vague neighborhood drops the hotel into "More in <city>".
  - If this hotel takes the city past 10 and it has no areas yet, copy the Tokyo setup. Group the city's hotels into 3–5 well-known areas with a short family-focused blurb each, and a neighborhood pattern for each area (or a `slugs` list for odd cases). Keep a small area as its own section when it's distinct, as Tokyo keeps Akasaka & Roppongi separate. Show Justine the proposed areas before changing the code, then add them to `CITY_AREAS` and remind her that the change needs a deploy.
- Use `onHold` or `keepDraft` when a hotel can't be verified yet.
- Validate the JSON, then copy it and the photos to `~/Desktop/Sandbox/goldilocks-rooms-found/` on the Mac. Check that the files landed and their sizes match.

### 4a. Add the clickable hotel pin automatically

Run this step for **every publishable listing**, including each hotel in a batch, without waiting for a separate map request. Skip entries marked `onHold` or `keepDraft` until they are ready. Use `goldilocks-destination-maps` for artwork and map checks. If needed, read it at `~/.codex/skills/goldilocks-destination-maps/SKILL.md`. Work in the website repository, with its project dependencies available.

1. Select the neighborhood map ID from the property's verified location and the city’s actual maps. Check the site’s grouping rules against `hotel.neighborhood`. One list section can span multiple neighborhoods. Use the exact `hotel.destinationSlug` and `hotel.slug` from the listing. Keep coordinates and evidence in the research notes, map placement in the map data and the full address in `hotel.address`.
2. Run the bundled helper from the website root with the verified values. It previews by default. Review the planned map IDs, coordinates and listing URL, then **run it again with `--write`** as part of preparing the listing. It only edits local map data.

   ```sh
   node .agents/skills/goldilocks-add-hotel/scripts/place-pin.mjs \
     --file "$listing_json" --area "$neighborhood_map_id" \
     --lat="$latitude" --lon="$longitude" --label "$short_hotel_name" --street "$street_address"
   ```

   The helper reads each SVG’s projection separately. Check for nearby existing pins before choosing label sides. Use `--side` and `--group-side` with `left`, `right` or `below` to position labels. An existing matching position is preserved on reruns. Resolve any conflicting slug, area or coordinates before editing an existing pin. Keep the geographic point fixed if labels collide. Move the label or use a leader to an offset marker.
3. Confirm one entry per applicable sheet. London uses `src/content/london-hotel-pins.json`. Other cities use the neighborhood’s `pins` in `src/content/city-maps.ts`. Each powers both the city zoom and the neighborhood guide. Tokyo also needs `points` in `src/content/tokyo-area-maps.ts` for the wider section, except where the section reuses the close-up, as Akasaka does. Check for any additional area maps in the current site. Keep overview landmarks linked to their neighborhoods. Pins and map keys must open `/destinations/<destinationSlug>/<slug>`.
4. If a map is missing or the point falls beyond its edges, use the destination map skill to add or extend the correct sheet, reproject affected hotels and artwork, then rerun placement. Never force a point into the nearest neighborhood or clamp it to the frame. If blocked, report the missing map work explicitly. Keep the pin changes with the listing handoff.

### 5. Request missing images
If a listed room has no usable photos or floor plan, save a Gmail draft (never send) to the hotel's reservations or guest services address from its own website, using this template. Fill in the <placeholders>; customise the bullets to the rooms that need photos, and add family-feature photos when the hotel has a kids' programme.

Subject: Image request: <Hotel> on Goldilocks List

```
Dear <Hotel> Reservations Team,

I'm Justine Cook, a Fora travel advisor and the founder of Goldilocks List, a curated guide to upscale hotels that genuinely work for families of five or more. We would like to include <Hotel> in our <City> hotel directory, with <room or rooms> as the <option/options> we recommend for larger families.

Do you have any other guaranteed room configurations or connecting rooms that fit a family of two adults and three children (not counting infants)?

We'd love to show <the room/these rooms> properly, but we don't yet have approved images <of it/we can match to each one>. Would you be able to share a media kit or a link to your image library that includes:

- Photos of <rooms> (living areas, each bedroom and the bathrooms<, kitchens/balconies if any>)<, labelled by room>
- Floor plans or layouts of <these rooms>, if available
- <Photos of your family features, such as ...> (when relevant)
- Any updated hotel images you'd like us to use

Floor plans would be especially valuable. Families of five want to see exactly how a <room/suite/residence> is laid out before they book, and a layout helps them picture where everyone will sleep.

Every image will carry the credit "Photo courtesy of <Hotel>." If it's easier, I'm happy to download directly from your media library if you can point me to it.

If there is a more appropriate contact for this type of request, please let me know or forward my request to them.

Thank you so much, and I look forward to sending families your way.
```

- No signature in the draft: Gmail adds Justine's signature automatically.
- Keep the room-configuration question unless Justine says to drop it; add other questions only when she asks for them.
- If the hotel's reservations email can't be found, leave the To line empty and tell Justine.
- Add the hotel to the Photo Hunt checklist if photos are still missing.

### 6. Hand off the import
Tell Justine what's in the listing (rooms, photo count, what's still missing). Include the verified neighborhood, affected maps and files, listing URL and any pending checks. Map data is part of the website source. Include it in the same release as the published listing. A database import alone does not add pins. Then give her the following Terminal commands to run with her key exported.
```
node --env-file=.env scripts/import-hotel.mjs --file imports/hotels/<batch-folder>/<slug>.json --commit --publish
npm run deploy
```
The site is prerendered, so the deploy is needed before the hotel shows up.

### 6a. Verify the published pins

Once the listing is available in a preview or authorized release, run `node scripts/test-guides.mjs "$origin"` against that site. Follow the repository’s analytics exclusion instructions before any live browser checks. Check the city zoom, direct neighborhood guide and every matching inline area map at desktop and phone widths. Verify the new pin appears exactly once per view at the correct street, its label is legible, and its number matches the key where present. Open the pin and key, check the hotel and room cards, then test Back and room filters. Fix errors before marking the map work complete. If publication is pending, distinguish the checks already run from those still pending. This step grants no additional import or deployment permissions.

### 7. Optional: the advisor blurb
If asked, write a paragraph of 300 characters or less: why Justine is highlighting the hotel, who it's a perfect fit for, and one insider tip. Count the characters with code.