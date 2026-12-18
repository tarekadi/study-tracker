'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { BookOpen } from 'lucide-react';

interface SubjectItem {
  _id: string;
  title: string;
  type: 'academic' | 'skill';
}

interface ChapterItem {
  _id: string;
  subjectId: string;
  title: string;
}

interface TopicItem {
  _id: string;
  subjectId: string;
  chapterId: string;
  title: string;
  estimatedHours: number;
}

export default function TeacherSubjectsPage() {
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [chapters, setChapters] = useState<ChapterItem[]>([]);
  const [topics, setTopics] = useState<TopicItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/subjects');
        const data = (await res.json()) as {
          ok?: boolean;
          subjects?: SubjectItem[];
          chapters?: ChapterItem[];
          topics?: TopicItem[];
        };
        if (data.ok) {
          setSubjects(data.subjects || []);
          setChapters(data.chapters || []);
          setTopics(data.topics || []);
        }
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <BookOpen size={22} className="text-[var(--primary)]" /> আমার বই ও সিলেবাস
          </h1>
          <p className="text-sm text-[var(--muted)]">
            সকল সাবজেক্ট, অধ্যায় এবং একক টপিকের পূর্ণাঙ্গ তালিকা
          </p>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : (
          <div className="space-y-4">
            {subjects.map((sub) => {
              const subChapters = chapters.filter((c) => c.subjectId === sub._id);
              return (
                <div key={sub._id} className="app-card p-5">
                  <h2 className="text-base font-bold text-[var(--text)]">{sub.title}</h2>
                  <div className="mt-3 space-y-3">
                    {subChapters.map((ch) => {
                      const chTopics = topics.filter((t) => t.chapterId === ch._id);
                      return (
                        <div
                          key={ch._id}
                          className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3"
                        >
                          <h3 className="text-sm font-semibold text-[var(--primary)]">
                            {ch.title}
                          </h3>
                          <ul className="mt-2 space-y-1 text-xs text-[var(--text)]">
                            {chTopics.map((t) => (
                              <li key={t._id} className="flex justify-between">
                                <span>• {t.title}</span>
                                <span className="text-[var(--muted)]">{t.estimatedHours} ঘ.</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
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