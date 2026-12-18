'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { PenTool, CheckCircle2 } from 'lucide-react';

interface CreativePostItem {
  _id: string;
  category: 'কবিতা' | 'গল্প' | 'প্রবন্ধ';
  title: string;
  body: string;
  teacherMarks?: number;
  teacherFeedback?: string;
  createdAt: string;
}

export default function CreativePage() {
  const [posts, setPosts] = useState<CreativePostItem[]>([]);
  const [category, setCategory] = useState<'কবিতা' | 'গল্প' | 'প্রবন্ধ'>('কবিতা');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [msg, setMsg] = useState('');

  async function loadPosts() {
    if (!navigator.onLine) return;
    const res = await fetch('/api/creative');
    const data = (await res.json()) as { ok?: boolean; posts?: CreativePostItem[] };
    if (data.ok && data.posts) setPosts(data.posts);
  }

  useEffect(() => {
    void loadPosts();
  }, []);

  async function submitPost(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/creative', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category, title, body }),
    });
    if (res.ok) {
      setMsg('আপনার লেখাটি সফলভাবে জমা হয়েছে!');
      setTitle('');
      setBody('');
      await loadPosts();
    }
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <PenTool size={22} className="text-[var(--accent)]" /> প্রকাশনা বিভাগ
          </h1>
          <p className="text-sm text-[var(--muted)]">
            আপনার লেখা কবিতা, গল্প বা প্রবন্ধ জমা দিন এবং শিক্ষকের মূল্যায়ন দেখুন
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form onSubmit={submitPost} className="app-card space-y-4 p-5">
            <h2 className="text-base font-bold text-[var(--text)]">নতুন লেখা জমা দিন</h2>

            <div className="flex gap-2">
              {(['কবিতা', 'গল্প', 'প্রবন্ধ'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border)] text-[var(--muted)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="block text-xs text-[var(--muted)]">
              শিরোনাম
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="আপনার লেখার সুন্দর একটি শিরোনাম"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              মূল লেখা
              <textarea
                rows={7}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="এখানে আপনার লেখাটি লিখুন..."
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            {msg && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                <CheckCircle2 size={14} /> {msg}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#0b1014]"
            >
              প্রকাশ করুন
            </button>
          </form>

          <div className="space-y-3">
            {posts.length === 0 ? (
              <div className="app-card p-6 text-center text-xs text-[var(--muted)]">
                এখনো কোনো লেখা জমা দেওয়া হয়নি।
              </div>
            ) : (
              posts.map((p) => (
                <div key={p._id} className="app-card p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">
                      {p.category}
                    </span>
                    {p.teacherMarks !== undefined && (
                      <span className="text-xs font-bold text-[var(--primary)]">
                        নম্বর: {p.teacherMarks} / 10
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-[var(--text)]">{p.title}</h3>
                  <p className="mt-1 whitespace-pre-line text-sm text-[var(--muted)]">{p.body}</p>
                  {p.teacherFeedback && (
                    <p className="mt-3 rounded-lg bg-[var(--bg-elev)] px-3 py-2 text-xs text-[var(--text)]">
                      শিক্ষকের মন্তব্য: {p.teacherFeedback}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}