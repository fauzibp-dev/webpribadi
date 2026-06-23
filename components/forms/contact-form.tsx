'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/browser';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function submit(formData: FormData) {
    setStatus('loading');
    setMessage('');
    try {
      const supabase = createClient();
      const payload = {
        name: String(formData.get('name') || ''),
        email: String(formData.get('email') || ''),
        subject: String(formData.get('subject') || ''),
        category: String(formData.get('category') || 'Other'),
        message: String(formData.get('message') || '')
      };
      const { error } = await supabase.from('contact_messages').insert(payload);
      if (error) throw error;
      setStatus('success');
      setMessage('Transmission received. Thank you for reaching Fauzi’s digital space.');
    } catch (error) {
      setStatus('error');
      setMessage('Pesan belum terkirim. Pastikan Supabase sudah dikonfigurasi dan schema sudah dijalankan.');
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
          <label className="admin-label">Email</label>
          <input name="email" type="email" required className="admin-input" placeholder="email@domain.com" />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="admin-label">Subject</label>
          <input name="subject" className="admin-input" placeholder="Tujuan pesan" />
        </div>
        <div>
          <label className="admin-label">Kategori</label>
          <select name="category" className="admin-input">
            <option>Collaboration</option>
            <option>Internship</option>
            <option>Project Inquiry</option>
            <option>Academic</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="admin-label">Pesan</label>
        <textarea name="message" required rows={7} className="admin-input resize-none" placeholder="Tulis pesan kamu..." />
      </div>
      <button disabled={status === 'loading'} className="lux-button w-full bg-white/[0.13]">
        {status === 'loading' ? 'Sending...' : 'Send Transmission'}
      </button>
      {message && <p className={`text-sm ${status === 'success' ? 'text-cyan' : 'text-red-300'}`}>{message}</p>}
    </form>
  );
}
