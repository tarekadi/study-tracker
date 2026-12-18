'use client';

import { useState, type FormEvent } from 'react';
import { Plus, BookPlus, FolderPlus, FilePlus2 } from 'lucide-react';
import type { LocalSubject, LocalChapter } from '@/lib/offlineDb';

interface AddSyllabusFormProps {
  subjects: LocalSubject[];
  chapters: LocalChapter[];
  onAdded: () => void;
}

export default function AddSyllabusForm({ subjects, chapters, onAdded }: AddSyllabusFormProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'subject' | 'chapter' | 'topic'>('subject');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'academic' | 'skill'>('academic');
  const [subjectId, setSubjectId] = useState(subjects[0]?._id ?? '');
  const [chapterId, setChapterId] = useState('');
  const [hours, setHours] = useState(2);
  const [msg, setMsg] = useState('');

  const filteredChapters = chapters.filter((c) => c.subjectId === (subjectId || subjects[0]?._id));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const activeSubId = subjectId || subjects[0]?._id || '';
    const activeChapId = chapterId || filteredChapters[0]?._id || '';

    const res = await fetch('/api/subjects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: tab,
        title,
        type,
        subjectId: activeSubId,
        chapterId: activeChapId,
        estimatedHours: hours,
      }),
    });

    if (res.ok) {
      setTitle('');
      setMsg('সফলভাবে যুক্ত হয়েছে!');
      onAdded();
      setTimeout(() => setMsg(''), 2500);
    } else {
      setMsg('যুক্ত করা যায়নি — লগইন ও ইন্টারনেট চেক করুন।');
    }
  }

  return (
    <div className="mb-6">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#081014] shadow-lg shadow-emerald-950/30 transition hover:opacity-90"
      >
        <Plus size={16} />
        <span>{open ? 'ফর্ম বন্ধ করুন' : 'নতুন বই / স্কিল / চ্যাপ্টার / টপিক যোগ করুন'}</span>
      </button>

      {open && (
        <form onSubmit={handleSubmit} className="app-card mt-4 space-y-4 p-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('subject')}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'subject'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              <BookPlus size={14} /> বই / স্কিল
            </button>
            <button
              type="button"
              onClick={() => setTab('chapter')}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'chapter'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              <FolderPlus size={14} /> চ্যাপ্টার
            </button>
            <button
              type="button"
              onClick={() => setTab('topic')}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'topic'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              <FilePlus2 size={14} /> টপিক
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tab === 'subject' && (
              <label className="text-xs text-[var(--muted)]">
                ধরন
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as 'academic' | 'skill')}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                >
                  <option value="academic">একাডেমিক বই</option>
                  <option value="skill">স্কিল (হাতের লেখা, স্পোকেন ইত্যাদি)</option>
                </select>
              </label>
            )}

            {(tab === 'chapter' || tab === 'topic') && (
              <label className="text-xs text-[var(--muted)]">
                সাবজেক্ট / স্কিল
                <select
                  value={subjectId || subjects[0]?._id || ''}
                  onChange={(e) => {
                    setSubjectId(e.target.value);
                    setChapterId('');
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
            )}

            {tab === 'topic' && (
              <>
                <label className="text-xs text-[var(--muted)]">
                  চ্যাপ্টার
                  <select
                    value={chapterId || filteredChapters[0]?._id || ''}
                    onChange={(e) => setChapterId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  >
                    {filteredChapters.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs text-[var(--muted)]">
                  আনুমানিক সময় (ঘণ্টা)
                  <input
                    type="number"
                    min={0.5}
                    step={0.5}
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                </label>
              </>
            )}

            <label className="text-xs text-[var(--muted)] sm:col-span-2 lg:col-span-1">
              নাম / শিরোনাম
              <input
                type="text"
                required
                placeholder={
                  tab === 'subject'
                    ? 'যেমন: বাংলা ১ম পত্র বা স্পোকেন ইংলিশ'
                    : tab === 'chapter'
                    ? 'যেমন: ১ম অধ্যায়'
                    : 'যেমন: প্রশ্ন নং ১ বা Lesson 3'
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
              />
            </label>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[var(--primary)]">{msg}</span>
            <button
              type="submit"
              className="rounded-xl bg-[var(--primary)] px-5 py-2 text-sm font-bold text-[#081014]"
            >
              সংরক্ষণ করুন
            </button>
          </div>
        </form>
      )}
    </div>
  );
}