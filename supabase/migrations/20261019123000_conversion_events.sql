-- First-party, privacy-minimal conversion events. Run this migration manually.
-- No names, email addresses, IP addresses or browser fingerprints are stored.

create table if not exists public.conversion_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null check (event_name in (
    'portal_page_viewed',
    'planning_intake_clicked',
    'portal_register_clicked',
    'portal_signin_clicked',
    'newsletter_signup_viewed'
  )),
  source_path text not null check (char_length(source_path) between 1 and 500),
  hotel_slug text check (hotel_slug is null or char_length(hotel_slug) <= 160),
  destination_slug text check (destination_slug is null or char_length(destination_slug) <= 160),
  created_at timestamptz not null default now()
);

create index if not exists conversion_events_name_created_idx
  on public.conversion_events (event_name, created_at desc);

alter table public.conversion_events enable row level security;
revoke all on table public.conversion_events from public, anon, authenticated;
grant all on table public.conversion_events to service_role;

comment on table public.conversion_events is
  'Privacy-minimal website conversion events written by the server only.';
