# Guides & Itineraries

Guides use version-controlled Markdown and YAML front matter, following the Journal's editorial workflow. Guide pages are rendered on the server. Supabase remains the source for published hotel and room records. This section requires no schema changes.

## Authoring and publishing

- Copy the London guide and use a kebab-case Markdown filename. The filename becomes the URL under `/guides/`.
- Keep `status: draft` while editing. Open the guide in the Vite development server to review it. Drafts are development-only and excluded from the production index, detail endpoint and sitemap.
- Edit `title`, optional `seoTitle`, and `description` for the page heading, search title and search description. The Markdown body is the plain-text, answer-first introduction. Use front matter for the audience, summary, daily plans, highlights, FAQs, links and author. Quote dates in YYYY-MM-DD format.
- Use `itineraries`, `where-to-stay`, `practical-travel`, or `room-and-bedding` for `category`. Include the destination when applicable. Use whole days for `duration` and consistent labels for `travelers` so the index can group guides.
- Use optional `sections` entries (`title` and Markdown `body`) for substantial advice, contextual links and comparison tables. Keep the Markdown after the front matter as the short plain-text introduction. Optional top-level `sources` entries (`label`, HTTPS `url`) provide further reading. The existing itinerary fields remain supported.
- Reference existing hotels by destination and hotel slug. To feature individual rooms, add a `rooms` list of room slugs under the hotel. The guide only displays matching published room options with a recorded verification date. Review those records for the intended party and verify current booking conditions separately.
- Before changing the status to `published`, approve the author information and fill in `publishedAt` and `reviewedAt`. Publishing requires five to ten highlights and at least one FAQ. An itinerary must have one day entry per day of trip duration. Keep visit timing and route logistics tied to primary sources.
- After publication, verify the article URL, canonical and sitemap entry. Keep the slug stable after publication.

## London pilot editorial review

- Review the order of the four days for different arrival days and ages. Add a rainy-day or low-energy alternative where it would help.
- Confirm opening days, entry and family-ticket requirements, Westminster tour age guidance and security, and step-free routes and return options with the venues and TfL.
- Select specific published room slugs only after reviewing current bedding, permitted occupancy, children's age rules and exact sleeping configurations. Confirm any connection guarantees separately from enclosed bedrooms within a suite or apartment.
- Check the recommendation and FAQ wording, approve the byline and record the actual publication and review dates.
