-- Wave 2: ten new regional destinations, added as hidden drafts.
-- Safe to run more than once: an existing slug is left as it is.
-- Artwork paths point at where the destination images will be uploaded
-- (listing-media bucket). Publish a destination only once its artwork and
-- at least three hotels are in.

insert into public.destinations
  (name, slug, country, description, artwork_path, home_artwork_path, icon_artwork_path, poster_artwork_path, status, published_on_site, sort_order, site_sort_order)
values
  ('Kyoto & Beyond Tokyo', 'kyoto-beyond-tokyo', 'Japan',
   'Ryokans, mountain onsen towns, Kyoto and the ski fields of Hokkaido: Japan past the capital, for families of five and more.',
   'destinations/kyoto-beyond-tokyo/city.jpg', 'destinations/kyoto-beyond-tokyo/home.png', 'destinations/kyoto-beyond-tokyo/icon.png', 'destinations/kyoto-beyond-tokyo/poster.jpg',
   'draft', false, 60, 60),
  ('The Italian Countryside', 'italian-countryside', 'Italy',
   'Tuscan estates, Dolomite family resorts and the beaches of Sardinia, Puglia and Sicily.',
   'destinations/italian-countryside/city.jpg', 'destinations/italian-countryside/home.png', 'destinations/italian-countryside/icon.png', 'destinations/italian-countryside/poster.jpg',
   'draft', false, 70, 70),
  ('English & Scottish Countryside', 'english-scottish-countryside', 'United Kingdom',
   'Country houses and coastal hideaways from Cornwall to the Cairngorms.',
   'destinations/english-scottish-countryside/city.jpg', 'destinations/english-scottish-countryside/home.png', 'destinations/english-scottish-countryside/icon.png', 'destinations/english-scottish-countryside/poster.jpg',
   'draft', false, 80, 80),
  ('Spain', 'spain', 'Spain',
   'Barcelona townhouses-turned-hotels, the Costa del Sol and the Balearic Islands.',
   'destinations/spain/city.jpg', 'destinations/spain/home.png', 'destinations/spain/icon.png', 'destinations/spain/poster.jpg',
   'draft', false, 90, 90),
  ('Greece', 'greece', 'Greece',
   'The Athens Riviera, Crete, Halkidiki and the Ionian islands, with villas and suites that sleep the whole family.',
   'destinations/greece/city.jpg', 'destinations/greece/home.png', 'destinations/greece/icon.png', 'destinations/greece/poster.jpg',
   'draft', false, 100, 100),
  ('California', 'california', 'United States',
   'Coastal California beyond San Francisco: Laguna Beach, Newport, Carmel Valley and Mendocino.',
   'destinations/california/city.jpg', 'destinations/california/home.png', 'destinations/california/icon.png', 'destinations/california/poster.jpg',
   'draft', false, 110, 110),
  ('The Caribbean', 'caribbean', 'Caribbean',
   'Island resorts with villas and family suites, from St Barths to Grand Cayman.',
   'destinations/caribbean/city.jpg', 'destinations/caribbean/home.png', 'destinations/caribbean/icon.png', 'destinations/caribbean/poster.jpg',
   'draft', false, 120, 120),
  ('Mountain West & Ranches', 'mountain-west-ranches', 'United States',
   'Guest ranches and desert retreats across Wyoming, Montana, Colorado, Utah, Arizona and Oregon.',
   'destinations/mountain-west-ranches/city.jpg', 'destinations/mountain-west-ranches/home.png', 'destinations/mountain-west-ranches/icon.png', 'destinations/mountain-west-ranches/poster.jpg',
   'draft', false, 130, 130),
  ('Hawaii', 'hawaii', 'United States',
   'Oahu, the Big Island and Kauai, with suites and villas for families of five and more.',
   'destinations/hawaii/city.jpg', 'destinations/hawaii/home.png', 'destinations/hawaii/icon.png', 'destinations/hawaii/poster.jpg',
   'draft', false, 140, 140),
  ('Mexico', 'mexico', 'Mexico',
   'The Riviera Maya and Mexico''s Pacific coast, where family suites come with the beach attached.',
   'destinations/mexico/city.jpg', 'destinations/mexico/home.png', 'destinations/mexico/icon.png', 'destinations/mexico/poster.jpg',
   'draft', false, 150, 150)
on conflict (slug) do nothing;
