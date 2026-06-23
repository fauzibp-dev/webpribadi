# Fauzi OS — Personal Digital Universe

Starter project website personal untuk **Fauzi Bondan Prihananto** dengan tema modern, elegant, luxury, liquid glass, Supabase, admin dashboard, dan deployment-ready untuk Vercel.

## Fitur

- Next.js App Router + TypeScript
- Tailwind CSS custom luxury glass design
- Supabase Auth, Database, dan Storage-ready
- Admin login `/admin/login`
- Admin dashboard `/admin`
- CRUD admin untuk:
  - Projects
  - Skills
  - Timeline
  - Certificates
  - Blog Posts
  - Guestbook moderation
  - Contact Messages
  - Site Settings
- Public pages:
  - Home
  - About
  - Projects
  - Lab
  - Archive
  - Blog
  - Guestbook
  - Contact
- Fallback data lokal, jadi website tetap tampil meskipun Supabase belum diisi
- Schema SQL lengkap di folder `supabase/schema.sql`

## Cara menjalankan lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka:

```txt
http://localhost:3000
```

## Setup Supabase

1. Buat project di Supabase.
2. Buka **SQL Editor**.
3. Jalankan seluruh isi file:

```txt
supabase/schema.sql
```

4. Buka **Authentication > Users**, buat user admin manual dengan email dan password.
5. Ambil User UID dari user tersebut.
6. Jalankan SQL ini dengan UID admin kamu:

```sql
insert into public.admin_users (user_id, display_name)
values ('ISI_UID_ADMIN_KAMU', 'Fauzi Bondan Prihananto');
```

## Environment variables

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Untuk Vercel, isi key yang sama di **Project Settings > Environment Variables**.

## Deploy ke Vercel

1. Upload/push folder ini ke GitHub.
2. Import repository di Vercel.
3. Set environment variables.
4. Deploy.

## Login Admin

URL:

```txt
/admin/login
```

Masuk dengan email/password user Supabase Auth yang sudah kamu masukkan ke tabel `admin_users`.

## Catatan penting keamanan

- Jangan commit `.env.local` ke GitHub.
- Jangan gunakan service role key di frontend.
- Dashboard admin memakai Supabase Auth + RLS. User hanya dianggap admin kalau UID-nya ada di tabel `admin_users`.

## Struktur folder

```txt
app/                 Halaman Next.js App Router
components/          UI, sections, admin components
lib/                 Supabase client, data fallback, utility
public/              Static assets
supabase/schema.sql  Database schema + RLS policies
```

## Customisasi cepat

Edit data fallback di:

```txt
lib/fallback-data.ts
```

Edit warna dan efek glass di:

```txt
app/globals.css
```
