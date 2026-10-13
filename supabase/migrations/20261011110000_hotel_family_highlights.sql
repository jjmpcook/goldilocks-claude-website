-- Short family-friendly feature highlights shown in their own section on the hotel page
-- (kids' programmes, cots and baby kit, babysitting, kids' menus, activities).
alter table public.hotels
  add column if not exists family_highlights text[] not null default '{}';
