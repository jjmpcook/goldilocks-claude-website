-- Room size, stored in square feet. The site shows it as "870 sq ft / 81 m²".
-- For setups made of several rooms (connecting rooms, apartments), this is the
-- total for the whole setup.
alter table public.room_options
  add column if not exists size_sq_ft integer
  check (size_sq_ft is null or size_sq_ft > 0);

comment on column public.room_options.size_sq_ft is
  'Total size of the room or setup in square feet; shown with the square-metre equivalent.';
