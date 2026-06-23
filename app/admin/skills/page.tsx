import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminSkillsPage() {
  return (
    <ResourceManager
      table="skills"
      title="Skills"
      description="Kelola skill matrix. Hindari persen palsu, pakai level seperti Exploring, Comfortable, Confident, Advanced, Currently Learning."
      orderBy="order_index"
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'category', label: 'Category', required: true, type: 'select', options: ['Frontend', 'Backend', 'Database', 'Tools', 'Design', 'Soft Skills'] },
        { name: 'level', label: 'Level', type: 'select', options: ['Exploring', 'Currently Learning', 'Comfortable', 'Confident', 'Advanced'] },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'icon', label: 'Icon' },
        { name: 'order_index', label: 'Order Index', type: 'number' }
      ]}
    />
  );
}
