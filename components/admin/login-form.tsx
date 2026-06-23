'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/browser';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError('');
    const email = String(formData.get('email') || '');
    const password = String(formData.get('password') || '');

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.user) throw error;
      const { data: admin } = await supabase.from('admin_users').select('user_id').eq('user_id', data.user.id).maybeSingle();
      if (!admin) {
        await supabase.auth.signOut();
        setError('Login berhasil, tapi user ini belum terdaftar sebagai admin. Masukkan UID user ke tabel admin_users.');
        return;
      }
      router.push(searchParams.get('next') || '/admin');
      router.refresh();
    } catch (err) {
      setError('Email atau password salah, atau Supabase belum dikonfigurasi.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); handleSubmit(new FormData(event.currentTarget)); }} className="glass-panel mx-auto grid w-full max-w-md gap-5 p-8">
      <div>
        <p className="section-kicker">Admin Login</p>
        <h1 className="font-display text-3xl font-semibold text-white">Enter Command Center</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">Masuk menggunakan akun Supabase Auth yang UID-nya sudah terdaftar di tabel admin_users.</p>
      </div>
      {searchParams.get('error') === 'not_admin' && <p className="rounded-2xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">Akun ini bukan admin.</p>}
      <div>
        <label className="admin-label">Email</label>
        <input name="email" type="email" required className="admin-input" placeholder="admin@email.com" />
      </div>
      <div>
        <label className="admin-label">Password</label>
        <input name="password" type="password" required className="admin-input" placeholder="••••••••" />
      </div>
      <button disabled={loading} className="lux-button w-full bg-white/[0.13]">{loading ? 'Authenticating...' : 'Login'}</button>
      {error && <p className="text-sm text-red-300">{error}</p>}
    </form>
  );
}
