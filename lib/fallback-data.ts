import type { BlogPost, Certificate, GuestbookMessage, Profile, Project, Skill, TimelineItem } from './types';

export const fallbackProfile: Profile = {
  full_name: 'Fauzi Bondan Prihananto',
  headline: 'Informatics Student & Web Developer in Progress',
  bio: 'Mahasiswa Informatika semester 7 yang tertarik pada pengembangan web modern, perancangan database, UI/UX, dan software engineering. Saya percaya teknologi yang baik bukan hanya berjalan dengan benar, tetapi juga terasa rapi, cepat, elegan, dan bermakna.',
  university: 'Universitas / Kampus Kamu',
  major: 'Informatika',
  semester: 7,
  location: 'Indonesia',
  email: 'fauzi@example.com',
  github_url: 'https://github.com/username-kamu',
  linkedin_url: 'https://linkedin.com/in/username-kamu',
  instagram_url: 'https://instagram.com/username-kamu',
  cv_url: '/cv/fauzi-bondan-prihananto-cv-placeholder.txt',
  status: 'Building my personal digital universe'
};

export const fallbackProjects: Project[] = [
  {
    title: 'Fauzi OS',
    slug: 'fauzi-os',
    short_description: 'Personal digital universe berbasis Next.js, Supabase, dan liquid glass interface.',
    full_description: 'Website personal premium yang menggabungkan portfolio, lab, archive, blog, guestbook, dan admin dashboard.',
    problem: 'Portfolio mahasiswa sering terlihat statis dan kurang menunjukkan karakter teknis maupun visual.',
    solution: 'Membangun pengalaman personal seperti operating system dengan admin dashboard dan konten dinamis.',
    role: 'Full-stack developer, UI designer, database designer',
    status: 'Development',
    category: 'Personal Website',
    tech_stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    featured: true
  },
  {
    title: 'Student Management Dashboard',
    slug: 'student-management-dashboard',
    short_description: 'Dashboard akademik untuk mengelola data mahasiswa, kelas, dan laporan.',
    full_description: 'Konsep sistem akademik dengan autentikasi, role, dan CRUD database.',
    problem: 'Pengelolaan data akademik membutuhkan sistem yang rapi dan mudah digunakan.',
    solution: 'Mendesain dashboard modular dengan basis data relasional.',
    role: 'Frontend & database designer',
    status: 'Concept',
    category: 'Web Application',
    tech_stack: ['React', 'PostgreSQL', 'Supabase'],
    featured: true
  },
  {
    title: 'Liquid Glass UI Lab',
    slug: 'liquid-glass-ui-lab',
    short_description: 'Eksperimen visual untuk card, button, cursor glow, dan micro-interaction.',
    full_description: 'Playground desain antarmuka futuristik dengan efek glassmorphism dan animasi halus.',
    problem: 'Banyak UI terlihat generik dan tidak punya identitas visual.',
    solution: 'Mengeksplorasi visual system yang konsisten, premium, dan tidak berlebihan.',
    role: 'UI experimenter',
    status: 'Ongoing',
    category: 'UI Experiment',
    tech_stack: ['Tailwind CSS', 'Framer Motion'],
    featured: true
  }
];

export const fallbackSkills: Skill[] = [
  { name: 'HTML', category: 'Frontend', level: 'Confident', description: 'Semantic structure and accessibility basics', order_index: 1 },
  { name: 'CSS', category: 'Frontend', level: 'Confident', description: 'Responsive layout, animation, and visual polish', order_index: 2 },
  { name: 'JavaScript', category: 'Frontend', level: 'Comfortable', description: 'DOM, async logic, and interaction patterns', order_index: 3 },
  { name: 'TypeScript', category: 'Frontend', level: 'Currently Learning', description: 'Typed application structure', order_index: 4 },
  { name: 'React', category: 'Frontend', level: 'Comfortable', description: 'Component-driven UI development', order_index: 5 },
  { name: 'Next.js', category: 'Frontend', level: 'Currently Learning', description: 'App Router, routing, data fetching, deployment', order_index: 6 },
  { name: 'Supabase', category: 'Backend', level: 'Currently Learning', description: 'Postgres, Auth, Storage, Realtime', order_index: 7 },
  { name: 'PostgreSQL', category: 'Database', level: 'Comfortable', description: 'Relational modeling and SQL queries', order_index: 8 },
  { name: 'Git & GitHub', category: 'Tools', level: 'Comfortable', description: 'Version control and project publishing', order_index: 9 },
  { name: 'UI/UX', category: 'Design', level: 'Confident', description: 'Modern interface, layout, and visual identity', order_index: 10 }
];

export const fallbackTimeline: TimelineItem[] = [
  { year: 2021, title: 'Started Informatics Journey', description: 'Memulai perjalanan sebagai mahasiswa Informatika dan mengenal dasar pemrograman.', type: 'Education', icon: 'Sparkles' },
  { year: 2022, title: 'Programming Fundamentals', description: 'Mendalami logika, algoritma, struktur data, dan cara berpikir komputasional.', type: 'Learning', icon: 'Code' },
  { year: 2023, title: 'Web Development Exploration', description: 'Mulai mengeksplorasi HTML, CSS, JavaScript, desain antarmuka, dan aplikasi web.', type: 'Web', icon: 'Globe' },
  { year: 2024, title: 'Academic Projects', description: 'Mengerjakan project kuliah dan memahami pentingnya struktur database serta dokumentasi.', type: 'Project', icon: 'Boxes' },
  { year: 2025, title: 'Software Engineering Mindset', description: 'Membangun kebiasaan berpikir sistematis, reusable, dan berorientasi pengalaman pengguna.', type: 'Growth', icon: 'Rocket' },
  { year: 2026, title: 'Fauzi OS', description: 'Membangun identitas digital personal yang premium, dinamis, dan out of the box.', type: 'Personal Brand', icon: 'Orbit' }
];

export const fallbackCertificates: Certificate[] = [
  { title: 'Frontend Development Learning Path', issuer: 'Self Learning Archive', category: 'Course', issue_date: '2026-01-01' },
  { title: 'Database Design Notes', issuer: 'Personal Archive', category: 'Documentation', issue_date: '2026-02-01' },
  { title: 'UI Experiment Collection', issuer: 'Fauzi Lab', category: 'Experiment', issue_date: '2026-03-01' }
];

export const fallbackBlogPosts: BlogPost[] = [
  {
    title: 'Why I Built Fauzi OS',
    slug: 'why-i-built-fauzi-os',
    excerpt: 'Catatan tentang membangun website personal yang bukan hanya portfolio, tetapi digital identity system.',
    content: 'Fauzi OS dibangun sebagai ruang digital yang menggabungkan identitas, project, eksperimen, catatan, dan perjalanan belajar.',
    category: 'Reflection',
    tags: ['portfolio', 'personal-branding', 'web-development'],
    published: true,
    published_at: '2026-06-01'
  },
  {
    title: 'Learning Supabase as an Informatics Student',
    slug: 'learning-supabase-as-an-informatics-student',
    excerpt: 'Bagaimana Supabase membantu memahami database, auth, dan backend modern secara praktis.',
    content: 'Supabase membuat pengembangan backend terasa lebih cepat karena menyediakan Postgres, Auth, Storage, dan API yang siap dipakai.',
    category: 'Learning',
    tags: ['supabase', 'database', 'backend'],
    published: true,
    published_at: '2026-06-10'
  }
];

export const fallbackGuestbook: GuestbookMessage[] = [
  { name: 'Visitor', message: 'Website ini punya vibe yang premium dan beda dari portfolio biasa.', mood: '✨', visitor_type: 'Visitor', origin: 'Internet', is_approved: true },
  { name: 'Developer Friend', message: 'Konsep Fauzi OS keren, apalagi ada admin dashboard dan lab eksperimen.', mood: '🚀', visitor_type: 'Developer', origin: 'Community', is_approved: true }
];
