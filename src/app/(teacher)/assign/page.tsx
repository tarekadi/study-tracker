'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Target, CheckCircle2, Calendar } from 'lucide-react';

interface SubjectOpt {
  _id: string;
  title: string;
}

interface TopicOpt {
  _id: string;
  subjectId: string;
  title: string;
}

interface AssignmentItem {
  _id: string;
  subjectId: string;
  topicId?: string;
  instruction: string;
  dueDate: string;
  status: string;
}

export default function TeacherAssignPage() {
  const [subjects, setSubjects] = useState<SubjectOpt[]>([]);
  const [topics, setTopics] = useState<TopicOpt[]>([]);
  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);

  const [studentId, setStudentId] = useState('STD-2026-01');
  const [subjectId, setSubjectId] = useState('');
  const [topicId, setTopicId] = useState('');
  const [instruction, setInstruction] = useState('');
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [msg, setMsg] = useState('');

  async function loadAll() {
    const [subRes, asgRes] = await Promise.all([
      fetch('/api/subjects'),
      fetch('/api/assignments'),
    ]);
    const subData = (await subRes.json()) as {
      ok?: boolean;
      subjects?: SubjectOpt[];
      topics?: TopicOpt[];
    };
    if (subData.ok && subData.subjects) {
      setSubjects(subData.subjects);
      if (!subjectId && subData.subjects[0]) setSubjectId(subData.subjects[0]._id);
    }
    if (subData.ok && subData.topics) {
      setTopics(subData.topics);
    }

    const asgData = (await asgRes.json()) as {
      ok?: boolean;
      assignments?: AssignmentItem[];
    };
    if (asgData.ok && asgData.assignments) {
      setAssignments(asgData.assignments);
    }
  }

  useEffect(() => {
    void loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, subjectId, topicId, instruction, dueDate }),
    });
    if (res.ok) {
      setMsg('পড়া সফলভাবে অ্যাসাইন করা হয়েছে!');
      setInstruction('');
      await loadAll();
    }
  }

  const filteredTopics = topics.filter((t) => t.subjectId === subjectId);
  const getSubjectTitle = (id: string) => subjects.find((s) => s._id === id)?.title || 'বিষয়';

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <Target size={22} className="text-[var(--primary)]" /> পড়া দিন (Assign)
          </h1>
          <p className="text-sm text-[var(--muted)]">
            নির্দিষ্ট শিক্ষার্থীর জন্য আজকের বা আগামীকালের পড়ার নির্দেশনা পাঠান
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="app-card space-y-4 p-5">
            <label className="block text-xs text-[var(--muted)]">
              শিক্ষার্থীর ID / কোড
              <input
                type="text"
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              সাবজেক্ট
              <select
                value={subjectId}
                onChange={(e) => {
                  setSubjectId(e.target.value);
                  setTopicId('');
                }}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs text-[var(--muted)]">
              টপিক (ঐচ্ছিক)
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="">সাধারণ পড়া (নির্দিষ্ট টপিক নয়)</option>
                {filteredTopics.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs text-[var(--muted)]">
              জমা দেওয়ার শেষ তারিখ
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              পড়ার নির্দেশনা
              <textarea
                rows={3}
                required
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="যেমন: ২টি শানে নুযুল পড়ে খাতায় লিখে রাখবে..."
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
              পড়া পাঠান
            </button>
          </form>

          <div className="app-card p-5">
            <h2 className="mb-3 text-base font-bold text-[var(--text)]">দেওয়া পড়াসমূহ</h2>
            {assignments.length === 0 ? (
              <p className="text-xs text-[var(--muted)]">এখনো কোনো পড়া অ্যাসাইন করা হয়নি।</p>
            ) : (
              <div className="space-y-3">
                {assignments.map((a) => (
                  <div
                    key={a._id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--primary)]">
                        {getSubjectTitle(a.subjectId)}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-[var(--muted)]">
                        <Calendar size={11} />
                        {new Date(a.dueDate).toLocaleDateString('bn-BD')}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text)]">{a.instruction}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}