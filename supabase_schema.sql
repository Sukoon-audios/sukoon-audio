-- Sukoon Audio — Supabase Schema for Users & Playlists
-- Applied to Supabase project: ecnaieyjjmvpooprirmo

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  display_name text,
  age_verified boolean not null default true,
  playlist jsonb not null default '[]'::jsonb,
  playlist_ids text[] not null default '{}',
  playlist_titles text[] not null default '{}',
  playlist_count integer not null default 0,
  last_played_track text,
  listening_history jsonb not null default '[]'::jsonb,
  device_info jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  last_login_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_users_last_login_at on public.users (last_login_at desc);

-- Keep user emails and playlists private from direct anonymous table reads
alter table public.users enable row level security;
revoke all on table public.users from anon, authenticated;

create or replace function public.sync_user_session(
  p_email text,
  p_display_name text default null,
  p_age_verified boolean default true,
  p_playlist jsonb default '[]'::jsonb,
  p_playlist_ids text[] default '{}',
  p_playlist_titles text[] default '{}',
  p_listening_history jsonb default '[]'::jsonb,
  p_last_played_track text default null,
  p_device_info jsonb default '{}'::jsonb,
  p_sync_playlist boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text;
  v_display_name text;
  v_existing public.users%rowtype;
  v_row public.users%rowtype;
  v_playlist jsonb;
  v_ids text[];
  v_titles text[];
  v_history jsonb;
begin
  v_email := lower(trim(coalesce(p_email, '')));
  if v_email = '' or position('@' in v_email) < 2 then
    raise exception 'A valid email address is required';
  end if;

  v_display_name := coalesce(nullif(trim(p_display_name), ''), split_part(v_email, '@', 1));
  v_playlist := coalesce(p_playlist, '[]'::jsonb);
  v_ids := coalesce(p_playlist_ids, '{}');
  v_titles := coalesce(p_playlist_titles, '{}');
  v_history := coalesce(p_listening_history, '[]'::jsonb);

  select * into v_existing
  from public.users
  where email = v_email;

  if not found then
    insert into public.users (
      email,
      display_name,
      age_verified,
      playlist,
      playlist_ids,
      playlist_titles,
      playlist_count,
      last_played_track,
      listening_history,
      device_info,
      last_login_at,
      updated_at
    )
    values (
      v_email,
      v_display_name,
      coalesce(p_age_verified, true),
      v_playlist,
      v_ids,
      v_titles,
      coalesce(array_length(v_ids, 1), 0),
      p_last_played_track,
      v_history,
      coalesce(p_device_info, '{}'::jsonb),
      now(),
      now()
    )
    returning * into v_row;

    return jsonb_build_object(
      'is_new', true,
      'id', v_row.id,
      'email', v_row.email,
      'display_name', v_row.display_name,
      'playlist_ids', v_row.playlist_ids,
      'playlist_titles', v_row.playlist_titles,
      'playlist_count', v_row.playlist_count,
      'last_login_at', v_row.last_login_at
    );
  end if;

  if p_sync_playlist then
    update public.users
    set
      display_name = coalesce(v_display_name, v_existing.display_name),
      age_verified = coalesce(p_age_verified, v_existing.age_verified),
      playlist = v_playlist,
      playlist_ids = v_ids,
      playlist_titles = v_titles,
      playlist_count = coalesce(array_length(v_ids, 1), 0),
      last_played_track = coalesce(p_last_played_track, v_existing.last_played_track),
      listening_history = case
        when jsonb_array_length(v_history) > 0 then v_history
        else v_existing.listening_history
      end,
      device_info = coalesce(p_device_info, '{}'::jsonb),
      updated_at = now()
    where id = v_existing.id
    returning * into v_row;
  else
    update public.users
    set
      display_name = coalesce(v_display_name, v_existing.display_name),
      age_verified = coalesce(p_age_verified, v_existing.age_verified),
      device_info = coalesce(p_device_info, '{}'::jsonb),
      last_login_at = now(),
      updated_at = now()
    where id = v_existing.id
    returning * into v_row;
  end if;

  return jsonb_build_object(
    'is_new', false,
    'id', v_row.id,
    'email', v_row.email,
    'display_name', v_row.display_name,
    'playlist_ids', v_row.playlist_ids,
    'playlist_titles', v_row.playlist_titles,
    'playlist_count', v_row.playlist_count,
    'last_login_at', v_row.last_login_at
  );
end;
$$;

revoke all on function public.sync_user_session(
  text, text, boolean, jsonb, text[], text[], jsonb, text, jsonb, boolean
) from public;

grant execute on function public.sync_user_session(
  text, text, boolean, jsonb, text[], text[], jsonb, text, jsonb, boolean
) to anon, authenticated;

-- Separate table for audio/story suggestions submitted from the Suggest modal
create table if not exists public.suggestions (
  id uuid primary key default gen_random_uuid(),
  suggestion text not null check (char_length(trim(suggestion)) > 0 and char_length(suggestion) <= 4000),
  user_email text,
  current_track text,
  device_info jsonb not null default '{}'::jsonb,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists idx_suggestions_created_at on public.suggestions (created_at desc);

alter table public.suggestions enable row level security;

revoke all on table public.suggestions from anon, authenticated;
grant insert on table public.suggestions to anon, authenticated;

drop policy if exists "Allow public insert on suggestions" on public.suggestions;
create policy "Allow public insert on suggestions"
on public.suggestions
for insert
to anon, authenticated
with check (char_length(trim(suggestion)) > 0 and char_length(suggestion) <= 4000);
