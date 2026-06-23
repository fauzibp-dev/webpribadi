import type { Metadata } from 'next';
import { Section } from '@/components/ui/section';
import { getCertificates } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = { title: 'Archive' };

export default async function ArchivePage() {
  const certificates = await getCertificates();
  return (
    <main>
      <Section kicker="Archive" title="Digital archive of certificates, notes, and achievements." description="Folder digital untuk sertifikat, dokumentasi project, catatan belajar, dan bukti perjalanan pengembangan diri.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((cert) => (
            <article key={cert.title} className="glass-panel p-6">
              <div className="mb-6 h-36 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.12] to-white/[0.03]" />
              <p className="text-xs uppercase tracking-[0.25em] text-gold">{cert.category || 'Certificate'}</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">{cert.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{cert.issuer}</p>
              <p className="mt-4 text-xs text-zinc-500">{formatDate(cert.issue_date)}</p>
              {cert.credential_url && <a href={cert.credential_url} target="_blank" rel="noreferrer" className="mt-5 inline-flex text-sm text-cyan hover:text-white">View credential</a>}
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
