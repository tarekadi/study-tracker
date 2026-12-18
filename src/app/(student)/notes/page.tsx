'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { FileText, Save } from 'lucide-react';
import { offlineDb, type LocalTopic } from '@/lib/offlineDb';

const STUDENT_ID = 'STD-2026-01';

export default function NotesPage() {
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [note, setNote] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    async function load() {
      const localTopics = await offlineDb.topics.orderBy('orderIndex').toArray();
      setTopics(localTopics);
      if (localTopics[0]) {
        setSelectedId(localTopics[0]._id);
        const prog = await offlineDb.progress.get(`${STUDENT_ID}-${localTopics[0]._id}`);
        setNote(prog?.personalNote || '');
      }
    }
    void load();
  }, []);

  async function selectTopic(id: string) {
    setSelectedId(id);
    setSavedMsg('');
    const prog = await offlineDb.progress.get(`${STUDENT_ID}-${id}`);
    setNote(prog?.personalNote || '');
  }

  async function saveNote() {
    if (!selectedId) return;
    const topic = topics.find((t) => t._id === selectedId);
    if (!topic) return;

    const existing = await offlineDb.progress.get(`${STUDENT_ID}-${selectedId}`);
    await offlineDb.progress.put({
      _id: `${STUDENT_ID}-${selectedId}`,
      studentId: STUDENT_ID,
      topicId: selectedId,
      chapterId: topic.chapterId,
      subjectId: topic.subjectId,
      isCompleted: existing?.isCompleted ?? false,
      totalTimeSpentSec: existing?.totalTimeSpentSec ?? 0,
      personalNote: note,
      updatedAt: new Date().toISOString(),
    });

    setSavedMsg('নোট লোকালি সংরক্ষিত হয়েছে!');
    setTimeout(() => setSavedMsg(''), 2500);
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <FileText size={22} className="text-[var(--primary)]" /> আমার নোটস
          </h1>
          <p className="text-sm text-[var(--muted)]">
            যেকোনো টপিকের গুরুত্বপূর্ণ পয়েন্ট, সূত্র বা সারাংশ লিখে রাখুন (অফলাইনেও সেভ থাকে)
          </p>
        </header>

        <div className="app-card space-y-4 p-5">
          <label className="block text-xs text-[var(--muted)]">
            টপিক নির্বাচন করুন
            <select
              value={selectedId}
              onChange={(e) => void selectTopic(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
            >
              {topics.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>

          <textarea
            rows={10}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="এখানে আপনার নোট লিখুন..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
          />

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[var(--primary)]">{savedMsg}</span>
            <button
              onClick={() => void saveNote()}
              className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#0b1014]"
            >
              <Save size={15} /> নোট সেভ করুন
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}