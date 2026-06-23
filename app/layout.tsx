import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SiteShell } from '@/components/layout/site-shell';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: {
    default: 'Fauzi OS — Personal Digital Universe',
    template: '%s | Fauzi OS'
  },
  description: 'Website personal Fauzi Bondan Prihananto: Informatics student, web developer in progress, project showcase, lab, archive, blog, guestbook, and admin dashboard.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Fauzi OS — Personal Digital Universe',
    description: 'Modern luxury glass portfolio powered by Next.js and Supabase.',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
