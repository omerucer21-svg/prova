-- Prova · SEO ayarları. Prova Panel (site sahibinin paneli) yazar; araclar/seo-uygula.js okuyup sayfalara işler.
-- site_seo herkese açık okunur (içerik zaten sitede görünür), siteden kimse yazamaz. seo_kelime (izlenen kelimeler) dışarıya kapalıdır.
create table if not exists public.site_seo (
  path text primary key check (path ~ '^([a-z0-9-]+/)?$'),
  title text check (char_length(title) between 5 and 120),
  descr text check (char_length(descr) between 20 and 320),
  extra_h text check (char_length(extra_h) <= 100),
  extra text check (char_length(extra) <= 1500),
  updated_at timestamptz not null default now()
);
alter table public.site_seo enable row level security;
revoke all on public.site_seo from public, anon, authenticated;
grant select on public.site_seo to anon, authenticated;
drop policy if exists "seo read" on public.site_seo;
create policy "seo read" on public.site_seo for select to anon, authenticated using (true);

create table if not exists public.seo_kelime (
  word text not null check (char_length(word) between 2 and 80),
  path text not null default '' check (path ~ '^([a-z0-9-]+/)?$'),
  created_at timestamptz not null default now(),
  primary key (word, path)
);
alter table public.seo_kelime enable row level security;
revoke all on public.seo_kelime from public, anon, authenticated;
