# Goldilocks List

## Supabase listings

The public destination and hotel pages are server-rendered from four Supabase tables:
`destinations`, `hotels`, `room_options`, and `hotel_media`. The schema, seed data,
Row Level Security policies, and private `listing-media` Storage bucket are defined in
`supabase/migrations/20260906120000_create_listings.sql`.

The linked project already contains production data and the September 2026 security
lockdown. Do not run `supabase db push` until the local and remote migration histories
have been reconciled. In particular, confirm whether the changes represented by the
two older local migrations are already present remotely before marking either version
as applied. Never rerun their schema or seed statements just to make the history match.

Before a future database change:

1. Link the exact project and compare local migration versions with the remote history.
2. Inspect the live schema and policies to confirm which older changes are already present.
3. Repair history only for a version whose full effect is already present remotely.
4. Put any real difference in a new forward-only migration.
5. Review a dry run, preserve the `20260923090000` restrictions, and only then push.

Media upload and type generation remain separate, deliberate steps:

```sh
supabase link --project-ref hpbsnobtutllumdibfek
node --env-file=.env scripts/upload-listing-media.mjs
npm run supabase:types
```

Public reads use the publishable key and are limited by RLS to rows whose status is
`published`. The `listing-media` Storage bucket is private and holds the originals,
including drafts. Published photos are copied, resized, into the public `hotel-photos`
bucket by `npm run photos:sync` (and by each hotel import), and the site links to those
stable public URLs so they can be cached. See "Public photo copies" in
`imports/hotels/README.md`. Keep `SUPABASE_SERVICE_ROLE_KEY` server-side and use it only for
the one-time media upload or other trusted administrative scripts. Ongoing editing can
be done in the Supabase Dashboard without a custom CMS.

Design brief: Goldilocks List Homepage Concept

Build a homepage for Goldilocks List, a premium travel brand focused on beautiful hotels with rooms that actually fit families of five.

This should feel like an editorial, immersive, design-forward travel experience — not a generic hotel booking site, not a mommy blog, not a kid-focused family travel site, and not a whimsical fairytale brand.

Use the attached logo and attached color palette as the brand foundation.

Core brand idea

Goldilocks List helps families find beautiful, well-located hotels with rooms that actually fit. The homepage should communicate that this is a curated, elevated, visually sophisticated resource for people who care about both design and practical family fit.

The emotional goal is for a visitor to feel:

delighted

inspired

transported

reassured that this brand understands the real challenge of traveling as a family of five

Overall design direction

Use the website inspiration from:

https://www.shopify.com/editions/winter2026

Use it only as inspiration for:

immersive storytelling

elegant pacing

premium editorial feel

cinematic transitions

large-scale imagery

whitespace

a sense of delight and discovery

Do not copy the Shopify site literally. Instead, reinterpret that level of polish and immersive motion for a luxury-family-travel editorial brand.

Visual tone

The overall aesthetic should be:

premium

cinematic

refined

warm

airy

editorial

transportive

softly magical, but never childish

Avoid anything that feels:

crafty

scrapbooky

kitschy

juvenile

too “mom blogger”

too tech-startup

too rustic

too bohemian

too cartoon-like

Color usage

Use the attached palette with restraint.

Color Palette

Dark Chocolate #332b1f

Steel Blue #2a4450

Primary authority colors

Use for:

major headings;

dark editorial backgrounds;

CTA pages;

verdict emphasis;

brand identifiers.

Blush #F4DAE6

Use for:

soft backgrounds;

secondary panels;

gentle contrast;

selected emphasis.

Do not let blush make the brand feel juvenile or overly feminine.

Bright Orange #F83E02

Use sparingly for:

attention points;

Watch Out details;

small graphic emphasis;

directional marks.

Do not use as the dominant background on most pages.

Goldenrod #D69B19

Use for:

warm editorial accents;

dividers;

labels;

JUST RIGHT emphasis where appropriate.

Charcoal #2F292A

Primary text and neutral dark background color.

Warm Ivory #f6f3ee

Use a warm off-white rather than stark white for editorial backgrounds whenever possible.

The ivory should support readability and warmth without becoming beige or rustic.

 Important color guidance:

Warm ivory and photography should be the main visual foundation

Dark Chocolate and charcoal should provide authority and structure

Blush should be used occasionally for softness

Goldenrod should add warmth

Bright orange should be used only for selective emphasis

The ivory should support readability and warmth without becoming beige or rustic.

The site should not look like every brand color is being used equally on every page.

Avoid rainbow-like application of the palette.

Typography

Use the attached logo as the brand anchor and choose typography that complements it.

Typography should feel:

editorial

elegant

slightly fashion/travel magazine inspired

highly readable

premium but not fussy

The balance should be:

a refined serif or high-contrast editorial serif for some headlines

a clean, sophisticated sans serif for body copy and interface text

Avoid fonts that feel:

too rustic

too playful

too “storybook”

overly formal in a stiff luxury-hotel way

Signature homepage concept: “The Window to the World”

The homepage hero should center around a cinematic oversized hotel window as the storytelling device.

This is the signature interactive idea.

Hero concept

Open with a large, immersive scene of a beautiful hotel room or hotel interior space with an oversized window. Through the window, the user experiences a destination view.

The homepage headline:

Beautiful hotels. Rooms that actually fit.

Primary CTA:

Explore the List

The hero should feel calm, premium, and cinematic.

Motion behavior

Use a combination approach:

begin with a cinematic hero moment

then introduce interactive transitions farther down the page

As the visitor scrolls, the world beyond the window transitions through a curated mix of destinations:

Paris

New York

London

San Francisco

Tokyo

The imagery should be a mix of:

destination atmosphere

neighborhood feeling

beautiful city views

select hotel-adjacent or hotel-related visuals

Do not rely only on obvious landmark postcard imagery. Keep it elevated and atmospheric.

Key reveal moment

At some point in the hero sequence or immediately after, the experience should reveal that this is not just about dreamy destinations — it is about whether the hotel room truly works for a family of five.

For example:

the camera or scroll interaction subtly pulls back from the destination-facing window

we realize we are inside a beautiful hotel room

restrained hand-drawn annotations appear

one or two lines indicate the sleeping arrangement or trace the fifth sleeping space

This should elegantly communicate:

Beautiful. Well located. And everyone fits.

Without becoming diagram-heavy or overly explanatory.

Hand-drawn system

Include a restrained layer of hand-drawn detail throughout the homepage.

The style should be a combination of:

loose pencil travel-journal notes

architect/sketchbook annotations

This should feel like elegant visual commentary, not doodles.

Use these hand-drawn elements sparingly, such as:

a lightly drawn circle around a meaningful detail

a softly sketched arrow

a handwritten micro-note

a subtle traced line indicating a window, bed, or room feature

minimal travel-journal annotations on glass or over imagery

Keep these elements restrained. They should be a signature detail, not a dominant gimmick.

Do not use:

cartoon illustrations

whimsical fairytale drawings

bears, porridge, braids, cottages, or any literal Goldilocks imagery

children’s-book energy

felt textures or craft references

Homepage structure

Design the homepage with the following content priorities:

1. Hero

Oversized immersive window concept

Headline: “Beautiful hotels. Rooms that actually fit.”

Primary CTA: “Explore the List”

2. Browse by Destination

A visually rich, editorial-feeling section that lets users browse destinations.

Use the destinations:

Paris

New York

London

San Francisco

Tokyo

This should feel more like a luxury magazine or travel journal than a directory.

3. Latest Finds / Editorial Stories

Show recent or featured discoveries in a very visual, editorial format.

This section should feel like:

a luxury magazine spread

image-forward storytelling

thoughtful curation

Cards should feel elegant and spacious, with large imagery and minimal metadata.

4. Travel Planning / Work With Me

Include a secondary section introducing travel planning services.

This should feel clearly available, but secondary to the main editorial hotel-discovery purpose of the site.

The tone should be:

personal

polished

warm

consultative

This is not the main homepage focus, but it should be visible and credible.

Card and content styling

Hotel and story cards should feel like a luxury magazine, not like Booking.com or Expedia.

Use:

large imagery

spacious layouts

minimal clutter

selective metadata

understated labeling

elegant hover states

room-fit clues or subtle curation notes

Avoid:

busy icon grids

price-first design

review-star overload

generic travel marketplace UI

Content tone

The site voice should feel:

discerning

warm

intelligent

lightly conversational

trustworthy

quietly confident

It should sound like a person with taste and standards who also understands the real logistics of family travel.

Motion and interaction requirements

Use motion purposefully and elegantly.

Recommended motion language:

subtle parallax

soft curtain/light movement

gentle transitions between destinations

layered scroll reveals

image-to-image transitions

elegant hover states

restrained annotation reveals

subtle pullback into room context

Motion should never feel flashy for the sake of flash.

Mobile and responsive behavior

The mobile version should preserve the cinematic and premium feel, but simplify where necessary for performance and clarity.

On mobile:

retain the emotional effect of the window concept

simplify complex transitions if needed

prioritize speed, readability, and elegance

make destination browsing feel swipe-friendly and intuitive

Do not force desktop-style animation onto mobile if it hurts usability.

Accessibility and performance

Please build with these standards in mind:

respect prefers-reduced-motion

ensure the page still makes sense with motion disabled

lazy-load heavy imagery and media

optimize performance for mobile

keep animation smooth and lightweight

avoid unnecessary autoplay video unless it clearly improves the experience

maintain strong readability and contrast

Important “do not” constraints

Do not build this as:

a generic hotel booking site

a cute family-travel blog

a scrapbook

a kid-centric vacation site

a rustic lifestyle brand

a whimsical fairytale brand

a flat corporate travel platform

Do not include:

literal Goldilocks story references

bears

porridge

braids

fairytale illustration motifs

felt or crafty aesthetics

rainbow-like overuse of the palette

What I will provide

I will attach:

the Goldilocks List logo

Please use those assets as the basis for the final visual system and make it easy to swap or refine assets if needed.

Final build goal

Create a homepage that feels like a signature branded experience — one that immediately tells visitors:

This is where I discover beautiful hotels that truly work for a family like mine.

The final result should feel like a blend of:

editorial travel magazine

premium digital storytelling

curated destination discovery

subtle practical intelligence about room fit

The site should leave people feeling:

delighted, inspired, and eager to explore the list.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone https://github.com/jjmpcook/goldilocks-claude-website.git
cd goldilocks-claude-website
npm i
npm run dev          # http://localhost:8080
```

The stack is TanStack Start (React 19) on Vite 8, Tailwind v4, and Supabase for
auth. Copy `.env` values into place before building — `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` are inlined into the bundle at build time.

### Destination listings in Supabase

Published destinations, hotels, and verified room details are read from the existing
Supabase Hotels catalog by the homepage, destination pages, and `/book`. The
site-publishing fields and initial editorial selections live in
`supabase/migrations/20260904090000_add_site_publishing_fields.sql`.

Follow the migration-history reconciliation checklist at the top of this README before
any future database push. The older local migrations must not be rerun blindly against
the production project.

Use the Supabase Table Editor to add or revise rows in `destinations`, `hotels`, and
`rooms`. Enable `published_on_site` only after a record is ready for the public site;
use `site_sort_order` to control its position. Hotel and room records are joined by
`place_id`, and hotels are assigned to a page with `destination_slug` (or
`destination_id`). The initial migration publishes the five designed destination
pages, 1 Hotel San Francisco, and hotels with room occupancy already verified for
five or more guests. If Supabase is temporarily unreachable, the site uses the
bundled content in `src/data/site.ts` so public pages continue to render.

## Deployment

The site is server-rendered and deploys to **Cloudflare Workers**. Nitro's
`cloudflare-module` preset builds `.output/`, generating the worker config and
binding `.output/public` as static assets.

```sh
npx wrangler login   # once, per machine
npm run deploy       # vite build && wrangler deploy
```

`wrangler.jsonc` at the repo root sets the worker name (`goldilocks-list`) and
turns on observability; everything else in the deploy config is generated by the
build. The SSR runtime reads `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`, so
set those as Worker vars:

```sh
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_PUBLISHABLE_KEY
```

This project was originally generated in [Lovable](https://lovable.dev) and has
since been fully detached — plain Vite config, self-hosted assets, no editor
runtime. It builds and deploys without any Lovable service.
