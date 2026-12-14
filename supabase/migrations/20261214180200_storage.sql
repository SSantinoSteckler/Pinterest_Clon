-- Run after the database migrations. Public downloads are needed for pin and
-- avatar URLs; uploads and deletes still require the server's service role key.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'pinterest-clon',
  'pinterest-clon',
  true,
  4194304,
  array['image/jpeg', 'image/png']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
