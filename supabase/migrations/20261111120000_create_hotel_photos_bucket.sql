-- Public, cacheable copy of published listing photos.
--
-- The private "listing-media" bucket and its policy are NOT changed. Originals
-- (including drafts) stay there. scripts/sync-hotel-photos.mjs copies resized
-- versions of published media into this bucket, and the website links only to
-- these public URLs so browsers and the CDN can cache them.
--
-- Run this once in the Supabase SQL Editor. It is safe to run again.
-- No storage policies are needed: a public bucket serves reads by URL, and the
-- sync script writes with the service role key. Without a select policy the
-- bucket's contents cannot be listed by visitors.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'hotel-photos',
  'hotel-photos',
  true,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;
