import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminMessagesPage() {
  return (
    <ResourceManager
      table="contact_messages"
      title="Contact Messages"
      description="Lihat dan tandai pesan yang masuk dari contact portal."
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'email', label: 'Email', required: true },
        { name: 'subject', label: 'Subject' },
        { name: 'category', label: 'Category' },
        { name: 'message', label: 'Message', type: 'textarea', required: true },
        { name: 'is_read', label: 'Read', type: 'boolean' }
      ]}
    />
  );
}
