import Link from 'next/link';
import { BookOpen, Boxes, Mail, MessageSquare, Sparkles, Trophy } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

const cards = [
  { table: 'projects', label: 'Projects', href: '/admin/projects', icon: Boxes },
  { table: 'skills', label: 'Skills', href: '/admin/skills', icon: Sparkles },
  { table: 'certificates', label: 'Certificates', href: '/admin/certificates', icon: Trophy },
  { table: 'blog_posts', label: 'Blog Posts', href: '/admin/blog', icon: BookOpen },
  { table: 'guestbook', label: 'Guestbook', href: '/admin/guestbook', icon: MessageSquare },
  { table: 'contact_messages', label: 'Messages', href: '/admin/messages', icon: Mail }
];

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const counts = await Promise.all(cards.map(async (card) => {
    if (!supabase) return [card.table, 0] as const;
    const { count } = await supabase.from(card.table).select('*', { count: 'exact', head: true });
    return [card.table, count || 0] as const;
  }));
  const countMap = Object.fromEntries(counts);

  return (
    <div className="space-y-8">
      <div>
        <p className="section-kicker">Command Center</p>
        <h1 className="font-display text-4xl font-semibold text-white">Admin Dashboard</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">Kelola semua isi website langsung dari dashboard: project, skill, timeline, archive, blog, guestbook, dan pesan kontak.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link href={card.href} key={card.table} className="glass-panel p-6 transition hover:-translate-y-1 hover:border-cyan/30">
              <div className="mb-6 flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan"><Icon className="h-5 w-5" /></div>
                <span className="font-display text-3xl font-semibold text-white">{countMap[card.table] || 0}</span>
              </div>
              <p className="font-display text-xl font-semibold text-white">{card.label}</p>
              <p className="mt-2 text-sm text-zinc-500">Manage {card.label.toLowerCase()}</p>
            </Link>
          );
        })}
      </div>
      <div className="glass-panel p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Next Steps</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-zinc-400">
          <li>Edit profile dan ganti data fallback dengan data asli.</li>
          <li>Tambah project utama dan upload screenshot ke Supabase Storage.</li>
          <li>Approve pesan guestbook yang layak tampil.</li>
          <li>Update setting status website sesuai kondisi terbaru.</li>
        </ol>
      </div>
    </div>
  );
}
