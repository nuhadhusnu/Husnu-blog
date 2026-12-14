-- HÚSNÚ — Supabase setup. Paste ALL of this into Supabase > SQL Editor > Run.
-- STEP 1: put YOUR approved Google email(s) below (lowercase). Add more rows for co-authors.

create table if not exists public.admins (email text primary key);
insert into public.admins (email) values ('YOUR_GOOGLE_EMAIL@gmail.com') on conflict do nothing;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  lang text not null check (lang in ('en','dv')),
  format text not null check (format in ('note','article')),
  category text not null check (category in ('Thoughts','Stories','Information','Research')),
  status text not null default 'published' check (status in ('published','draft')),
  pinned boolean not null default false,
  title text,
  excerpt text,
  body text not null,
  cover_url text,
  images jsonb not null default '[]',
  tags text[] default '{}',
  likes_count integer not null default 0 check (likes_count >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_name text not null check (char_length(author_name) between 1 and 60),
  is_author boolean not null default false,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null check (position('@' in email) > 1 and char_length(email) <= 200),
  frequency text not null default 'major' check (frequency in ('major','weekly')),
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.subscribers enable row level security;

create policy "admin sees own row" on public.admins for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

create policy "read published posts" on public.posts for select to anon, authenticated
  using (status = 'published' or public.is_admin());
create policy "admin insert posts" on public.posts for insert to authenticated with check (public.is_admin());
create policy "admin update posts" on public.posts for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin delete posts" on public.posts for delete to authenticated using (public.is_admin());

create policy "read comments" on public.comments for select to anon, authenticated using (true);
create policy "readers comment" on public.comments for insert to anon, authenticated
  with check (is_author = false or public.is_admin());
create policy "admin update comments" on public.comments for update to authenticated using (public.is_admin());
create policy "admin delete comments" on public.comments for delete to authenticated using (public.is_admin());

create policy "anyone subscribes" on public.subscribers for insert to anon, authenticated with check (true);
create policy "admin reads subscribers" on public.subscribers for select to authenticated using (public.is_admin());
create policy "admin deletes subscribers" on public.subscribers for delete to authenticated using (public.is_admin());

create or replace function public.like_post(p_id uuid, p_delta integer) returns integer
language sql security definer set search_path = public as $$
  update public.posts
     set likes_count = greatest(0, likes_count + case when p_delta > 0 then 1 else -1 end)
   where id = p_id and status = 'published'
  returning likes_count;
$$;
grant execute on function public.like_post(uuid, integer) to anon, authenticated;

insert into storage.buckets (id, name, public) values ('post-images', 'post-images', true) on conflict do nothing;
create policy "public read images" on storage.objects for select using (bucket_id = 'post-images');
create policy "admin upload images" on storage.objects for insert to authenticated
  with check (bucket_id = 'post-images' and public.is_admin());
create policy "admin delete images" on storage.objects for delete to authenticated
  using (bucket_id = 'post-images' and public.is_admin());
