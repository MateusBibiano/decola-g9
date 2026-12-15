-- Decola G9 · cole tudo no SQL Editor do Supabase e clique em "Run".

create table if not exists public.g9_games (
  id text primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.g9_players (
  id text primary key,
  game text not null,
  name text not null,
  seg int not null check (seg between 0 and 3),
  created_at timestamptz not null default now()
);

create table if not exists public.g9_answers (
  game text not null,
  round int not null,
  player text not null,
  seg int not null check (seg between 0 and 3),
  word text not null check (char_length(word) <= 40),
  created_at timestamptz not null default now(),
  primary key (game, round, player)
);

alter table public.g9_games   enable row level security;
alter table public.g9_players enable row level security;
alter table public.g9_answers enable row level security;

-- Jogo de evento: qualquer pessoa com o link pode ler e escrever nestas três tabelas.
drop policy if exists g9_games_all on public.g9_games;
create policy g9_games_all on public.g9_games for all to anon, authenticated using (true) with check (true);
drop policy if exists g9_players_all on public.g9_players;
create policy g9_players_all on public.g9_players for all to anon, authenticated using (true) with check (true);
drop policy if exists g9_answers_all on public.g9_answers;
create policy g9_answers_all on public.g9_answers for all to anon, authenticated using (true) with check (true);

-- Acesso pela chave pública (anon) às três tabelas
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.g9_games, public.g9_players, public.g9_answers to anon, authenticated;

-- Tempo real (o telão recebe as respostas na hora e os celulares recebem as rodadas)
do $$ begin
  begin alter publication supabase_realtime add table public.g9_games;   exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.g9_players; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.g9_answers; exception when duplicate_object then null; end;
end $$;
