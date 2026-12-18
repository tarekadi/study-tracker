'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Clock, Calendar } from 'lucide-react';
import { offlineDb, type LocalStudySession, type LocalTopic } from '@/lib/offlineDb';

export default function StudyHistoryPage() {
  const [sessions, setSessions] = useState<LocalStudySession[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [localSessions, localTopics] = await Promise.all([
        offlineDb.studySessions.orderBy('date').reverse().toArray(),
        offlineDb.topics.toArray(),
      ]);
      setSessions(localSessions);
      setTopics(localTopics);
      setLoading(false);

      if (navigator.onLine) {
        try {
          const res = await fetch('/api/focus-sessions');
          const data = (await res.json()) as {
            ok?: boolean;
            sessions?: LocalStudySession[];
          };
          if (data.ok && data.sessions) {
            await offlineDb.studySessions.bulkPut(data.sessions);
            setSessions(data.sessions);
          }
        } catch {
          // Offline fallback handled silently
        }
      }
    }
    void load();
  }, []);

  const getTopicTitle = (topicId?: string) => {
    if (!topicId) return 'সাধারণ ফোকাস সেশন';
    return topics.find((t) => t._id === topicId)?.title || 'নির্ধারিত টপিক';
  };

  const totalMinutes = Math.round(
    sessions.reduce((sum, s) => sum + (s.durationSeconds || 0), 0) / 60
  );

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">আজীবনের স্টাডি হিস্ট্রি</h1>
            <p className="text-sm text-[var(--muted)]">
              কোন তারিখে, কোন টপিক ও কতক্ষণ পড়েছেন—তার স্থায়ী লগ
            </p>
          </div>
          <div className="app-card px-4 py-2 text-right">
            <span className="text-[11px] text-[var(--muted)]">মোট ফোকাস সময়</span>
            <div className="text-lg font-bold text-[var(--primary)]">{totalMinutes} মিনিট</div>
          </div>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : sessions.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            এখনো কোনো ফোকাস সেশন রেকর্ড হয়নি। একটি ফোকাস সেশন শেষ করলে এখানে জমা হবে।
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((s) => {
              const mins = Math.max(1, Math.round(s.durationSeconds / 60));
              const timeStr = s.startTime
                ? new Date(s.startTime).toLocaleTimeString('bn-BD', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '';

              return (
                <div
                  key={s._id}
                  className="app-card flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text)]">
                      {getTopicTitle(s.topicId)}
                    </h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-[var(--muted)]">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {s.date}
                      </span>
                      {timeStr && <span>{timeStr}</span>}
                      <span className="rounded bg-[var(--bg)] px-1.5 py-0.5 text-[10px] uppercase">
                        {s.mode}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-bold text-[var(--primary)]">
                    <Clock size={13} /> {mins} মিনিট
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}