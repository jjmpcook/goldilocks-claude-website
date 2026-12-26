# Supporting editorial guides

## Why these three topics

The supplied 28-day baseline ending December 22, 2026 was 30 clicks, 8,899 impressions, 0.34% CTR and average position 15.3. The connecting-rooms article accounted for 6,270 impressions (about 70% of the total) and 11 clicks, with 0.18% CTR. London was the second agreed optimization priority. These are the available demand signals for this release; the topic extensions below are editorial recommendations, not claims of measured keyword volume.

| Guide                                           | Distinct purpose                                                                    | Main links                                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| How to Book Connecting Hotel Rooms              | Booking steps and written confirmation after the reader understands the definitions | Connecting-rooms article, room-for-five checklist, 1 Hotel San Francisco and Carlton Tower |
| How to Choose a Hotel Room for a Family of Five | Occupancy, fifth sleeping space and layout decisions                                | Connecting-rooms article and booking guide, Ampersand and 1 Hotel San Francisco            |
| Where to Stay in London with Kids               | Match a neighborhood to the trip, then check the exact family room                  | London directory, room and booking guides, Ampersand, Savoy, Brown's and St. Pancras       |

The existing Journal article remains the definition/comparison page and keeps its URL and title. The London destination remains the complete hotel directory. No generic city itineraries or destination expansion are included. The unfinished four-day London itinerary remains a draft.

## Publication and links

Three published Markdown files use the existing Guide templates and brand styles. Each includes answer-first introductory copy, a comparison table, practical advice, five concise highlights, FAQs, a byline and dated publication/review information. Links to primary sources are included where external facts are used; hotel availability and configuration are left for confirmation for the actual party and dates. No claim of a personal property visit has been added.

Discovery paths: Guides hub → each guide; connecting-rooms article → all three; London destination → London area guide and room checklist; relevant hotel listings → guides that reference them. Guides link to each other, the Journal definition page, hotel listings and existing booking/planning paths.

Publishing makes the existing conditional Guides hub indexable and adds it and the three guide URLs to the sitemap. Drafts continue to be absent from the production index, sitemap and detail endpoint. Guide URLs are prerendered for direct 200 responses and useful HTML before JavaScript.

## Verification

Run the production build, targeted ESLint/Prettier checks, `node scripts/test-analytics.mjs`, `node scripts/test-guides.mjs <origin>` and `node scripts/test-indexability.mjs <origin>`. Inspect desktop/mobile guide pages, table scrolling, category/destination filtering, internal navigation to hotel room cards and the portal on the isolated production preview. Compare the existing live design before release, then repeat the live smoke checks with analytics disabled.

Repository-wide TypeScript currently has four pre-existing diagnostics (WindowExperience twice, city-areas once, Journal optional prop once). Compare against the previous release rather than claiming a clean full-project typecheck.

After publication, use Search Console to compare the new URLs' impressions and clicks, and the original article's performance, against the supplied baseline. Crawl and ranking changes take time; publication is not confirmation of indexing or traffic gains.
