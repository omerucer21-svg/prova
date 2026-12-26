-- Prova · arkadaşlar (arkadas.js). schema.sql ve hatirlatma.sql'den sonra çalıştırılır; tekrar çalıştırmak güvenlidir.
-- Üyeler birbirinin kullanıcı adını, karakterini, dil/seviye/yüzdesini, serisini ve başarılarını görür; bugün çalışıp çalışmadığını sadece arkadaş görür. Tablolara doğrudan erişim yoktur, hesap kimliği dışarı verilmez.
create table if not exists public.friendships (
  a uuid not null references auth.users (id) on delete cascade,
  b uuid not null references auth.users (id) on delete cascade,
  asked_by uuid not null,
  -- wait: bekliyor · ok: arkadaş · no: reddedildi (gönderene "bekliyor" görünür, böylece aynı kişiye tekrar tekrar istek atılamaz)
  status text not null default 'wait' check (status in ('wait', 'ok', 'no')),
  created_at timestamptz not null default now(),
  since date,
  primary key (a, b),
  check (a < b), check (asked_by in (a, b))
);
create index if not exists friendships_b on public.friendships (b);
create table if not exists public.friend_blocks (
  user_id uuid not null references auth.users (id) on delete cascade,
  blocked uuid not null references auth.users (id) on delete cascade,
  primary key (user_id, blocked), check (user_id <> blocked)
);
create index if not exists friend_blocks_blocked on public.friend_blocks (blocked);
alter table public.friendships enable row level security;
alter table public.friend_blocks enable row level security;
revoke all on public.friendships, public.friend_blocks from public, anon, authenticated;

-- Son 60 günde çalışılan günler
create or replace function public.prova_days(u uuid)
returns date[] language sql stable set search_path = '' as $$
  select coalesce(array_agg(t.g), '{}') from (
    select (now() at time zone 'Europe/Istanbul')::date - i as g from generate_series(0, 60) i) t
  where public.prova_studied(u, (select s.data from public.user_state s where s.user_id = u), t.g, 'Europe/Istanbul');
$$;
-- Üst üste gün; bugün henüz çalışılmadıysa seri dünden sayılır
create or replace function public.prova_run(ds date[])
returns integer language sql stable set search_path = '' as $$
  select (t.d = any (ds))::integer + (select min(i) - 1 from generate_series(1, 62) i where not (t.d - i = any (ds)))::integer
  from (select (now() at time zone 'Europe/Istanbul')::date as d) t;
$$;
-- İki kişinin ilişkisi (me gözünden): '' yok, me, ok, out (istek gönderdim), in (bana istek geldi)
create or replace function public.prova_rel(me uuid, o uuid)
returns text language sql stable set search_path = '' as $$
  select case when me = o then 'me' else coalesce((
    select case when f.status = 'ok' then 'ok' when f.asked_by = me then 'out' when f.status = 'wait' then 'in' else '' end
    from public.friendships f where f.a = least(me, o) and f.b = greatest(me, o)), '') end;
$$;

-- Profil göstergesi: sitenin user_state.data.prog alanına yazdığı dil, seviye, yüzde; biçimi bozuksa boş döner
create or replace function public.prova_prog(d jsonb)
returns jsonb language sql immutable set search_path = '' as $$
  select case when d #>> '{prog,l}' ~ '^[a-z]{2}$' and d #>> '{prog,v}' ~ '^[ABC][12]$' and d #>> '{prog,p}' ~ '^(100|[0-9]{1,2})$'
    then jsonb_build_object('l', d #>> '{prog,l}', 'v', d #>> '{prog,v}', 'p', (d #>> '{prog,p}')::integer) end;
$$;
revoke all on function public.prova_prog(jsonb) from public, anon, authenticated;

create or replace function public.prova_friends()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  me uuid := auth.uid(); mine date[]; res jsonb;
  t date := (now() at time zone 'Europe/Istanbul')::date;
  wk date := date_trunc('week', now() at time zone 'Europe/Istanbul')::date;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  perform public.prova_board_add(me);
  mine := public.prova_days(me);
  with f as (
    select x.status, x.asked_by, x.since, x.created_at, m.h, m.user_id as uid, coalesce(to_jsonb(m.nick), jsonb_build_array(m.a, m.b, m.n)) as nick
    from public.friendships x join public.board_members m on m.user_id = case when x.a = me then x.b else x.a end
    where me in (x.a, x.b)
  ), k as (
    select f.*, public.prova_week_xp((select s.data from public.user_state s where s.user_id = f.uid), wk) as xp, public.prova_days(f.uid) as ds
    from f where f.status = 'ok'
  )
  select jsonb_build_object(
    'inv', (select m.inv from public.board_members m where m.user_id = me),
    'me', jsonb_build_object('nick', (select coalesce(to_jsonb(m.nick), jsonb_build_array(m.a, m.b, m.n)) from public.board_members m where m.user_id = me),
      'xp', public.prova_week_xp((select s.data from public.user_state s where s.user_id = me), wk), 'run', public.prova_run(mine), 'today', t = any (mine)),
    'list', coalesce((select jsonb_agg(jsonb_build_object('h', k.h, 'nick', k.nick, 'xp', k.xp, 'run', public.prova_run(k.ds), 'today', t = any (k.ds),
        'prog', public.prova_prog((select s.data from public.user_state s where s.user_id = k.uid)),
        -- ortak seri: arkadaş olunan günden beri ikisinin de çalıştığı günler
        'both', public.prova_run(array(select d from unnest(k.ds) d where d = any (mine) and d >= k.since))) order by k.xp desc, k.created_at) from k), '[]'::jsonb),
    'in', coalesce((select jsonb_agg(jsonb_build_object('h', f.h, 'nick', f.nick) order by f.created_at desc) from f where f.status = 'wait' and f.asked_by <> me), '[]'::jsonb),
    'out', coalesce((select jsonb_agg(jsonb_build_object('h', f.h, 'nick', f.nick) order by f.created_at desc) from f where f.status <> 'ok' and f.asked_by = me), '[]'::jsonb),
    'blocked', coalesce((select jsonb_agg(jsonb_build_object('h', m.h, 'nick', coalesce(to_jsonb(m.nick), jsonb_build_array(m.a, m.b, m.n))))
      from public.friend_blocks b join public.board_members m on m.user_id = b.blocked where b.user_id = me), '[]'::jsonb)
  ) into res;
  return res;
end
$$;

-- Arkadaş yapar; sınırlar: 100 arkadaş, bekleyen 50 istek
create or replace function public.prova_friend_link(me uuid, o uuid, direct boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare r text; t date := (now() at time zone 'Europe/Istanbul')::date;
begin
  if o is null or o = me or exists (select 1 from public.friend_blocks x where (x.user_id = me and x.blocked = o) or (x.user_id = o and x.blocked = me)) then
    raise exception 'friend_none';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(least(me, o)::text || greatest(me, o)::text, 0));
  r := public.prova_rel(me, o);
  if r = 'ok' or (r = 'out' and not direct) then return; end if;
  -- karşı taraf zaten istek attıysa (reddedilmiş olsa bile) istek atmak kabul etmektir
  if direct or exists (select 1 from public.friendships f where f.a = least(me, o) and f.b = greatest(me, o) and f.asked_by = o) then
    if (select count(*) from public.friendships f where f.status = 'ok' and me in (f.a, f.b)) >= 100
      or (select count(*) from public.friendships f where f.status = 'ok' and o in (f.a, f.b)) >= 100 then raise exception 'friend_full'; end if;
    insert into public.friendships as f (a, b, asked_by, status, since) values (least(me, o), greatest(me, o), me, 'ok', t)
    on conflict (a, b) do update set status = 'ok', since = t;
  else
    if (select count(*) from public.friendships f where f.status <> 'ok' and f.asked_by = me) >= 50 then raise exception 'friend_many'; end if;
    insert into public.friendships (a, b, asked_by) values (least(me, o), greatest(me, o), me);
  end if;
end
$$;

-- act: ask (istek gönder / geleni kabul et) · no (reddet) · del (isteği geri al ya da arkadaşlıktan çıkar) · block · unblock
create or replace function public.prova_friend_act(act text, p_h uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); o uuid;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  select m.user_id into o from public.board_members m where m.h = p_h;
  if o is null or o = me then raise exception 'friend_none'; end if;
  if act = 'ask' then perform public.prova_friend_link(me, o, false);
  elsif act = 'no' then update public.friendships f set status = 'no' where f.a = least(me, o) and f.b = greatest(me, o) and f.asked_by = o and f.status = 'wait';
  elsif act = 'del' then delete from public.friendships f where f.a = least(me, o) and f.b = greatest(me, o) and (f.status = 'ok' or f.asked_by = me);
  elsif act = 'block' then
    delete from public.friendships f where f.a = least(me, o) and f.b = greatest(me, o);
    insert into public.friend_blocks (user_id, blocked) values (me, o) on conflict do nothing;
  elsif act = 'unblock' then delete from public.friend_blocks x where x.user_id = me and x.blocked = o;
  else raise exception 'bad act'; end if;
  return public.prova_friends();
end
$$;

-- Kullanıcı adıyla arama: sadece adını kendi seçmiş kişiler, en az 3 harf, en çok 8 sonuç
create or replace function public.prova_friend_find(q text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  k text := regexp_replace(translate(lower(translate(normalize(left(coalesce(q, ''), 40), NFC), 'İIı', 'iii')), 'çğöşüâîû', 'cgosuaiu'), '[^[:alnum:]]+', '', 'g');
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if char_length(k) < 3 then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('h', x.h, 'nick', x.nick, 'rel', public.prova_rel(me, x.user_id)) order by x.nick_key <> k, x.nick_key) from (
    select m.h, m.nick, m.nick_key, m.user_id from public.board_members m
    where m.nick is not null and starts_with(m.nick_key, k) and m.user_id <> me
      and not exists (select 1 from public.friend_blocks b where (b.user_id = me and b.blocked = m.user_id) or (b.user_id = m.user_id and b.blocked = me))
    order by m.nick_key <> k, m.nick_key limit 8) x), '[]'::jsonb);
end
$$;

-- Davet linki: linki gönderen zaten istemiştir, açan onaylayınca doğrudan arkadaş olurlar. yes = false sadece kimin davet ettiğini söyler
create or replace function public.prova_friend_invite(code uuid, yes boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); m public.board_members;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  select x.* into m from public.board_members x where x.inv = code;
  if m.user_id is null or exists (select 1 from public.friend_blocks b where (b.user_id = me and b.blocked = m.user_id) or (b.user_id = m.user_id and b.blocked = me)) then
    raise exception 'friend_none';
  end if;
  if yes then perform public.prova_friend_link(me, m.user_id, true); end if;
  return jsonb_build_object('nick', coalesce(to_jsonb(m.nick), jsonb_build_array(m.a, m.b, m.n)), 'rel', public.prova_rel(me, m.user_id));
end
$$;

revoke all on function public.prova_days(uuid), public.prova_run(date[]), public.prova_rel(uuid, uuid), public.prova_friend_link(uuid, uuid, boolean) from public, anon, authenticated;
revoke all on function public.prova_friends(), public.prova_friend_act(text, uuid), public.prova_friend_find(text), public.prova_friend_invite(uuid, boolean) from public, anon;
grant execute on function public.prova_friends(), public.prova_friend_act(text, uuid), public.prova_friend_find(text), public.prova_friend_invite(uuid, boolean) to authenticated;

-- Listeden, aramadan ya da arkadaşlardan açılan profil: üst bant ve başarılar. Gerçek ad, e-posta, Google fotoğrafı ve sınav tarihi verilmez; engel varsa açılmaz.
create or replace function public.prova_friend_profile(p_h uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := auth.uid(); m public.board_members; d jsonb; k jsonb; w integer;
  wk date := date_trunc('week', now() at time zone 'Europe/Istanbul')::date;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  select x.* into m from public.board_members x where x.h = p_h;
  if m.user_id is null or exists (select 1 from public.friend_blocks b where (b.user_id = me and b.blocked = m.user_id) or (b.user_id = m.user_id and b.blocked = me)) then
    raise exception 'friend_none';
  end if;
  select s.data into d from public.user_state s where s.user_id = m.user_id;
  k := case when jsonb_typeof(d #> '{kel,decks}') = 'object' then d #> '{kel,decks}' else '{}'::jsonb end;
  w := public.prova_week_xp(d, wk);
  return jsonb_build_object('h', m.h, 'nick', coalesce(to_jsonb(m.nick), jsonb_build_array(m.a, m.b, m.n)), 'av', public.prova_av(d), 'ph', public.prova_photo_v(m.user_id),
    'prog', public.prova_prog(d), 'lang', case when d #>> '{study,lang}' ~ '^[a-z]{2}$' then d #>> '{study,lang}' end, 'xp', w, 'run', public.prova_run(public.prova_days(m.user_id)),
    'rank', case when w > 0 then 1 + (select count(*) from public.board_members b join public.user_state s on s.user_id = b.user_id where public.prova_week_xp(s.data, wk) > w) end,
    'total', case when jsonb_typeof(d #> '{xp,total}') = 'number' then least(greatest((d #>> '{xp,total}')::numeric, 0), 99999999)::integer else 0 end,
    -- biten dersler: eski kelime dersleri (kel.decks.*.les) ve dört beceri dersleri (ders.t.*.done)
    'les', (select count(*) from jsonb_each(k) x cross join lateral jsonb_each(case when jsonb_typeof(x.value->'les') = 'object' then x.value->'les' else '{}'::jsonb end) l
        cross join lateral jsonb_array_elements(case when jsonb_typeof(l.value) = 'array' then l.value else '[]'::jsonb end))
      + (select count(*) from jsonb_each(case when jsonb_typeof(d #> '{ders,t}') = 'object' then d #> '{ders,t}' else '{}'::jsonb end) t
        cross join lateral jsonb_each(case when jsonb_typeof(t.value->'done') = 'object' then t.value->'done' else '{}'::jsonb end)),
    'top', (select count(*) from jsonb_each(k) x cross join lateral jsonb_each(case when jsonb_typeof(x.value->'tst') = 'object' then x.value->'tst' else '{}'::jsonb end) t where t.value->>'pass' = 'true'),
    'cert', coalesce((select jsonb_agg(jsonb_build_object('l', split_part(x.key, '-', 1), 'v', upper(split_part(x.key, '-', 2))) order by x.key) from jsonb_each(k) x
      where x.key ~ '^[a-z]{2}-[abc][12]$' and x.value #>> '{cert,no}' is not null), '[]'::jsonb));
end
$$;
revoke all on function public.prova_friend_profile(uuid) from public, anon;
grant execute on function public.prova_friend_profile(uuid) to authenticated;
