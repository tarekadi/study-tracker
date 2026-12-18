'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [userCode, setUserCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userCode, password }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: { role: string };
      };

      if (!res.ok || !data.ok) {
        setError(data.error || 'লগইন ব্যর্থ হয়েছে');
        setLoading(false);
        return;
      }

      const role = data.user?.role;
      const target =
        role === 'admin'
          ? '/super-admin'
          : role === 'teacher'
          ? '/overview'
          : '/dashboard';

      router.push(target);
      router.refresh();
    } catch {
      setError('সার্ভারে কানেক্ট করা যায়নি');
      setLoading(false);
    }
  }

  return (
    <main className="zen-ambient flex min-h-screen items-center justify-center p-4">
      <div className="app-card w-full max-w-md p-7">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <Lock size={22} />
          </div>
          <h1 className="text-xl font-bold text-[var(--text)]">Pathshala Desk</h1>
          <p className="mt-1 text-xs text-[var(--muted)]">
            আপনার ইউজার কোড ও পাসওয়ার্ড দিয়ে প্রবেশ করুন
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs font-medium text-[var(--muted)]">
            ইউজার কোড
            <input
              type="text"
              required
              placeholder="যেমন: ADM-2026-01 বা STD-2026-01"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
            />
          </label>

          <label className="block text-xs font-medium text-[var(--muted)]">
            পাসওয়ার্ড
            <div className="relative mt-1.5">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="আপনার পাসওয়ার্ড"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 pr-10 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--muted)] transition hover:text-[var(--text)]"
                title={showPassword ? 'পাসওয়ার্ড লুকাও' : 'পাসওয়ার্ড দেখো'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          {error && (
            <p className="rounded-lg border border-[var(--danger)] bg-[var(--danger-soft)] px-3 py-2 text-xs text-[var(--danger)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#0b1014] transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? 'প্রবেশ করা হচ্ছে...' : 'লগইন করুন'}
          </button>
        </form>
      </div>
    </main>
  );
}