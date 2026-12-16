create table public.votes (
  id bigint generated always as identity primary key,
  choix text not null check (choix in ('slip', 'calecon', 'rien', 'employeur')),
  cree_le timestamptz not null default now()
);

alter table public.votes enable row level security;

-- Le public peut voter, mais ne lit que les totaux.
create policy "tout le monde vote" on public.votes
  for insert to anon with check (true);

revoke all on public.votes from anon;
grant insert (choix) on public.votes to anon;

create function public.resultats_votes()
returns table (choix text, total bigint)
language sql stable security definer
set search_path = ''
as $$
  select v.choix, count(*) from public.votes v group by v.choix;
$$;

revoke all on function public.resultats_votes() from public;
grant execute on function public.resultats_votes() to anon;
