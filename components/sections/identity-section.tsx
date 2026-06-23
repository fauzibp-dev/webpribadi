import type { Profile } from '@/lib/types';

export function IdentitySection({ profile }: { profile: Profile }) {
  const values = [
    'Clean structure over messy speed',
    'User experience matters',
    'Database design is part of product design',
    'Visual identity makes technology memorable',
    'Learning by building real things'
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="glass-panel p-8">
        <p className="section-kicker">About Me</p>
        <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white">Digital identity with structure and taste.</h2>
        <p className="mt-6 text-zinc-300 leading-8">{profile.bio}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {values.map((value, index) => (
          <div key={value} className="glass-panel p-6 transition hover:-translate-y-1 hover:border-gold/30">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">0{index + 1}</p>
            <p className="mt-4 text-lg font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
