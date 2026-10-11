-- EMERGENCY, SECURITY-REGRESSIVE ROLLBACK ONLY.
--
-- This restores the live legacy access observed before
-- 20260923090000_lock_down_legacy_public_access.sql. It intentionally reopens
-- room, deal, city-map, seed, waitlist-management, and schema-RPC exposure.
-- Prefer the targeted recovery sections documented below instead of running
-- this whole file.
--
-- Deliberate safety exception: images and ingest_audit remain private because
-- the application does not use them and reopening them cannot restore a public
-- user flow. Published directory policies and listing-media also remain intact.

begin;

-- Legacy lookup/research reads.
grant select on table public.city_to_destination to anon, authenticated;
drop policy if exists "Enable read access for all users"
on public.city_to_destination;
create policy "Enable read access for all users"
on public.city_to_destination for select to public
using (true);

grant select on table public.rooms to anon, authenticated;
drop policy if exists "Enable read access for all users" on public.rooms;
create policy "Enable read access for all users"
on public.rooms for select to public
using (true);

drop policy if exists "Public read access for rooms" on public.rooms;
create policy "Public read access for rooms"
on public.rooms for select to public
using (true);

grant select on table public.detected_deals to anon, authenticated;
drop policy if exists "Enable read access for all users" on public.detected_deals;
create policy "Enable read access for all users"
on public.detected_deals for select to public
using (true);

-- Legacy browser-side seed writes.
grant insert, update on table public.seed_hotels to anon, authenticated;
drop policy if exists "allow anon update" on public.seed_hotels;
create policy "allow anon update"
on public.seed_hotels for update to public
using (true);

drop policy if exists "allow anon upsert" on public.seed_hotels;
create policy "allow anon upsert"
on public.seed_hotels for insert to public
with check (true);

-- Replace the secure INSERT-only waitlist policy with the prior policy set.
drop policy if exists "Public may submit to waitlist" on public.waitlist;
grant select, insert, update, delete on table public.waitlist to anon, authenticated;

drop policy if exists "Allow delete for authenticated users" on public.waitlist;
create policy "Allow delete for authenticated users"
on public.waitlist for delete to public
using (auth.role() = 'authenticated'::text);

drop policy if exists "Allow insert for all users" on public.waitlist;
create policy "Allow insert for all users"
on public.waitlist for insert to public
with check (true);

drop policy if exists "Allow read for authenticated users" on public.waitlist;
create policy "Allow read for authenticated users"
on public.waitlist for select to public
using (auth.role() = 'authenticated'::text);

drop policy if exists "Allow update for authenticated users" on public.waitlist;
create policy "Allow update for authenticated users"
on public.waitlist for update to public
using (auth.role() = 'authenticated'::text);

-- Restore the PostgreSQL default-style function exposure observed pre-migration.
grant execute on function public.get_complete_schema() to public;

commit;

-- Preferred targeted recovery (run only the relevant statements manually):
--
-- If public directory reads fail, restore SELECT grants and recreate only the
-- four publication-aware policies from the forward migration. Do not expose
-- legacy tables.
--
-- If waitlist submission fails, restore only:
--   grant insert on table public.waitlist to anon, authenticated;
--   create policy "Public may submit to waitlist"
--     on public.waitlist for insert to anon, authenticated with check (true);
--
-- The forward migration deletes no data, so no data restoration is required.
