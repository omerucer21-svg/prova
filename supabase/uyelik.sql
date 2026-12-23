-- Prova · premium üyelik. Kullanıcı kendi üyeliğini sadece okuyabilir; ekleme ve değiştirme yalnız panelden ya da sunucudan yapılır.
create table if not exists public.memberships (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan text not null default 'premium' check (plan in ('premium')),
  source text check (char_length(source) <= 40),
  until timestamptz, -- boşsa süresiz
  created_at timestamptz not null default now()
);
alter table public.memberships enable row level security;
revoke all on public.memberships from public, anon, authenticated;
grant select on public.memberships to authenticated;
drop policy if exists "own membership" on public.memberships;
create policy "own membership" on public.memberships for select to authenticated using ((select auth.uid()) = user_id);
