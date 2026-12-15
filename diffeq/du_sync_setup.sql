-- Run once in your own Supabase project's SQL Editor. Enable Email auth in Auth settings.
-- Use the public publishable/anon key in the trainer; never use a service-role key.
create table if not exists public.du_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id text not null,
  payload jsonb not null,
  primary key (user_id, device_id)
);
alter table public.du_progress enable row level security;
revoke all on public.du_progress from anon;
grant select, insert, update on public.du_progress to authenticated;
create policy "read own progress" on public.du_progress for select to authenticated using (auth.uid() = user_id);
create policy "insert own progress" on public.du_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "update own progress" on public.du_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
