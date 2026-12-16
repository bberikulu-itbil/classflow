-- 104: Brain Rain games of a teacher (Тапсырмалар › Интерактивтер › Brain Rain). NOT APPLIED YET: paste into Supabase > SQL editor and run once (safe to run twice).
-- Until it runs, games stay in the teacher's browser (localStorage.cf_brainrain_<user id>). Rows are private to the owner, like cf_jeopardy (006).
create table if not exists cf_brainrain (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  owner_id uuid not null references profiles(id) on delete restrict,
  title text not null check (length(title) between 1 and 120),
  -- [{ "name", "kind", "sec", "rules", "qs": [{ "q", "img", "link", "a", "aImg", "opts"?, "ok"?, "num"? }] }], same shape the app uses; pictures are cf-media URLs
  data jsonb not null check (jsonb_typeof(data) = 'array' and jsonb_array_length(data) between 1 and 12 and pg_column_size(data) < 200000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists cf_brainrain_owner_idx on cf_brainrain (owner_id, updated_at desc);

drop trigger if exists cf_brainrain_touch on cf_brainrain;
create trigger cf_brainrain_touch before update on cf_brainrain for each row execute function cf_touch();

alter table cf_brainrain enable row level security;
drop policy if exists brainrain_read on cf_brainrain;
drop policy if exists brainrain_ins on cf_brainrain;
drop policy if exists brainrain_upd on cf_brainrain;
drop policy if exists brainrain_del on cf_brainrain;
create policy brainrain_read on cf_brainrain for select using (owner_id = (select auth.uid()) and is_staff());
create policy brainrain_ins on cf_brainrain for insert with check (owner_id = (select auth.uid()) and is_staff() and school_id = my_school());
create policy brainrain_upd on cf_brainrain for update using (owner_id = (select auth.uid()) and is_staff())
  with check (owner_id = (select auth.uid()) and school_id = my_school());
create policy brainrain_del on cf_brainrain for delete using (owner_id = (select auth.uid()) and is_staff());

revoke all on cf_brainrain from public, anon;
grant select, insert, update, delete on cf_brainrain to authenticated;
