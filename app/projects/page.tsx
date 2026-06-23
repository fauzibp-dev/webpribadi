import type { Metadata } from 'next';
import { Section } from '@/components/ui/section';
import { ProjectGrid } from '@/components/sections/project-grid';
import { getProjects } from '@/lib/data';

export const metadata: Metadata = { title: 'Projects' };

export default async function ProjectsPage() {
  const projects = await getProjects(false);
  return (
    <main>
      <Section kicker="Projects" title="Project Galaxy" description="Kumpulan project, konsep, eksperimen, dan case study yang membentuk journey sebagai mahasiswa Informatika dan web developer in progress.">
        <ProjectGrid projects={projects} />
      </Section>
      <section className="container-lux pb-24">
        <div className="grid gap-6">
          {projects.map((project) => (
            <article id={project.slug} key={project.slug} className="glass-panel p-8">
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="section-kicker">{project.category || 'Case Study'}</p>
                  <h2 className="font-display text-3xl font-semibold text-white">{project.title}</h2>
                  <p className="mt-4 text-zinc-400 leading-7">{project.full_description || project.short_description}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                    <p className="text-xs uppercase tracking-[0.25em] text-gold">Problem</p>
                    <p className="mt-3 text-sm leading-7 text-zinc-300">{project.problem || 'Belum diisi.'}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan">Solution</p>
                    <p className="mt-3 text-sm leading-7 text-zinc-300">{project.solution || 'Belum diisi.'}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-black/20 p-5 md:col-span-2">
                    <p className="text-xs uppercase tracking-[0.25em] text-violet">Role & Stack</p>
                    <p className="mt-3 text-sm leading-7 text-zinc-300">{project.role || 'Belum diisi.'}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(project.tech_stack || []).map((tech) => <span key={tech} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-300">{tech}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
