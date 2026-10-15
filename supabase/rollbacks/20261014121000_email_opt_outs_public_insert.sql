drop policy if exists "Visitors can submit email opt-outs" on public.email_opt_outs;
revoke insert on table public.email_opt_outs from anon, authenticated;
