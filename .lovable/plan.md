# Goldilocks List — Homepage

An editorial, cinematic homepage built around one signature idea: an oversized hotel window that carries you through five cities, then pulls back to reveal the room actually fits a family of five.

## Brand foundation

**Palette** (used with deliberate hierarchy, never evenly):
- Warm Ivory `#f6f3ee` — the dominant background; photography is the other foundation
- Dark Chocolate `#332b1f` / Charcoal `#2f292a` — headings, dark editorial bands, primary text
- Steel Blue `#2a4450` — secondary authority, verdict panels
- Goldenrod `#d69b19` — dividers, eyebrow labels, "just right" emphasis
- Blush `#f4dae6` — occasional soft panel only
- Bright Orange `#f83e02` — hairline accents, "watch out" marks, directional strokes only

**Type**: Instrument Serif for headlines (high-contrast editorial), Work Sans for body and UI. Loaded via a `<link>` in the root route.

**Logo**: your uploaded wordmark is the brand anchor, served from the CDN and rendered through a single swappable `<Logo />` component so it can be refined later with one change. Its orange-and-goldenrod script sets the accent logic — the palette's Bright Orange and Goldenrod are the logo's colours, which is exactly why they stay reserved for emphasis rather than large fields. Against ivory the mark sits at full colour; on dark chocolate bands it appears as an ivory-tinted variant. A square, padded copy of the mark also becomes the site favicon.

## Homepage sections

**1. Hero — The Window to the World**
Full-viewport hotel interior with an oversized window. Headline "Beautiful hotels. Rooms that actually fit." set in the ivory interior light, single CTA "Explore the List". Soft light/curtain drift on load; no autoplay video.

**2. The Window Sequence (scroll-driven)**
As you scroll, the view beyond the glass cross-fades through Paris, New York, London, San Francisco, Tokyo — atmospheric neighbourhood and city-light imagery rather than postcard landmarks. Destination name and a one-line note fade in with each. Interior frame stays fixed; only the world moves. Gentle parallax between glass, frame, and view.

**3. The Pullback (key reveal)**
The camera eases back from the window and we're standing in the room. Three restrained hand-drawn annotations trace in: a light circle around the sofa bed, a soft arrow to the fifth sleeping space, a handwritten micro-note. Closing line: "Beautiful. Well located. And everyone fits." Annotations are inline SVG with stroke-draw animation — pencil-and-architect, never doodle.

**4. Browse by Destination**
Five editorial panels (Paris, New York, London, San Francisco, Tokyo) — tall imagery, serif city name, hotel count in small caps, goldenrod hairline. Asymmetric magazine grid on desktop; swipeable snap carousel on mobile. Hover lifts the image and reveals a curation note.

**5. Latest Finds**
Three to four image-forward story cards, generous whitespace, minimal metadata (city, a single room-fit clue). One card runs full-bleed as a featured spread against a dark chocolate band.

**6. Travel Planning / Work With Me**
Blush-panel section, split layout, warm consultative copy and a quiet text CTA. Present and credible, clearly secondary.

**7. Footer**
Minimal — wordmark, destinations, a single newsletter line, goldenrod rule.

## Imagery

AI-generated for the hero interior, the room pullback, and the five window views, art-directed to one consistent palette and light quality. Destination panel photography uses licensed-free atmospheric city images. All swappable.

## Motion and accessibility

- Motion for React; scroll progress drives the window sequence and pullback
- `prefers-reduced-motion` disables all transitions — the page renders as a static editorial layout that reads perfectly top to bottom
- Mobile keeps the window concept but simplifies to discrete fades rather than continuous scroll-scrub
- All below-fold imagery lazy-loaded; hero image preloaded and sized responsively

## Routes

- `/` — the homepage above
- `/destinations/$city` — stub city page (hero, heading, "coming soon" editorial note)
- `/stories/$slug` — stub story page, same treatment
- `/plan` — travel planning stub

Stubs exist so nothing dead-ends; each gets its own title, description and og tags.

## Technical notes

- Tokens defined in `src/styles.css` as oklch semantic variables (`--ivory`, `--chocolate`, `--steel`, `--goldenrod`, `--blush`, `--ember`); no hardcoded colour utilities in components
- Section components under `src/components/home/`, hand-drawn SVGs under `src/components/annotations/`
- Content (destinations, stories) lives in a typed `src/data/` module so it's easy to edit
- No backend — this is a static editorial build
