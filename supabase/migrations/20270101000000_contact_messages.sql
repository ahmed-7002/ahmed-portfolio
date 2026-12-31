-- Contact form submissions. Only the server (service_role) may touch this table.
create table public.contact_messages (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 1 and 100),
  email        text not null check (char_length(email) between 3 and 254),
  message      text not null check (char_length(message) between 1 and 5000),
  ip_hash      text,
  email_status text not null default 'pending'
               check (email_status in ('pending', 'sent', 'failed'))
);

create index contact_messages_ip_hash_created_at_idx
  on public.contact_messages (ip_hash, created_at desc);

-- No policies on purpose: with RLS on, browser roles get no access at all.
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from public, anon, authenticated;
grant select, insert, update, delete on public.contact_messages to service_role;

-- Saves a message and returns its id, or returns null when the sender has
-- already sent 3 messages in the past hour.
create function public.submit_contact_message(
  p_name text,
  p_email text,
  p_message text,
  p_ip_hash text
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id uuid;
begin
  -- Serialise requests per sender so parallel ones cannot all pass the check.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_ip_hash, 0));

  if (
    select count(*) from public.contact_messages
    where ip_hash = p_ip_hash and created_at > now() - interval '1 hour'
  ) >= 3 then
    return null;
  end if;

  -- Privacy: forget sender hashes after 30 days.
  update public.contact_messages set ip_hash = null
  where ip_hash is not null and created_at < now() - interval '30 days';

  insert into public.contact_messages (name, email, message, ip_hash)
  values (p_name, p_email, p_message, p_ip_hash)
  returning id into v_id;

  return v_id;
end;
$$;

revoke all on function public.submit_contact_message(text, text, text, text)
  from public, anon, authenticated;
grant execute on function public.submit_contact_message(text, text, text, text)
  to service_role;
