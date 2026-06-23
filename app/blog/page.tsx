import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/ui/section';
import { getBlogPosts } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = { title: 'Thoughts' };

export default async function BlogPage() {
  const posts = await getBlogPosts(true);
  return (
    <main>
      <Section kicker="Thoughts" title="Small essays from the journey." description="Tulisan pendek tentang web development, database, UI, kuliah Informatika, dan cara berpikir sebagai developer.">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.slug} className="glass-panel p-7">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan">{post.category || 'Reflection'}</p>
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">{post.title}</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {(post.tags || []).map((tag) => <span key={tag} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-400">#{tag}</span>)}
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-zinc-500">{formatDate(post.published_at)}</span>
                <Link href={`/blog/${post.slug}`} className="text-sm text-cyan hover:text-white">Read</Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
