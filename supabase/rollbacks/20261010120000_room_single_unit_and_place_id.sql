-- Rollback for 20261010120000_room_single_unit_and_place_id.sql
-- Rooms already saved as 'single_unit' are set back to 'unknown' first,
-- otherwise the original constraint could not be restored.

update public.room_options set connecting_status = 'unknown' where connecting_status = 'single_unit';

alter table public.room_options drop constraint if exists room_options_connecting_status_check;
alter table public.room_options
  add constraint room_options_connecting_status_check
  check (connecting_status in ('not_connecting', 'connecting', 'adjoining', 'unknown'));

drop index if exists public.hotels_place_id_idx;
