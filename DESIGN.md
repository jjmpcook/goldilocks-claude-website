# Goldilocks List — design system

Upscale hotels, verified for big families. Goldilocks List is a directory for well-traveled families of five, six and more who want full-service hotels that actually work for them. The brand should feel **elevated but fun**: polished like a good travel magazine, with a wink.

## Voice

- Confident and warm, never stuffy. We've done the research; we tell you what matters. Only say we've stayed somewhere when we actually have.
- Specific beats superlative: "two connecting rooms sleep seven" beats "spacious family suites."
- The Goldilocks idea (not too big, not too small, just right) is the brand's playful thread. Use it lightly.

## Typography

Four families, each with one job. Arastin brings the fun, Fraunces the warmth, Garamond the polish and Montserrat the order. Fraunces, EB Garamond and Montserrat are built into Canva and free on Google Fonts, so they work the same in social content and on the website.

| Role | Font | Token | Rules |
| --- | --- | --- | --- |
| Logo and accent | Arastin | `wordmark` | The logo, plus at most one short accent word or phrase per graphic ("Venice," "Just Right"). **Title case only, never all caps**: the swash capitals collide. |
| Title, headings | Fraunces | `title`, `heading`, `heading-sm` | Soft, warm serif. Keep to Regular or Medium weight and its plain styles, not the extra-soft or "wonky" variants, so it never competes with Arastin. |
| Subheads, quotes | EB Garamond Italic | `subhead`, `quote` | The soft second voice under a Fraunces heading. |
| Body | EB Garamond | `body`, `body-sm` | All reading text. |
| Section labels, captions | Montserrat | `section-label`, `caption` | UPPERCASE with wide tracking, kept small (12–13px). |

**Pairing pattern**, top to bottom: Montserrat label → Fraunces heading → Garamond Italic subhead → Garamond body. On social graphics, an Arastin accent can sit above or replace the heading, with a Garamond Italic line beneath it.

Avoid:

- More than one Arastin moment per graphic or screen.
- Arastin and Fraunces in the same line.
- Montserrat for headings.

### Making Arastin graphics

Arastin is licensed for desktop use (bought from MyFonts), which covers static images, including ones used on the website, social media and in emails. It does not allow sharing or uploading the font file, so:

1. Never upload Arastin to Canva.
2. Set Arastin words on your computer (Keynote, Pages, Photoshop or similar), export a transparent PNG, and place the PNG in Canva.
3. Build a reusable library of title PNGs: "Goldilocks List," "Just Right," "The Check-In," city names.
4. On the website, use the logo and Arastin accents as PNG images. Live Arastin text on the site needs a separate MyFonts webfont license.
5. A scalable logo file (SVG or EPS) is for internal use only under the desktop license. Use a high-resolution PNG on the website unless MyFonts confirms otherwise.

### Font sources and licensing

- **Arastin** (by Graptail, desktop license from MyFonts): the `.otf` is in `fonts/`. Images only, as above.
- **Fraunces**: built into Canva; Google Fonts for the website. Free.
- **EB Garamond**: built into Canva (Canva's "Garamond"); Google Fonts for the website. Free.
- **Montserrat**: built into Canva; Google Fonts for the website. Free.

## Color

The Goldilocks List palette: **charcoal** `#1F1F1F`, **espresso** `#332B1F`, **cream** `#F6F3EE`, **gold** `#D69B19`, **poppy orange** `#F53D00`, **blush** `#F4DAE6`. Cream and charcoal do the elevated work. Gold, orange and blush bring the fun.

| Brand color | Token | Use |
| --- | --- | --- |
| Cream | `surface` (light) | Page background |
| Charcoal | `ink` (light), `surface` (dark) | Text; dark-mode background |
| Espresso | `espresso`, `surface-raised` (dark) | Warm dark blocks and footers; dark-mode cards |
| Gold | `gold` | The signature color: fills, rules, accents, gold on dark |
| Poppy orange | `orange` | The one loud accent per view: big fills, a hero word |
| Blush | `blush` | Soft panels, image placeholders, highlights |

Contrast rules (a few shades were derived to make these work):

- **Gold on cream is only 2.2:1.** Never use it for text on light backgrounds. Use `gold-deep` (`#8A6210`) for gold text such as eyebrows, links and the verified mark.
- **White on poppy orange is 3.8:1.** That's fine for big fills and text 24px and up, but not for small text. Badges and buttons use `orange-deep` (`#C43100`) with `on-orange` text.
- Charcoal and espresso text pass easily on cream, white and blush.
- In dark mode, the background is charcoal, cards are espresso and blush deepens to `#4A3340`.

## Shape and spacing

Cards use `radius-md`, badges and buttons `radius-pill`. Card padding is `space-6`, grids gap at `space-8`, and sections breathe at `space-12`. Hairlines (`line`) instead of heavy shadows keep it editorial.

## Iconography and imagery

The uploaded wordmark (the Goldilocks Travel version, under Assets) sets the logo style: **"Goldilocks" in Arastin, poppy orange, with a blush offset shadow**, and the second word in a tall serif in gold with a pale offset. Use the logo file itself, never a retyped version. Arastin accents in social graphics can borrow the same treatment: poppy orange or gold, with a blush or orange offset shadow. Orange at wordmark size passes the 3:1 large-text minimum on cream. There's no icon set yet. Photography should do the heavy lifting: real rooms, real pools, kids in frame.

## Using it in code

- All values live in `src/styles/tokens.css` (generated from `src/styles/tokens.json`). Import it once at the app root.
- Colors are CSS variables named like the tokens: `var(--surface)`, `var(--ink)`, `var(--gold-deep)`, `var(--orange-deep)`, `var(--on-orange)` and so on. Dark mode: set `data-theme="dark"` on `<html>`.
- Type classes: `.gl-title`, `.gl-heading`, `.gl-heading-sm` (Fraunces), `.gl-subhead`, `.gl-body`, `.gl-body-sm`, `.gl-quote` (EB Garamond), `.gl-section-label`, `.gl-caption` (Montserrat). Font stacks: `var(--font-display)`, `var(--font-serif)`, `var(--font-sans)`.
- **Never load the Arastin font file on the website.** The logo and any Arastin accent words are PNG images in `public/`, with alt text.
- Spacing `var(--space-1)` … `var(--space-12)`; radii `var(--radius-sm|md|lg|pill)`.
- Never hard-code a hex value or font name in a component; use the variables.

### Hotel card pattern

Card on `--surface-raised`, 1px `--line` border, `--radius-md`, `--space-6` padding. Top to bottom: photo; `.gl-caption` location in `--ink-muted`; hotel name in `.gl-heading-sm`; one-line `.gl-subhead`; `.gl-body-sm` description; a hairline, then a `.gl-caption` row with "Verified details" in `--gold-deep` and the date the details were last checked. Never label a card "Verified stay" or imply a personal visit unless one happened. At most one badge: a pill in `--orange-deep` with `--on-orange` text, `.gl-caption` styling.
