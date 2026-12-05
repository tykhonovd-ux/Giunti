-- Журнал сварки: настройка базы Supabase.
-- Вставьте весь этот текст в Supabase → SQL Editor → New query и нажмите Run.
-- ВАЖНО: в последней строке раздела 1 замените адрес на свою почту.

-- 1. Список участников: только эти адреса видят и пишут журнал
create table if not exists public.members (
  email text primary key,
  added_at timestamptz not null default now()
);
insert into public.members (email) values ('ВАША_ПОЧТА@gmail.com') on conflict do nothing;

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- 2. Записи журнала (одна строка = одна запись: ROE, муфта, шкаф…)
create table if not exists public.jobs (
  id text primary key,
  doc jsonb not null,
  user_id uuid default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.members enable row level security;
alter table public.jobs enable row level security;

drop policy if exists "members read members" on public.members;
create policy "members read members" on public.members for select to authenticated using (public.is_member());

drop policy if exists "members read jobs" on public.jobs;
drop policy if exists "members add jobs" on public.jobs;
drop policy if exists "members edit jobs" on public.jobs;
drop policy if exists "members delete jobs" on public.jobs;
create policy "members read jobs"   on public.jobs for select to authenticated using (public.is_member());
create policy "members add jobs"    on public.jobs for insert to authenticated with check (public.is_member());
create policy "members edit jobs"   on public.jobs for update to authenticated using (public.is_member()) with check (public.is_member());
create policy "members delete jobs" on public.jobs for delete to authenticated using (public.is_member());

grant select, insert, update, delete on public.jobs to authenticated;
grant select on public.members to authenticated;
grant execute on function public.is_member() to authenticated;

-- 3. Живое обновление: запись с одного телефона сразу видна на другом
do $$ begin
  alter publication supabase_realtime add table public.jobs;
exception when duplicate_object then null; end $$;

-- 4. Фото: папка photos (ссылки на фото открываются без входа, чтобы их видели PDF и шеф)
insert into storage.buckets (id, name, public) values ('photos', 'photos', true)
on conflict (id) do update set public = true;

drop policy if exists "members read photos" on storage.objects;
create policy "members read photos" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and public.is_member());
drop policy if exists "members upload photos" on storage.objects;
drop policy if exists "members update photos" on storage.objects;
drop policy if exists "members delete photos" on storage.objects;
create policy "members upload photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and public.is_member());
create policy "members update photos" on storage.objects for update to authenticated
  using (bucket_id = 'photos' and public.is_member());
create policy "members delete photos" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and public.is_member());

-- 5. Документы шкафов (синоттико, планиметрия): закрытая папка docs, только для участников
insert into storage.buckets (id, name, public) values ('docs', 'docs', false)
on conflict (id) do update set public = false;

drop policy if exists "members read docs" on storage.objects;
drop policy if exists "members upload docs" on storage.objects;
drop policy if exists "members update docs" on storage.objects;
drop policy if exists "members delete docs" on storage.objects;
create policy "members read docs" on storage.objects for select to authenticated
  using (bucket_id = 'docs' and public.is_member());
create policy "members upload docs" on storage.objects for insert to authenticated
  with check (bucket_id = 'docs' and public.is_member());
create policy "members update docs" on storage.objects for update to authenticated
  using (bucket_id = 'docs' and public.is_member());
create policy "members delete docs" on storage.objects for delete to authenticated
  using (bucket_id = 'docs' and public.is_member());

-- Добавить коллегу позже (сначала создайте ему пользователя в Authentication → Users):
-- insert into public.members (email) values ('kollega@gmail.com');
