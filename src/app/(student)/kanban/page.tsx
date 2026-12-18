'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { useGlobalFocus } from '@/components/shared/GlobalFocusProvider';
import {
  KanbanSquare,
  Play,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Clock,
  Plus,
  X,
  Trash2,
  Download,
} from 'lucide-react';
import {
  offlineDb,
  type LocalTopic,
  type LocalSubject,
  type LocalChapter,
} from '@/lib/offlineDb';
import { getSubjectPaletteById, playVictorySound } from '@/lib/subjectColors';

type KanbanStatus = 'planned' | 'reading' | 'done';

interface KanbanTaskItem {
  _id: string;
  studentId: string;
  topicId: string;
  targetId?: string;
  status: KanbanStatus;
}

interface TargetItem {
  _id: string;
  title: string;
  durationType: 'weekly' | 'monthly' | 'custom';
  topicIds: string[];
}

const COLUMNS: {
  id: KanbanStatus;
  title: string;
  accent: string;
  bgSoft: string;
}[] = [
  { id: 'planned', title: 'আজকের লক্ষ্য', accent: '#38bdf8', bgSoft: 'rgba(56, 189, 248, 0.14)' },
  { id: 'reading', title: 'এখন পড়ছি', accent: '#f59e0b', bgSoft: 'rgba(245, 158, 11, 0.16)' },
  { id: 'done', title: 'সম্পন্ন / জয়ী', accent: '#10b981', bgSoft: 'rgba(16, 185, 129, 0.16)' },
];

export default function KanbanPage() {
  const { openTimer } = useGlobalFocus();
  const [userCode, setUserCode] = useState('STUDENT');

  const [loading, setLoading] = useState(true);
  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [chapters, setChapters] = useState<LocalChapter[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [tasks, setTasks] = useState<KanbanTaskItem[]>([]);
  const [targets, setTargets] = useState<TargetItem[]>([]);

  const [celebrateMsg, setCelebrateMsg] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [selectedSubFilter, setSelectedSubFilter] = useState<string>('all');
  const [selectedTargetId, setSelectedTargetId] = useState<string>('');

  async function loadAllData() {
    setLoading(true);
    try {
      if (navigator.onLine) {
        const [meRes, subRes, kbRes, tgtRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
          fetch('/api/kanban'),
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
          if (subData.subjects?.length) await offlineDb.subjects.bulkPut(subData.subjects);
          if (subData.chapters?.length) await offlineDb.chapters.bulkPut(subData.chapters);
          if (subData.topics?.length) await offlineDb.topics.bulkPut(subData.topics);
        }

        const kbData = await kbRes.json().catch(() => ({}));
        if (kbData?.ok && Array.isArray(kbData.tasks)) {
          setTasks(kbData.tasks);
        }

        const tgtData = await tgtRes.json().catch(() => ({}));
        if (tgtData?.ok && Array.isArray(tgtData.targets)) {
          setTargets(tgtData.targets);
          if (tgtData.targets.length > 0 && !selectedTargetId) {
            setSelectedTargetId(tgtData.targets[0]._id);
          }
        }
      } else {
        const [subs, chaps, tops] = await Promise.all([
          offlineDb.subjects.orderBy('orderIndex').toArray(),
          offlineDb.chapters.orderBy('orderIndex').toArray(),
          offlineDb.topics.orderBy('orderIndex').toArray(),
        ]);
        setSubjects(subs);
        setChapters(chaps);
        setTopics(tops);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function addTopicToBoard(topicId: string, targetId?: string) {
    if (tasks.some((t) => String(t.topicId) === topicId)) return;

    const res = await fetch('/api/kanban', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topicId,
        targetId,
        status: 'planned',
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.ok && data.task) {
      setTasks((prev) => [data.task, ...prev]);
    }
  }

  async function removeCard(topicId: string) {
    setTasks((prev) => prev.filter((t) => String(t.topicId) !== topicId));
    await fetch(`/api/kanban?topicId=${topicId}`, {
      method: 'DELETE',
    });
  }

  async function moveCard(topic: LocalTopic, fromStatus: KanbanStatus, target: KanbanStatus) {
    const tid = String(topic._id);

    setTasks((prev) =>
      prev.map((t) => (String(t.topicId) === tid ? { ...t, status: target } : t))
    );

    await fetch('/api/kanban', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topicId: tid,
        status: target,
        fromStatus,
      }),
    });

    await offlineDb.progress.put({
      _id: `prog-${tid}`,
      studentId: userCode,
      topicId: tid,
      chapterId: String(topic.chapterId),
      subjectId: String(topic.subjectId),
      isCompleted: target === 'done',
      totalTimeSpentSec: 0,
      personalNote: '',
      updatedAt: new Date().toISOString(),
    });

    if (target === 'done') {
      playVictorySound();
      setCelebrateMsg(`সাবাশ! “${topic.title}” সম্পন্ন হয়েছে! (+৪০ পয়েন্ট)`);
      setTimeout(() => setCelebrateMsg(''), 3500);
    }
  }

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

  const onBoardSet = useMemo(
    () => new Set(tasks.map((t) => String(t.topicId))),
    [tasks]
  );

  const totalCards = tasks.length;
  const doneCards = tasks.filter((t) => t.status === 'done').length;
  const todayPct = totalCards > 0 ? Math.round((doneCards / totalCards) * 100) : 0;

  const remainingHours = useMemo(() => {
    return tasks
      .filter((t) => t.status !== 'done')
      .reduce((sum, t) => sum + (topicMap.get(String(t.topicId))?.estimatedHours || 0), 0);
  }, [tasks, topicMap]);

  const availableTopics = useMemo(() => {
    return topics.filter((t) => {
      const tid = String(t._id);
      if (onBoardSet.has(tid)) return false;
      if (selectedSubFilter !== 'all' && String(t.subjectId) !== selectedSubFilter) return false;
      return true;
    });
  }, [topics, onBoardSet, selectedSubFilter]);

  const activeTargetForImport = targets.find((t) => t._id === selectedTargetId) || targets[0] || null;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-5 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
              <KanbanSquare size={24} className="text-emerald-400" /> কানবান বোর্ড
            </h1>
            <p className="mt-0.5 text-sm text-white/85">
              সম্পন্ন: <strong>{todayPct}%</strong> ({doneCards}/{totalCards}) • বাকি:{' '}
              <strong>{remainingHours.toFixed(1)} ঘণ্টা</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowImportModal(true)}
              className="flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-3.5 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/30"
            >
              <Download size={14} /> প্ল্যান থেকে নাও
            </button>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-emerald-300"
            >
              <Plus size={15} /> টপিক যোগ করো
            </button>
          </div>
        </header>

        <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-500"
            style={{ width: `${todayPct}%` }}
          />
        </div>

        {celebrateMsg && (
          <div className="animate-card-in mb-4 flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-2.5 text-sm font-bold text-emerald-200">
            <Sparkles size={16} className="text-amber-300" />
            <span>{celebrateMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            লোড হচ্ছে...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {COLUMNS.map((col) => {
              const colCards = tasks.filter((t) => t.status === col.id);

              return (
                <section
                  key={col.id}
                  className="app-card flex min-h-[360px] flex-col p-3.5"
                  style={{ borderTop: `3px solid ${col.accent}` }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-sm font-bold text-white">{col.title}</h2>
                    <span
                      className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                      style={{ background: col.bgSoft, color: col.accent }}
                    >
                      {colCards.length}
                    </span>
                  </div>

                  {colCards.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-5 text-center text-xs text-[var(--muted)]">
                      <p>এখানে কোনো কার্ড নেই</p>
                      {col.id === 'planned' && (
                        <button
                          type="button"
                          onClick={() => setShowAddModal(true)}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-300"
                        >
                          <Plus size={13} /> টপিক যোগ করো
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {colCards.map((item) => {
                        const tid = String(item.topicId);
                        const topic = topicMap.get(tid);
                        if (!topic) return null;
                        const sid = String(topic.subjectId);
                        const palette = getSubjectPaletteById(sid);
                        const subTitle = subjectMap.get(sid)?.title || 'বিষয়';

                        return (
                          <article
                            key={tid}
                            className="rounded-xl border px-3 py-2 transition"
                            style={{
                              borderColor: palette.border,
                              backgroundColor: palette.bgStrong,
                            }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 text-[10px] font-bold">
                                  <span style={{ color: palette.accent }}>{subTitle}</span>
                                  <span className="text-white/60">•</span>
                                  <span className="inline-flex items-center gap-0.5 text-white/80">
                                    <Clock size={10} /> {topic.estimatedHours} ঘ.
                                  </span>
                                </div>
                                <h3 className="truncate text-xs font-bold text-white sm:text-sm">
                                  {topic.title}
                                </h3>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeCard(tid)}
                                className="shrink-0 rounded-md p-1 text-white/55 hover:bg-black/25 hover:text-rose-300"
                                title="বোর্ড থেকে সরাও"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>

                            <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
                              <div className="flex items-center gap-1.5">
                                {col.id !== 'planned' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      moveCard(
                                        topic,
                                        col.id,
                                        col.id === 'done' ? 'reading' : 'planned'
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg bg-slate-950/50 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-950/75"
                                  >
                                    <ArrowLeft size={11} /> পেছনে
                                  </button>
                                )}

                                {col.id !== 'done' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      moveCard(
                                        topic,
                                        col.id,
                                        col.id === 'planned' ? 'reading' : 'done'
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#071014]"
                                    style={{
                                      background: col.id === 'planned' ? '#f59e0b' : '#10b981',
                                    }}
                                  >
                                    {col.id === 'planned' ? 'শুরু করি' : 'সম্পন্ন!'}
                                    <ArrowRight size={11} />
                                  </button>
                                )}
                              </div>

                              {col.id === 'reading' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openTimer({
                                      topicId: tid,
                                      topicTitle: topic.title,
                                      subjectId: sid,
                                      defaultMinutes: 25,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg bg-amber-400/30 px-2.5 py-1 text-[11px] font-bold text-amber-100 hover:bg-amber-400/45"
                                >
                                  <Play size={11} /> ফোকাস
                                </button>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* Selective Import from Planner Target Modal */}
        {showImportModal && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            onClick={() => setShowImportModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h2 className="text-base font-bold text-white">প্ল্যান থেকে বেছে টপিক নাও</h2>
                <button
                  type="button"
                  onClick={() => setShowImportModal(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              {targets.length === 0 ? (
                <p className="p-8 text-center text-xs text-[var(--muted)]">
                  প্ল্যানারে এখনো কোনো টার্গেট তৈরি করা হয়নি।
                </p>
              ) : (
                <>
                  <div className="border-b border-white/10 p-3">
                    <select
                      value={activeTargetForImport?._id || ''}
                      onChange={(e) => setSelectedTargetId(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs font-bold text-white outline-none"
                    >
                      {targets.map((tgt) => (
                        <option key={tgt._id} value={tgt._id}>
                          {tgt.title} ({tgt.topicIds?.length || 0}টি টপিক)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex-1 space-y-2 overflow-y-auto p-3">
                    {(activeTargetForImport?.topicIds || []).map((rawId) => {
                      const tid = String(rawId);
                      const top = topicMap.get(tid);
                      if (!top) return null;
                      const sid = String(top.subjectId);
                      const palette = getSubjectPaletteById(sid);
                      const subTitle = subjectMap.get(sid)?.title || 'বিষয়';
                      const alreadyAdded = onBoardSet.has(tid);

                      return (
                        <div
                          key={tid}
                          className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2"
                          style={{
                            borderColor: palette.border,
                            backgroundColor: palette.bg,
                          }}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-bold" style={{ color: palette.accent }}>
                              {subTitle} • {top.estimatedHours} ঘ.
                            </div>
                            <div className="truncate text-xs font-semibold text-white">
                              {top.title}
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() => addTopicToBoard(tid, activeTargetForImport?._id)}
                            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                              alreadyAdded
                                ? 'bg-white/10 text-emerald-300 opacity-75'
                                : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                            }`}
                          >
                            <CheckCircle2 size={13} />
                            {alreadyAdded ? 'বোর্ডে আছে' : '+ যোগ করো'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Add Single Topic Modal */}
        {showAddModal && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            onClick={() => setShowAddModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h2 className="text-base font-bold text-white">সিলেবাস থেকে টপিক যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="border-b border-white/10 p-3">
                <select
                  value={selectedSubFilter}
                  onChange={(e) => setSelectedSubFilter(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs font-semibold text-white outline-none"
                >
                  <option value="all">সব সাবজেক্ট ({topics.length} টপিক)</option>
                  {subjects.map((s) => (
                    <option key={String(s._id)} value={String(s._id)}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto p-3">
                {availableTopics.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[var(--muted)]">
                    সব টপিক ইতিমধ্যেই বোর্ডে আছে অথবা সিলেবাসে কোনো টপিক নেই।
                  </p>
                ) : (
                  availableTopics.map((top) => {
                    const tid = String(top._id);
                    const sid = String(top.subjectId);
                    const palette = getSubjectPaletteById(sid);
                    const subTitle = subjectMap.get(sid)?.title || 'বিষয়';
                    const chapTitle = chapters.find(
                      (c) => String(c._id) === String(top.chapterId)
                    )?.title;
                    return (
                      <div
                        key={tid}
                        className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2"
                        style={{
                          borderColor: palette.border,
                          backgroundColor: palette.bg,
                        }}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-bold" style={{ color: palette.accent }}>
                            {subTitle} {chapTitle ? `• ${chapTitle}` : ''}
                          </div>
                          <div className="truncate text-xs font-semibold text-white">
                            {top.title}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addTopicToBoard(tid)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-300"
                        >
                          <CheckCircle2 size={13} /> যোগ করো
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}