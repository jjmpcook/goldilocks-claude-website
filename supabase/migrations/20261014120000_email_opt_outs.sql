create table if not exists public.email_opt_outs (
  email text primary key,
  source text not null default 'website-unsubscribe',
  requested_at timestamptz not null default now(),
  constraint email_opt_outs_email_normalized check (email = lower(trim(email)))
);

comment on table public.email_opt_outs is
  'Suppression list for addresses that opted out of Goldilocks List marketing email.';

alter table public.email_opt_outs enable row level security;

-- There are intentionally no public policies. Opt-outs are written only by the
-- server-side service-role client, and the table cannot be read from the browser.
