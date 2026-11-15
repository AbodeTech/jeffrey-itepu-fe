-- Run this in the Supabase SQL editor.
-- Shared login rate limiting for /api/admin-portal/login (works across serverless instances).

create table if not exists admin_login_attempts (
  key text primary key,
  count integer not null,
  reset_at timestamptz not null
);

alter table admin_login_attempts enable row level security;

create or replace function consume_admin_login_attempt(
  p_key text,
  p_max integer,
  p_window_seconds integer
)
returns table (ok boolean, retry_after integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
  v_reset timestamptz;
begin
  insert into admin_login_attempts as a (key, count, reset_at)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update
    set count = case when a.reset_at <= now() then 1 else a.count + 1 end,
        reset_at = case
          when a.reset_at <= now() then now() + make_interval(secs => p_window_seconds)
          else a.reset_at
        end
  returning a.count, a.reset_at into v_count, v_reset;

  ok := v_count <= p_max;
  retry_after := greatest(1, ceil(extract(epoch from (v_reset - now())))::integer);
  return next;
end;
$$;

revoke all on function consume_admin_login_attempt(text, integer, integer) from public, anon, authenticated;
grant execute on function consume_admin_login_attempt(text, integer, integer) to service_role;
