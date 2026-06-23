'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, Boxes, Home, LayoutDashboard, LogOut, Mail, MessageSquare, Settings, Sparkles, Trophy, User } from 'lucide-react';
import { createClient } from '@/lib/supabase/browser';
import { cn } from '@/lib/utils';

const items = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/profile', label: 'Profile', icon: User },
  { href: '/admin/projects', label: 'Projects', icon: Boxes },
  { href: '/admin/skills', label: 'Skills', icon: Sparkles },
  { href: '/admin/timeline', label: 'Timeline', icon: Home },
  { href: '/admin/certificates', label: 'Certificates', icon: Trophy },
  { href: '/admin/blog', label: 'Blog', icon: BookOpen },
  { href: '/admin/guestbook', label: 'Guestbook', icon: MessageSquare },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/settings', label: 'Settings', icon: Settings }
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="sticky top-0 flex h-screen w-full max-w-[280px] flex-col border-r border-white/10 bg-black/30 p-5 backdrop-blur-2xl">
      <Link href="/" className="mb-8 flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.06] p-4">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.08] font-display text-xl font-bold text-gold">F</span>
        <div>
          <p className="font-display font-semibold text-white">Fauzi OS</p>
          <p className="text-xs text-zinc-500">Admin Command</p>
        </div>
      </Link>
      <nav className="grid gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn('flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-zinc-400 transition hover:bg-white/[0.06] hover:text-white', active && 'bg-white/[0.1] text-white')}>
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <button onClick={logout} className="mt-auto flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-200">
        <LogOut className="h-4 w-4" /> Logout
      </button>
    </aside>
  );
}
