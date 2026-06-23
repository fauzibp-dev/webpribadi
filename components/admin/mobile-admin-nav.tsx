'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/profile', label: 'Profile' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/skills', label: 'Skills' },
  { href: '/admin/timeline', label: 'Timeline' },
  { href: '/admin/certificates', label: 'Certificates' },
  { href: '/admin/blog', label: 'Blog' },
  { href: '/admin/guestbook', label: 'Guestbook' },
  { href: '/admin/messages', label: 'Messages' },
  { href: '/admin/settings', label: 'Settings' }
];

export function MobileAdminNav() {
  const pathname = usePathname();
  return (
    <div className="sticky top-0 z-40 mb-6 border-b border-white/10 bg-obsidian/80 py-4 backdrop-blur-2xl lg:hidden">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs ${pathname === item.href ? 'border-cyan/40 bg-cyan/10 text-cyan' : 'border-white/10 bg-white/[0.06] text-zinc-300'}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
