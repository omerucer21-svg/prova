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

-- 5) Site sahibi için "Gelenler" listesi (ana sayfanın altında, sadece site sahibi görür, sadece görüntüleme)
create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.site_admins enable row level security;
revoke all on public.site_admins from anon, authenticated;
-- Site sahibini eklemek için (e-postayı kendi adresinle değiştir):
-- insert into public.site_admins (user_id) select id from auth.users where email = 'SENIN@EPOSTAN' on conflict do nothing;

create or replace function public.prova_is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.site_admins a where a.user_id = auth.uid());
$$;

-- Dönen sütunlar değişirse fonksiyonun önce silinmesi gerekir
drop function if exists public.prova_new_users(integer);
create function public.prova_new_users(lim integer default 50)
returns table (
  joined_at timestamptz, last_seen timestamptz, name text, email text,
  target_lang text, target_level text, study_lang text, xp numeric, sections bigint, total bigint, avatar text
)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not exists (select 1 from public.site_admins a where a.user_id = auth.uid()) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return query
  select u.created_at, u.last_sign_in_at,
    coalesce(nullif(p.display_name, ''), u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name'),
    u.email::text, p.target_lang, p.target_level,
    s.data->'study'->>'lang',
    case when jsonb_typeof(s.data->'xp'->'total') = 'number' then (s.data->'xp'->>'total')::numeric end,
    (select count(*) from public.attempts t where t.user_id = u.id),
    count(*) over (),
    -- sadece kişinin profilinde kendi seçtiği resim; seçmediyse boş (baş harfleri görünür)
    case when s.data->'profile'->>'avatar' in ('a1', 'a2', 'a3', 'a4', 'a5') then s.data->'profile'->>'avatar'
         when s.data->'profile'->>'avatar' = 'google' then coalesce(u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture') end
  from auth.users u
  left join public.profiles p on p.id = u.id
  left join public.user_state s on s.user_id = u.id
  order by u.created_at desc
  limit least(greatest(coalesce(lim, 50), 1), 200);
end
$$;

revoke all on function public.prova_is_admin() from public, anon;
grant execute on function public.prova_is_admin() to authenticated;
revoke all on function public.prova_new_users(integer) from public, anon;
grant execute on function public.prova_new_users(integer) to authenticated;

-- 6) Haftalık XP listesi (sadece profil sayfasında). Giriş yapan herkes otomatik girer; listede sadece
--    takma ad (hazır listeden rastgele ya da kişinin kendi yazdığı), sıra ve o haftaki XP görünür. Hazır takma ad üç sayıdır (sıfat, hayvan, numara); site kendi dilinde yazar.
--    Tabloya doğrudan erişim yoktur, her şey aşağıdaki fonksiyonlardan geçer; kimsenin kimliği dışarı verilmez.
create table if not exists public.board_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  a smallint not null check (a between 0 and 19),
  b smallint not null check (b between 0 and 19),
  n smallint not null check (n between 10 and 99),
  joined_at timestamptz not null default now(),
  unique (a, b, n)
);
alter table public.board_members enable row level security;
revoke all on public.board_members from public, anon, authenticated;
alter table public.board_members drop column if exists hidden;
-- Kişinin kendi yazdığı ad; nick_key aynı adın büyük/küçük harf ya da noktalamayla ikinci kez alınmasını engeller
alter table public.board_members add column if not exists nick text check (char_length(nick) between 3 and 20);
alter table public.board_members add column if not exists nick_key text unique;
-- h: listede kişiyi hesap kimliği yerine gösteren numara. inv: kişinin davet linki, sadece kendisine verilir (arkadas.sql)
alter table public.board_members add column if not exists h uuid not null default gen_random_uuid() unique;
alter table public.board_members add column if not exists inv uuid not null default gen_random_uuid() unique;

-- Bir haftanın XP'si: günde en fazla 2000 sayılır, gelecekteki günler sayılmaz
create or replace function public.prova_week_xp(d jsonb, wk date)
returns integer language sql stable set search_path = '' as $$
  select coalesce(sum(case when jsonb_typeof(d->'xp'->'days'->k.day) = 'number'
      then least(greatest((d->'xp'->'days'->>k.day)::numeric, 0), 2000) else 0 end), 0)::integer
  from (select to_char(wk + i, 'YYYY-MM-DD') as day from generate_series(0, 6) i
        where wk + i <= (now() at time zone 'Europe/Istanbul')::date + 1) k;
$$;

-- Sitenin hazır karakterlerinden biri seçiliyse o; Google fotoğrafı seçiliyse boş döner, dışarı verilmez
create or replace function public.prova_av(d jsonb)
returns text language sql immutable set search_path = '' as $$
  select case when d #>> '{profile,avatar}' ~ '^a[1-5]$' then d #>> '{profile,avatar}' end;
$$;
revoke all on function public.prova_av(jsonb) from public, anon, authenticated;

-- Kişiyi listeye ekler ve boş bir takma ad verir; zaten listedeyse dokunmaz
create or replace function public.prova_board_add(u uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  for i in 1..30 loop
    if exists (select 1 from public.board_members t where t.user_id = u) then return; end if;
    insert into public.board_members (user_id, a, b, n)
    values (u, floor(random() * 20)::int, floor(random() * 20)::int, 10 + floor(random() * 90)::int)
    on conflict do nothing;
  end loop;
end
$$;

-- Kayıt sırasında eklenememiş biri varsa liste açılınca eklenir
create or replace function public.prova_board()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  wk date := date_trunc('week', now() at time zone 'Europe/Istanbul')::date;
  res jsonb;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  perform public.prova_board_add(me);
  with m as (
    select b.*, public.prova_week_xp(s.data, wk) as xp, public.prova_week_xp(s.data, wk - 7) as prev, public.prova_av(s.data) as av
    from public.board_members b left join public.user_state s on s.user_id = b.user_id
  ), r as (
    select m.*, case when m.xp > 0 then rank() over (order by m.xp desc) end as rk, row_number() over (order by m.xp desc, m.joined_at) as pos from m
  )
  select jsonb_build_object(
    'joined', exists (select 1 from m where m.user_id = me),
    'nick', (select coalesce(to_jsonb(m.nick), jsonb_build_array(m.a, m.b, m.n)) from m where m.user_id = me),
    'xp', (select m.xp from m where m.user_id = me),
    'rank', (select r.rk from r where r.user_id = me),
    'count', (select count(*) from r where r.xp > 0),
    'all', (select count(*) from r),
    'top', coalesce((select jsonb_agg(jsonb_build_object('r', r.rk, 'nick', coalesce(to_jsonb(r.nick), jsonb_build_array(r.a, r.b, r.n)), 'xp', r.xp, 'me', r.user_id = me, 'h', r.h, 'av', r.av, 'ph', public.prova_photo_v(r.user_id)) order by r.pos) from r where r.pos <= 1000), '[]'::jsonb),
    'champ', (select jsonb_build_object('nick', coalesce(to_jsonb(m.nick), jsonb_build_array(m.a, m.b, m.n)), 'xp', m.prev, 'me', m.user_id = me) from m
              where m.prev > 0 and (m.joined_at at time zone 'Europe/Istanbul')::date < wk order by m.prev desc, m.joined_at limit 1)
  ) into res;
  return res;
end
$$;

-- Rastgele yeni takma ad al (ad rastgele seçilir, aynı ad iki kişide olmaz)
create or replace function public.prova_board_join()
returns jsonb language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  for i in 1..30 loop
    begin
      insert into public.board_members as t (user_id, a, b, n)
      values (me, floor(random() * 20)::int, floor(random() * 20)::int, 10 + floor(random() * 90)::int)
      on conflict (user_id) do update set a = excluded.a, b = excluded.b, n = excluded.n, nick = null, nick_key = null;
      return public.prova_board();
    exception when unique_violation then null;
    end;
  end loop;
  raise exception 'no free name';
end
$$;

drop function if exists public.prova_board_leave();
drop function if exists public.prova_board_back();

-- Kendi yazdığı takma ad. Hatalar: nick_form (biçim), nick_blocked (küfür ya da site adı), nick_taken (kullanılıyor)
create or replace function public.prova_board_nick(nm text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  v text := regexp_replace(btrim(normalize(coalesce(nm, ''), NFC)), '\s+', ' ', 'g');
  f text; k text; w text; ia int; ib int; nn text;
  tra text[] := '{mavi,sari,yesil,turuncu,mor,gumus,altin,hizli,sakin,cesur,neseli,merakli,caliskan,akilli,sabirli,parlak,guclu,uykusuz,gezgin,kararli}';
  trb text[] := '{baykus,tilki,yunus,kartal,panda,kaplan,serce,penguen,kirpi,sincap,leylek,balina,kurt,geyik,tavsan,vasak,marti,sahin,aslan,kedi}';
  ena text[] := '{blue,yellow,green,orange,purple,silver,golden,swift,calm,brave,cheerful,curious,diligent,clever,patient,bright,strong,sleepless,wandering,steady}';
  enb text[] := '{owl,fox,dolphin,eagle,panda,tiger,sparrow,penguin,hedgehog,squirrel,stork,whale,wolf,deer,rabbit,lynx,seagull,falcon,lion,cat}';
  bad text := 'sik|sikis|amk|aq|got|pic|oc|ibne|pust|yavsak|shit|dick|cock|pussy|sex|porn|nazi|rape|admin|moderator|prova|destek|support';
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if char_length(v) not between 3 and 20 or v !~ '^[[:alnum:]][[:alnum:] ._-]*$' then raise exception 'nick_form'; end if;
  f := lower(translate(v, 'İIı', 'iii'));
  -- "şık" temiz bir kelime; harfler sadeleşince küfür sanılmasın
  w := regexp_replace(translate(replace(f, 'şik', 'xxx'), 'çğöşüâîû', 'cgosuaiu'), '[^[:alpha:]]+', ' ', 'g');
  f := translate(f, 'çğöşüâîû', 'cgosuaiu');
  k := regexp_replace(f, '[^[:alnum:]]+', '', 'g');
  if char_length(k) < 3 then raise exception 'nick_form'; end if;
  if w ~ ('(^| )(' || bad || ')( |$)') or replace(w, ' ', '') ~ ('^(' || bad || ')$')
    or translate(k, '013457', 'oieast') ~ 'orospu|amcik|yarrak|siktir|sikeyim|sikerim|gotveren|pezevenk|kahpe|kaltak|fuck|bitch|nigger|nigga|faggot|whore|hitler|porno' then
    raise exception 'nick_blocked';
  end if;
  perform public.prova_board_add(me);
  -- Sitenin verdiği adların biçimi (renk/sıfat + hayvan + iki rakam) taklit edilemesin; kişi kendisine önerilen adı alabilir
  select t.a + 1, t.b + 1, t.n into ia, ib, nn from public.board_members t where t.user_id = me;
  if k in (tra[ia] || trb[ib] || nn, ena[ia] || enb[ib] || nn) then null;
  elsif k ~ '^(mavi|sari|yesil|turuncu|mor|gumus|altin|hizli|sakin|cesur|neseli|merakli|caliskan|akilli|sabirli|parlak|guclu|uykusuz|gezgin|kararli)(baykus|tilki|yunus|kartal|panda|kaplan|serce|penguen|kirpi|sincap|leylek|balina|kurt|geyik|tavsan|vasak|marti|sahin|aslan|kedi)[0-9]{2}$'
    or k ~ '^(blue|yellow|green|orange|purple|silver|golden|swift|calm|brave|cheerful|curious|diligent|clever|patient|bright|strong|sleepless|wandering|steady)(owl|fox|dolphin|eagle|panda|tiger|sparrow|penguin|hedgehog|squirrel|stork|whale|wolf|deer|rabbit|lynx|seagull|falcon|lion|cat)[0-9]{2}$' then
    raise exception 'nick_taken';
  end if;
  begin
    update public.board_members set nick = v, nick_key = k where user_id = me;
  exception when unique_violation then raise exception 'nick_taken';
  end;
  return public.prova_board();
end
$$;

-- Yeni üye kayıt olur olmaz listeye girer; burada bir hata olsa bile kayıt bozulmaz
create or replace function public.prova_board_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  begin
    perform public.prova_board_add(new.id);
  exception when others then null;
  end;
  return new;
end
$$;
drop trigger if exists on_auth_user_board on auth.users;
create trigger on_auth_user_board after insert on auth.users
  for each row execute function public.prova_board_new_user();

-- Eski üyeleri de ekle
select public.prova_board_add(u.id) from auth.users u;

revoke all on function public.prova_board_add(uuid), public.prova_board_new_user() from public, anon, authenticated;
revoke all on function public.prova_week_xp(jsonb, date) from public, anon, authenticated;
revoke all on function public.prova_board(), public.prova_board_join(), public.prova_board_nick(text) from public, anon;
grant execute on function public.prova_board(), public.prova_board_join(), public.prova_board_nick(text) to authenticated;

-- 7) Sertifika doğrulama (sertifika.html). Kayıt sadece kişi "LinkedIn profiline ekle"ye basınca oluşur; numara kişinin
--    hesabındaki ilerlemede yoksa reddedilir. Tabloya doğrudan erişim yoktur; numarayı bilen tek bir sertifikayı görebilir, liste alınamaz.
create table if not exists public.certificates (
  no text primary key check (no ~ '^PRV-[A-Z]{2}-[ABC][12]-[A-Z2-9]{6}$'),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  lang text not null check (char_length(lang) <= 8),
  level text not null check (char_length(level) <= 4),
  words integer not null check (words between 1 and 10000),
  topics integer not null check (topics between 1 and 200),
  avg smallint not null check (avg between 0 and 100),
  issued_at timestamptz not null,
  published_at timestamptz not null default now()
);
-- Dört temel beceri ibaresi: ilerlemedeki cert.sk'den gelir, bir kez kazanılınca kalır (app.js kCert)
alter table public.certificates add column if not exists skills boolean not null default false;
create index if not exists certificates_user on public.certificates (user_id);
alter table public.certificates enable row level security;
revoke all on public.certificates from public, anon, authenticated;

create or replace function public.prova_cert_publish(p_no text, p_words integer)
returns text language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  k jsonb; nm text; tp integer; av integer;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  select d.value, coalesce(nullif(btrim(s.data->'profile'->>'name'), ''), nullif(btrim(p.display_name), ''))
    into k, nm
  from public.user_state s
  left join public.profiles p on p.id = s.user_id
  cross join lateral jsonb_each(case when jsonb_typeof(s.data->'kel'->'decks') = 'object' then s.data->'kel'->'decks' else '{}'::jsonb end) d
  where s.user_id = me and d.value->'cert'->>'no' = p_no
  limit 1;
  if k is null then raise exception 'cert_not_found'; end if;
  if nm is null then raise exception 'name_missing'; end if;
  select count(*), round(avg(least(greatest((t.value->>'best')::numeric, 0), 100)))
    into tp, av
  from jsonb_each(k->'tst') t where t.value->>'pass' = 'true';
  if coalesce(tp, 0) = 0 then raise exception 'cert_not_found'; end if;
  insert into public.certificates as c (no, user_id, name, lang, level, words, topics, avg, issued_at, skills)
  values (p_no, me, left(nm, 60), lower(split_part(p_no, '-', 2)), split_part(p_no, '-', 3), p_words, tp, coalesce(av, 0),
    to_timestamp((k->'cert'->>'ts')::numeric / 1000), coalesce(k->'cert'->>'sk' = '1', false))
  on conflict (no) do update set name = excluded.name, words = excluded.words, topics = excluded.topics, avg = excluded.avg,
    skills = c.skills or excluded.skills
    where c.user_id = me;
  if not found then raise exception 'cert_not_found'; end if;
  return p_no;
end
$$;

create or replace function public.prova_cert(p_no text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('no', c.no, 'name', c.name, 'lang', c.lang, 'level', c.level,
    'ts', (extract(epoch from c.issued_at) * 1000)::bigint, 'sk', c.skills)
  from public.certificates c where c.no = upper(btrim(p_no));
$$;

revoke all on function public.prova_cert_publish(text, integer) from public, anon;
grant execute on function public.prova_cert_publish(text, integer) to authenticated;
revoke all on function public.prova_cert(text) from public;
grant execute on function public.prova_cert(text) to anon, authenticated;
