'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/browser';

export function GuestbookForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function submit(formData: FormData) {
    setStatus('loading');
    try {
      const supabase = createClient();
      const payload = {
        name: String(formData.get('name') || ''),
        message: String(formData.get('message') || ''),
        mood: String(formData.get('mood') || '✨'),
        visitor_type: String(formData.get('visitor_type') || 'Visitor'),
        origin: String(formData.get('origin') || ''),
        is_approved: false
      };
      const { error } = await supabase.from('guestbook').insert(payload);
      if (error) throw error;
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); submit(new FormData(event.currentTarget)); }} className="glass-panel grid gap-5 p-6 sm:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="admin-label">Nama</label>
          <input name="name" required className="admin-input" placeholder="Nama kamu" />
        </div>
        <div>
          <label className="admin-label">Mood</label>
          <select name="mood" className="admin-input">
            <option>✨</option>
            <option>🚀</option>
            <option>💎</option>
            <option>🔥</option>
            <option>🌙</option>
          </select>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="admin-label">Tipe Pengunjung</label>
          <select name="visitor_type" className="admin-input">
            <option>Visitor</option>
            <option>Friend</option>
            <option>Recruiter</option>
            <option>Lecturer</option>
            <option>Developer</option>
          </select>
        </div>
        <div>
          <label className="admin-label">Asal</label>
          <input name="origin" className="admin-input" placeholder="Kampus / komunitas / perusahaan" />
        </div>
      </div>
      <div>
        <label className="admin-label">Pesan</label>
        <textarea name="message" required rows={5} className="admin-input resize-none" placeholder="Tinggalkan pesan..." />
      </div>
      <button disabled={status === 'loading'} className="lux-button w-full bg-white/[0.13]">
        {status === 'loading' ? 'Submitting...' : 'Sign Guestbook'}
      </button>
      {status === 'success' && <p className="text-sm text-cyan">Pesan masuk. Akan tampil setelah di-approve dari admin dashboard.</p>}
      {status === 'error' && <p className="text-sm text-red-300">Gagal submit. Pastikan Supabase sudah dikonfigurasi.</p>}
    </form>
  );
}
