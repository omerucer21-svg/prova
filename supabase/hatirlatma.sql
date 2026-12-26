-- 7) Günlük hatırlatma (tarayıcı bildirimi). İsteğe bağlıdır, profilden açılır ve kapatılır.
--    Tablolara doğrudan erişim yoktur; site sadece aşağıdaki fonksiyonları kullanır.
create extension if not exists pg_cron;
create extension if not exists pg_net;

create table if not exists public.push_subs (
  endpoint text primary key check (char_length(endpoint) <= 1000),
  user_id uuid not null references auth.users (id) on delete cascade,
  p256dh text not null check (char_length(p256dh) <= 200),
  auth text not null check (char_length(auth) <= 100),
  hour smallint not null check (hour between 0 and 23),
  tz text not null,
  lang text not null default 'tr' check (lang in ('tr', 'en')),
  last_sent date,
  created_at timestamptz not null default now()
);
create index if not exists push_subs_user on public.push_subs (user_id);
alter table public.push_subs enable row level security;
revoke all on public.push_subs from public, anon, authenticated;
grant select, update, delete on public.push_subs to service_role;

-- Bildirim anahtarları ve zamanlayıcının parolası: sadece sunucu okur (tek satır)
create table if not exists public.push_config (
  id boolean primary key default true check (id),
  public_key text,
  private_key text,
  cron_key text not null default encode(extensions.gen_random_bytes(32), 'hex')
);
alter table public.push_config enable row level security;
revoke all on public.push_config from public, anon, authenticated;
grant select, update on public.push_config to service_role;
insert into public.push_config (id) values (true) on conflict do nothing;

create or replace function public.prova_push_key()
returns text language sql stable security definer set search_path = '' as $$
  select public_key from public.push_config where id;
$$;

-- Sadece bilinen bildirim servislerinin adresleri kabul edilir
drop function if exists public.prova_push_save(text, text, text, integer, text, text);
create or replace function public.prova_push_save(ep text, k text, a text, h integer, z text, l text, m integer default 0)
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if ep !~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)+notify\.windows\.com)/' then
    raise exception 'unknown push service';
  end if;
  if not exists (select 1 from pg_catalog.pg_timezone_names t where t.name = z) then z := 'Europe/Istanbul'; end if;
  insert into public.push_subs as s (endpoint, user_id, p256dh, auth, hour, minute, tz, lang)
  values (ep, me, k, a, h, m, z, case when l = 'tr' then 'tr' else 'en' end)
  on conflict (endpoint) do update set user_id = me, p256dh = excluded.p256dh, auth = excluded.auth,
    hour = excluded.hour, minute = excluded.minute, tz = excluded.tz, lang = excluded.lang, last_seen = now(),
    last_sent = case when s.user_id = me and s.hour = excluded.hour and s.minute = excluded.minute then s.last_sent end;
  -- bir hesapta en fazla 10 cihaz
  delete from public.push_subs d where d.user_id = me and d.endpoint in (
    select e.endpoint from public.push_subs e where e.user_id = me order by e.created_at desc offset 10);
end
$$;

create or replace function public.prova_push_off(ep text)
returns void language sql security definer set search_path = '' as $$
  delete from public.push_subs where endpoint = ep and user_id = auth.uid();
$$;

alter table public.push_subs add column if not exists last_seen timestamptz not null default now(),
  add column if not exists sent integer not null default 0,
  add column if not exists minute smallint not null default 0 check (minute between 0 and 59);

-- Kullanıcı o gün (kendi saatinde) çalıştı mı: XP, Akademi ya da teslim edilen deneme
create or replace function public.prova_studied(u uuid, d jsonb, g date, z text)
returns boolean language sql stable set search_path = '' as $$
  select coalesce(d->'xp'->'days' ? g::text, false) or coalesce(d->'kel'->'days' ? g::text, false)
    or exists (select 1 from public.attempts t where t.user_id = u
      and t.ts >= (g::timestamp at time zone z) and t.ts < ((g + 1)::timestamp at time zone z));
$$;

-- Seçilen dakika geldi mi (kendi saatinde; zamanlayıcı bir dakika kaçırırsa diye 3 dakikalık pay)
create or replace function public.prova_push_time(h integer, m integer, z text)
returns boolean language sql stable set search_path = '' as $$
  select extract(hour from now() at time zone z) * 60 + extract(minute from now() at time zone z) - (h * 60 + m) between 0 and 2;
$$;

-- Bu dakikada bildirim alacaklar: kendi saatinde, bugün hiç çalışmamış olanlar.
-- Siteyi açmayana seyrekleşir: ilk 3 gün her gün, 14. güne kadar 3 günde bir, sonra haftada bir.
-- Gün 04:00'te değişir: gece yarısından sonrasını seçen, akşam çalıştıysa bildirim almaz.
-- weak: çalıştığı dildeki zayıf kelime sayısı, streak: düne kadar üst üste çalışılan gün.
-- idle: siteyi son açtığından beri geçen gün, study: çalıştığı dil; metin bunlara göre seçilir.
-- Seçilenler aynı anda "gönderildi" diye işaretlenir, iki kez gitmez.
drop function if exists public.prova_push_due();
create function public.prova_push_due()
returns table (endpoint text, p256dh text, auth text, lang text, weak integer, streak integer, sent integer, idle integer, study text)
language sql security definer set search_path = '' as $$
  with a as (
    select s.endpoint as ep, s.user_id as uid, s.tz, s.last_sent, u.data,
      (now() at time zone s.tz)::date as cal,
      ((now() at time zone s.tz) - interval '4 hours')::date as today,
      ((now() at time zone s.tz) - interval '4 hours')::date - ((greatest(s.last_seen, u.updated_at) at time zone s.tz) - interval '4 hours')::date as idle
    from public.push_subs s left join public.user_state u on u.user_id = s.user_id
    where public.prova_push_time(s.hour, s.minute, s.tz)
  ), d as (
    select a.*,
      (select count(*) from jsonb_each(case when jsonb_typeof(a.data->'kel'->'decks') = 'object' then a.data->'kel'->'decks' else '{}'::jsonb end) k
        cross join lateral jsonb_object_keys(case when jsonb_typeof(k.value->'rev') = 'object' then k.value->'rev' else '{}'::jsonb end) r
        where a.data->'study'->>'lang' is null or split_part(k.key, '-', 1) = a.data->'study'->>'lang')::integer as weak,
      coalesce((select min(i) - 1 from generate_series(1, 60) i where not public.prova_studied(a.uid, a.data, a.today - i, a.tz)), 60)::integer as streak
    from a
    where (a.last_sent is null or a.today - a.last_sent >= case when a.idle <= 3 then 1 when a.idle <= 14 then 3 else 7 end)
      and not public.prova_studied(a.uid, a.data, a.today, a.tz)
      and not public.prova_studied(a.uid, a.data, a.cal, a.tz)
  )
  update public.push_subs p set last_sent = d.today, sent = p.sent + 1 from d
  where p.endpoint = d.ep
  returning p.endpoint, p.p256dh, p.auth, p.lang, d.weak, d.streak, p.sent, d.idle, d.data->'study'->>'lang';
$$;
revoke all on function public.prova_studied(uuid, jsonb, date, text), public.prova_push_time(integer, integer, text), public.prova_push_due() from public, anon, authenticated;
grant execute on function public.prova_push_due() to service_role;

revoke all on function public.prova_push_key(), public.prova_push_save(text, text, text, integer, text, text, integer), public.prova_push_off(text) from public, anon, authenticated;
grant execute on function public.prova_push_key(), public.prova_push_save(text, text, text, integer, text, text, integer), public.prova_push_off(text) to authenticated;
-- Her dakika bak, vakti gelen ve bugün gönderilmemiş biri varsa "hatirlat" fonksiyonunu çağır
select cron.schedule('prova-hatirlat', '* * * * *', $cron$
  select net.http_post(
    url := 'https://genxykymagiytlnckppg.supabase.co/functions/v1/hatirlat',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-key', c.cron_key),
    body := '{}'::jsonb, timeout_milliseconds := 30000)
  from public.push_config c where exists (select 1 from public.push_subs s
    where public.prova_push_time(s.hour, s.minute, s.tz)
      and (s.last_sent is null or s.last_sent < ((now() at time zone s.tz) - interval '4 hours')::date));
$cron$);

-- Zamanlayıcının dakikalık kayıtları birikmesin: her gün 3 günden eskiler silinir
select cron.schedule('prova-cron-temizlik', '17 2 * * *', $cron$delete from cron.job_run_details where end_time < now() - interval '3 days'$cron$);
