-- Goldilocks List: support private suites/villas and match hotels by Google place_id.
--
-- 1. room_options.connecting_status gains 'single_unit' for a multi-bedroom suite,
--    villa, apartment or house booked as one unit (no connecting door needed).
-- 2. hotels.place_id gets an index so the importer can find a legacy row by place_id
--    and update it instead of creating a duplicate.
--
-- Safe to run more than once. Changes no existing data.

do $$
declare c record;
begin
  -- Drop whichever CHECK constraint currently limits connecting_status
  -- (Postgres named the original inline check automatically).
  for c in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace nsp on nsp.oid = rel.relnamespace
    where nsp.nspname = 'public'
      and rel.relname = 'room_options'
      and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%connecting_status%'
  loop
    execute format('alter table public.room_options drop constraint %I', c.conname);
  end loop;
end $$;

alter table public.room_options
  add constraint room_options_connecting_status_check
  check (connecting_status in ('not_connecting', 'connecting', 'adjoining', 'single_unit', 'unknown'));

create index if not exists hotels_place_id_idx on public.hotels (place_id);
