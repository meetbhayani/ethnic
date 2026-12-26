alter table public.fabrics
  add column if not exists video_url text not null default '';
alter table public.fabrics
  add column if not exists video_position integer not null default 999;

-- Product videos are stored in the existing public fabric-images bucket.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'fabric-images',
  'fabric-images',
  true,
  104857600,
  null
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
