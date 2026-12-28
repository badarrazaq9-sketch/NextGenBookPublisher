/* NextGen visitor click hook table.
   Run this once in the NextGen Supabase project SQL editor.
   Safe to re-run. The website API inserts with the service role key.
   Public roles get no access. */

create table if not exists public.visitor_clicks (
  id bigint generated always as identity primary key,
  brand text not null,
  click_type text not null,
  label text,
  page_path text,
  target text,
  referrer text,
  session_id text,
  country text,
  ip text,
  user_agent text,
  created_at timestamptz not null default now()
);

alter table public.visitor_clicks enable row level security;

revoke all on table public.visitor_clicks from anon, authenticated;

grant select, insert, update, delete
  on table public.visitor_clicks to service_role;

create index if not exists visitor_clicks_created_at_idx
  on public.visitor_clicks (created_at desc);

notify pgrst, 'reload schema';
