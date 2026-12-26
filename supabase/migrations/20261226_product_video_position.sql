alter table public.fabrics
  add column if not exists video_position integer not null default 999;
