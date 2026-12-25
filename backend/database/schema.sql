-- =============================================================================
-- LifeOS — Initial PostgreSQL Database Schema (Supabase)
-- =============================================================================
-- Execute this file in the Supabase Dashboard -> SQL Editor.
-- All tables use UUID primary keys, strict foreign keys to auth.users,
-- secure defaults/constraints, and Row Level Security (RLS) policies scoped
-- strictly to the authenticated user (auth.uid()).
--
-- No fake user accounts or sample personal data are inserted.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Utility: Auto-update updated_at timestamps
-- -----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. profiles
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text check (full_name is null or char_length(full_name) <= 120),
  avatar_url text check (avatar_url is null or char_length(avatar_url) <= 2048),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can delete their own profile"
  on public.profiles
  for delete
  to authenticated
  using (auth.uid() = id);

-- -----------------------------------------------------------------------------
-- 2. tasks
-- -----------------------------------------------------------------------------
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) > 0 and char_length(title) <= 255),
  description text check (description is null or char_length(description) <= 4000),
  priority text not null default 'medium'
    check (priority in ('low', 'medium', 'high')),
  status text not null default 'pending'
    check (status in ('pending', 'in_progress', 'completed')),
  due_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_tasks_user_id on public.tasks (user_id);
create index if not exists idx_tasks_user_due_date on public.tasks (user_id, due_date);
create index if not exists idx_tasks_user_status on public.tasks (user_id, status);

drop trigger if exists set_tasks_updated_at on public.tasks;
create trigger set_tasks_updated_at
  before update on public.tasks
  for each row
  execute function public.handle_updated_at();

alter table public.tasks enable row level security;

create policy "Users can view their own tasks"
  on public.tasks
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
  on public.tasks
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own tasks"
  on public.tasks
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own tasks"
  on public.tasks
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 3. habits
-- -----------------------------------------------------------------------------
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) > 0 and char_length(name) <= 255),
  description text check (description is null or char_length(description) <= 2000),
  frequency text not null default 'daily'
    check (frequency in ('daily', 'weekdays', 'weekly', 'custom')),
  created_at timestamptz not null default now()
);

create index if not exists idx_habits_user_id on public.habits (user_id);

alter table public.habits enable row level security;

create policy "Users can view their own habits"
  on public.habits
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own habits"
  on public.habits
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own habits"
  on public.habits
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own habits"
  on public.habits
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 4. goals
-- -----------------------------------------------------------------------------
create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) > 0 and char_length(title) <= 255),
  description text check (description is null or char_length(description) <= 4000),
  target_date date,
  status text not null default 'active'
    check (status in ('active', 'completed', 'paused', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_goals_user_id on public.goals (user_id);
create index if not exists idx_goals_user_target_date on public.goals (user_id, target_date);

alter table public.goals enable row level security;

create policy "Users can view their own goals"
  on public.goals
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own goals"
  on public.goals
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own goals"
  on public.goals
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own goals"
  on public.goals
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 5. journal_entries
-- -----------------------------------------------------------------------------
create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) > 0 and char_length(title) <= 255),
  content text not null check (char_length(content) <= 20000),
  entry_date date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_journal_entries_user_id
  on public.journal_entries (user_id);
create index if not exists idx_journal_entries_user_entry_date
  on public.journal_entries (user_id, entry_date desc);

drop trigger if exists set_journal_entries_updated_at on public.journal_entries;
create trigger set_journal_entries_updated_at
  before update on public.journal_entries
  for each row
  execute function public.handle_updated_at();

alter table public.journal_entries enable row level security;

create policy "Users can view their own journal entries"
  on public.journal_entries
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own journal entries"
  on public.journal_entries
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own journal entries"
  on public.journal_entries
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own journal entries"
  on public.journal_entries
  for delete
  to authenticated
  using (auth.uid() = user_id);
