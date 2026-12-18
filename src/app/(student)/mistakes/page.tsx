'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { AlertTriangle, Clock } from 'lucide-react';
import { offlineDb, type LocalTopic } from '@/lib/offlineDb';
import FocusTimerOverlay from '@/components/shared/FocusTimerOverlay';

interface ExamMarkItem {
  _id: string;
  topicId: string;
  fullMarks: number;
  obtainedMarks: number;
  feedback: string;
}

export default function MistakesPage() {
  const [weakItems, setWeakItems] = useState<ExamMarkItem[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [focusTopic, setFocusTopic] = useState<LocalTopic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const localTopics = await offlineDb.topics.toArray();
      setTopics(localTopics);

      if (navigator.onLine) {
        try {
          const res = await fetch('/api/exams');
          const data = (await res.json()) as { ok?: boolean; marks?: ExamMarkItem[] };
          if (data.ok && data.marks) {
            const weak = data.marks.filter(
              (m) => (m.obtainedMarks / (m.fullMarks || 10)) * 100 < 60
            );
            setWeakItems(weak);
          }
        } catch {
          // Offline fallback
        }
      }
      setLoading(false);
    }
    void load();
  }, []);

  const getTopic = (topicId: string) => topics.find((t) => t._id === topicId);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <AlertTriangle size={22} style={{ color: 'var(--danger)' }} />
            ভুল প্রশ্নের বক্স (Red Zone)
          </h1>
          <p className="text-sm text-[var(--muted)]">
            যেসব টপিকে ৬০%-এর কম নম্বর এসেছে, সেগুলো এখানে অটোমেটিক জমা থাকে—দ্রুত রিভিশন দিন
          </p>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : weakItems.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--primary)]">
            অসাধারণ! এই মুহূর্তে ভুল প্রশ্নের বক্সে কোনো দুর্বল টপিক নেই।
          </div>
        ) : (
          <div className="space-y-3">
            {weakItems.map((m) => {
              const topic = getTopic(m.topicId);
              const pct = Math.round((m.obtainedMarks / (m.fullMarks || 10)) * 100);
              return (
                <div
                  key={m._id}
                  className="app-card flex flex-wrap items-center justify-between gap-4 p-4"
                  style={{ borderLeft: '4px solid var(--danger)' }}
                >
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text)]">
                      {topic?.title || 'দুর্বল টপিক'}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--danger)]">
                      প্রাপ্ত নম্বর: {m.obtainedMarks}/{m.fullMarks} ({pct}%)
                    </p>
                    {m.feedback && (
                      <p className="mt-1 text-xs text-[var(--muted)]">{m.feedback}</p>
                    )}
                  </div>
                  {topic && (
                    <button
                      onClick={() => setFocusTopic(topic)}
                      className="flex items-center gap-1.5 rounded-xl bg-[var(--danger-soft)] px-3 py-1.5 text-xs font-bold text-[var(--danger)]"
                    >
                      <Clock size={14} /> এখনই রিভিশন দিন
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      <FocusTimerOverlay
        open={Boolean(focusTopic)}
        onClose={() => setFocusTopic(null)}
        topicId={focusTopic?._id}
        topicTitle={focusTopic?.title}
        subjectId={focusTopic?.subjectId}
      />
    </div>
  );
}