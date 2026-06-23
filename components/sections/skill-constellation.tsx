import type { Skill } from '@/lib/types';

export function SkillConstellation({ skills }: { skills: Skill[] }) {
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    acc[skill.category] = acc[skill.category] || [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} className="glass-panel p-6">
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-cyan">{category}</p>
          <div className="space-y-4">
            {items.map((skill) => (
              <div key={skill.name} className="relative rounded-3xl border border-white/10 bg-black/20 p-4">
                <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-gold shadow-[0_0_20px_rgba(212,175,55,0.7)]" />
                <p className="font-semibold text-white">{skill.name}</p>
                <p className="mt-1 text-xs text-zinc-500">{skill.level || 'Exploring'}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
