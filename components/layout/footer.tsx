'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="border-t border-white/[0.06] py-12">
      <div className="container-lux flex flex-col gap-6 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-white">Fauzi OS</p>
          <p>Personal digital universe by Fauzi Bondan Prihananto.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/projects" className="hover:text-white">Projects</Link>
          <Link href="/lab" className="hover:text-white">Lab</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
          <Link href="/admin/login" className="hover:text-gold">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
