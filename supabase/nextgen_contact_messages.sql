-- NextGen Book Publishers — nextgen_contact_messages (Dec 9 2026)
--
-- The contact-form table for nextgenbookpublishers.com. Run this in the
-- Supabase SQL Editor when the NextGen Supabase project is created
-- (the project does not exist yet — run by the user or Kelley, Muse
-- cannot run it with no Supabase login). Safe to re-run: the table and
-- policy are created only when they do not exist yet.
--
-- Columns:
--   name / email / phone / service / message — the contact form fields
--     (POST /api/contact, src/app/api/contact/route.ts)
--   source       — classified origin: paid / organic / social /
--                  referral / direct (classified by the API, same rules
--                  on all three brands — see src/lib/source-tracking.ts)
--   utm_source / utm_medium / utm_campaign — UTM params from the page URL
--   referrer     — document.referrer, captured in the browser at submit
--                  time (it is NOT in the POST Referer header, so only
--                  the frontend can capture it)
--   landing_page — the page the form was submitted from (frontend field,
--                  with the Referer request header as API fallback)
--
-- Access model (matches the other brands):
--   * Row Level Security is ON.
--   * Anonymous (public) users may only INSERT — that is how the public
--     form saves. They can never read, update or delete rows.
--   * The unified dashboard reads with the service role key, which
--     bypasses RLS entirely, so no SELECT policy is needed.
--
-- After running this, set these Vercel env vars on the
-- next-gen-book-publisher project and redeploy:
--   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
-- (and NEXTGEN_SUPABASE_URL / NEXTGEN_SUPABASE_SERVICE_ROLE_KEY on the
-- unified dashboard project, same values).

create table if not exists public.nextgen_contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  service text,
  message text not null,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  landing_page text
);

alter table public.nextgen_contact_messages enable row level security;

drop policy if exists "anon insert only" on public.nextgen_contact_messages;
create policy "anon insert only" on public.nextgen_contact_messages
  for insert to anon with check (true);

grant select, insert, update, delete
  on table public.nextgen_contact_messages to service_role;
