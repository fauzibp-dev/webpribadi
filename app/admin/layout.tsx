'use client';

import { usePathname } from 'next/navigation';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { MobileAdminNav } from '@/components/admin/mobile-admin-nav';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <div className="flex">
        <div className="hidden lg:block"><AdminSidebar /></div>
        <main className="min-h-screen flex-1 p-5 sm:p-8 lg:p-10"><MobileAdminNav />{children}</main>
      </div>
    </div>
  );
}
