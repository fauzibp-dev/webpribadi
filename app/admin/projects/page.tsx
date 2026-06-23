import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminProjectsPage() {
  return (
    <ResourceManager
      table="projects"
      title="Projects"
      description="Tambah dan edit project showcase. Slug bisa dikosongkan kalau ingin dibuat otomatis dari title. Tech stack dipisahkan koma."
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'slug', label: 'Slug', placeholder: 'auto kalau kosong' },
        { name: 'short_description', label: 'Short Description', type: 'textarea' },
        { name: 'full_description', label: 'Full Description', type: 'textarea' },
        { name: 'problem', label: 'Problem', type: 'textarea' },
        { name: 'solution', label: 'Solution', type: 'textarea' },
        { name: 'role', label: 'Role' },
        { name: 'status', label: 'Status', type: 'select', options: ['Concept', 'Development', 'Ongoing', 'Completed'] },
        { name: 'category', label: 'Category' },
        { name: 'tech_stack', label: 'Tech Stack', type: 'array', placeholder: 'Next.js, Supabase, Tailwind' },
        { name: 'image_url', label: 'Image URL' },
        { name: 'live_url', label: 'Live URL' },
        { name: 'github_url', label: 'GitHub URL' },
        { name: 'featured', label: 'Featured', type: 'boolean', placeholder: 'Tampilkan di homepage' },
        { name: 'start_date', label: 'Start Date', type: 'date' },
        { name: 'end_date', label: 'End Date', type: 'date' }
      ]}
    />
  );
}
