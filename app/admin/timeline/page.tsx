import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminTimelinePage() {
  return (
    <ResourceManager
      table="timeline"
      title="Timeline"
      description="Kelola perjalanan kuliah, project, learning milestone, dan pencapaian personal."
      orderBy="year"
      fields={[
        { name: 'year', label: 'Year', type: 'number' },
        { name: 'title', label: 'Title', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'type', label: 'Type' },
        { name: 'icon', label: 'Icon' }
      ]}
    />
  );
}
