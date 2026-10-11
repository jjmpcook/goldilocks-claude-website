-- Price level shown on the site as $–$$$$$.
-- Based on the hotel's standard room rate per night, in USD:
--   1 = under $400, 2 = $400–700, 3 = $700–1,200, 4 = $1,200–2,000, 5 = over $2,000
alter table public.hotels
  add column if not exists price_level smallint
  check (price_level between 1 and 5);

comment on column public.hotels.price_level is
  '1–5, shown as $–$$$$$. Standard room per night in USD: 1 <400, 2 400–700, 3 700–1,200, 4 1,200–2,000, 5 2,000+.';
