-- Fauzi OS Supabase Schema
-- Jalankan file ini di Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamp with time zone default now()
);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid()
  );
$$;

create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  headline text,
  bio text,
  university text,
  major text,
  semester int,
  location text,
  email text,
  github_url text,
  linkedin_url text,
  instagram_url text,
  cv_url text,
  status text,
  created_at timestamp with time zone default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  short_description text,
  full_description text,
  problem text,
  solution text,
  role text,
  status text,
  category text,
  tech_stack text[],
  image_url text,
  live_url text,
  github_url text,
  featured boolean default false,
  start_date date,
  end_date date,
  created_at timestamp with time zone default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  level text,
  description text,
  icon text,
  order_index int default 0,
  created_at timestamp with time zone default now()
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text,
  type text,
  description text,
  start_date date,
  end_date date,
  is_current boolean default false,
  location text,
  created_at timestamp with time zone default now()
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  major text,
  degree text,
  start_year int,
  end_year int,
  description text,
  created_at timestamp with time zone default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text,
  issue_date date,
  credential_url text,
  image_url text,
  category text,
  created_at timestamp with time zone default now()
);

create table if not exists public.timeline (
  id uuid primary key default gen_random_uuid(),
  year int,
  title text not null,
  description text,
  type text,
  icon text,
  created_at timestamp with time zone default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image_url text,
  category text,
  tags text[],
  published boolean default false,
  published_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

create table if not exists public.guestbook (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  message text not null,
  mood text,
  visitor_type text,
  origin text,
  is_approved boolean default false,
  created_at timestamp with time zone default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  category text,
  message text not null,
  is_read boolean default false,
  created_at timestamp with time zone default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value text,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.admin_users enable row level security;
alter table public.profile enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.experiences enable row level security;
alter table public.education enable row level security;
alter table public.certificates enable row level security;
alter table public.timeline enable row level security;
alter table public.blog_posts enable row level security;
alter table public.guestbook enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings enable row level security;

-- Drop policies safely for repeatable setup
drop policy if exists "Admins can manage admin users" on public.admin_users;
drop policy if exists "Public can read profile" on public.profile;
drop policy if exists "Admins can manage profile" on public.profile;
drop policy if exists "Public can read projects" on public.projects;
drop policy if exists "Admins can manage projects" on public.projects;
drop policy if exists "Public can read skills" on public.skills;
drop policy if exists "Admins can manage skills" on public.skills;
drop policy if exists "Public can read experiences" on public.experiences;
drop policy if exists "Admins can manage experiences" on public.experiences;
drop policy if exists "Public can read education" on public.education;
drop policy if exists "Admins can manage education" on public.education;
drop policy if exists "Public can read certificates" on public.certificates;
drop policy if exists "Admins can manage certificates" on public.certificates;
drop policy if exists "Public can read timeline" on public.timeline;
drop policy if exists "Admins can manage timeline" on public.timeline;
drop policy if exists "Public can read published blog posts" on public.blog_posts;
drop policy if exists "Admins can manage blog posts" on public.blog_posts;
drop policy if exists "Public can read approved guestbook" on public.guestbook;
drop policy if exists "Public can insert guestbook" on public.guestbook;
drop policy if exists "Admins can manage guestbook" on public.guestbook;
drop policy if exists "Public can insert contact messages" on public.contact_messages;
drop policy if exists "Admins can manage contact messages" on public.contact_messages;
drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Admins can manage site settings" on public.site_settings;

-- Admin table
create policy "Admins can manage admin users"
on public.admin_users for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Public read + admin manage policies
create policy "Public can read profile" on public.profile for select to anon, authenticated using (true);
create policy "Admins can manage profile" on public.profile for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read projects" on public.projects for select to anon, authenticated using (true);
create policy "Admins can manage projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read skills" on public.skills for select to anon, authenticated using (true);
create policy "Admins can manage skills" on public.skills for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read experiences" on public.experiences for select to anon, authenticated using (true);
create policy "Admins can manage experiences" on public.experiences for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read education" on public.education for select to anon, authenticated using (true);
create policy "Admins can manage education" on public.education for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read certificates" on public.certificates for select to anon, authenticated using (true);
create policy "Admins can manage certificates" on public.certificates for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read timeline" on public.timeline for select to anon, authenticated using (true);
create policy "Admins can manage timeline" on public.timeline for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read published blog posts" on public.blog_posts for select to anon, authenticated using (published = true or public.is_admin());
create policy "Admins can manage blog posts" on public.blog_posts for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read approved guestbook" on public.guestbook for select to anon, authenticated using (is_approved = true or public.is_admin());
create policy "Public can insert guestbook" on public.guestbook for insert to anon, authenticated with check (is_approved = false);
create policy "Admins can manage guestbook" on public.guestbook for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can insert contact messages" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "Admins can manage contact messages" on public.contact_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read site settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Admins can manage site settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Seed data. Bisa dihapus atau diedit.
insert into public.profile (full_name, headline, bio, university, major, semester, location, email, github_url, linkedin_url, instagram_url, cv_url, status)
values (
  'Fauzi Bondan Prihananto',
  'Informatics Student & Web Developer in Progress',
  'Mahasiswa Informatika semester 7 yang tertarik pada pengembangan web modern, perancangan database, UI/UX, dan software engineering. Saya percaya teknologi yang baik bukan hanya berjalan dengan benar, tetapi juga terasa rapi, cepat, elegan, dan bermakna.',
  'Universitas / Kampus Kamu',
  'Informatika',
  7,
  'Indonesia',
  'fauzi@example.com',
  'https://github.com/username-kamu',
  'https://linkedin.com/in/username-kamu',
  'https://instagram.com/username-kamu',
  '/cv/fauzi-bondan-prihananto-cv-placeholder.txt',
  'Building my personal digital universe'
)
on conflict do nothing;

insert into public.projects (title, slug, short_description, full_description, problem, solution, role, status, category, tech_stack, featured)
values
('Fauzi OS', 'fauzi-os', 'Personal digital universe berbasis Next.js, Supabase, dan liquid glass interface.', 'Website personal premium yang menggabungkan portfolio, lab, archive, blog, guestbook, dan admin dashboard.', 'Portfolio mahasiswa sering terlihat statis dan kurang menunjukkan karakter teknis maupun visual.', 'Membangun pengalaman personal seperti operating system dengan admin dashboard dan konten dinamis.', 'Full-stack developer, UI designer, database designer', 'Development', 'Personal Website', array['Next.js','TypeScript','Tailwind CSS','Supabase','Vercel'], true),
('Student Management Dashboard', 'student-management-dashboard', 'Dashboard akademik untuk mengelola data mahasiswa, kelas, dan laporan.', 'Konsep sistem akademik dengan autentikasi, role, dan CRUD database.', 'Pengelolaan data akademik membutuhkan sistem yang rapi dan mudah digunakan.', 'Mendesain dashboard modular dengan basis data relasional.', 'Frontend & database designer', 'Concept', 'Web Application', array['React','PostgreSQL','Supabase'], true),
('Liquid Glass UI Lab', 'liquid-glass-ui-lab', 'Eksperimen visual untuk card, button, cursor glow, dan micro-interaction.', 'Playground desain antarmuka futuristik dengan efek glassmorphism dan animasi halus.', 'Banyak UI terlihat generik dan tidak punya identitas visual.', 'Mengeksplorasi visual system yang konsisten, premium, dan tidak berlebihan.', 'UI experimenter', 'Ongoing', 'UI Experiment', array['Tailwind CSS','Framer Motion'], true)
on conflict (slug) do nothing;

insert into public.skills (name, category, level, description, order_index)
values
('HTML', 'Frontend', 'Confident', 'Semantic structure and accessibility basics', 1),
('CSS', 'Frontend', 'Confident', 'Responsive layout, animation, and visual polish', 2),
('JavaScript', 'Frontend', 'Comfortable', 'DOM, async logic, and interaction patterns', 3),
('TypeScript', 'Frontend', 'Currently Learning', 'Typed application structure', 4),
('React', 'Frontend', 'Comfortable', 'Component-driven UI development', 5),
('Next.js', 'Frontend', 'Currently Learning', 'App Router, routing, data fetching, deployment', 6),
('Supabase', 'Backend', 'Currently Learning', 'Postgres, Auth, Storage, Realtime', 7),
('PostgreSQL', 'Database', 'Comfortable', 'Relational modeling and SQL queries', 8),
('Git & GitHub', 'Tools', 'Comfortable', 'Version control and project publishing', 9),
('UI/UX', 'Design', 'Confident', 'Modern interface, layout, and visual identity', 10)
on conflict do nothing;

insert into public.timeline (year, title, description, type, icon)
values
(2021, 'Started Informatics Journey', 'Memulai perjalanan sebagai mahasiswa Informatika dan mengenal dasar pemrograman.', 'Education', 'Sparkles'),
(2022, 'Programming Fundamentals', 'Mendalami logika, algoritma, struktur data, dan cara berpikir komputasional.', 'Learning', 'Code'),
(2023, 'Web Development Exploration', 'Mulai mengeksplorasi HTML, CSS, JavaScript, desain antarmuka, dan aplikasi web.', 'Web', 'Globe'),
(2024, 'Academic Projects', 'Mengerjakan project kuliah dan memahami pentingnya struktur database serta dokumentasi.', 'Project', 'Boxes'),
(2025, 'Software Engineering Mindset', 'Membangun kebiasaan berpikir sistematis, reusable, dan berorientasi pengalaman pengguna.', 'Growth', 'Rocket'),
(2026, 'Fauzi OS', 'Membangun identitas digital personal yang premium, dinamis, dan out of the box.', 'Personal Brand', 'Orbit')
on conflict do nothing;

insert into public.certificates (title, issuer, issue_date, category)
values
('Frontend Development Learning Path', 'Self Learning Archive', '2026-01-01', 'Course'),
('Database Design Notes', 'Personal Archive', '2026-02-01', 'Documentation'),
('UI Experiment Collection', 'Fauzi Lab', '2026-03-01', 'Experiment')
on conflict do nothing;

insert into public.blog_posts (title, slug, excerpt, content, category, tags, published, published_at)
values
('Why I Built Fauzi OS', 'why-i-built-fauzi-os', 'Catatan tentang membangun website personal yang bukan hanya portfolio, tetapi digital identity system.', 'Fauzi OS dibangun sebagai ruang digital yang menggabungkan identitas, project, eksperimen, catatan, dan perjalanan belajar.', 'Reflection', array['portfolio','personal-branding','web-development'], true, '2026-06-01'),
('Learning Supabase as an Informatics Student', 'learning-supabase-as-an-informatics-student', 'Bagaimana Supabase membantu memahami database, auth, dan backend modern secara praktis.', 'Supabase membuat pengembangan backend terasa lebih cepat karena menyediakan Postgres, Auth, Storage, dan API yang siap dipakai.', 'Learning', array['supabase','database','backend'], true, '2026-06-10')
on conflict (slug) do nothing;

insert into public.guestbook (name, message, mood, visitor_type, origin, is_approved)
values
('Visitor', 'Website ini punya vibe yang premium dan beda dari portfolio biasa.', '✨', 'Visitor', 'Internet', true),
('Developer Friend', 'Konsep Fauzi OS keren, apalagi ada admin dashboard dan lab eksperimen.', '🚀', 'Developer', 'Community', true)
on conflict do nothing;

insert into public.site_settings (key, value)
values
('current_status', 'Building my personal digital universe'),
('hero_mode', 'luxury'),
('available_for', 'Internship, Collaboration, Web Projects')
on conflict (key) do nothing;
