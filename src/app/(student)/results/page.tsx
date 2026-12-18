'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Award } from 'lucide-react';
import { offlineDb, type LocalTopic } from '@/lib/offlineDb';

interface ExamMarkItem {
  _id: string;
  topicId: string;
  type: string;
  fullMarks: number;
  obtainedMarks: number;
  feedback: string;
  examDate: string;
}

export default function ResultsPage() {
  const [marks, setMarks] = useState<ExamMarkItem[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const localTopics = await offlineDb.topics.toArray();
      setTopics(localTopics);

      if (navigator.onLine) {
        try {
          const res = await fetch('/api/exams');
          const data = (await res.json()) as { ok?: boolean; marks?: ExamMarkItem[] };
          if (data.ok && data.marks) setMarks(data.marks);
        } catch {
          // Offline fallback
        }
      }
      setLoading(false);
    }
    void load();
  }, []);

  const getTopicTitle = (topicId: string) =>
    topics.find((t) => t._id === topicId)?.title || 'টপিক মূল্যায়ন';

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="text-2xl font-bold text-[var(--text)]">আমার রেজাল্ট</h1>
          <p className="text-sm text-[var(--muted)]">
            সকল এক্সাম, কুইজ ও শিক্ষকের দেওয়া মন্তব্যসমূহ
          </p>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : marks.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            এখনো কোনো রেজাল্ট প্রকাশিত হয়নি।
          </div>
        ) : (
          <div className="space-y-3">
            {marks.map((m) => {
              const pct = Math.round((m.obtainedMarks / (m.fullMarks || 10)) * 100);
              const isWeak = pct < 60;

              return (
                <div key={m._id} className="app-card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                        <Award
                          size={15}
                          style={{ color: isWeak ? 'var(--danger)' : 'var(--primary)' }}
                        />
                        {getTopicTitle(m.topicId)}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {new Date(m.examDate).toLocaleDateString('bn-BD')} • ধরন: {m.type}
                      </p>
                    </div>
                    <div className="text-right">
                      <div
                        className="text-lg font-bold"
                        style={{ color: isWeak ? 'var(--danger)' : 'var(--primary)' }}
                      >
                        {m.obtainedMarks} / {m.fullMarks}
                      </div>
                      <span className="text-[11px] text-[var(--muted)]">{pct}%</span>
                    </div>
                  </div>
                  {m.feedback && (
                    <p className="mt-3 rounded-lg bg-[var(--bg-elev)] px-3 py-2 text-xs text-[var(--text)]">
                      শিক্ষকের মন্তব্য: {m.feedback}
                    </p>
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