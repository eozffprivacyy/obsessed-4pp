-- Schema opcional Supabase para persistir o Painel ADM de San & Zff no GitHub Pages
-- Substitua <UUID_SAN> e <UUID_ZFF> pelos UIDs criados em Authentication -> Users.

create table if not exists public.developers (
  id text primary key check (id in ('san', 'zff')),
  discord_id text not null default '',
  name text not null,
  handle text not null default '',
  role text not null default '',
  status text not null default 'online' check (status in ('online','idle','dnd','offline')),
  aura_color text not null default '#ff5c8a',
  clan_tag text not null default '',
  clan_badge_url text not null default '',
  banner_url text not null default '',
  nitro boolean not null default false,
  quote text not null default '',
  bio text not null default '',
  skills text[] not null default '{}',
  discord_contact text not null default '',
  avatar_url text not null default '',
  last_synced_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.contributors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  badge text not null default 'Contribuidor',
  color text not null default '#ff5c8a',
  description text not null default '',
  avatar_url text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Tabela explícita de admins (San e Zff)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  label text not null check (label in ('san', 'zff'))
);

alter table public.developers enable row level security;
alter table public.contributors enable row level security;
alter table public.admins enable row level security;

-- Leitura pública para visitantes do site
create policy "Public read developers" on public.developers for select using (true);
create policy "Public read contributors" on public.contributors for select using (true);

-- Somente admins (San e Zff) podem alterar perfis e contribuidores
create policy "Admins manage developers" on public.developers
  for all using (exists (select 1 from public.admins where user_id = auth.uid()))
  with check (exists (select 1 from public.admins where user_id = auth.uid()));

create policy "Admins manage contributors" on public.contributors
  for all using (exists (select 1 from public.admins where user_id = auth.uid()))
  with check (exists (select 1 from public.admins where user_id = auth.uid()));

create policy "Admins read own row" on public.admins
  for select using (user_id = auth.uid());

-- IDs Discord oficiais para popular inicialmente:
-- San: '1495422398122692891' (@san_oficial)
-- Zff: '1321935635631837208' (@eozffprivacy)
-- Exemplo de cadastro após criar os 2 usuários no painel Supabase Auth:
-- insert into public.admins (user_id, label) values ('<UUID_SAN>', 'san'), ('<UUID_ZFF>', 'zff');
