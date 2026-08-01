-- ============================================================
-- PORTFOLIO DESIGNER - SUPABASE MIGRATIONS
-- Execute este SQL no Supabase SQL Editor
-- ============================================================

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null default '',
  role text not null default 'Designer',
  bio text default '',
  description text default '',
  avatar_url text default '',
  banner_url text default '',
  resume_url text default '',
  city text default '',
  email text default '',
  whatsapp text default '',
  instagram text default '',
  linkedin text default '',
  behance text default '',
  dribbble text default '',
  github text default '',
  website text default '',
  specialties text[] default '{}',
  is_admin boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. CATEGORIES
create table if not exists public.categories (
  id uuid default gen_random_uuid() primary key,
  name text not null unique,
  slug text not null unique,
  description text default '',
  color text default '#6366f1',
  icon text default '',
  order_index integer default 0,
  created_at timestamptz default now()
);

-- 3. SKILLS
create table if not exists public.skills (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  level integer default 80 check (level >= 0 and level <= 100),
  type text check (type in ('hard', 'soft')) default 'hard',
  category text default '',
  icon text default '',
  order_index integer default 0,
  created_at timestamptz default now()
);

-- 4. TAGS
create table if not exists public.tags (
  id uuid default gen_random_uuid() primary key,
  name text not null unique,
  slug text not null unique,
  created_at timestamptz default now()
);

-- 5. PROJECTS
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  short_description text default '',
  description text default '',
  category_id uuid references public.categories(id) on delete set null,
  client text default '',
  year integer,
  duration text default '',
  tools text[] default '{}',
  external_url text default '',
  github_url text default '',
  behance_url text default '',
  figma_url text default '',
  video_url text default '',
  cover_url text default '',
  status text check (status in ('published', 'draft')) default 'draft',
  featured boolean default false,
  order_index integer default 0,
  views integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 6. PROJECT IMAGES
create table if not exists public.project_images (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  url text not null,
  alt text default '',
  order_index integer default 0,
  created_at timestamptz default now()
);

-- 7. PROJECT TAGS (junction)
create table if not exists public.project_tags (
  project_id uuid references public.projects(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key (project_id, tag_id)
);

-- 8. SOCIAL LINKS
create table if not exists public.social_links (
  id uuid default gen_random_uuid() primary key,
  platform text not null,
  url text not null,
  icon text default '',
  order_index integer default 0,
  visible boolean default true,
  created_at timestamptz default now()
);

-- 9. MESSAGES
create table if not exists public.messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- 10. SETTINGS
create table if not exists public.settings (
  id uuid default gen_random_uuid() primary key,
  key text not null unique,
  value text default '',
  type text default 'text',
  updated_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.skills enable row level security;
alter table public.tags enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.project_tags enable row level security;
alter table public.social_links enable row level security;
alter table public.messages enable row level security;
alter table public.settings enable row level security;

-- Helper: shorthand para checar admin
-- (reutilizado em todas as políticas abaixo)

-- PROFILES RLS
create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Admin can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- CATEGORIES RLS
create policy "Categories are viewable by everyone"
  on public.categories for select using (true);

create policy "Admin can insert categories"
  on public.categories for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can update categories"
  on public.categories for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete categories"
  on public.categories for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- SKILLS RLS
create policy "Skills are viewable by everyone"
  on public.skills for select using (true);

create policy "Admin can insert skills"
  on public.skills for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can update skills"
  on public.skills for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete skills"
  on public.skills for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- TAGS RLS
create policy "Tags are viewable by everyone"
  on public.tags for select using (true);

create policy "Admin can insert tags"
  on public.tags for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can update tags"
  on public.tags for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete tags"
  on public.tags for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- PROJECTS RLS
create policy "Published projects are viewable by everyone"
  on public.projects for select
  using (
    status = 'published'
    or exists (select 1 from public.profiles where id = auth.uid() and is_admin = true)
  );

create policy "Admin can insert projects"
  on public.projects for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can update projects"
  on public.projects for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete projects"
  on public.projects for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- PROJECT IMAGES RLS
create policy "Project images are viewable by everyone"
  on public.project_images for select using (true);

create policy "Admin can insert project images"
  on public.project_images for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can update project images"
  on public.project_images for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete project images"
  on public.project_images for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- PROJECT TAGS RLS
create policy "Project tags are viewable by everyone"
  on public.project_tags for select using (true);

create policy "Admin can insert project tags"
  on public.project_tags for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete project tags"
  on public.project_tags for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- SOCIAL LINKS RLS
create policy "Social links are viewable by everyone"
  on public.social_links for select using (true);

create policy "Admin can insert social links"
  on public.social_links for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can update social links"
  on public.social_links for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete social links"
  on public.social_links for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- MESSAGES RLS
create policy "Anyone can insert messages"
  on public.messages for insert with check (true);

create policy "Only admin can read messages"
  on public.messages for select
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Only admin can update messages"
  on public.messages for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Only admin can delete messages"
  on public.messages for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- SETTINGS RLS
create policy "Settings are viewable by everyone"
  on public.settings for select using (true);

create policy "Admin can insert settings"
  on public.settings for insert
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can update settings"
  on public.settings for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true))
  with check (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

create policy "Admin can delete settings"
  on public.settings for delete
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================

insert into storage.buckets (id, name, public) values
  ('avatars', 'avatars', true),
  ('projects', 'projects', true),
  ('banners', 'banners', true),
  ('documents', 'documents', true)
on conflict (id) do nothing;

-- Storage Policies
-- Leitura pública para todos os buckets (imagens, banners, documentos)
create policy "Public read access for avatars"
  on storage.objects for select using (bucket_id = 'avatars');

create policy "Authenticated users can upload avatars"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.uid() is not null);

create policy "Authenticated users can update avatars"
  on storage.objects for update
  using (bucket_id = 'avatars' and auth.uid() is not null)
  with check (bucket_id = 'avatars' and auth.uid() is not null);

create policy "Authenticated users can delete avatars"
  on storage.objects for delete
  using (bucket_id = 'avatars' and auth.uid() is not null);

create policy "Public read access for projects"
  on storage.objects for select using (bucket_id = 'projects');

create policy "Authenticated users can upload projects"
  on storage.objects for insert
  with check (bucket_id = 'projects' and auth.uid() is not null);

create policy "Authenticated users can update projects"
  on storage.objects for update
  using (bucket_id = 'projects' and auth.uid() is not null)
  with check (bucket_id = 'projects' and auth.uid() is not null);

create policy "Authenticated users can delete projects"
  on storage.objects for delete
  using (bucket_id = 'projects' and auth.uid() is not null);

create policy "Public read access for banners"
  on storage.objects for select using (bucket_id = 'banners');

create policy "Authenticated users can upload banners"
  on storage.objects for insert
  with check (bucket_id = 'banners' and auth.uid() is not null);

create policy "Authenticated users can update banners"
  on storage.objects for update
  using (bucket_id = 'banners' and auth.uid() is not null)
  with check (bucket_id = 'banners' and auth.uid() is not null);

create policy "Authenticated users can delete banners"
  on storage.objects for delete
  using (bucket_id = 'banners' and auth.uid() is not null);

create policy "Public read access for documents"
  on storage.objects for select using (bucket_id = 'documents');

create policy "Authenticated users can upload documents"
  on storage.objects for insert
  with check (bucket_id = 'documents' and auth.uid() is not null);

create policy "Authenticated users can delete documents"
  on storage.objects for delete
  using (bucket_id = 'documents' and auth.uid() is not null);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''), new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger projects_updated_at
  before update on public.projects
  for each row execute procedure update_updated_at();

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure update_updated_at();

-- ============================================================
-- SEED DATA - CATEGORIES
-- ============================================================

insert into public.categories (name, slug, color, order_index) values
  ('UI Design', 'ui-design', '#6366f1', 1),
  ('UX Design', 'ux-design', '#8b5cf6', 2),
  ('Branding', 'branding', '#ec4899', 3),
  ('Social Media', 'social-media', '#f59e0b', 4),
  ('Motion', 'motion', '#10b981', 5),
  ('Landing Pages', 'landing-pages', '#3b82f6', 6),
  ('Identidade Visual', 'identidade-visual', '#ef4444', 7),
  ('Impressos', 'impressos', '#14b8a6', 8),
  ('Web Design', 'web-design', '#6366f1', 9)
on conflict (slug) do nothing;

-- ============================================================
-- SEED DATA - SETTINGS
-- ============================================================

insert into public.settings (key, value, type) values
  ('site_title', 'Portfolio Designer', 'text'),
  ('site_description', 'Designer profissional especializado em UI/UX', 'text'),
  ('primary_color', '#6366f1', 'color'),
  ('theme', 'dark', 'text'),
  ('google_analytics', '', 'text'),
  ('og_image', '', 'text')
on conflict (key) do nothing;
