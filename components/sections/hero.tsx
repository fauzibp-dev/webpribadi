import Link from 'next/link';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import type { Profile } from '@/lib/types';

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="container-lux relative min-h-[calc(100vh-5rem)] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-14 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan/15 blur-3xl animate-pulseGlow" />
      <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-zinc-300">
            <Sparkles className="h-4 w-4 text-gold" />
            <span>{profile.status || 'Building something beautiful'}</span>
          </div>
          <h1 className="heading-xl">
            Welcome to <span className="gold-text">Fauzi OS</span>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-zinc-300">
            Saya <strong className="text-white">{profile.full_name}</strong>, {profile.headline || 'Informatics student'} yang membangun ruang digital personal untuk project, eksperimen, archive, dan perjalanan belajar.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className="lux-button gap-2 bg-white/[0.13]">
              Explore My Work <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/lab" className="lux-button gap-2">
              Enter Lab
            </Link>
            {profile.cv_url && (
              <a href={profile.cv_url} className="lux-button gap-2" target="_blank" rel="noreferrer">
                <Download className="h-4 w-4" /> Download CV
              </a>
            )}
          </div>
        </div>

        <div className="relative animate-float">
          <div className="premium-border glass-panel p-6 sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Identity Passport</p>
                <p className="mt-2 font-display text-2xl font-semibold text-white">{profile.full_name}</p>
              </div>
              <div className="grid h-16 w-16 place-items-center rounded-3xl border border-white/10 bg-white/[0.08] font-display text-2xl font-bold text-gold">
                FB
              </div>
            </div>
            <div className="grid gap-4">
              {[
                ['Major', profile.major || 'Informatika'],
                ['Semester', profile.semester ? `Semester ${profile.semester}` : 'Semester 7'],
                ['Location', profile.location || 'Indonesia'],
                ['Mode', 'Recruiter / Developer / Personal']
              ].map(([label, value]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">{label}</p>
                  <p className="mt-1 font-medium text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl border border-cyan/20 bg-cyan/[0.06] p-4 font-mono text-xs leading-6 text-cyan-100">
              <p>&gt; initializing fauzi_os...</p>
              <p>&gt; loading projects...</p>
              <p>&gt; syncing skills...</p>
              <p>&gt; welcome to my digital universe.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
