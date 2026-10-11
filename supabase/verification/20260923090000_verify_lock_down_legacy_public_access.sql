-- Run after 20260923090000_lock_down_legacy_public_access.sql.
-- Any catalog mismatch raises an exception. The final role tests run inside
-- transactions and leave no verification submission behind.

do $verification$
declare
  target_table text;
  browser_role text;
  privilege_name text;
  policy_count integer;
  explicit_column_grants integer;
  bucket_is_public boolean;
begin
  -- RLS must be enabled on every table touched by the migration.
  foreach target_table in array array[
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
    if not coalesce((
      select relrowsecurity
      from pg_class
      join pg_namespace on pg_namespace.oid = pg_class.relnamespace
      where pg_namespace.nspname = 'public'
        and pg_class.relname = target_table
        and pg_class.relkind in ('r', 'p')
    ), false) then
      raise exception 'RLS is not enabled on public.%', target_table;
    end if;
  end loop;

  -- A table-level REVOKE should also clear corresponding direct column grants.
  -- Inspect pg_attribute ACLs directly so table-level grants are not miscounted.
  select count(*) into explicit_column_grants
  from pg_attribute
  join pg_class on pg_class.oid = pg_attribute.attrelid
  join pg_namespace on pg_namespace.oid = pg_class.relnamespace
  cross join lateral aclexplode(pg_attribute.attacl) as column_acl
  where pg_namespace.nspname = 'public'
    and pg_class.relname in (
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
    and pg_attribute.attnum > 0
    and not pg_attribute.attisdropped
    and (
      column_acl.grantee = 0
      or column_acl.grantee in (
        select oid from pg_roles where rolname in ('anon', 'authenticated')
      )
    );

  if explicit_column_grants <> 0 then
    raise exception 'Expected zero explicit browser-role column grants; found %',
      explicit_column_grants;
  end if;

  -- Browser roles may only read the four publication-aware directory tables.
  foreach browser_role in array array['anon', 'authenticated']
  loop
    foreach target_table in array array[
      'destinations', 'hotels', 'room_options', 'hotel_media'
    ]
    loop
      if not has_table_privilege(
        browser_role,
        format('public.%I', target_table),
        'SELECT'
      ) then
        raise exception '% is missing SELECT on public.%', browser_role, target_table;
      end if;

      foreach privilege_name in array array['INSERT', 'UPDATE', 'DELETE', 'TRUNCATE']
      loop
        if has_table_privilege(
          browser_role,
          format('public.%I', target_table),
          privilege_name
        ) then
          raise exception '% unexpectedly has % on public.%',
            browser_role, privilege_name, target_table;
        end if;
      end loop;
    end loop;

    -- Private legacy/import/research tables must expose no CRUD privilege.
    foreach target_table in array array[
      'city_to_destination',
      'rooms',
      'detected_deals',
      'seed_hotels',
      'images',
      'ingest_audit'
    ]
    loop
      foreach privilege_name in array array[
        'SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE'
      ]
      loop
        if has_table_privilege(
          browser_role,
          format('public.%I', target_table),
          privilege_name
        ) then
          raise exception '% unexpectedly has % on public.%',
            browser_role, privilege_name, target_table;
        end if;
      end loop;
    end loop;

    if not has_table_privilege(browser_role, 'public.waitlist', 'INSERT') then
      raise exception '% is missing INSERT on public.waitlist', browser_role;
    end if;

    foreach privilege_name in array array['SELECT', 'UPDATE', 'DELETE', 'TRUNCATE']
    loop
      if has_table_privilege(browser_role, 'public.waitlist', privilege_name) then
        raise exception '% unexpectedly has % on public.waitlist',
          browser_role, privilege_name;
      end if;
    end loop;
  end loop;

  -- Private tables should have no RLS policy that could be reopened by a grant.
  select count(*) into policy_count
  from pg_policies
  where schemaname = 'public'
    and tablename in (
      'city_to_destination',
      'rooms',
      'detected_deals',
      'seed_hotels',
      'images',
      'ingest_audit'
    );

  if policy_count <> 0 then
    raise exception 'Expected zero policies on private tables; found %', policy_count;
  end if;

  -- There must be exactly one correctly named SELECT policy per directory table.
  select count(*) into policy_count
  from pg_policies
  where schemaname = 'public'
    and cmd = 'SELECT'
    and 'anon' = any(roles)
    and 'authenticated' = any(roles)
    and (tablename, policyname) in (
      ('destinations', 'Published destinations are publicly readable'),
      ('hotels', 'Published hotels are publicly readable'),
      ('room_options', 'Published room options are publicly readable'),
      ('hotel_media', 'Published hotel media is publicly readable')
    );

  if policy_count <> 4 then
    raise exception 'Expected four publication-aware directory policies; found %',
      policy_count;
  end if;

  select count(*) into policy_count
  from pg_policies
  where schemaname = 'public'
    and tablename in ('destinations', 'hotels', 'room_options', 'hotel_media');

  if policy_count <> 4 then
    raise exception 'Expected exactly four total directory policies; found %', policy_count;
  end if;

  select count(*) into policy_count
  from pg_policies
  where schemaname = 'public'
    and tablename = 'waitlist'
    and policyname = 'Public may submit to waitlist'
    and cmd = 'INSERT'
    and 'anon' = any(roles)
    and 'authenticated' = any(roles);

  if policy_count <> 1 or (
    select count(*) from pg_policies
    where schemaname = 'public' and tablename = 'waitlist'
  ) <> 1 then
    raise exception 'Expected exactly one waitlist INSERT policy';
  end if;

  if has_function_privilege('anon', 'public.get_complete_schema()', 'EXECUTE')
    or has_function_privilege(
      'authenticated',
      'public.get_complete_schema()',
      'EXECUTE'
    ) then
    raise exception 'A browser role can still execute public.get_complete_schema()';
  end if;

  if not has_function_privilege(
    'service_role',
    'public.get_complete_schema()',
    'EXECUTE'
  ) then
    raise exception 'service_role cannot execute public.get_complete_schema()';
  end if;

  if not coalesce((
    select rolbypassrls from pg_roles where rolname = 'service_role'
  ), false) then
    raise exception 'service_role does not have BYPASSRLS';
  end if;

  -- The service role must retain the authorized administration path.
  foreach target_table in array array[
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
    foreach privilege_name in array array['SELECT', 'INSERT', 'UPDATE', 'DELETE']
    loop
      if not has_table_privilege(
        'service_role',
        format('public.%I', target_table),
        privilege_name
      ) then
        raise exception 'service_role is missing % on public.%',
          privilege_name, target_table;
      end if;
    end loop;
  end loop;

  select buckets.public into bucket_is_public
  from storage.buckets as buckets
  where buckets.id = 'listing-media';

  if not found then
    raise exception 'The listing-media bucket does not exist';
  end if;

  if bucket_is_public then
    raise exception 'The listing-media bucket is still public';
  end if;

  select count(*) into policy_count
  from pg_policies
  where schemaname = 'storage'
    and tablename = 'objects'
    and policyname = 'Published listing media is publicly readable'
    and cmd = 'SELECT'
    and 'anon' = any(roles)
    and 'authenticated' = any(roles);

  if policy_count <> 1 then
    raise exception 'The publication-aware listing-media policy is missing';
  end if;

  raise notice 'Catalog, grants, RLS, RPC, and storage checks passed';
end
$verification$;

-- Browser-role behavior. The snapshot counts intentionally fail closed if the
-- visible catalog differs from the audited 5 / 14 / 14 / 5 rows. Re-audit and
-- update these expectations if approved content changes before application.
begin;
set local role anon;

do $anon_behavior$
declare
  visible_count integer;
begin
  select count(*) into visible_count from public.destinations;
  if visible_count <> 5 then
    raise exception 'anon sees % destinations; expected 5', visible_count;
  end if;

  select count(*) into visible_count from public.hotels;
  if visible_count <> 14 then
    raise exception 'anon sees % hotels; expected 14', visible_count;
  end if;

  select count(*) into visible_count from public.room_options;
  if visible_count <> 14 then
    raise exception 'anon sees % room options; expected 14', visible_count;
  end if;

  select count(*) into visible_count from public.hotel_media;
  if visible_count <> 5 then
    raise exception 'anon sees % hotel-media rows; expected 5', visible_count;
  end if;

  select count(*) into visible_count
  from public.destinations
  where status is distinct from 'published';
  if visible_count <> 0 then
    raise exception 'anon can see % unpublished destinations', visible_count;
  end if;

  select count(*) into visible_count
  from public.hotels as child
  left join public.destinations as parent
    on parent.destination_id = child.destination_id
  where child.status is distinct from 'published'
    or parent.destination_id is null;
  if visible_count <> 0 then
    raise exception 'anon can see % unpublished/orphaned hotels', visible_count;
  end if;

  select count(*) into visible_count
  from public.room_options as child
  left join public.hotels as parent on parent.id = child.hotel_id
  where child.status is distinct from 'published'
    or parent.id is null;
  if visible_count <> 0 then
    raise exception 'anon can see % unpublished/orphaned room options', visible_count;
  end if;

  select count(*) into visible_count
  from public.hotel_media as child
  left join public.hotels as parent on parent.id = child.hotel_id
  left join public.room_options as room on room.id = child.room_option_id
  where child.status is distinct from 'published'
    or parent.id is null
    or (child.room_option_id is not null and room.id is null);
  if visible_count <> 0 then
    raise exception 'anon can see % unpublished/orphaned hotel-media rows',
      visible_count;
  end if;

  -- This behavioral check catches exposure caused by any permissive storage
  -- policy, including an unexpected policy that ORs with the intended one.
  select count(*) into visible_count
  from storage.objects
  where bucket_id = 'listing-media';
  if visible_count <> 25 then
    raise exception 'anon sees % listing-media objects; expected 25', visible_count;
  end if;

  select count(*) into visible_count
  from storage.objects as object
  where object.bucket_id = 'listing-media'
    and not (
      exists (
        select 1 from public.destinations
        where destinations.status = 'published'
          and object.name in (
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
        join public.destinations
          on destinations.destination_id = hotels.destination_id
        left join public.room_options
          on room_options.id = hotel_media.room_option_id
        where hotel_media.storage_path = object.name
          and hotel_media.status = 'published'
          and hotels.status = 'published'
          and destinations.status = 'published'
          and (
            hotel_media.room_option_id is null
            or room_options.status = 'published'
          )
      )
    );
  if visible_count <> 0 then
    raise exception 'anon can see % unreferenced/unpublished listing-media objects',
      visible_count;
  end if;
end
$anon_behavior$;

insert into public.waitlist (email, source)
values ('goldilocks-security-check@example.invalid', 'migration-verification');

rollback;

-- Repeat the storage behavior check for authenticated. A second permissive
-- policy scoped only to authenticated would otherwise escape the anon test.
begin;
set local role authenticated;

do $authenticated_storage$
declare
  visible_count integer;
begin
  select count(*) into visible_count
  from storage.objects
  where bucket_id = 'listing-media';
  if visible_count <> 25 then
    raise exception 'authenticated sees % listing-media objects; expected 25',
      visible_count;
  end if;

  select count(*) into visible_count
  from storage.objects as object
  where object.bucket_id = 'listing-media'
    and not (
      exists (
        select 1 from public.destinations
        where destinations.status = 'published'
          and object.name in (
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
        join public.destinations
          on destinations.destination_id = hotels.destination_id
        left join public.room_options
          on room_options.id = hotel_media.room_option_id
        where hotel_media.storage_path = object.name
          and hotel_media.status = 'published'
          and hotels.status = 'published'
          and destinations.status = 'published'
          and (
            hotel_media.room_option_id is null
            or room_options.status = 'published'
          )
      )
    );
  if visible_count <> 0 then
    raise exception
      'authenticated can see % unreferenced/unpublished listing-media objects',
      visible_count;
  end if;
end
$authenticated_storage$;

insert into public.waitlist (email, source)
values (
  'goldilocks-security-auth-check@example.invalid',
  'migration-verification-authenticated'
);

rollback;

-- Authorized editing smoke test. INSERT/UPDATE/DELETE all execute, then the
-- surrounding transaction rolls back as a second safeguard.
begin;
set local role service_role;

do $service_behavior$
declare
  test_id public.waitlist.id%type;
begin
  insert into public.waitlist (email, source)
  values (
    'goldilocks-security-service-check+20260923090000@example.invalid',
    'migration-verification-service'
  )
  returning id into test_id;

  update public.waitlist
  set source = 'migration-verification-service-updated'
  where id = test_id;
  if not found then
    raise exception 'service_role waitlist UPDATE did not affect the test row';
  end if;

  delete from public.waitlist where id = test_id;
  if not found then
    raise exception 'service_role waitlist DELETE did not affect the test row';
  end if;
end
$service_behavior$;

rollback;
