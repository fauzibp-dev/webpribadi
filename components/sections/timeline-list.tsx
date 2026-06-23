import type { TimelineItem } from '@/lib/types';

export function TimelineList({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan/0 via-cyan/60 to-gold/0 sm:left-1/2" />
      <div className="space-y-8">
        {items.map((item, index) => (
          <div key={`${item.year}-${item.title}`} className={`relative grid gap-5 sm:grid-cols-2 ${index % 2 ? '' : 'sm:text-right'}`}>
            <div className={index % 2 ? 'sm:col-start-2' : ''}>
              <div className="glass-panel p-6">
                <p className="text-sm font-semibold text-gold">{item.year}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.description}</p>
              </div>
            </div>
            <span className="absolute left-4 top-8 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_24px_rgba(125,211,252,0.9)] sm:left-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
