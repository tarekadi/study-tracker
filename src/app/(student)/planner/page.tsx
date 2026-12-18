'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Sidebar from '@/components/shared/Sidebar';
import {
  CalendarDays,
  Target,
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  Clock,
  Flame,
  BookOpen,
  X,
  Send,
  Loader2,
  KanbanSquare,
} from 'lucide-react';
import {
  offlineDb,
  type LocalSubject,
  type LocalChapter,
  type LocalTopic,
  type LocalTopicProgress,
} from '@/lib/offlineDb';
import { getSubjectPaletteById } from '@/lib/subjectColors';

type PlanDuration = 'weekly' | 'monthly' | 'custom';

interface TargetItem {
  _id: string;
  studentId: string;
  title: string;
  durationType: PlanDuration;
  startDate: string;
  endDate: string;
  topicIds: string[];
}

const EXAM_DATE_STORAGE_KEY = 'smart_planner_exam_date_v1';

const DURATION_LABEL: Record<PlanDuration, { label: string; badge: string }> = {
  weekly: {
    label: 'সাপ্তাহিক',
    badge: 'border-cyan-400/40 bg-cyan-500/20 text-cyan-200',
  },
  monthly: {
    label: 'মাসিক',
    badge: 'border-purple-400/40 bg-purple-500/20 text-purple-200',
  },
  custom: {
    label: 'কাস্টম',
    badge: 'border-amber-400/40 bg-amber-500/20 text-amber-200',
  },
};

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function getMonthRange(ym: string): { start: string; end: string } {
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m) return { start: '', end: '' };
  const start = `${y}-${String(m).padStart(2, '0')}-01`;
  const lastDay = new Date(y, m, 0).getDate();
  const end = `${y}-${String(m).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
  return { start, end };
}

export default function SmartPlannerPage() {
  const [mounted, setMounted] = useState(false);
  const [userCode, setUserCode] = useState('STUDENT');
  const [loading, setLoading] = useState(true);
  const [examDate, setExamDate] = useState<string>('');
  const [daysLeft, setDaysLeft] = useState<number>(0);

  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [chapters, setChapters] = useState<LocalChapter[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [completedIds, setCompletedIds] = useState(() => new Set<string>());

  const [targets, setTargets] = useState<TargetItem[]>([]);
  const [toastMsg, setToastMsg] = useState('');
  const [sendingKanbanId, setSendingKanbanId] = useState<string | null>(null);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDuration, setNewDuration] = useState<PlanDuration>('weekly');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);

  async function loadAllData() {
    setLoading(true);
    try {
      if (navigator.onLine) {
        const [meRes, subRes, tgtRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
          fetch('/api/targets'),
        ]);

        const meData = await meRes.json().catch(() => ({}));
        if (meData?.ok && meData.user?.userCode) {
          setUserCode(meData.user.userCode);
        }

        const subData = await subRes.json().catch(() => ({}));
        if (subData?.ok) {
          setSubjects(subData.subjects || []);
          setChapters(subData.chapters || []);
          setTopics(subData.topics || []);
          const progs = (subData.progress || []) as LocalTopicProgress[];
          setCompletedIds(
            new Set(progs.filter((p) => p.isCompleted).map((p) => String(p.topicId)))
          );

          if (subData.subjects?.length) await offlineDb.subjects.bulkPut(subData.subjects);
          if (subData.chapters?.length) await offlineDb.chapters.bulkPut(subData.chapters);
          if (subData.topics?.length) await offlineDb.topics.bulkPut(subData.topics);
        }

        const tgtData = await tgtRes.json().catch(() => ({}));
        if (tgtData?.ok && Array.isArray(tgtData.targets)) {
          setTargets(tgtData.targets);
        }
      } else {
        const [subs, chaps, tops, progs] = await Promise.all([
          offlineDb.subjects.orderBy('orderIndex').toArray(),
          offlineDb.chapters.orderBy('orderIndex').toArray(),
          offlineDb.topics.orderBy('orderIndex').toArray(),
          offlineDb.progress.toArray(),
        ]);
        setSubjects(subs);
        setChapters(chaps);
        setTopics(tops);
        setCompletedIds(
          new Set(progs.filter((p) => p.isCompleted).map((p) => p.topicId))
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setMounted(true);

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    setSelectedMonth(now.toISOString().slice(0, 7));
    setStartDate(todayStr);
    setEndDate(addDays(todayStr, 6));

    try {
      const savedExam = localStorage.getItem(EXAM_DATE_STORAGE_KEY);
      if (savedExam) {
        setExamDate(savedExam);
      } else {
        setExamDate(addDays(todayStr, 140));
      }
    } catch {
      // ignore
    }
    void loadAllData();
  }, []);

  useEffect(() => {
    if (!mounted || !examDate) return;
    const diffMs = new Date(examDate).getTime() - Date.now();
    setDaysLeft(Math.max(0, Math.ceil(diffMs / 86400000)));
    try {
      localStorage.setItem(EXAM_DATE_STORAGE_KEY, examDate);
    } catch {
      // ignore
    }
  }, [examDate, mounted]);

  function handleDurationChange(dur: PlanDuration) {
    setNewDuration(dur);
    if (dur === 'monthly' && selectedMonth) {
      const range = getMonthRange(selectedMonth);
      setStartDate(range.start);
      setEndDate(range.end);
    } else if (dur === 'weekly' && startDate) {
      setEndDate(addDays(startDate, 6));
    }
  }

  function handleMonthChange(ym: string) {
    setSelectedMonth(ym);
    const range = getMonthRange(ym);
    setStartDate(range.start);
    setEndDate(range.end);
  }

  function handleStartDateChange(val: string) {
    setStartDate(val);
    if (newDuration === 'weekly') {
      setEndDate(addDays(val, 6));
    }
  }

  function togglePickTopic(topicId: string) {
    setSelectedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  }

  function togglePickChapter(chapTopics: LocalTopic[]) {
    const ids = chapTopics.map((t) => String(t._id));
    const allSelected = ids.length > 0 && ids.every((id) => selectedTopicIds.includes(id));
    if (allSelected) {
      setSelectedTopicIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setSelectedTopicIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  }

  async function handleCreateTarget(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim() || selectedTopicIds.length === 0 || saving) return;

    setSaving(true);
    try {
      const res = await fetch('/api/targets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle.trim(),
          durationType: newDuration,
          startDate,
          endDate,
          topicIds: selectedTopicIds,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setTargets((prev) => [data.target, ...prev]);
        setNewTitle('');
        setSelectedTopicIds([]);
        setShowCreateModal(false);
        showToast('নতুন টার্গেট সফলভাবে সেভ হয়েছে!');
      } else {
        showToast(data?.error || 'টার্গেট সেভ করা যায়নি।');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteTarget(id: string) {
    const res = await fetch(`/api/targets?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTargets((prev) => prev.filter((t) => t._id !== id));
      showToast('টার্গেট মুছে ফেলা হয়েছে।');
    }
  }

  async function handleSendToKanban(target: TargetItem) {
    if (!target.topicIds?.length) return;
    setSendingKanbanId(target._id);
    try {
      const res = await fetch('/api/kanban', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetId: target._id,
          topicIds: target.topicIds.map(String),
        }),
      });
      if (res.ok) {
        showToast(`“${target.title}”-এর ${target.topicIds.length}টি টপিক কানবান বোর্ডে পাঠানো হয়েছে!`);
      } else {
        showToast('কানবান বোর্ডে পাঠানো যায়নি।');
      }
    } finally {
      setSendingKanbanId(null);
    }
  }

  function showToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  }

  const remainingTopics = Math.max(0, topics.length - completedIds.size);
  const dailyRecommendedTopics =
    daysLeft > 0 ? Math.ceil(remainingTopics / daysLeft) : remainingTopics;

  const topicMap = useMemo(() => {
    const m = new Map<string, LocalTopic>();
    for (const t of topics) m.set(String(t._id), t);
    return m;
  }, [topics]);

  const subjectMap = useMemo(() => {
    const m = new Map<string, LocalSubject>();
    for (const s of subjects) m.set(String(s._id), s);
    return m;
  }, [subjects]);

  const createTargetModal = showCreateModal ? (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-5"
      onClick={() => setShowCreateModal(false)}
    >
      <form
        onSubmit={handleCreateTarget}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <h2 className="text-base font-bold text-white">
            নতুন সাপ্তাহিক / মাসিক / কাস্টম টার্গেট
          </h2>
          <button
            type="button"
            onClick={() => setShowCreateModal(false)}
            className="rounded-lg p-1 text-white/60 hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 border-b border-white/10 bg-slate-950/40 p-4 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-semibold text-white/80">
              টার্গেটের নাম
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="যেমন: ডিসেম্বর ICT রিভিশন"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-white/80">
              ধরন
            </label>
            <select
              value={newDuration}
              onChange={(e) => handleDurationChange(e.target.value as PlanDuration)}
              className="w-full rounded-xl border border-white/15 bg-slate-900 px-2.5 py-2 text-xs font-bold text-white outline-none"
            >
              <option value="weekly">সাপ্তাহিক (৭ দিন)</option>
              <option value="monthly">মাসিক</option>
              <option value="custom">কাস্টম</option>
            </select>
          </div>

          {newDuration === 'monthly' ? (
            <div className="sm:col-span-6">
              <label className="mb-1 block text-xs font-semibold text-white/80">
                মাস সিলেক্ট করো (শুরু ও শেষ অটোমেটিক বসবে: {startDate} → {endDate})
              </label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => handleMonthChange(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white outline-none [color-scheme:dark]"
              />
            </div>
          ) : (
            <>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-semibold text-white/80">
                  শুরুর তারিখ
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => handleStartDateChange(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-white outline-none [color-scheme:dark]"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-semibold text-white/80">
                  শেষের তারিখ
                </label>
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-white outline-none [color-scheme:dark]"
                />
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <span className="text-xs font-bold text-white">
            গ্যালারি ভিউ — স্ক্রল করে টপিক সিলেক্ট করো
          </span>
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
            নির্বাচিত: {selectedTopicIds.length}টি
          </span>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {subjects.map((sub) => {
            const sid = String(sub._id);
            const palette = getSubjectPaletteById(sid);
            const subChaps = chapters.filter((c) => String(c.subjectId) === sid);
            const subTopics = topics.filter((t) => String(t.subjectId) === sid);
            if (subTopics.length === 0) return null;

            return (
              <div
                key={sid}
                className="rounded-2xl border p-3.5"
                style={{ borderColor: palette.border, backgroundColor: palette.bg }}
              >
                <h3 className="mb-2.5 text-sm font-bold" style={{ color: palette.accent }}>
                  {sub.title} ({sub.type === 'skill' ? 'স্কিল' : 'একাডেমিক'})
                </h3>

                <div className="space-y-3">
                  {subChaps.map((chap) => {
                    const cid = String(chap._id);
                    const chapTopics = subTopics.filter((t) => String(t.chapterId) === cid);
                    if (chapTopics.length === 0) return null;
                    const allChecked = chapTopics.every((t) =>
                      selectedTopicIds.includes(String(t._id))
                    );

                    return (
                      <div key={cid} className="rounded-xl bg-slate-950/45 p-2.5">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white/90">
                            {chap.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => togglePickChapter(chapTopics)}
                            className={`rounded-md px-2.5 py-1 text-[10px] font-bold transition ${
                              allChecked
                                ? 'bg-emerald-400 text-slate-950'
                                : 'bg-white/15 text-white hover:bg-white/25'
                            }`}
                          >
                            {allChecked ? 'সব বাদ দাও' : 'পুরো চ্যাপ্টার'}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                          {chapTopics.map((top) => {
                            const tid = String(top._id);
                            const checked = selectedTopicIds.includes(tid);
                            return (
                              <button
                                key={tid}
                                type="button"
                                onClick={() => togglePickTopic(tid)}
                                className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                                  checked
                                    ? 'border-emerald-400 bg-emerald-500/25 font-bold text-emerald-100'
                                    : 'border-white/10 bg-white/5 text-white/85 hover:bg-white/10'
                                }`}
                              >
                                {checked ? (
                                  <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
                                ) : (
                                  <Circle size={14} className="shrink-0 text-white/35" />
                                )}
                                <span className="truncate">{top.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-white/10 p-4">
          <button
            type="button"
            onClick={() => setShowCreateModal(false)}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
          >
            বাতিল
          </button>
          <button
            type="submit"
            disabled={saving || selectedTopicIds.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-5 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
          >
            {saving && <Loader2 size={14} className="animate-spin" />}
            সেভ করো
          </button>
        </div>
      </form>
    </div>
  ) : null;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
                <CalendarDays size={24} className="text-emerald-300" /> প্ল্যানার ও টার্গেট
              </h1>
              <p className="mt-0.5 text-sm text-white/85">
                সাপ্তাহিক বা মাসিক টার্গেট তৈরি করো এবং প্রয়োজনমতো কানবান বোর্ডে পাঠাও।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-2">
                <span className="text-xs text-[var(--muted)]">পরীক্ষার তারিখ:</span>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="bg-transparent text-xs font-bold text-white outline-none [color-scheme:dark]"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-emerald-300"
              >
                <Plus size={15} /> নতুন টার্গেট তৈরি করো
              </button>
            </div>
          </div>
        </header>

        {toastMsg && (
          <div className="animate-card-in mb-5 flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-3 text-xs font-bold text-emerald-100">
            <span>{toastMsg}</span>
            <Link
              href="/kanban"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1 text-xs font-bold text-slate-950"
            >
              <KanbanSquare size={13} /> কানবানে যাও
            </Link>
          </div>
        )}

        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="app-card p-5">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-amber-300">
              <Flame size={15} /> পরীক্ষার কাউন্টডাউন
            </div>
            <div className="text-2xl font-bold text-white">
              {mounted ? `${daysLeft} দিন বাকি` : '...'}
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">ড্যাশবোর্ডেও একই হিসাব দেখাবে</p>
          </div>

          <div className="app-card p-5">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-cyan-300">
              <Target size={15} /> দৈনিক গড় টার্গেট
            </div>
            <div className="text-2xl font-bold text-white">
              {dailyRecommendedTopics}টি টপিক / দিন
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">
              বাকি টপিক: {remainingTopics}টি ({completedIds.size}/{topics.length} শেষ)
            </p>
          </div>

          <div className="app-card p-5">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <BookOpen size={15} /> সক্রিয় টার্গেট
            </div>
            <div className="text-2xl font-bold text-white">{targets.length}টি</div>
            <p className="mt-1 text-xs text-[var(--muted)]">সব ডিভাইস থেকে অ্যাক্সেসযোগ্য</p>
          </div>
        </section>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            লোড হচ্ছে...
          </div>
        ) : targets.length === 0 ? (
          <div className="app-card p-8 text-center">
            <p className="mb-3 text-sm text-[var(--muted)]">
              এখনো কোনো সাপ্তাহিক বা মাসিক টার্গেট তৈরি করা হয়নি।
            </p>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950"
            >
              <Plus size={14} /> প্রথম টার্গেট তৈরি করো
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {targets.map((tgt) => {
              const tgtTopics = (tgt.topicIds || [])
                .map((id) => topicMap.get(String(id)))
                .filter(Boolean) as LocalTopic[];
              const doneCount = tgtTopics.filter((t) => completedIds.has(String(t._id))).length;
              const pct =
                tgtTopics.length > 0 ? Math.round((doneCount / tgtTopics.length) * 100) : 0;
              const remainingHours = tgtTopics
                .filter((t) => !completedIds.has(String(t._id)))
                .reduce((s, t) => s + (t.estimatedHours || 0), 0);
              const startStr = tgt.startDate ? String(tgt.startDate).slice(0, 10) : '';
              const endStr = tgt.endDate ? String(tgt.endDate).slice(0, 10) : '';
              const dStyle = DURATION_LABEL[tgt.durationType] || DURATION_LABEL.custom;

              return (
                <section key={tgt._id} className="app-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold text-white sm:text-lg">
                          {tgt.title}
                        </h2>
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${dStyle.badge}`}
                        >
                          {dStyle.label}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                        <span>সময়কাল: {startStr} → {endStr}</span>
                        <span className="flex items-center gap-1 text-amber-300">
                          <Clock size={12} /> বাকি: {remainingHours.toFixed(1)} ঘণ্টা
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={sendingKanbanId === tgt._id}
                        onClick={() => handleSendToKanban(tgt)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
                      >
                        <Send size={13} />
                        {sendingKanbanId === tgt._id ? 'পাঠাচ্ছে...' : 'কানবানে পাঠাও'}
                      </button>

                      <span className="text-lg font-bold text-emerald-300">{pct}%</span>

                      <button
                        type="button"
                        onClick={() => handleDeleteTarget(tgt._id)}
                        className="rounded-lg p-1.5 text-white/45 hover:bg-rose-500/20 hover:text-rose-300"
                        title="টার্গেট মুছে ফেলো"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {tgtTopics.map((top) => {
                      const tid = String(top._id);
                      const sub = subjectMap.get(String(top.subjectId));
                      const palette = getSubjectPaletteById(String(top.subjectId));
                      const done = completedIds.has(tid);
                      return (
                        <span
                          key={tid}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs ${
                            done ? 'opacity-65 line-through' : ''
                          }`}
                          style={{
                            borderColor: palette.border,
                            backgroundColor: palette.bg,
                            color: '#f8fafc',
                          }}
                        >
                          {done ? (
                            <CheckCircle2 size={12} className="text-emerald-400" />
                          ) : (
                            <Circle size={12} style={{ color: palette.accent }} />
                          )}
                          <span className="font-semibold" style={{ color: palette.accent }}>
                            {sub?.title || 'বিষয়'}:
                          </span>
                          <span>{top.title}</span>
                        </span>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      {mounted && createTargetModal ? createPortal(createTargetModal, document.body) : null}
    </div>
  );
}