-- Run in Supabase SQL Editor.
create table if not exists public.dream_settings (id integer primary key check(id=1), config jsonb not null);
alter table public.dream_settings enable row level security;
drop policy if exists "dream public read" on public.dream_settings;
create policy "dream public read" on public.dream_settings for select to anon, authenticated using (true);
drop policy if exists "dream owner write" on public.dream_settings;
create policy "dream owner write" on public.dream_settings for all to authenticated using (auth.uid()='f2309f85-1a09-48b3-ae5a-9e15f3030aba'::uuid) with check (auth.uid()='f2309f85-1a09-48b3-ae5a-9e15f3030aba'::uuid);
insert into storage.buckets(id,name,public) values ('dream-media','dream-media',true) on conflict(id) do nothing;
drop policy if exists "dream owner upload" on storage.objects;
create policy "dream owner upload" on storage.objects for insert to authenticated with check (bucket_id='dream-media' and auth.uid()='f2309f85-1a09-48b3-ae5a-9e15f3030aba'::uuid);

grant select on public.dream_settings to anon, authenticated;
grant insert, update, delete on public.dream_settings to authenticated;
