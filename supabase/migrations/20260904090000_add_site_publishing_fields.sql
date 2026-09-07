-- Connect the existing Hotels catalog to the public Goldilocks List site.
-- These site-specific fields leave the imported catalog intact and make
-- publishing an explicit editorial decision in Supabase's Table Editor.

alter table public.destinations
  add column if not exists published_on_site boolean not null default false,
  add column if not exists site_sort_order integer not null default 0;

alter table public.hotels
  add column if not exists published_on_site boolean not null default false,
  add column if not exists site_sort_order integer not null default 0;

alter table public.rooms
  add column if not exists published_on_site boolean not null default false,
  add column if not exists site_sort_order integer not null default 0;

create index if not exists destinations_site_published_idx
  on public.destinations (published_on_site, site_sort_order);

create index if not exists hotels_site_published_idx
  on public.hotels (published_on_site, destination_slug, site_sort_order);

create index if not exists rooms_site_published_idx
  on public.rooms (published_on_site, place_id, site_sort_order);

-- Preserve the five editorial destinations already designed for the site.
update public.destinations
set
  published_on_site = true,
  site_sort_order = case slug
    when 'paris' then 10
    when 'new-york' then 20
    when 'london' then 30
    when 'san-francisco' then 40
    when 'tokyo' then 50
    else site_sort_order
  end
where slug in ('paris', 'new-york', 'london', 'san-francisco', 'tokyo');

-- Publish room records whose recorded occupancy already verifies the core
-- family-of-five promise. Additional records can be enabled individually.
update public.rooms
set published_on_site = true
where max_occupancy >= 5;

-- Publish the hotels attached to those verified rooms.
update public.hotels as hotel
set published_on_site = true
where exists (
  select 1
  from public.rooms as room
  where room.place_id = hotel.place_id
    and room.published_on_site
);

-- 1 Hotel San Francisco is the homepage room-layout reference selected by the
-- editor. Its room copy remains in the site's bundled editorial fallback until
-- a matching room row is added to Supabase.
update public.hotels
set
  published_on_site = true,
  site_sort_order = 10
where lower(trim(property_name)) = '1 hotel san francisco';

-- Stable alphabetical ordering for the initially published catalog.
with ranked as (
  select
    id,
    row_number() over (
      partition by coalesce(destination_slug, city)
      order by property_name, id
    ) * 10 as sort_order
  from public.hotels
  where published_on_site
    and lower(trim(property_name)) <> '1 hotel san francisco'
)
update public.hotels as hotel
set site_sort_order = ranked.sort_order
from ranked
where hotel.id = ranked.id;
