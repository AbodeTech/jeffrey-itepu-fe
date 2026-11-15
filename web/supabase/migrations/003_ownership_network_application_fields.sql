-- Run this in the Supabase SQL editor.
-- Extends ownership_network_applications for the full-page application flow
-- (/ownership-network/apply). Existing rows keep working; new columns are nullable.
-- The old "channel" column keeps storing the "How did you hear about us?" answer.

alter table ownership_network_applications
  add column if not exists gender text,
  add column if not exists age_bracket text,
  add column if not exists status text,
  add column if not exists is_licensed_realtor text,
  add column if not exists is_abode_associate text,
  add column if not exists has_abodeflex_account text,
  add column if not exists abodeflex_email text,
  add column if not exists region text,
  add column if not exists invited_by text,
  add column if not exists referred_by_username text,
  add column if not exists confirmation_email_status text,
  add column if not exists confirmation_email_sent_at timestamptz;

create index if not exists ownership_network_applications_referred_by_idx
  on ownership_network_applications (referred_by_username);

-- One application per email. Only created when no duplicate emails already exist;
-- otherwise clean up the duplicates and re-run this block.
do $$
begin
  if exists (
    select 1
    from ownership_network_applications
    group by lower(email)
    having count(*) > 1
  ) then
    raise notice 'Duplicate emails found in ownership_network_applications: unique index NOT created. Remove duplicates, then re-run.';
  else
    create unique index if not exists ownership_network_applications_email_unique
      on ownership_network_applications (lower(email));
  end if;
end $$;
