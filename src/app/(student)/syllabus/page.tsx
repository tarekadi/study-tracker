'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Search,
  Layers,
  GraduationCap,
  Sparkles,
  Plus,
  X,
  FolderPlus,
  FilePlus2,
  Loader2,
} from 'lucide-react';
import {
  offlineDb,
  type LocalSubject,
  type LocalChapter,
  type LocalTopic,
  type LocalTopicProgress,
} from '@/lib/offlineDb';
import { getSubjectPaletteById } from '@/lib/subjectColors';

export default function SyllabusPage() {
  const [userCode, setUserCode] = useState('STUDENT');
  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [chapters, setChapters] = useState<LocalChapter[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [progressMap, setProgressMap] = useState(
    () => new Map() as Map<string, LocalTopicProgress>
  );

  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'all' | 'academic' | 'skill'>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubTitle, setNewSubTitle] = useState('');
  const [newSubType, setNewSubType] = useState<'academic' | 'skill'>('academic');

  const [chapterModalSubjectId, setChapterModalSubjectId] = useState<string | null>(null);
  const [newChapterTitle, setNewChapterTitle] = useState('');

  const [topicModalSubjectId, setTopicModalSubjectId] = useState<string | null>(null);
  const [newTopicChapterId, setNewTopicChapterId] = useState<string>('');
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicHours, setNewTopicHours] = useState(2);

  async function loadSyllabus() {
    setLoading(true);
    try {
      let subs: LocalSubject[] = [];
      let chaps: LocalChapter[] = [];
      let tops: LocalTopic[] = [];
      let progs: LocalTopicProgress[] = [];

      if (typeof navigator !== 'undefined' && navigator.onLine) {
        const [meRes, res] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
        ]);

        const meData = await meRes.json().catch(() => ({}));
        if (meData?.ok && meData.user?.userCode) {
          setUserCode(meData.user.userCode);
        }

        const data = await res.json().catch(() => ({}));
        if (data?.ok) {
          subs = data.subjects || [];
          chaps = data.chapters || [];
          tops = data.topics || [];
          progs = data.progress || [];

          if (subs.length) await offlineDb.subjects.bulkPut(subs);
          if (chaps.length) await offlineDb.chapters.bulkPut(chaps);
          if (tops.length) await offlineDb.topics.bulkPut(tops);
        }
      }

      if (subs.length === 0) subs = await offlineDb.subjects.orderBy('orderIndex').toArray();
      if (chaps.length === 0) chaps = await offlineDb.chapters.orderBy('orderIndex').toArray();
      if (tops.length === 0) tops = await offlineDb.topics.orderBy('orderIndex').toArray();
      if (progs.length === 0) progs = await offlineDb.progress.toArray();

      setSubjects(subs);
      setChapters(chaps);
      setTopics(tops);

      const pMap = new Map<string, LocalTopicProgress>();
      for (const p of progs) {
        pMap.set(String(p.topicId), p);
      }
      setProgressMap(pMap);

      if (subs.length > 0 && Object.keys(expandedSubjects).length === 0) {
        setExpandedSubjects({ [String(subs[0]._id)]: true });
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadSyllabus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleAddSubject(e: React.FormEvent) {
    e.preventDefault();
    const title = newSubTitle.trim();
    if (!title || saving) return;

    setSaving(true);
    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'subject', title, type: newSubType }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok && data.item) {
        const created: LocalSubject = {
          ...data.item,
          _id: String(data.item._id),
          updatedAt: new Date().toISOString(),
        };
        await offlineDb.subjects.put(created);
        setSubjects((prev) => [...prev, created]);
        setExpandedSubjects((prev) => ({ ...prev, [created._id]: true }));
        setNewSubTitle('');
        setShowAddSubject(false);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleAddChapter(e: React.FormEvent) {
    e.preventDefault();
    if (!chapterModalSubjectId || saving) return;
    const title = newChapterTitle.trim();
    if (!title) return;

    setSaving(true);
    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'chapter',
          title,
          subjectId: chapterModalSubjectId,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok && data.item) {
        const created: LocalChapter = {
          ...data.item,
          _id: String(data.item._id),
          subjectId: String(data.item.subjectId),
          updatedAt: new Date().toISOString(),
        };
        await offlineDb.chapters.put(created);
        setChapters((prev) => [...prev, created]);
        setExpandedSubjects((prev) => ({ ...prev, [chapterModalSubjectId]: true }));
        setExpandedChapters((prev) => ({ ...prev, [created._id]: true }));
        setNewChapterTitle('');
        setChapterModalSubjectId(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleAddTopic(e: React.FormEvent) {
    e.preventDefault();
    if (!topicModalSubjectId || saving) return;
    const title = newTopicTitle.trim();
    if (!title) return;

    setSaving(true);
    try {
      let targetChapterId = newTopicChapterId;

      if (!targetChapterId) {
        const existingDef = chapters.find(
          (c) =>
            String(c.subjectId) === topicModalSubjectId &&
            c.title === 'সাধারণ / সরাসরি টপিক'
        );
        if (existingDef) {
          targetChapterId = String(existingDef._id);
        } else {
          const chapRes = await fetch('/api/subjects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              kind: 'chapter',
              title: 'সাধারণ / সরাসরি টপিক',
              subjectId: topicModalSubjectId,
            }),
          });
          const chapData = await chapRes.json().catch(() => ({}));
          if (chapRes.ok && chapData?.ok && chapData.item) {
            const defChap: LocalChapter = {
              ...chapData.item,
              _id: String(chapData.item._id),
              subjectId: String(chapData.item.subjectId),
              updatedAt: new Date().toISOString(),
            };
            await offlineDb.chapters.put(defChap);
            setChapters((prev) => [...prev, defChap]);
            targetChapterId = defChap._id;
          }
        }
      }

      if (!targetChapterId) return;

      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'topic',
          title,
          subjectId: topicModalSubjectId,
          chapterId: targetChapterId,
          estimatedHours: Number(newTopicHours) || 1,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok && data.item) {
        const created: LocalTopic = {
          ...data.item,
          _id: String(data.item._id),
          subjectId: String(data.item.subjectId),
          chapterId: String(data.item.chapterId),
          updatedAt: new Date().toISOString(),
        };
        await offlineDb.topics.put(created);
        setTopics((prev) => [...prev, created]);
        setExpandedSubjects((prev) => ({ ...prev, [topicModalSubjectId]: true }));
        setExpandedChapters((prev) => ({ ...prev, [targetChapterId]: true }));
        setNewTopicTitle('');
        setNewTopicChapterId('');
        setTopicModalSubjectId(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleTopicComplete(topic: LocalTopic) {
    const tid = String(topic._id);
    const sid = String(topic.subjectId);
    const cid = String(topic.chapterId);

    const existing = progressMap.get(tid);
    const nextState = !(existing?.isCompleted ?? false);
    const now = new Date().toISOString();

    const updated: LocalTopicProgress = existing
      ? { ...existing, isCompleted: nextState, updatedAt: now }
      : {
          _id: `prog-${tid}`,
          studentId: userCode,
          topicId: tid,
          chapterId: cid,
          subjectId: sid,
          isCompleted: nextState,
          totalTimeSpentSec: 0,
          personalNote: '',
          updatedAt: now,
        };

    setProgressMap((prev) => {
      const copy = new Map(prev);
      copy.set(tid, updated);
      return copy;
    });
    await offlineDb.progress.put(updated);

    if (typeof navigator !== 'undefined' && navigator.onLine) {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'topic',
          topicId: tid,
          chapterId: cid,
          subjectId: sid,
          isCompleted: nextState,
        }),
      });
    }
  }

  const filteredSubjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return subjects.filter((sub) => {
      if (activeTab !== 'all' && sub.type !== activeTab) return false;
      if (!q) return true;
      const sid = String(sub._id);
      if (sub.title.toLowerCase().includes(q)) return true;
      const hasMatchingChap = chapters.some(
        (c) => String(c.subjectId) === sid && c.title.toLowerCase().includes(q)
      );
      const hasMatchingTopic = topics.some(
        (t) => String(t.subjectId) === sid && t.title.toLowerCase().includes(q)
      );
      return hasMatchingChap || hasMatchingTopic;
    });
  }, [subjects, chapters, topics, activeTab, search]);

  const totalTopics = topics.length;
  const totalCompleted = topics.filter(
    (t) => progressMap.get(String(t._id))?.isCompleted
  ).length;
  const overallPercent =
    totalTopics > 0 ? Math.round((totalCompleted / totalTopics) * 100) : 0;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
                <BookOpen size={24} className="text-emerald-300" /> সিলেবাস ও স্কিল ট্রি
              </h1>
              <p className="mt-0.5 text-sm text-white/85">
                সাবজেক্ট → চ্যাপ্টার → টপিক • সম্পন্ন: {totalCompleted}/
                {totalTopics} ({overallPercent}%)
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddSubject(true)}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-emerald-300"
            >
              <FolderPlus size={15} /> + নতুন সাবজেক্ট / বই
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              style={
                activeTab === 'all'
                  ? { backgroundColor: '#10b981', color: '#052e16', borderColor: '#34d399' }
                  : undefined
              }
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'all'
                  ? 'shadow-lg ring-2 ring-emerald-300/70'
                  : 'border-white/20 bg-slate-900/70 text-white hover:bg-slate-800'
              }`}
            >
              <Layers size={14} /> সবগুলো ({subjects.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('academic')}
              style={
                activeTab === 'academic'
                  ? { backgroundColor: '#06b6d4', color: '#083344', borderColor: '#67e8f9' }
                  : undefined
              }
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'academic'
                  ? 'shadow-lg ring-2 ring-cyan-300/70'
                  : 'border-white/20 bg-slate-900/70 text-white hover:bg-slate-800'
              }`}
            >
              <GraduationCap size={14} /> একাডেমিক (
              {subjects.filter((s) => s.type === 'academic').length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('skill')}
              style={
                activeTab === 'skill'
                  ? { backgroundColor: '#f59e0b', color: '#451a03', borderColor: '#fcd34d' }
                  : undefined
              }
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'skill'
                  ? 'shadow-lg ring-2 ring-amber-300/70'
                  : 'border-white/20 bg-slate-900/70 text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles size={14} /> স্কিলসমূহ (
              {subjects.filter((s) => s.type === 'skill').length})
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-2">
            <Search size={16} className="text-white/60" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="সাবজেক্ট, চ্যাপ্টার বা টপিক খুঁজো..."
              className="w-full bg-transparent text-sm text-white placeholder-white/50 outline-none"
            />
          </div>
        </header>

        {showAddSubject && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setShowAddSubject(false)}
          >
            <form
              onSubmit={handleAddSubject}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-white">নতুন সাবজেক্ট / বই যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setShowAddSubject(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={newSubTitle}
                  onChange={(e) => setNewSubTitle(e.target.value)}
                  placeholder="যেমন: HSC ICT বা Spoken English"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewSubType('academic')}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                      newSubType === 'academic'
                        ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200'
                        : 'border-white/15 bg-white/5 text-white/70'
                    }`}
                  >
                    একাডেমিক
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewSubType('skill')}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                      newSubType === 'skill'
                        ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                        : 'border-white/15 bg-white/5 text-white/70'
                    }`}
                  >
                    স্কিলসমূহ
                  </button>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddSubject(false)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
                >
                  {saving && <Loader2 size={13} className="animate-spin" />}
                  সেভ করো
                </button>
              </div>
            </form>
          </div>
        )}

        {chapterModalSubjectId && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setChapterModalSubjectId(null)}
          >
            <form
              onSubmit={handleAddChapter}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-white">নতুন চ্যাপ্টার / অধ্যায় যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setChapterModalSubjectId(null)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <input
                type="text"
                required
                value={newChapterTitle}
                onChange={(e) => setNewChapterTitle(e.target.value)}
                placeholder="যেমন: ৩য় অধ্যায় — সংখ্যা পদ্ধতি"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
              />
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setChapterModalSubjectId(null)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
                >
                  {saving && <Loader2 size={13} className="animate-spin" />}
                  চ্যাপ্টার সেভ করো
                </button>
              </div>
            </form>
          </div>
        )}

        {topicModalSubjectId && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setTopicModalSubjectId(null)}
          >
            <form
              onSubmit={handleAddTopic}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-white">নতুন টপিক যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setTopicModalSubjectId(null)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    চ্যাপ্টার (চাইলে স্কিপ করতে পারো)
                  </label>
                  <select
                    value={newTopicChapterId}
                    onChange={(e) => setNewTopicChapterId(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-sm text-white outline-none"
                  >
                    <option value="">চ্যাপ্টার ছাড়াই সরাসরি যোগ করো</option>
                    {chapters
                      .filter((c) => String(c.subjectId) === topicModalSubjectId)
                      .map((c) => (
                        <option key={String(c._id)} value={String(c._id)}>
                          {c.title}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    টপিকের নাম
                  </label>
                  <input
                    type="text"
                    required
                    value={newTopicTitle}
                    onChange={(e) => setNewTopicTitle(e.target.value)}
                    placeholder="যেমন: বাইনারি যোগ ও বিয়োগ"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    আনুমানিক সময় (ঘণ্টা)
                  </label>
                  <input
                    type="number"
                    min={0.5}
                    step={0.5}
                    value={newTopicHours}
                    onChange={(e) => setNewTopicHours(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
                  />
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTopicModalSubjectId(null)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
                >
                  {saving && <Loader2 size={13} className="animate-spin" />}
                  টপিক যোগ করো
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="app-card p-6 text-center text-sm text-[var(--muted)]">
            লোড হচ্ছে...
          </div>
        ) : filteredSubjects.length === 0 ? (
          <div className="app-card p-8 text-center">
            <p className="mb-3 text-sm text-[var(--muted)]">কোনো সাবজেক্ট বা বই পাওয়া যায়নি।</p>
            <button
              type="button"
              onClick={() => setShowAddSubject(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950"
            >
              <Plus size={14} /> নতুন সাবজেক্ট যোগ করো
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSubjects.map((sub) => {
              const sid = String(sub._id);
              const palette = getSubjectPaletteById(sid);
              const subTopics = topics.filter((t) => String(t.subjectId) === sid);
              const subChapters = chapters.filter((c) => String(c.subjectId) === sid);
              const done = subTopics.filter(
                (t) => progressMap.get(String(t._id))?.isCompleted
              ).length;
              const pct =
                subTopics.length > 0 ? Math.round((done / subTopics.length) * 100) : 0;
              const isSubOpen = Boolean(expandedSubjects[sid]) || Boolean(search.trim());

              return (
                <div
                  key={sid}
                  className="app-card overflow-hidden"
                  style={{
                    borderColor: palette.border,
                    background: `linear-gradient(135deg, ${palette.bg}, rgba(11, 16, 29, 0.92))`,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSubjects((prev) => ({ ...prev, [sid]: !prev[sid] }))
                      }
                      className="flex flex-1 items-center gap-3 text-left"
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: palette.bgStrong,
                          color: palette.accent,
                          border: `1px solid ${palette.border}`,
                        }}
                      >
                        {isSubOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-bold sm:text-lg" style={{ color: palette.accent }}>
                            {sub.title}
                          </h2>
                          <span className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/80">
                            {sub.type === 'skill' ? 'স্কিল' : 'একাডেমিক'}
                          </span>
                        </div>
                        <p className="text-xs text-white/75">
                          {subChapters.length} চ্যাপ্টার • {done}/{subTopics.length} টপিক ({pct}%)
                        </p>
                      </div>
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChapterModalSubjectId(sid)}
                        className="flex items-center gap-1 rounded-xl border border-cyan-400/30 bg-cyan-500/15 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25"
                      >
                        <FolderPlus size={13} /> + চ্যাপ্টার
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTopicModalSubjectId(sid);
                          setNewTopicChapterId(subChapters[0] ? String(subChapters[0]._id) : '');
                        }}
                        className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                      >
                        <FilePlus2 size={13} /> + টপিক
                      </button>
                    </div>
                  </div>

                  {isSubOpen && (
                    <div className="space-y-3 border-t border-white/10 bg-slate-950/35 p-3 sm:p-4">
                      {subChapters.length === 0 ? (
                        <p className="py-4 text-center text-xs text-white/60">
                          এখনো কোনো চ্যাপ্টার বা টপিক নেই। উপর থেকে যোগ করো!
                        </p>
                      ) : (
                        subChapters.map((chap) => {
                          const cid = String(chap._id);
                          const chapTopics = subTopics.filter((t) => String(t.chapterId) === cid);
                          const chapDone = chapTopics.filter(
                            (t) => progressMap.get(String(t._id))?.isCompleted
                          ).length;
                          const isChapOpen =
                            Boolean(expandedChapters[cid]) || Boolean(search.trim());

                          return (
                            <div
                              key={cid}
                              className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/50"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedChapters((prev) => ({
                                    ...prev,
                                    [cid]: !prev[cid],
                                  }))
                                }
                                className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition hover:bg-white/5"
                              >
                                <span className="flex items-center gap-2 text-sm font-bold text-white/95">
                                  {isChapOpen ? (
                                    <ChevronDown size={15} className="text-white/60" />
                                  ) : (
                                    <ChevronRight size={15} className="text-white/60" />
                                  )}
                                  {chap.title}
                                </span>
                                <span className="text-[11px] font-semibold text-white/65">
                                  {chapDone}/{chapTopics.length} সম্পন্ন
                                </span>
                              </button>

                              {isChapOpen && (
                                <div className="grid grid-cols-1 gap-2 border-t border-white/5 p-2.5 md:grid-cols-2">
                                  {chapTopics.length === 0 ? (
                                    <p className="text-xs text-white/50">এই চ্যাপ্টারে কোনো টপিক নেই।</p>
                                  ) : (
                                    chapTopics.map((topic) => {
                                      const tid = String(topic._id);
                                      const isDone = Boolean(progressMap.get(tid)?.isCompleted);
                                      return (
                                        <button
                                          key={tid}
                                          type="button"
                                          onClick={() => toggleTopicComplete(topic)}
                                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition ${
                                            isDone
                                              ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-100'
                                              : 'border-white/10 bg-white/5 text-white/90 hover:bg-white/10'
                                          }`}
                                        >
                                          <span className="flex items-center gap-2">
                                            {isDone ? (
                                              <CheckCircle2
                                                size={15}
                                                className="shrink-0 text-emerald-400"
                                              />
                                            ) : (
                                              <Circle
                                                size={15}
                                                className="shrink-0 text-white/40"
                                              />
                                            )}
                                            <span className={isDone ? 'line-through opacity-85' : ''}>
                                              {topic.title}
                                            </span>
                                          </span>
                                          <span className="shrink-0 text-[10px] text-white/55">
                                            {topic.estimatedHours} ঘ.
                                          </span>
                                        </button>
                                      );
                                    })
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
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