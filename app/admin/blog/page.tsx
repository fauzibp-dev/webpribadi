import { ResourceManager } from '@/components/admin/resource-manager';

export default function AdminBlogPage() {
  return (
    <ResourceManager
      table="blog_posts"
      title="Blog Posts"
      description="Tulis thoughts, catatan belajar, refleksi semester 7, dan artikel singkat. Tags dipisahkan koma."
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'slug', label: 'Slug', placeholder: 'auto kalau kosong' },
        { name: 'excerpt', label: 'Excerpt', type: 'textarea' },
        { name: 'content', label: 'Content', type: 'textarea' },
        { name: 'cover_image_url', label: 'Cover Image URL' },
        { name: 'category', label: 'Category' },
        { name: 'tags', label: 'Tags', type: 'array', placeholder: 'web, supabase, portfolio' },
        { name: 'published', label: 'Published', type: 'boolean' },
        { name: 'published_at', label: 'Published At', type: 'date' }
      ]}
    />
  );
}
