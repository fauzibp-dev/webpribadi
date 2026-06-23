import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminCertificatesPage() {
  return (
    <ResourceManager
      table="certificates"
      title="Certificates"
      description="Kelola sertifikat, dokumentasi belajar, achievement, course, dan archive lain."
      orderBy="issue_date"
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'issuer', label: 'Issuer' },
        { name: 'issue_date', label: 'Issue Date', type: 'date' },
        { name: 'credential_url', label: 'Credential URL' },
        { name: 'image_url', label: 'Image URL' },
        { name: 'category', label: 'Category' }
      ]}
    />
  );
}
