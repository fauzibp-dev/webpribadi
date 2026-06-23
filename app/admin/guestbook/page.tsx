import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminGuestbookPage() {
  return (
    <ResourceManager
      table="guestbook"
      title="Guestbook"
      description="Moderasi pesan pengunjung. Centang is_approved agar pesan tampil di halaman guestbook."
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'message', label: 'Message', type: 'textarea', required: true },
        { name: 'mood', label: 'Mood' },
        { name: 'visitor_type', label: 'Visitor Type', type: 'select', options: ['Visitor', 'Friend', 'Recruiter', 'Lecturer', 'Developer'] },
        { name: 'origin', label: 'Origin' },
        { name: 'is_approved', label: 'Approved', type: 'boolean', placeholder: 'Tampilkan publik' }
      ]}
    />
  );
}
