-- Goldilocks List editorial content model.
-- Public API clients can read only fully-published records. All editing is left
-- to trusted Supabase Dashboard roles; no public write policies are created.

-- The connected project already has larger destination/hotel catalog tables.
-- Reuse their UUID keys and add editorial publishing columns in place so those
-- records remain intact and default to draft.
create table if not exists public.destinations (
  destination_id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  image text,
  description text,
  country text,
  hotel_count integer,
  featured text
);

alter table public.destinations
  add column if not exists window_note text not null default 'Family rooms, carefully checked',
  add column if not exists artwork_path text,
  add column if not exists home_artwork_path text,
  add column if not exists icon_artwork_path text,
  add column if not exists poster_artwork_path text,
  add column if not exists theme_class text not null default 'bg-cream',
  add column if not exists home_theme_class text not null default 'bg-cream',
  add column if not exists status text not null default 'draft',
  add column if not exists sort_order integer not null default 0,
  add column if not exists last_verified_at timestamptz,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

create unique index if not exists destinations_slug_editorial_key
  on public.destinations (slug);

create table if not exists public.hotels (
  id uuid primary key default gen_random_uuid(),
  place_id text,
  property_name text not null,
  city text,
  country text,
  destination_id uuid,
  destination_slug text,
  neighborhood text,
  room_notes text,
  website text,
  featured boolean
);

alter table public.hotels
  add column if not exists slug text,
  add column if not exists name text,
  add column if not exists description text,
  add column if not exists booking_url text,
  add column if not exists status text not null default 'draft',
  add column if not exists sort_order integer not null default 0,
  add column if not exists last_verified_at timestamptz,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

update public.hotels
set
  name = coalesce(name, property_name),
  description = coalesce(description, room_notes),
  booking_url = coalesce(booking_url, website),
  slug = coalesce(slug, 'legacy-' || id::text),
  neighborhood = coalesce(neighborhood, city, ''),
  featured = coalesce(featured, false);

alter table public.hotels
  alter column name set not null,
  alter column slug set not null,
  alter column neighborhood set not null,
  alter column featured set default false,
  alter column featured set not null;

do $$
begin
  alter table public.destinations
    add constraint destinations_editorial_status_check
    check (status in ('draft', 'published')) not valid;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.hotels
    add constraint hotels_editorial_status_check
    check (status in ('draft', 'published')) not valid;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.hotels
    add constraint hotels_destination_editorial_fkey
    foreign key (destination_id) references public.destinations(destination_id)
    on delete cascade not valid;
exception when duplicate_object then null;
end $$;

create unique index if not exists hotels_destination_slug_editorial_key
  on public.hotels (destination_id, slug);

create table if not exists public.room_options (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid not null references public.hotels(id) on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  room_type text not null,
  max_occupancy integer not null check (max_occupancy > 0),
  beds text not null,
  bathrooms numeric(3, 1) check (bathrooms is null or bathrooms > 0),
  connecting_status text not null default 'unknown'
    check (connecting_status in ('not_connecting', 'connecting', 'adjoining', 'unknown')),
  fifth_bed_details text not null,
  description text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0 check (sort_order >= 0),
  last_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (hotel_id, slug)
);

create table if not exists public.hotel_media (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid not null references public.hotels(id) on delete cascade,
  room_option_id uuid references public.room_options(id) on delete cascade,
  media_kind text not null check (media_kind in ('hotel_photo', 'room_photo', 'floor_plan')),
  storage_path text not null unique,
  alt_text text not null,
  caption text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0 check (sort_order >= 0),
  last_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists destinations_published_order_idx
  on public.destinations (status, sort_order, name);
create index if not exists hotels_published_destination_order_idx
  on public.hotels (status, destination_id, sort_order, name);
create index if not exists room_options_published_hotel_order_idx
  on public.room_options (status, hotel_id, sort_order);
create index if not exists hotel_media_published_hotel_order_idx
  on public.hotel_media (status, hotel_id, sort_order);
create index if not exists hotel_media_room_option_idx on public.hotel_media (room_option_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.sync_hotel_legacy_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.name = coalesce(new.name, new.property_name);
    new.property_name = coalesce(new.property_name, new.name);
    new.booking_url = coalesce(new.booking_url, new.website);
    new.website = coalesce(new.website, new.booking_url);
  else
    if new.name is distinct from old.name then
      new.property_name = new.name;
    elsif new.property_name is distinct from old.property_name then
      new.name = new.property_name;
    end if;
    if new.booking_url is distinct from old.booking_url then
      new.website = new.booking_url;
    elsif new.website is distinct from old.website then
      new.booking_url = new.website;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists destinations_set_updated_at on public.destinations;
create trigger destinations_set_updated_at
before update on public.destinations
for each row execute function public.set_updated_at();
drop trigger if exists hotels_set_updated_at on public.hotels;
create trigger hotels_set_updated_at
before update on public.hotels
for each row execute function public.set_updated_at();
drop trigger if exists hotels_sync_legacy_columns on public.hotels;
create trigger hotels_sync_legacy_columns
before insert or update on public.hotels
for each row execute function public.sync_hotel_legacy_columns();
drop trigger if exists room_options_set_updated_at on public.room_options;
create trigger room_options_set_updated_at
before update on public.room_options
for each row execute function public.set_updated_at();
drop trigger if exists hotel_media_set_updated_at on public.hotel_media;
create trigger hotel_media_set_updated_at
before update on public.hotel_media
for each row execute function public.set_updated_at();

alter table public.destinations enable row level security;
alter table public.hotels enable row level security;
alter table public.room_options enable row level security;
alter table public.hotel_media enable row level security;

-- Remove earlier API policies from these editorial tables. Dashboard/service
-- roles continue to bypass RLS; anon and authenticated receive read-only rules.
do $$
declare existing_policy record;
begin
  for existing_policy in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('destinations', 'hotels', 'room_options', 'hotel_media')
  loop
    execute format(
      'drop policy %I on %I.%I',
      existing_policy.policyname,
      existing_policy.schemaname,
      existing_policy.tablename
    );
  end loop;
end $$;

create policy "Published destinations are publicly readable"
on public.destinations for select to anon, authenticated
using (status = 'published');

create policy "Published hotels are publicly readable"
on public.hotels for select to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1 from public.destinations
    where destinations.destination_id = hotels.destination_id
      and destinations.status = 'published'
  )
);

create policy "Published room options are publicly readable"
on public.room_options for select to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1
    from public.hotels
    join public.destinations on destinations.destination_id = hotels.destination_id
    where hotels.id = room_options.hotel_id
      and hotels.status = 'published'
      and destinations.status = 'published'
  )
);

create policy "Published hotel media is publicly readable"
on public.hotel_media for select to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1
    from public.hotels
    join public.destinations on destinations.destination_id = hotels.destination_id
    where hotels.id = hotel_media.hotel_id
      and hotels.status = 'published'
      and destinations.status = 'published'
  )
  and (
    room_option_id is null
    or exists (
      select 1 from public.room_options
      where room_options.id = hotel_media.room_option_id
        and room_options.hotel_id = hotel_media.hotel_id
        and room_options.status = 'published'
    )
  )
);

revoke insert, update, delete on public.destinations from anon, authenticated;
revoke insert, update, delete on public.hotels from anon, authenticated;
revoke insert, update, delete on public.room_options from anon, authenticated;
revoke insert, update, delete on public.hotel_media from anon, authenticated;
grant select on public.destinations to anon, authenticated;
grant select on public.hotels to anon, authenticated;
grant select on public.room_options to anon, authenticated;
grant select on public.hotel_media to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'listing-media',
  'listing-media',
  false,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Published listing media is publicly readable" on storage.objects;
create policy "Published listing media is publicly readable"
on storage.objects for select to anon, authenticated
using (
  bucket_id = 'listing-media'
  and (
    exists (
      select 1 from public.destinations
      where destinations.status = 'published'
        and storage.objects.name in (
          destinations.artwork_path,
          destinations.home_artwork_path,
          destinations.icon_artwork_path,
          destinations.poster_artwork_path
        )
    )
    or exists (
      select 1
      from public.hotel_media
      join public.hotels on hotels.id = hotel_media.hotel_id
      join public.destinations on destinations.destination_id = hotels.destination_id
      left join public.room_options on room_options.id = hotel_media.room_option_id
      where hotel_media.storage_path = storage.objects.name
        and hotel_media.status = 'published'
        and hotels.status = 'published'
        and destinations.status = 'published'
        and (hotel_media.room_option_id is null or room_options.status = 'published')
    )
  )
);

-- Existing destination copy and artwork references. Hotel counts are deliberately
-- absent: the application derives them from the published hotel rows.
insert into public.destinations (
  destination_id, name, country, slug, description, window_note,
  artwork_path, home_artwork_path, icon_artwork_path, poster_artwork_path,
  theme_class, home_theme_class, status, sort_order
)
values
  ('99b32bae-0856-4721-a630-efe5e4a8cfe1', 'Paris', 'France', 'paris',
   'Where the family rooms live behind the quietest courtyards.', 'Zinc roofs, first light',
   'destinations/paris/city.jpg', 'destinations/paris/home.jpg',
   'destinations/paris/icon.jpg', 'destinations/paris/poster.jpg',
   'bg-mint', 'bg-mint', 'published', 10),
  ('6357c64d-b790-4bfe-9bc7-22f601db4794', 'New York', 'United States', 'new-york',
   'Two bathrooms is the whole game here. A few places manage it.', 'Water towers, late gold',
   'destinations/new-york/city.jpg', 'destinations/new-york/home.png',
   'destinations/new-york/icon.png', 'destinations/new-york/poster.jpg',
   'bg-mustard', 'bg-blush', 'published', 20),
  ('833224b4-04c2-4db9-9078-b76040e9f166', 'London', 'United Kingdom', 'london',
   'Georgian proportions, and the rare fifth bed that is not a cot.', 'Stucco terraces, soft mist',
   'destinations/london/city.jpg', 'destinations/london/home.png',
   'destinations/london/icon.png', 'destinations/london/poster.jpg',
   'bg-sky-pastel', 'bg-mustard', 'published', 30),
  ('718b49e0-ccdb-49e1-bddf-780c194b49b9', 'San Francisco', 'United States', 'san-francisco',
   'Hill-top suites with real living rooms, if you know where to look.', 'Bay windows, fog rolling',
   'destinations/san-francisco/city.jpg', 'destinations/san-francisco/home.png',
   'destinations/san-francisco/icon.jpg', 'destinations/san-francisco/poster.jpg',
   'bg-blush', 'bg-cream', 'published', 40),
  ('03397155-2473-40d1-9183-1f6f7b2cd49c', 'Tokyo', 'Japan', 'tokyo',
   'Small by design — which makes the ones that fit five extraordinary.', 'Backstreets, blue hour',
   'destinations/tokyo/city.jpg', 'destinations/tokyo/home.png',
   'destinations/tokyo/icon.jpg', 'destinations/tokyo/poster.jpg',
   'bg-cream', 'bg-mint', 'published', 50)
on conflict (slug) do update set
  name = excluded.name,
  country = excluded.country,
  description = excluded.description,
  window_note = excluded.window_note,
  artwork_path = excluded.artwork_path,
  home_artwork_path = excluded.home_artwork_path,
  icon_artwork_path = excluded.icon_artwork_path,
  poster_artwork_path = excluded.poster_artwork_path,
  theme_class = excluded.theme_class,
  home_theme_class = excluded.home_theme_class,
  status = excluded.status,
  sort_order = excluded.sort_order;

insert into public.hotels (
  id, destination_id, slug, name, neighborhood, description, booking_url,
  featured, status, sort_order
)
values
  ('20000000-0000-4000-8000-000000000001', '99b32bae-0856-4721-a630-efe5e4a8cfe1', 'hotel-du-jardin-clos', 'Hôtel du Jardin Clos', '7th — Rue Cler', null, null, false, 'published', 10),
  ('20000000-0000-4000-8000-000000000002', '99b32bae-0856-4721-a630-efe5e4a8cfe1', 'maison-marais', 'Maison Marais', '3rd — Marais', null, null, false, 'published', 20),
  ('20000000-0000-4000-8000-000000000003', '99b32bae-0856-4721-a630-efe5e4a8cfe1', 'le-cinq-cour', 'Le Cinq Cour', '6th — Saint-Germain', null, null, false, 'published', 30),
  ('20000000-0000-4000-8000-000000000004', '6357c64d-b790-4bfe-9bc7-22f601db4794', 'the-water-tower-house', 'The Water Tower House', 'Tribeca', null, null, false, 'published', 10),
  ('20000000-0000-4000-8000-000000000005', '6357c64d-b790-4bfe-9bc7-22f601db4794', 'park-and-ninth', 'Park & Ninth', 'Upper West Side', null, null, false, 'published', 20),
  ('20000000-0000-4000-8000-000000000006', '6357c64d-b790-4bfe-9bc7-22f601db4794', 'the-bowery-rooms', 'The Bowery Rooms', 'NoHo', null, null, false, 'published', 30),
  ('20000000-0000-4000-8000-000000000007', '833224b4-04c2-4db9-9078-b76040e9f166', 'the-marylebone-terrace', 'The Marylebone Terrace', 'Marylebone', null, null, false, 'published', 10),
  ('20000000-0000-4000-8000-000000000008', '833224b4-04c2-4db9-9078-b76040e9f166', 'bloomsbury-georgian', 'Bloomsbury Georgian', 'Bloomsbury', null, null, false, 'published', 20),
  ('20000000-0000-4000-8000-000000000009', '833224b4-04c2-4db9-9078-b76040e9f166', 'south-ken-garden', 'South Ken Garden', 'South Kensington', null, null, false, 'published', 30),
  ('494c8df1-b33e-4898-8901-801aa1a9aef5', '718b49e0-ccdb-49e1-bddf-780c194b49b9', '1-hotel-san-francisco', '1 Hotel San Francisco', 'Embarcadero', 'The reference layout shown on the Goldilocks List homepage.', null, true, 'published', 10),
  ('20000000-0000-4000-8000-000000000011', '718b49e0-ccdb-49e1-bddf-780c194b49b9', 'nob-hill-residences', 'Nob Hill Residences', 'Nob Hill', null, null, false, 'published', 20),
  ('20000000-0000-4000-8000-000000000012', '718b49e0-ccdb-49e1-bddf-780c194b49b9', 'presidio-lodge', 'Presidio Lodge', 'Presidio', null, null, false, 'published', 30),
  ('20000000-0000-4000-8000-000000000013', '03397155-2473-40d1-9183-1f6f7b2cd49c', 'shibuya-maisonette', 'Shibuya Maisonette', 'Shibuya', null, null, false, 'published', 10),
  ('20000000-0000-4000-8000-000000000014', '03397155-2473-40d1-9183-1f6f7b2cd49c', 'nihonbashi-family-stay', 'Nihonbashi Family Stay', 'Nihonbashi', null, null, false, 'published', 20)
on conflict (id) do update set
  destination_id = excluded.destination_id,
  slug = excluded.slug,
  name = excluded.name,
  neighborhood = excluded.neighborhood,
  description = excluded.description,
  booking_url = excluded.booking_url,
  featured = excluded.featured,
  status = excluded.status,
  sort_order = excluded.sort_order;

insert into public.room_options (
  id, hotel_id, slug, room_type, max_occupancy, beds, bathrooms,
  connecting_status, fifth_bed_details, status, sort_order
)
values
  ('30000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 'family-suite-two-rooms', 'Family suite, two rooms', 5, 'Two-room family suite', 1, 'not_connecting', 'Sleeps five without a rollaway', 'published', 10),
  ('30000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', 'two-connecting-doubles', 'Two connecting doubles', 5, '2 double beds + fifth sleeping place', 2, 'connecting', 'Connecting doors on floors 2–5', 'published', 10),
  ('30000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000003', 'junior-suite-daybed', 'Junior suite + daybed', 5, 'Primary beds + daybed', 1, 'not_connecting', 'Daybed in the window alcove', 'published', 10),
  ('30000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000004', 'two-bedroom-suite', 'Two-bedroom suite', 5, 'Two bedrooms + fifth sleeping place', 2, 'not_connecting', 'Two full bathrooms', 'published', 10),
  ('30000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000005', 'one-bedroom-residence', 'One-bedroom residence', 5, 'Primary beds + fifth sleeping place', 1, 'not_connecting', 'Kitchenette, laundry on floor', 'published', 10),
  ('30000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000006', 'two-connecting-queens', 'Two connecting queens', 5, '2 queen beds + fifth sleeping place', 2, 'connecting', 'True connecting rooms', 'published', 10),
  ('30000000-0000-4000-8000-000000000007', '20000000-0000-4000-8000-000000000007', 'connecting-family-rooms', 'Connecting family rooms', 5, 'Two connected rooms', 2, 'connecting', 'One door, two rooms, two baths', 'published', 10),
  ('30000000-0000-4000-8000-000000000008', '20000000-0000-4000-8000-000000000008', 'family-room-for-five', 'Family room for five', 5, 'Beds for five', 1, 'not_connecting', 'Fifth bed is a real bed', 'published', 10),
  ('30000000-0000-4000-8000-000000000009', '20000000-0000-4000-8000-000000000009', 'two-bedroom-apartment', 'Two-bedroom apartment', 5, 'Two bedrooms + fifth sleeping place', 1, 'not_connecting', 'Museums on foot', 'published', 10),
  ('30000000-0000-4000-8000-000000000010', '494c8df1-b33e-4898-8901-801aa1a9aef5', 'connecting-king-two-queens', 'Connecting king + two queens', 6, '1 king + 2 queen beds', 2, 'connecting', 'Floor plan verified for a family of 5+', 'published', 10),
  ('30000000-0000-4000-8000-000000000011', '20000000-0000-4000-8000-000000000011', 'one-bedroom-suite-sofa-bed', 'One-bedroom suite + sofa bed', 5, 'Primary beds + sofa bed', 1, 'not_connecting', 'Separate living room', 'published', 10),
  ('30000000-0000-4000-8000-000000000012', '20000000-0000-4000-8000-000000000012', 'two-adjoining-rooms', 'Two adjoining rooms', 5, 'Two adjoining rooms', 2, 'adjoining', 'Adjoining rooms, park side', 'published', 10),
  ('30000000-0000-4000-8000-000000000013', '20000000-0000-4000-8000-000000000013', 'maisonette-suite', 'Maisonette suite', 5, 'Beds for five', 1, 'not_connecting', 'Rare five-person occupancy', 'published', 10),
  ('30000000-0000-4000-8000-000000000014', '20000000-0000-4000-8000-000000000014', 'family-room-for-five', 'Family room for five', 5, '1 king + 2 bunk beds', 1, 'not_connecting', 'Two bunks plus a king', 'published', 10);

insert into public.hotel_media (
  id, hotel_id, room_option_id, media_kind, storage_path, alt_text, caption,
  status, sort_order
)
values
  ('40000000-0000-4000-8000-000000000001', '494c8df1-b33e-4898-8901-801aa1a9aef5', null, 'hotel_photo', 'hotels/1-hotel-san-francisco/hotel/hero-room.jpg', 'A room at 1 Hotel San Francisco overlooking the bay', 'The waterfront rooms', 'published', 10),
  ('40000000-0000-4000-8000-000000000002', '494c8df1-b33e-4898-8901-801aa1a9aef5', '30000000-0000-4000-8000-000000000010', 'room_photo', 'hotels/1-hotel-san-francisco/rooms/two-queens.jpg', 'Hotel room with two queen beds and a bay view window', 'Two queens — the kids’ side', 'published', 20),
  ('40000000-0000-4000-8000-000000000003', '494c8df1-b33e-4898-8901-801aa1a9aef5', '30000000-0000-4000-8000-000000000010', 'room_photo', 'hotels/1-hotel-san-francisco/rooms/king.jpg', 'Hotel room with a king bed and a window sofa', 'King — the parents’ side', 'published', 30),
  ('40000000-0000-4000-8000-000000000004', '494c8df1-b33e-4898-8901-801aa1a9aef5', '30000000-0000-4000-8000-000000000010', 'room_photo', 'hotels/1-hotel-san-francisco/rooms/pullback.jpg', 'A wide view of the connecting-room layout', 'The connected rooms together', 'published', 40),
  ('40000000-0000-4000-8000-000000000005', '494c8df1-b33e-4898-8901-801aa1a9aef5', '30000000-0000-4000-8000-000000000010', 'floor_plan', 'hotels/1-hotel-san-francisco/floor-plans/waterfront.png', 'Floor plan of connecting waterfront rooms with a king room and a two-queen room', 'Connecting king + two queens', 'published', 50);
