-- Private hotel-booking inquiries submitted through the Goldilocks List site.
-- Public visitors can call one tightly-scoped function but cannot read either table.

create table if not exists public.hotel_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 160),
  email text not null check (char_length(email) <= 254),
  phone text check (phone is null or char_length(phone) <= 50),
  preferred_contact text not null default 'email'
    check (preferred_contact in ('email', 'phone', 'text')),
  check_in date,
  check_out date,
  dates_flexible boolean not null default false,
  adults smallint not null check (adults between 1 and 20),
  children smallint not null default 0 check (children between 0 and 20),
  children_ages text check (children_ages is null or char_length(children_ages) <= 160),
  rooms smallint not null default 1 check (rooms between 1 and 10),
  minimum_beds smallint check (minimum_beds is null or minimum_beds between 1 and 20),
  bed_configuration text not null check (char_length(bed_configuration) between 2 and 500),
  connecting_preference text not null default 'unsure'
    check (connecting_preference in ('required', 'preferred', 'not_needed', 'unsure')),
  nightly_budget text check (nightly_budget is null or char_length(nightly_budget) <= 120),
  notes text check (notes is null or char_length(notes) <= 2000),
  open_to_suggestions boolean not null default false,
  source_path text check (source_path is null or char_length(source_path) <= 500),
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'contacted', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (check_out is null or check_in is null or check_out > check_in)
);

create table if not exists public.hotel_inquiry_hotels (
  id bigint generated always as identity primary key,
  inquiry_id uuid not null references public.hotel_inquiries(id) on delete cascade,
  hotel_id uuid references public.hotels(id) on delete set null,
  hotel_name text not null check (char_length(hotel_name) between 1 and 160),
  hotel_url text check (hotel_url is null or char_length(hotel_url) <= 500),
  position smallint not null check (position between 1 and 20),
  created_at timestamptz not null default now(),
  unique (inquiry_id, position)
);

create index if not exists hotel_inquiries_status_created_idx
  on public.hotel_inquiries (status, created_at desc);
create index if not exists hotel_inquiry_hotels_inquiry_idx
  on public.hotel_inquiry_hotels (inquiry_id, position);

drop trigger if exists hotel_inquiries_set_updated_at on public.hotel_inquiries;
create trigger hotel_inquiries_set_updated_at
before update on public.hotel_inquiries
for each row execute function public.set_updated_at();

alter table public.hotel_inquiries enable row level security;
alter table public.hotel_inquiry_hotels enable row level security;

revoke all on table public.hotel_inquiries from anon, authenticated;
revoke all on table public.hotel_inquiry_hotels from anon, authenticated;

create or replace function public.submit_hotel_inquiry(payload jsonb)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  inquiry_uuid uuid;
  hotel_choice jsonb;
  hotel_uuid uuid;
  hotel_position smallint := 0;
  submitted_name text := btrim(coalesce(payload->>'full_name', ''));
  submitted_email text := lower(btrim(coalesce(payload->>'email', '')));
  submitted_check_in date;
  submitted_check_out date;
  submitted_open_to_suggestions boolean := coalesce((payload->>'open_to_suggestions')::boolean, false);
begin
  if char_length(submitted_name) not between 2 and 160 then
    raise exception 'A valid name is required.';
  end if;
  if char_length(submitted_email) > 254
    or submitted_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'A valid email address is required.';
  end if;
  if coalesce(jsonb_typeof(payload->'hotels'), 'array') <> 'array' then
    raise exception 'Hotels must be an array.';
  end if;
  if jsonb_array_length(coalesce(payload->'hotels', '[]'::jsonb)) > 10 then
    raise exception 'No more than ten hotels may be included.';
  end if;

  submitted_check_in := nullif(payload->>'check_in', '')::date;
  submitted_check_out := nullif(payload->>'check_out', '')::date;
  if submitted_check_in is not null and submitted_check_out is not null
    and submitted_check_out <= submitted_check_in then
    raise exception 'Check-out must be after check-in.';
  end if;

  insert into public.hotel_inquiries (
    full_name, email, phone, preferred_contact, check_in, check_out,
    dates_flexible, adults, children, children_ages, rooms, minimum_beds,
    bed_configuration, connecting_preference, nightly_budget, notes,
    open_to_suggestions, source_path
  ) values (
    submitted_name,
    submitted_email,
    nullif(btrim(payload->>'phone'), ''),
    coalesce(nullif(payload->>'preferred_contact', ''), 'email'),
    submitted_check_in,
    submitted_check_out,
    coalesce((payload->>'dates_flexible')::boolean, false),
    (payload->>'adults')::smallint,
    coalesce((payload->>'children')::smallint, 0),
    nullif(btrim(payload->>'children_ages'), ''),
    coalesce((payload->>'rooms')::smallint, 1),
    nullif(payload->>'minimum_beds', '')::smallint,
    btrim(coalesce(payload->>'bed_configuration', '')),
    coalesce(nullif(payload->>'connecting_preference', ''), 'unsure'),
    nullif(btrim(payload->>'nightly_budget'), ''),
    nullif(btrim(payload->>'notes'), ''),
    submitted_open_to_suggestions,
    nullif(btrim(payload->>'source_path'), '')
  ) returning id into inquiry_uuid;

  for hotel_choice in
    select value from jsonb_array_elements(coalesce(payload->'hotels', '[]'::jsonb))
  loop
    hotel_position := hotel_position + 1;
    if nullif(hotel_choice->>'hotel_id', '') is not null then
      hotel_uuid := (hotel_choice->>'hotel_id')::uuid;
      insert into public.hotel_inquiry_hotels (
        inquiry_id, hotel_id, hotel_name, hotel_url, position
      )
      select inquiry_uuid, hotel.id, hotel.name, hotel.booking_url, hotel_position
      from public.hotels as hotel
      where hotel.id = hotel_uuid and hotel.status = 'published';

      if not found then
        raise exception 'A selected hotel is unavailable.';
      end if;
    else
      if char_length(btrim(coalesce(hotel_choice->>'hotel_name', ''))) not between 1 and 160 then
        raise exception 'Every additional hotel needs a name.';
      end if;
      insert into public.hotel_inquiry_hotels (
        inquiry_id, hotel_id, hotel_name, hotel_url, position
      ) values (
        inquiry_uuid,
        null,
        btrim(hotel_choice->>'hotel_name'),
        nullif(btrim(hotel_choice->>'hotel_url'), ''),
        hotel_position
      );
    end if;
  end loop;

  if hotel_position = 0 and not submitted_open_to_suggestions then
    raise exception 'Choose a hotel or ask for recommendations.';
  end if;

  return inquiry_uuid;
end;
$$;

revoke all on function public.submit_hotel_inquiry(jsonb) from public;
grant execute on function public.submit_hotel_inquiry(jsonb) to anon, authenticated;

comment on table public.hotel_inquiries is
  'Private hotel-booking requests submitted through goldilockslist.com.';
comment on function public.submit_hotel_inquiry(jsonb) is
  'Validates and stores one inquiry with one or more hotel choices; no public reads are allowed.';
