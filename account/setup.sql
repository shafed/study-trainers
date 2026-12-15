-- Run once in your Supabase project's SQL Editor. Enable Email authentication.
create table if not exists public.trainer_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.trainer_progress enable row level security;
revoke all on public.trainer_progress from anon;
grant select, insert, update on public.trainer_progress to authenticated;
drop policy if exists "read own trainer progress" on public.trainer_progress;
drop policy if exists "insert own trainer progress" on public.trainer_progress;
drop policy if exists "update own trainer progress" on public.trainer_progress;
create policy "read own trainer progress" on public.trainer_progress for select to authenticated using (auth.uid() = user_id);
create policy "insert own trainer progress" on public.trainer_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "update own trainer progress" on public.trainer_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
