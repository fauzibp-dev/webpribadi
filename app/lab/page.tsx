import type { Metadata } from 'next';
import { Section } from '@/components/ui/section';
import { LabPreview } from '@/components/sections/lab-preview';

export const metadata: Metadata = { title: 'Lab' };

export default function LabPage() {
  return (
    <main>
      <Section kicker="Lab" title="Experimental interface playground." description="Halaman untuk eksperimen UI, animasi, micro-interaction, dan ide produk kecil sebelum jadi project penuh.">
        <LabPreview />
      </Section>
      <section className="container-lux pb-24">
        <div className="glass-panel overflow-hidden p-0">
          <div className="border-b border-white/10 p-5 font-mono text-xs text-zinc-400">fauzi_os/lab/terminal</div>
          <div className="p-6 font-mono text-sm leading-8 text-cyan-100">
            <p>&gt; run liquid-glass-demo</p>
            <p>&gt; render project-galaxy</p>
            <p>&gt; sync skill-constellation</p>
            <p>&gt; status: beautiful experiments are loading...</p>
          </div>
        </div>
      </section>
    </main>
  );
}
