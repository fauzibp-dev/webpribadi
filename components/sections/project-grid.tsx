import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/types';

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <article key={project.slug} className="group glass-panel flex min-h-[320px] flex-col justify-between p-7 transition hover:-translate-y-1 hover:border-cyan/30">
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-zinc-300">{project.category || 'Project'}</span>
              <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-gold">{project.status || 'Ongoing'}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{project.short_description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(project.tech_stack || []).slice(0, 5).map((tech) => (
                <span key={tech} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-300">{tech}</span>
              ))}
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Case Study</p>
            <Link href={`/projects#${project.slug}`} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white transition group-hover:border-cyan/40 group-hover:text-cyan">
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
