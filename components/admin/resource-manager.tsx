'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus, RefreshCw, Save, Trash2, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/browser';
import { slugify } from '@/lib/utils';

type FieldType = 'text' | 'textarea' | 'number' | 'boolean' | 'date' | 'array' | 'select';

type Field = {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
};

type Row = Record<string, any>;

export function ResourceManager({
  table,
  title,
  description,
  fields,
  orderBy = 'created_at',
  readOnly = false
}: {
  table: string;
  title: string;
  description: string;
  fields: Field[];
  orderBy?: string;
  readOnly?: boolean;
}) {
  const initialForm = useMemo(() => Object.fromEntries(fields.map((field) => [field.name, field.type === 'boolean' ? false : ''])), [fields]);
  const [rows, setRows] = useState<Row[]>([]);
  const [form, setForm] = useState<Row>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  async function loadRows() {
    setLoading(true);
    setStatus('');
    try {
      const supabase = createClient();
      const { data, error } = await supabase.from(table).select('*').order(orderBy, { ascending: table === 'timeline' || orderBy === 'order_index' });
      if (error) throw error;
      setRows(data || []);
    } catch (error: any) {
      setStatus(error?.message || 'Gagal memuat data.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRows();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  function parseValue(field: Field, value: any) {
    if (field.type === 'number') return value === '' ? null : Number(value);
    if (field.type === 'boolean') return Boolean(value);
    if (field.type === 'array') return typeof value === 'string' ? value.split(',').map((item) => item.trim()).filter(Boolean) : value;
    return value === '' ? null : value;
  }

  function displayValue(value: any) {
    if (Array.isArray(value)) return value.join(', ');
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    return value ?? '-';
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (readOnly) return;
    setStatus('Saving...');

    const payload = fields.reduce<Row>((acc, field) => {
      acc[field.name] = parseValue(field, form[field.name]);
      return acc;
    }, {});

    if ('title' in payload && 'slug' in payload && !payload.slug) {
      payload.slug = slugify(payload.title);
    }

    try {
      const supabase = createClient();
      const query = editingId ? supabase.from(table).update(payload).eq('id', editingId) : supabase.from(table).insert(payload);
      const { error } = await query;
      if (error) throw error;
      setStatus(editingId ? 'Updated successfully.' : 'Created successfully.');
      setEditingId(null);
      setForm(initialForm);
      await loadRows();
    } catch (error: any) {
      setStatus(error?.message || 'Gagal menyimpan data.');
    }
  }

  async function remove(id: string) {
    if (readOnly || !confirm('Yakin mau hapus data ini?')) return;
    try {
      const supabase = createClient();
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
      await loadRows();
    } catch (error: any) {
      setStatus(error?.message || 'Gagal menghapus data.');
    }
  }

  function edit(row: Row) {
    const next: Row = {};
    fields.forEach((field) => {
      const value = row[field.name];
      next[field.name] = Array.isArray(value) ? value.join(', ') : value ?? (field.type === 'boolean' ? false : '');
    });
    setForm(next);
    setEditingId(row.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker">Admin CMS</p>
          <h1 className="font-display text-4xl font-semibold text-white">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">{description}</p>
        </div>
        <button onClick={loadRows} className="lux-button gap-2"><RefreshCw className="h-4 w-4" /> Refresh</button>
      </div>

      {!readOnly && (
        <form onSubmit={submit} className="glass-panel grid gap-5 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-white">{editingId ? 'Edit Item' : 'Create New Item'}</h2>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(initialForm); }} className="lux-button gap-2 py-2"><X className="h-4 w-4" /> Cancel</button>}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                <label className="admin-label">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea required={field.required} rows={5} className="admin-input resize-none" placeholder={field.placeholder} value={form[field.name] || ''} onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))} />
                ) : field.type === 'boolean' ? (
                  <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-zinc-300">
                    <input type="checkbox" checked={Boolean(form[field.name])} onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.checked }))} />
                    {field.placeholder || 'Enabled'}
                  </label>
                ) : field.type === 'select' ? (
                  <select required={field.required} className="admin-input" value={form[field.name] || ''} onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}>
                    <option value="">Pilih...</option>
                    {(field.options || []).map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : (
                  <input required={field.required} type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'} className="admin-input" placeholder={field.placeholder} value={form[field.name] || ''} onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))} />
                )}
              </div>
            ))}
          </div>
          <button className="lux-button w-full gap-2 bg-white/[0.13]"><Save className="h-4 w-4" /> {editingId ? 'Save Changes' : 'Create Item'}</button>
          {status && <p className="text-sm text-cyan">{status}</p>}
        </form>
      )}

      <div className="glass-panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <h2 className="font-display text-2xl font-semibold text-white">Existing Data</h2>
          <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-400">{rows.length} rows</span>
        </div>
        {loading ? (
          <p className="p-6 text-zinc-400">Loading...</p>
        ) : rows.length === 0 ? (
          <p className="p-6 text-zinc-400">Belum ada data.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase tracking-[0.18em] text-zinc-500">
                <tr>
                  {fields.slice(0, 5).map((field) => <th key={field.name} className="px-5 py-4">{field.label}</th>)}
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rows.map((row) => (
                  <tr key={row.id} className="text-zinc-300">
                    {fields.slice(0, 5).map((field) => <td key={field.name} className="max-w-[240px] truncate px-5 py-4">{displayValue(row[field.name])}</td>)}
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {!readOnly && <button onClick={() => edit(row)} className="rounded-full border border-white/10 px-3 py-2 text-xs hover:bg-white/[0.08]"><Plus className="h-3 w-3" /></button>}
                        {!readOnly && <button onClick={() => remove(row.id)} className="rounded-full border border-red-400/20 px-3 py-2 text-xs text-red-200 hover:bg-red-500/10"><Trash2 className="h-3 w-3" /></button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
