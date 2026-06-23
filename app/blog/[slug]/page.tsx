import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Section } from '@/components/ui/section';
import { getBlogPosts } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPosts(true);
  const post = posts.find((item) => item.slug === slug);
  return { title: post?.title || 'Thought' };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getBlogPosts(true);
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main>
      <Section kicker={post.category || 'Thought'} title={post.title} description={post.excerpt || undefined}>
        <article className="glass-panel mx-auto max-w-3xl p-8">
          <p className="mb-8 text-sm text-zinc-500">Published {formatDate(post.published_at)}</p>
          <div className="prose prose-invert max-w-none text-zinc-300">
            {(post.content || '').split('\n').map((paragraph, index) => (
              <p key={index} className="mb-5 leading-8">{paragraph}</p>
            ))}
          </div>
        </article>
      </Section>
    </main>
  );
}
