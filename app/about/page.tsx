import type { Metadata } from 'next';
import { Section } from '@/components/ui/section';
import { IdentitySection } from '@/components/sections/identity-section';
import { TimelineList } from '@/components/sections/timeline-list';
import { getProfile, getTimeline } from '@/lib/data';

export const metadata: Metadata = { title: 'Identity' };

export default async function AboutPage() {
  const [profile, timeline] = await Promise.all([getProfile(), getTimeline()]);
  return (
    <main>
      <Section kicker="Identity" title="Fauzi Bondan Prihananto" description="Mahasiswa Informatika semester 7 yang membangun fondasi kuat di web development, database, UI/UX, dan software engineering.">
        <IdentitySection profile={profile} />
      </Section>
      <Section kicker="Journey" title="Timeline perjalanan belajar." description="Setiap milestone adalah bagian dari pembentukan cara berpikir sebagai developer.">
        <TimelineList items={timeline} />
      </Section>
    </main>
  );
}
