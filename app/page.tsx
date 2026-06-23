import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/sections/hero';
import { IdentitySection } from '@/components/sections/identity-section';
import { ProjectGrid } from '@/components/sections/project-grid';
import { SkillConstellation } from '@/components/sections/skill-constellation';
import { TimelineList } from '@/components/sections/timeline-list';
import { LabPreview } from '@/components/sections/lab-preview';
import { GuestbookWall } from '@/components/sections/guestbook-wall';
import { Section } from '@/components/ui/section';
import { getGuestbook, getProfile, getProjects, getSkills, getTimeline } from '@/lib/data';

export default async function HomePage() {
  const [profile, featuredProjects, skills, timeline, guestbook] = await Promise.all([
    getProfile(),
    getProjects(true),
    getSkills(),
    getTimeline(),
    getGuestbook()
  ]);

  return (
    <main>
      <Hero profile={profile} />
      <Section kicker="Identity" title="Not a portfolio. A digital identity system." description="Fauzi OS dirancang sebagai ruang personal yang menggabungkan journey kuliah, project, skill, pemikiran, dan eksperimen visual.">
        <IdentitySection profile={profile} />
      </Section>
      <Section kicker="Featured Work" title="Project capsules with purpose." description="Setiap project diposisikan seperti case study: problem, solution, role, technology, dan pembelajaran.">
        <ProjectGrid projects={featuredProjects.slice(0, 3)} />
        <div className="mt-8">
          <Link href="/projects" className="lux-button gap-2">View All Projects <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Section>
      <Section kicker="Skill Matrix" title="A constellation of technical growth." description="Skill tidak ditampilkan sebagai persen palsu, tapi sebagai level perkembangan yang jujur dan profesional.">
        <SkillConstellation skills={skills} />
      </Section>
      <Section kicker="Timeline" title="Learning journey as an Informatics student." description="Milestone perjalanan belajar dari dasar pemrograman sampai membangun digital identity sendiri.">
        <TimelineList items={timeline} />
      </Section>
      <Section kicker="Lab" title="A playground for ideas before they become products." description="Ruang eksperimen untuk UI, animasi, database, code snippets, dan konsep interaksi out of the box.">
        <LabPreview />
      </Section>
      <Section kicker="Guestbook" title="Visitor signals from the digital space." description="Pengunjung bisa meninggalkan pesan yang akan tampil setelah disetujui lewat admin dashboard.">
        <GuestbookWall messages={guestbook.slice(0, 6)} />
      </Section>
    </main>
  );
}
