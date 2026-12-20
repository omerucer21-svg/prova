-- Prova · Supabase kurulumu
-- Supabase panelinde SQL Editor > New query içine yapıştırıp bir kez çalıştır.
-- Her kullanıcı sadece kendi satırlarını görebilir ve değiştirebilir (Row Level Security).
-- Tekrar çalıştırmak güvenlidir: var olan tablo ve kuralları bozmaz.

-- 1) Profil: hesap başına bir satır
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 60),
  target_lang text check (char_length(target_lang) <= 8),
  target_level text check (char_length(target_level) <= 4),
  exam_date date,
  weekly_goal smallint not null default 3 check (weekly_goal between 0 and 50),
  ui_lang text check (char_length(ui_lang) <= 8),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2) Sitenin kaldığı yer: yarım kalan denemeler, cevaplar, ayarlar (tek JSON)
create table if not exists public.user_state (
  user_id uuid primary key references auth.users (id) on delete cascade default auth.uid(),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint user_state_size check (pg_column_size(data) < 400000)
);

-- 3) Teslim edilen her bölüm ve tam sınav (geçmiş)
create table if not exists public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  client_id text not null check (char_length(client_id) <= 80),
  ts timestamptz not null,
  set_id text check (char_length(set_id) <= 40),
  lang text check (char_length(lang) <= 8),
  level text check (char_length(level) <= 4),
  module text check (char_length(module) <= 20),
  mode text check (char_length(mode) <= 12),
  pts numeric,
  max_pts numeric,
  detail jsonb check (pg_column_size(detail) < 20000),
  created_at timestamptz not null default now(),
  unique (user_id, client_id)
);
create index if not exists attempts_user_ts on public.attempts (user_id, ts desc);

-- Kurallar: sadece giriş yapmış kullanıcı, sadece kendi verisi
alter table public.profiles enable row level security;
alter table public.user_state enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "own state" on public.user_state;
create policy "own state" on public.user_state for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "own attempts" on public.attempts;
create policy "own attempts" on public.attempts for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.profiles, public.user_state, public.attempts from anon;
grant select, insert, update, delete on public.profiles, public.user_state, public.attempts to authenticated;

-- Yeni hesap açılınca boş bir profil satırı oluştur (adı Google hesabından)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), 60))
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at alanlarını kendiliğinden güncelle
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;
drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
drop trigger if exists user_state_touch on public.user_state;
create trigger user_state_touch before update on public.user_state for each row execute function public.touch_updated_at();

-- Kullanıcı kendi hesabını ve bütün verisini silebilsin
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
revoke all on function public.touch_updated_at() from public, anon, authenticated;
