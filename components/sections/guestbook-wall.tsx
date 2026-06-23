import type { GuestbookMessage } from '@/lib/types';

export function GuestbookWall({ messages }: { messages: GuestbookMessage[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {messages.map((message, index) => (
        <div key={`${message.name}-${index}`} className="glass-panel p-6">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-3xl">{message.mood || '✨'}</span>
            <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-zinc-400">{message.visitor_type || 'Visitor'}</span>
          </div>
          <p className="text-sm leading-7 text-zinc-300">“{message.message}”</p>
          <p className="mt-5 font-semibold text-white">{message.name}</p>
          {message.origin && <p className="text-xs text-zinc-500">{message.origin}</p>}
        </div>
      ))}
    </div>
  );
}
