'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Flame, Clock, Send } from 'lucide-react';

interface TeacherReaction {
  teacherId: string;
  reaction: string;
  comment: string;
  createdAt: string;
}

interface StudentReport {
  studentId: string;
  userCode: string;
  name: string;
  dailyTargetMinutes: number;
  streakCount: number;
  date: string;
  totalMinutes: number;
  sessionCount: number;
  teacherReactions: TeacherReaction[];
}

const QUICK_REACTIONS = [
  { emoji: '🔥', label: 'দারুণ গতি' },
  { emoji: '👏', label: 'গর্বিত' },
  { emoji: '💪', label: 'আরেকটু চেষ্টা' },
  { emoji: '❤️', label: 'পাশে আছি' },
];

export default function TeacherOverviewPage() {
  const [date, setDate] = useState('');
  const [reports, setReports] = useState<StudentReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReaction, setSelectedReaction] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [statusMsg, setStatusMsg] = useState('');

  async function loadReports(targetDate: string) {
    setLoading(true);
    try {
      const res = await fetch(`/api/snapshots?date=${targetDate}`);
      const data = (await res.json()) as { ok?: boolean; reports?: StudentReport[] };
      if (data.ok && data.reports) setReports(data.reports);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  useEffect(() => {
    if (!date) return;
    void loadReports(date);
  }, [date]);

  async function sendReaction(studentId: string) {
    const reaction = selectedReaction[studentId] || '🔥';
    const comment = comments[studentId] || '';

    const res = await fetch('/api/snapshots', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, date, reaction, comment }),
    });

    if (res.ok) {
      setStatusMsg('রিয়্যাক্ট ও মন্তব্য সফলভাবে পাঠানো হয়েছে!');
      setComments((prev) => ({ ...prev, [studentId]: '' }));
      await loadReports(date);
      setTimeout(() => setStatusMsg(''), 3000);
    }
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">শিক্ষক ওভারভিউ</h1>
            <p className="text-sm text-[var(--muted)]">
              শিক্ষার্থীর দৈনিক পড়াশোনার সারাংশ দেখুন এবং উৎসাহমূলক রিয়্যাক্ট বা মন্তব্য দিন
            </p>
          </div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--text)] outline-none"
          />
        </header>

        {statusMsg && (
          <div className="mb-4 rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--primary)]">
            {statusMsg}
          </div>
        )}

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : reports.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            কোনো শিক্ষার্থীর তথ্য পাওয়া যায়নি।
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map((r) => {
              const pct = Math.min(100, Math.round((r.totalMinutes / r.dailyTargetMinutes) * 100));
              const activeEmoji = selectedReaction[r.studentId] || '🔥';

              return (
                <div key={r.studentId} className="app-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text)]">
                        {r.name}{' '}
                        <span className="text-xs font-normal text-[var(--muted)]">
                          ({r.userCode})
                        </span>
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                        <span className="flex items-center gap-1">
                          <Clock size={13} className="text-[var(--primary)]" />
                          মোট পড়েছে: <strong className="text-[var(--text)]">{r.totalMinutes} মিনিট</strong>
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame size={13} className="text-[var(--accent)]" />
                          স্ট্রিক: {r.streakCount} দিন
                        </span>
                        <span>সেশন: {r.sessionCount} টি</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-bold text-[var(--primary)]">{pct}%</span>
                      <p className="text-[11px] text-[var(--muted)]">দৈনিক লক্ষ্যমাত্রার</p>
                    </div>
                  </div>

                  {r.totalMinutes === 0 && (
                    <div
                      className="mt-3 rounded-lg border px-3 py-2 text-xs"
                      style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}
                    >
                      এই দিনে এখনো কোনো পড়া রেকর্ড হয়নি — লজ্জা না দিয়ে ছোট একটি উৎসাহমূলক বার্তা পাঠান।
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {QUICK_REACTIONS.map((item) => (
                      <button
                        key={item.emoji}
                        onClick={() =>
                          setSelectedReaction((prev) => ({ ...prev, [r.studentId]: item.emoji }))
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${activeEmoji === item.emoji
                            ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                            : 'border-[var(--border)] text-[var(--muted)]'
                          }`}
                      >
                        {item.emoji} {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <input
                      type="text"
                      placeholder="১ লাইনের উৎসাহমূলক মন্তব্য লিখুন..."
                      value={comments[r.studentId] || ''}
                      onChange={(e) =>
                        setComments((prev) => ({ ...prev, [r.studentId]: e.target.value }))
                      }
                      className="min-w-[220px] flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                    />
                    <button
                      onClick={() => sendReaction(r.studentId)}
                      className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#0b1014]"
                    >
                      <Send size={14} /> পাঠান
                    </button>
                  </div>

                  {r.teacherReactions.length > 0 && (
                    <div className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3">
                      <p className="text-[11px] font-semibold text-[var(--muted)]">পাঠানো রিয়্যাক্টসমূহ:</p>
                      {r.teacherReactions.map((tr, i) => (
                        <div key={i} className="text-xs text-[var(--text)]">
                          <span className="mr-1.5">{tr.reaction}</span>
                          {tr.comment || 'কোনো মন্তব্য নেই'}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}