-- Additive only. Unknown legacy layouts stay null; never infer from room names.
begin;
alter table public.room_options
  add column if not exists enclosed_bedrooms integer check (enclosed_bedrooms between 0 and 50),
  add column if not exists additional_sleeping_spaces integer check (additional_sleeping_spaces between 0 and 50),
  add column if not exists connection_guarantee text not null default 'unknown'
    check (connection_guarantee in ('unknown', 'guaranteed', 'request_only')),
  add column if not exists sleeping_arrangement text;

comment on column public.room_options.enclosed_bedrooms is
  'Verified enclosed sleeping bedrooms across this exact bookable setup; null = unverified. Never inferred from name.';
comment on column public.room_options.additional_sleeping_spaces is
  'Verified additional physically separate spaces with a sleeping place (e.g. living-room sofa bed); excludes enclosed bedrooms. Null = unverified.';
comment on column public.room_options.connection_guarantee is
  'Booking guarantee independent of physical connecting_status. Only guaranteed internally connected setups qualify for the separate-bedroom filter.';

-- The user-confirmed Science Family Suite layout. Preserve all occupancy/bedding data.
update public.room_options r set
  enclosed_bedrooms = 2,
  additional_sleeping_spaces = 0,
  sleeping_arrangement = 'Separate adult and children''s bedrooms within one suite.'
from public.hotels h
where h.id = r.hotel_id and h.slug = 'the-ampersand-hotel'
  and r.slug = 'science-family-suite'
  and r.connecting_status in ('not_connecting', 'single_unit');

-- Existing researched description explicitly says to request this pairing.
update public.room_options r set connection_guarantee = 'request_only'
from public.hotels h
where h.id = r.hotel_id and h.slug = 'the-ampersand-hotel'
  and r.slug = 'suite-connecting-deluxe-room' and r.connecting_status = 'connecting'
  and r.connection_guarantee = 'unknown';
commit;
