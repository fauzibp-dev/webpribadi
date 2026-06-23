import { Beaker, Braces, MousePointer2, Orbit, Palette, Terminal } from 'lucide-react';

const labs = [
  { title: 'Liquid Glass Button', icon: Palette, description: 'Button dengan blur, border tipis, dan magnetic hover.' },
  { title: 'Mini Terminal', icon: Terminal, description: 'Intro terminal untuk vibe developer mode.' },
  { title: 'Cursor Glow', icon: MousePointer2, description: 'Interaksi halus yang membuat UI terasa hidup.' },
  { title: 'Project Galaxy', icon: Orbit, description: 'Konsep project sebagai planet interaktif.' },
  { title: 'Code Snippets', icon: Braces, description: 'Potongan kode untuk dokumentasi eksperimen.' },
  { title: 'Database Mini Demo', icon: Beaker, description: 'Demo kecil integrasi Supabase realtime.' }
];

export function LabPreview() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {labs.map((lab) => {
        const Icon = lab.icon;
        return (
          <div key={lab.title} className="glass-panel p-6 transition hover:-translate-y-1 hover:border-violet/30">
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-white">{lab.title}</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{lab.description}</p>
          </div>
        );
      })}
    </div>
  );
}
