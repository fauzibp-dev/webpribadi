import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminSettingsPage() {
  return (
    <ResourceManager
      table="site_settings"
      title="Site Settings"
      description="Kelola setting kecil seperti current_status, hero_mode, available_for, theme, dan teks lain."
      fields={[
        { name: 'key', label: 'Key', required: true, placeholder: 'current_status' },
        { name: 'value', label: 'Value', type: 'textarea', placeholder: 'Building something beautiful' }
      ]}
    />
  );
}
