create table if not exists public.hero_garments (
  id text primary key,
  label text not null,
  short_label text not null default '',
  image_url text not null,
  href text not null default '/collections',
  fabric_note text not null default '',
  rest_x double precision not null default 0,
  rest_z double precision not null default -0.08,
  rest_scale double precision not null default 0.86,
  world_height double precision not null default 2.75,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.hero_garments
  (id,label,short_label,image_url,href,fabric_note,rest_x,rest_z,rest_scale,world_height,sort_order,is_published)
values
  ('indo-western','Indo-Western','Indo-\nWestern','/images/hero-indowestern.png','/collections?category=indo-western','Jet Black Velvet · Hand-Set Crystal & Cutdana',-1.24,-0.05,0.84,2.72,0,true),
  ('kurta','Embroidered Kurta','Embroidered\nKurta','/images/hero-kurta.png','/collections?category=kurta','Charcoal Silk-Chanderi · Silver & Gunmetal Zari',-0.41,-0.07,0.85,2.75,1,true),
  ('sherwani','Royal Sherwani','Royal\nSherwani','/images/hero-sherwani.png','/collections?category=sherwani','Ivory Raw Silk · Antique Gold Hand-Embellishment',0.42,-0.09,0.90,2.90,2,true),
  ('indo-western-classic','Classic Indo-Western','Classic\nIndo-Western','/images/hero-indowestern-classic.png','/collections?category=indo-western','Matte Jet Black · Silver Micro-Bead & Cutdana',1.25,-0.11,0.84,2.68,3,true)
on conflict (id) do nothing;

alter table public.hero_garments enable row level security;

drop policy if exists "Public can read published hero garments" on public.hero_garments;
create policy "Public can read published hero garments"
  on public.hero_garments for select using (is_published or public.is_admin());

drop policy if exists "Admins can insert hero garments" on public.hero_garments;
create policy "Admins can insert hero garments"
  on public.hero_garments for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins can update hero garments" on public.hero_garments;
create policy "Admins can update hero garments"
  on public.hero_garments for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete hero garments" on public.hero_garments;
create policy "Admins can delete hero garments"
  on public.hero_garments for delete to authenticated using (public.is_admin());
