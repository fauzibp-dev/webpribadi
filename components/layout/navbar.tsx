'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Command, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Identity' },
  { href: '/projects', label: 'Projects' },
  { href: '/lab', label: 'Lab' },
  { href: '/archive', label: 'Archive' },
  { href: '/blog', label: 'Thoughts' },
  { href: '/guestbook', label: 'Guestbook' },
  { href: '/contact', label: 'Contact' }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith('/admin')) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-obsidian/55 backdrop-blur-2xl">
      <div className="container-lux flex h-20 items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/15 bg-white/[0.08] font-display text-lg font-bold text-white shadow-glass transition group-hover:border-gold/50">
            F
          </span>
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-white">Fauzi OS</p>
            <p className="text-xs text-zinc-500">Digital Universe</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.045] p-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-full px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.08] hover:text-white',
                pathname === item.href && 'bg-white/[0.1] text-white'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/admin/login" className="lux-button gap-2 py-2.5">
            <Command className="h-4 w-4" /> Admin
          </Link>
        </div>

        <button onClick={() => setOpen((v) => !v)} className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="container-lux pb-5 lg:hidden">
          <div className="glass-panel grid gap-1 p-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm text-zinc-200 hover:bg-white/[0.08]">
                {item.label}
              </Link>
            ))}
            <Link href="/admin/login" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm text-gold hover:bg-white/[0.08]">
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
