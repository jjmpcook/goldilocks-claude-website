grant insert on table public.email_opt_outs to anon, authenticated;

create policy "Visitors can submit email opt-outs"
on public.email_opt_outs
for insert
to anon, authenticated
with check (email = lower(trim(email)));
