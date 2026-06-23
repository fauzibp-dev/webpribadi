import type { Metadata } from 'next';
import { Section } from '@/components/ui/section';
import { GuestbookWall } from '@/components/sections/guestbook-wall';
import { GuestbookForm } from '@/components/forms/guestbook-form';
import { getGuestbook } from '@/lib/data';

export const metadata: Metadata = { title: 'Guestbook' };

export default async function GuestbookPage() {
  const messages = await getGuestbook();
  return (
    <main>
      <Section kicker="Guestbook" title="Leave a signal in Fauzi OS." description="Pesan pengunjung akan masuk ke database dan tampil setelah disetujui dari admin dashboard.">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <GuestbookForm />
          <GuestbookWall messages={messages} />
        </div>
      </Section>
    </main>
  );
}
