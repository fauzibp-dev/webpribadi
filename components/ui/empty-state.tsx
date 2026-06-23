export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="glass-panel p-10 text-center">
      <p className="font-display text-2xl font-semibold text-white">{title}</p>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-zinc-400">{description}</p>
    </div>
  );
}
