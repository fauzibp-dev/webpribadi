import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminProfilePage() {
  return (
    <ResourceManager
      table="profile"
      title="Profile"
      description="Kelola data utama identitas yang tampil di hero, contact, dan about page. Biasanya cukup satu row saja."
      fields={[
        { name: 'full_name', label: 'Full Name', required: true },
        { name: 'headline', label: 'Headline' },
        { name: 'bio', label: 'Bio', type: 'textarea' },
        { name: 'university', label: 'University' },
        { name: 'major', label: 'Major' },
        { name: 'semester', label: 'Semester', type: 'number' },
        { name: 'location', label: 'Location' },
        { name: 'email', label: 'Email' },
        { name: 'github_url', label: 'GitHub URL' },
        { name: 'linkedin_url', label: 'LinkedIn URL' },
        { name: 'instagram_url', label: 'Instagram URL' },
        { name: 'cv_url', label: 'CV URL' },
        { name: 'status', label: 'Current Status' }
      ]}
    />
  );
}
