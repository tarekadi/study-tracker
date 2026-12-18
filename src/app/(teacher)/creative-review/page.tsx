'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { PenTool, Send } from 'lucide-react';

interface CreativePostItem {
  _id: string;
  category: string;
  title: string;
  body: string;
  teacherMarks?: number;
  teacherFeedback?: string;
}

export default function CreativeReviewPage() {
  const [posts, setPosts] = useState<CreativePostItem[]>([]);
  const [marksMap, setMarksMap] = useState<Record<string, number>>({});
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState('');

  async function loadPosts() {
    const res = await fetch('/api/creative');
    const data = (await res.json()) as { ok?: boolean; posts?: CreativePostItem[] };
    if (data.ok && data.posts) setPosts(data.posts);
  }

  useEffect(() => {
    void loadPosts();
  }, []);

  async function submitReview(postId: string) {
    const res = await fetch('/api/creative', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        postId,
        teacherMarks: marksMap[postId] ?? 8,
        teacherFeedback: feedbackMap[postId] ?? '',
      }),
    });
    if (res.ok) {
      setMsg('মূল্যায়ন সফলভাবে সংরক্ষিত হয়েছে!');
      await loadPosts();
      setTimeout(() => setMsg(''), 3000);
    }
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <PenTool size={22} className="text-[var(--accent)]" /> প্রকাশনা মূল্যায়ন
          </h1>
          <p className="text-sm text-[var(--muted)]">
            শিক্ষার্থীদের গল্প, কবিতা ও প্রবন্ধ পড়ে নম্বর ও উৎসাহমূলক মন্তব্য দিন
          </p>
        </header>

        {msg && (
          <div className="mb-4 rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2 text-xs font-semibold text-[var(--primary)]">
            {msg}
          </div>
        )}

        {posts.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            এখনো মূল্যায়নের জন্য কোনো লেখা জমা পড়েনি।
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((p) => (
              <div key={p._id} className="app-card p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">
                    {p.category}
                  </span>
                  {p.teacherMarks !== undefined && (
                    <span className="text-xs font-bold text-[var(--primary)]">
                      দেওয়া নম্বর: {p.teacherMarks}/10
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-bold text-[var(--text)]">{p.title}</h3>
                <p className="mt-1 whitespace-pre-line text-sm text-[var(--muted)]">{p.body}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
                  <input
                    type="number"
                    min={0}
                    max={10}
                    placeholder="নম্বর"
                    value={marksMap[p._id] ?? p.teacherMarks ?? 8}
                    onChange={(e) =>
                      setMarksMap((prev) => ({ ...prev, [p._id]: Number(e.target.value) }))
                    }
                    className="w-20 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                  <input
                    type="text"
                    placeholder="১–২ লাইনের মন্তব্য..."
                    value={feedbackMap[p._id] ?? p.teacherFeedback ?? ''}
                    onChange={(e) =>
                      setFeedbackMap((prev) => ({ ...prev, [p._id]: e.target.value }))
                    }
                    className="min-w-[220px] flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                  <button
                    onClick={() => submitReview(p._id)}
                    className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#0b1014]"
                  >
                    <Send size={14} /> সেভ করুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}