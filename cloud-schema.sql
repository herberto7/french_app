-- Run once in the SQL editor of your Supabase project.
create table if not exists public.recall_cards (
 user_id uuid not null references auth.users(id) on delete cascade,
 card_key text not null,
 card jsonb not null,
 updated bigint not null,
 primary key(user_id,card_key)
);
alter table public.recall_cards enable row level security;
drop policy if exists recall_read on public.recall_cards;
create policy recall_read on public.recall_cards for select to authenticated using (auth.uid()=user_id);
revoke all on public.recall_cards from anon, authenticated;
grant select on public.recall_cards to authenticated;
-- Transactional, per-card merge. A stale device cannot overwrite a newer review.
create or replace function public.merge_recall_cards(payload jsonb)
returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 if jsonb_typeof(payload) is distinct from 'object' then raise exception 'Invalid payload'; end if;
 insert into public.recall_cards as target(user_id,card_key,card,updated)
 select auth.uid(),key,value,(value->>'updated')::bigint from jsonb_each(payload)
 where jsonb_typeof(value)='object' and value ? 'updated'
 on conflict(user_id,card_key) do update set card=excluded.card,updated=excluded.updated
 where excluded.updated>target.updated or (excluded.updated=target.updated and (excluded.card->>'tries')::numeric>(target.card->>'tries')::numeric);
end; $$;
revoke all on function public.merge_recall_cards(jsonb) from public,anon;
grant execute on function public.merge_recall_cards(jsonb) to authenticated;