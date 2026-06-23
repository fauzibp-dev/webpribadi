import type { Metadata } from 'next';
import { Section } from '@/components/ui/section';
import { ContactForm } from '@/components/forms/contact-form';
import { getProfile } from '@/lib/data';

export const metadata: Metadata = { title: 'Contact' };

export default async function ContactPage() {
  const profile = await getProfile();
  return (
    <main>
      <Section kicker="Contact Portal" title="Send a secure transmission." description="Hubungi untuk kolaborasi, magang, project inquiry, akademik, atau sekadar menyapa.">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass-panel p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Current Signal</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white">{profile.status}</h2>
            <p className="mt-5 text-sm leading-7 text-zinc-400">Email: {profile.email}</p>
            <p className="mt-2 text-sm leading-7 text-zinc-400">Location: {profile.location}</p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
