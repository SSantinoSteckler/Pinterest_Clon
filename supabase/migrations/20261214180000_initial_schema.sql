-- Reconstructed from the SQL queries in client/backend/models. The API uses its own
-- authentication and connects directly to Postgres; Supabase Auth is not used.
create extension if not exists pg_trgm with schema public;

create table public.account_types (
  id smallint primary key,
  name text not null unique
);

create table public.post_types (
  id smallint primary key,
  name text not null unique
);

create table public.genders (
  id uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table public.languages (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  abbreviation text not null unique check (char_length(abbreviation) = 2)
);

create table public.countries (
  id uuid primary key default gen_random_uuid(),
  prefix text not null unique,
  name text not null unique
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  poster text not null
);

insert into public.account_types (id, name) values
  (1, 'Personal'), (2, 'Business');
insert into public.post_types (id, name) values (1, 'Image');

create table public.users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  email_address text not null unique,
  password text not null,
  country_id uuid not null references public.countries(id),
  lang_id uuid not null references public.languages(id),
  birthdate date not null,
  gender_id uuid not null references public.genders(id),
  account_type_id smallint not null default 1 references public.account_types(id),
  created_at timestamptz not null default now(),
  name text,
  surname text,
  about_you text,
  website text,
  avatar text,
  avatar_background text not null default '#e60023',
  avatar_letter text not null default '?',
  avatar_letter_color text not null default '#ffffff',
  verified boolean not null default false,
  private_account boolean not null default false,
  two_factor_authentication boolean not null default false
);

create unique index users_email_address_lower_idx on public.users (lower(email_address));
create unique index users_username_lower_idx on public.users (lower(username));

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null default '',
  description text not null default '',
  body text not null,
  type_id smallint not null default 1 references public.post_types(id),
  topics uuid[] not null default '{}',
  url text not null default '',
  alt_text text not null default '',
  adult_content boolean not null default false,
  created_at timestamptz not null default now()
);

create index posts_user_created_idx on public.posts (user_id, created_at);
create index posts_topics_idx on public.posts using gin (topics);
create index posts_title_trgm_idx on public.posts using gin (title gin_trgm_ops);
create index posts_description_trgm_idx on public.posts using gin (description gin_trgm_ops);

create table public.boards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text not null default '',
  cover text,
  created_at timestamptz not null default now()
);

create index boards_user_created_idx on public.boards (user_id, created_at);
create index boards_name_trgm_idx on public.boards using gin (name gin_trgm_ops);

create table public.board_posts (
  board_id uuid not null references public.boards(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (board_id, post_id)
);

create index board_posts_post_idx on public.board_posts (post_id);

create table public.saved_profile_posts (
  user_id uuid not null references public.users(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create index saved_profile_posts_post_idx on public.saved_profile_posts (post_id);

create table public.likes (
  user_id uuid not null references public.users(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create index likes_post_idx on public.likes (post_id);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create index comments_post_created_idx on public.comments (post_id, created_at);

create table public.comment_likes (
  comment_id uuid not null references public.comments(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id)
);

create table public.following_accounts (
  follower_id uuid not null references public.users(id) on delete cascade,
  following_id uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create index following_accounts_following_idx on public.following_accounts (following_id);

-- A deleted post also removes its joins through foreign key cascades. The
-- previous cover URL must be cleared so boards do not point to deleted media.
create function public.delete_post_and_update_boards(p_post_id uuid, p_user_id uuid)
returns text
language plpgsql
as $$
declare
  deleted_body text;
begin
  delete from public.posts
  where id = p_post_id and user_id = p_user_id
  returning body into deleted_body;

  if deleted_body is null then
    raise exception 'Post not found or not owned by user';
  end if;

  update public.boards set cover = null where cover = deleted_body;
  return deleted_body;
end;
$$;

-- The browser uses the Express API, not Supabase's public Data API. Prevent
-- anon/authenticated keys from reading password hashes or writing app data.
alter table public.account_types enable row level security;
alter table public.post_types enable row level security;
alter table public.genders enable row level security;
alter table public.languages enable row level security;
alter table public.countries enable row level security;
alter table public.categories enable row level security;
alter table public.users enable row level security;
alter table public.posts enable row level security;
alter table public.boards enable row level security;
alter table public.board_posts enable row level security;
alter table public.saved_profile_posts enable row level security;
alter table public.likes enable row level security;
alter table public.comments enable row level security;
alter table public.comment_likes enable row level security;
alter table public.following_accounts enable row level security;

revoke all on all tables in schema public from anon, authenticated;
revoke execute on function public.delete_post_and_update_boards(uuid, uuid) from public, anon, authenticated;
