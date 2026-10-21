-- Three more regional destinations (Austria, Morocco, Bali), added as hidden drafts.
-- Safe to run more than once: an existing slug is left as it is.
-- Publish a destination only once its artwork and at least three hotels are in.

insert into public.destinations
  (name, slug, country, description, artwork_path, home_artwork_path, icon_artwork_path, poster_artwork_path, status, published_on_site, sort_order, site_sort_order)
values
  ('Austria', 'austria', 'Austria',
   'Family farm resorts and Alpine hotels in the mountains around Salzburg, with suites that sleep the whole family.',
   'destinations/austria/city.jpg', 'destinations/austria/home.png', 'destinations/austria/icon.png', 'destinations/austria/poster.jpg',
   'draft', false, 160, 160),
  ('Morocco', 'morocco', 'Morocco',
   'Marrakech riads and a Mediterranean beach retreat, with multi-bedroom suites and villas for families of five and more.',
   'destinations/morocco/city.jpg', 'destinations/morocco/home.png', 'destinations/morocco/icon.png', 'destinations/morocco/poster.jpg',
   'draft', false, 170, 170),
  ('Bali', 'bali', 'Indonesia',
   'Jungle villas in Ubud and clifftop villas in Jimbaran, with room for the whole family.',
   'destinations/bali/city.jpg', 'destinations/bali/home.png', 'destinations/bali/icon.png', 'destinations/bali/poster.jpg',
   'draft', false, 180, 180)
on conflict (slug) do nothing;
