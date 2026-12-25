# Submitted-page indexing investigation

Search Console property: `sc-domain:goldilockslist.com`. Report: All submitted pages, updated December 20, 2026. All 10 examples were reported as **Discovered — currently not indexed**, with Last crawled **N/A**. Live HTTP audit: 2026-12-24T22:29:57.118Z.

## Affected URLs and findings

| URL                                                                                                                                                                                | Before release                                                                                  | Parent link | Action                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------- |
| [/destinations/london/st-pancras-london-autograph-collection](https://goldilockslist.com/destinations/london/st-pancras-london-autograph-collection)                               | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1127 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/london/the-ampersand-hotel](https://goldilockslist.com/destinations/london/the-ampersand-hotel)                                                                     | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1235 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/new-york/the-peninsula-new-york](https://goldilockslist.com/destinations/new-york/the-peninsula-new-york)                                                           | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1391 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/paris/pavillon-des-lettres](https://goldilockslist.com/destinations/paris/pavillon-des-lettres)                                                                     | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1127 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/paris/pavillon-faubourg-saint-germain](https://goldilockslist.com/destinations/paris/pavillon-faubourg-saint-germain)                                               | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1215 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/san-francisco/taj-campton-place](https://goldilockslist.com/destinations/san-francisco/taj-campton-place)                                                           | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1097 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/san-francisco/the-fairmont-heritage-place-ghirardelli-square](https://goldilockslist.com/destinations/san-francisco/the-fairmont-heritage-place-ghirardelli-square) | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1012 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/san-francisco/the-ritz-carlton-san-francisco](https://goldilockslist.com/destinations/san-francisco/the-ritz-carlton-san-francisco)                                 | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1400 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/destinations/san-francisco/the-st-regis-san-francisco](https://goldilockslist.com/destinations/san-francisco/the-st-regis-san-francisco)                                         | 200 after 307 to trailing slash; self-canonical points to no-slash URL; 1033 main-content words | Present     | Serve canonical directly; retain indexing and sitemap inclusion |
| [/guides](https://goldilockslist.com/guides)                                                                                                                                       | 200; 48 words; empty hub with no published guides                                               | Present     | Noindex, follow; remove from sitemap until a guide is published |

## Diagnosis

The nine hotel pages are not orphaned, robots-blocked, noindexed or missing. They have server-rendered room cards and sleeping arrangements. The sitemap returned 200 and listed all ten URLs. Robots.txt returned 200 and allows crawling. These checks found no current access failure that explains Google’s decision not to crawl. The report indicates crawl scheduling/discovery, not a confirmed content rejection or server error. Do not claim the redirect inconsistency was proven to cause the Google status.

A separate URL Inspection of `/guides` confirmed the historical discovery-only state. Google’s live smartphone test on December 24 reported successful fetch, crawling allowed and indexing allowed, with the established no-slash canonical. The Ampersand URL’s individual indexed-data inspection said “URL is unknown to Google,” despite its presence in the aggregate discovery report. This is another reason not to treat aggregate report data as a real-time crawl result. Its live test was started, but the result was not retrieved before the browser session changed; no successful Google live hotel test is claimed.

The routing configuration was inconsistent: Cloudflare’s default handling of prerendered directory indexes redirected canonical hotel URLs to trailing-slash URLs, whose canonical tags pointed back to the redirecting originals. `assets.html_handling: drop-trailing-slash` now aligns asset serving with the existing sitemap, canonical tags and internal links. Existing published URL choices are preserved.

The Guides hub is a separate publication-quality issue. The only guide is still a draft. The public empty hub should not be submitted for indexing. Its noindex rule and sitemap omission are conditional: publishing the first guide automatically makes the hub indexable and adds it back to the sitemap. The page remains accessible and links remain followable. No draft was published.

## Validation

- Production build and targeted lint/format checks passed.
- Generated release config confirmed `drop-trailing-slash` alongside Nitro’s ASSETS binding and output directory.
- `node scripts/test-indexability.mjs http://127.0.0.1:4191 http://127.0.0.1:4192` passed all ten URL checks, hotel canonicals/redirects, guide exclusion, sitemap inclusion, server-rendered room details, stylesheet delivery, representative existing routes and a genuine 404.
- Local Cloudflare emulation has a pre-existing self-redirect on dynamic Worker routes. Static canonical routing was tested through Wrangler; dynamic sitemap, empty Guides hub and 404 responses were tested through the same built Worker entry using the repository’s prerender Node bridge. Production verification must use the live origin for every check.
- Existing analytics exclusion tests passed. Desktop and 400px mobile hotel preview inspected; room cards and branding preserved.

## Follow-up

After deployment, rerun `node scripts/test-indexability.mjs https://goldilockslist.com` and inspect the live hotel → portal flow. Refresh the submitted sitemap in Search Console and request validation/crawling where available. A crawl request or successful live test is not confirmation of indexing. Compare the nine hotel URLs in URL Inspection after Google recrawls; `/guides` should remain intentionally excluded until substantive guides are published.

References: [Google Page indexing report](https://support.google.com/webmasters/answer/7440203), [Cloudflare HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/).
