-- Google does not provide birthdate, gender or country. Keep those fields
-- empty until the user supplies them in account settings.
alter table public.users
  add column if not exists google_sub text;

create unique index if not exists users_google_sub_idx
  on public.users (google_sub)
  where google_sub is not null;

alter table public.users
  alter column password drop not null,
  alter column country_id drop not null,
  alter column birthdate drop not null,
  alter column gender_id drop not null;
