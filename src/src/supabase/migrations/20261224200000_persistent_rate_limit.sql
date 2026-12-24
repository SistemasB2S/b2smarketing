create table if not exists b2s_homolog.rate_limits (
  key text primary key,
  window_started_at timestamptz not null,
  request_count integer not null,
  updated_at timestamptz not null
);

create index if not exists rate_limits_updated_at_idx
  on b2s_homolog.rate_limits (updated_at);

alter table b2s_homolog.rate_limits enable row level security;
revoke all on table b2s_homolog.rate_limits from anon, authenticated, public;

create or replace function public.consume_b2s_rate_limit(
  p_key text,
  p_limit integer default 8,
  p_window_seconds integer default 600
)
returns boolean
language plpgsql
security definer
set search_path = b2s_homolog, pg_temp
as $$
declare
  current_row b2s_homolog.rate_limits%rowtype;
  now_value timestamptz := clock_timestamp();
begin
  if p_key is null or length(p_key) > 128 or p_limit < 1 or p_window_seconds < 1 then
    return false;
  end if;

  insert into b2s_homolog.rate_limits (key, window_started_at, request_count, updated_at)
  values (p_key, now_value, 1, now_value)
  on conflict (key) do nothing;

  if found then
    return true;
  end if;

  select * into current_row
  from b2s_homolog.rate_limits
  where key = p_key
  for update;

  if current_row.window_started_at <= now_value - make_interval(secs => p_window_seconds) then
    update b2s_homolog.rate_limits
    set window_started_at = now_value, request_count = 1, updated_at = now_value
    where key = p_key;
    return true;
  end if;

  if current_row.request_count >= p_limit then
    update b2s_homolog.rate_limits set updated_at = now_value where key = p_key;
    return false;
  end if;

  update b2s_homolog.rate_limits
  set request_count = request_count + 1, updated_at = now_value
  where key = p_key;
  return true;
end;
$$;

revoke all on function public.consume_b2s_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_b2s_rate_limit(text, integer, integer) to anon;
