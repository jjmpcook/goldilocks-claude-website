-- Restrict the public API to published directory content and waitlist submission.
--
-- Intended permission matrix:
--   anon/authenticated
--     * SELECT published rows from destinations, hotels, room_options, hotel_media
--     * INSERT into waitlist
--     * no access to legacy, import, audit, or private research tables
--     * no execution of get_complete_schema()
--   service_role / database owner
--     * full table administration and schema inspection
--
-- This migration changes grants, RLS policies, and the listing-media bucket only.
-- It does not alter or delete application data.

begin;

-- Start from an explicit policy set. The service role and database owner remain
-- the authorized editing paths; a generic authenticated account is not an editor.
do $migration$
declare
  existing_policy record;
  affected_table text;
begin
  foreach affected_table in array array[
    'destinations',
    'hotels',
    'room_options',
    'hotel_media',
    'city_to_destination',
    'rooms',
    'detected_deals',
    'seed_hotels',
    'images',
    'ingest_audit',
    'waitlist'
  ]
  loop
    execute format('alter table public.%I enable row level security', affected_table);
  end loop;

  for existing_policy in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in (
        'destinations',
        'hotels',
        'room_options',
        'hotel_media',
        'city_to_destination',
        'rooms',
        'detected_deals',
        'seed_hotels',
        'images',
        'ingest_audit',
        'waitlist'
      )
  loop
    execute format(
      'drop policy %I on %I.%I',
      existing_policy.policyname,
      existing_policy.schemaname,
      existing_policy.tablename
    );
  end loop;
end
$migration$;

-- Published directory content: public read-only access with published parents.
revoke all privileges on table public.destinations from public, anon, authenticated;
revoke all privileges on table public.hotels from public, anon, authenticated;
revoke all privileges on table public.room_options from public, anon, authenticated;
revoke all privileges on table public.hotel_media from public, anon, authenticated;

grant select on table public.destinations to anon, authenticated;
grant select on table public.hotels to anon, authenticated;
grant select on table public.room_options to anon, authenticated;
grant select on table public.hotel_media to anon, authenticated;

grant all privileges on table public.destinations to service_role;
grant all privileges on table public.hotels to service_role;
grant all privileges on table public.room_options to service_role;
grant all privileges on table public.hotel_media to service_role;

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

-- Legacy/import/private research tables: no browser-role privileges or policies.
revoke all privileges on table public.city_to_destination from public, anon, authenticated;
revoke all privileges on table public.rooms from public, anon, authenticated;
revoke all privileges on table public.detected_deals from public, anon, authenticated;
revoke all privileges on table public.seed_hotels from public, anon, authenticated;
revoke all privileges on table public.images from public, anon, authenticated;
revoke all privileges on table public.ingest_audit from public, anon, authenticated;

grant all privileges on table public.city_to_destination to service_role;
grant all privileges on table public.rooms to service_role;
grant all privileges on table public.detected_deals to service_role;
grant all privileges on table public.seed_hotels to service_role;
grant all privileges on table public.images to service_role;
grant all privileges on table public.ingest_audit to service_role;

-- Waitlist: anyone may submit, but only the service role/database owner may read
-- or manage submissions.
revoke all privileges on table public.waitlist from public, anon, authenticated;
grant insert on table public.waitlist to anon, authenticated;
grant all privileges on table public.waitlist to service_role;

create policy "Public may submit to waitlist"
on public.waitlist for insert to anon, authenticated
with check (true);

-- The introspection RPC exposes table, policy, and function definitions.
revoke execute on function public.get_complete_schema() from public, anon, authenticated;
grant execute on function public.get_complete_schema() to service_role;

-- Keep the bucket private and expose only objects attached to published records.
update storage.buckets
set public = false
where id = 'listing-media';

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

commit;
