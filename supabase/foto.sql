-- Prova · yüklenen profil fotoğrafları (foto.js). arkadas.sql'den önce çalıştırılır; tekrar çalıştırmak güvenlidir.
-- Tabloya doğrudan erişim yoktur. Üyeler fotoğrafı prova_photos ile, liste numarası (h) üzerinden görür; hesap silinince fotoğraf da silinir.
-- Uygunsuz bir fotoğrafı kaldırmak için: delete from public.member_photos where user_id = (select user_id from public.board_members where nick = '...');
create table if not exists public.member_photos (
  user_id uuid primary key references auth.users (id) on delete cascade,
  img text not null check (char_length(img) <= 60000 and img ~ '^data:image/jpeg;base64,/9j/[A-Za-z0-9+/]+={0,2}$'),
  updated_at timestamptz not null default now()
);
alter table public.member_photos enable row level security;
revoke all on public.member_photos from public, anon, authenticated;

-- Listede ve profilde fotoğraf var mı: varsa sürüm numarası
create or replace function public.prova_photo_v(u uuid)
returns bigint language sql stable set search_path = '' as $$
  select (extract(epoch from p.updated_at) * 1000)::bigint from public.member_photos p where p.user_id = u;
$$;
-- Kaydeder; boş gelirse siler
create or replace function public.prova_photo_save(img text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if prova_photo_save.img is null then delete from public.member_photos p where p.user_id = me; return; end if;
  insert into public.member_photos as p (user_id, img) values (me, prova_photo_save.img)
  on conflict (user_id) do update set img = excluded.img, updated_at = now();
end
$$;
create or replace function public.prova_photo_mine()
returns text language sql stable security definer set search_path = '' as $$
  select p.img from public.member_photos p where p.user_id = auth.uid();
$$;
create or replace function public.prova_photos(hs uuid[])
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;
  return coalesce((select jsonb_object_agg(m.h, p.img) from public.board_members m join public.member_photos p on p.user_id = m.user_id
    where m.h = any (hs[1:30]) and not exists (select 1 from public.friend_blocks b where (b.user_id = me and b.blocked = m.user_id) or (b.user_id = m.user_id and b.blocked = me))), '{}'::jsonb);
end
$$;
revoke all on function public.prova_photo_v(uuid) from public, anon, authenticated;
revoke all on function public.prova_photo_save(text), public.prova_photo_mine(), public.prova_photos(uuid[]) from public, anon;
grant execute on function public.prova_photo_save(text), public.prova_photo_mine(), public.prova_photos(uuid[]) to authenticated;
