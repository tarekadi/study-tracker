'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/shared/Sidebar';
import { useGlobalFocus } from '@/components/shared/GlobalFocusProvider';
import TultulMascot from '@/components/student/TultulMascot';
import {
  generateTultulDialogue,
  type DialogueResult,
} from '@/lib/tultulDialogue';
import {
  Flame,
  CalendarClock,
  HeartHandshake,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Play,
  Info,
  Shield,
  X,
} from 'lucide-react';
import {
  offlineDb,
  type LocalSubject,
  type LocalTopic,
  type LocalTopicProgress,
  type LocalStudySession,
} from '@/lib/offlineDb';
import { getSubjectPaletteById } from '@/lib/subjectColors';
import { getPointLevel } from '@/lib/xpSystem';

const EXAM_DATE_STORAGE_KEY = 'smart_planner_exam_date_v1';
const STREAK_FREEZE_LEFT = 2;

function toLocalDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function StudentDashboardPage() {
  const { openTimer } = useGlobalFocus();
  const [userCode, setUserCode] = useState('STUDENT');

  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [progressList, setProgressList] = useState<LocalTopicProgress[]>([]);
  const [todayMinutes, setTodayMinutes] = useState(0);
  const [yesterdayMinutes, setYesterdayMinutes] = useState(0);
  const [streakDays, setStreakDays] = useState(0);
  const [daysToExam, setDaysToExam] = useState<number>(0);
  const [examDateLabel, setExamDateLabel] = useState<string>('');

  const [progressExpanded, setProgressExpanded] = useState(false);
  const [showStreakInfo, setShowStreakInfo] = useState(false);

  const [dialogue, setDialogue] = useState<DialogueResult>({
    mood: 'happy',
    tag: 'তুলতুল',
    accent: '#34d399',
    text: 'হেই বন্ধু! চলো আজকের ছোট্ট একটা জয় দিয়ে শুরু করি।',
  });

  const loadDashboardData = useCallback(async () => {
    const now = new Date();
    const todayStr = toLocalDateStr(now);

    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    const yestStr = toLocalDateStr(yest);

    const lastVisitRaw = localStorage.getItem('tultul_last_visit');
    let calcHoursAway = 0;
    if (lastVisitRaw) {
      calcHoursAway = (now.getTime() - Number(lastVisitRaw)) / (1000 * 60 * 60);
    }
    localStorage.setItem('tultul_last_visit', String(now.getTime()));

    const savedExam =
      localStorage.getItem(EXAM_DATE_STORAGE_KEY) ||
      localStorage.getItem('exam_date');
    let dExam = 0;
    if (savedExam) {
      const diffMs = new Date(savedExam).getTime() - now.getTime();
      dExam = Math.max(0, Math.ceil(diffMs / 86400000));
      setExamDateLabel(savedExam);
    }
    setDaysToExam(dExam);

    let localSubs: LocalSubject[] = [];
    let localTopics: LocalTopic[] = [];
    let localProg: LocalTopicProgress[] = [];
    let allSessions: LocalStudySession[] = [];

    if (typeof navigator !== 'undefined' && navigator.onLine) {
      try {
        const [meRes, subRes, sessRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
          fetch('/api/focus-sessions'),
        ]);

        const meData = await meRes.json().catch(() => ({}));
        if (meData?.ok && meData.user?.userCode) {
          setUserCode(meData.user.userCode);
        }

        const subData = await subRes.json().catch(() => ({}));
        if (subData?.ok) {
          localSubs = subData.subjects || [];
          localTopics = subData.topics || [];
          localProg = subData.progress || [];

          if (localSubs.length) await offlineDb.subjects.bulkPut(localSubs);
          if (localTopics.length) await offlineDb.topics.bulkPut(localTopics);
        }

        const sessData = await sessRes.json().catch(() => ({}));
        if (sessData?.ok && Array.isArray(sessData.sessions)) {
          allSessions = sessData.sessions;
          if (allSessions.length) await offlineDb.studySessions.bulkPut(allSessions);
        }
      } catch {
        // নেটওয়ার্ক সমস্যা হলে নিচের offlineDb ফলব্যাক চলবে
      }
    }

    if (localSubs.length === 0) {
      localSubs = await offlineDb.subjects.orderBy('orderIndex').toArray();
    }
    if (localTopics.length === 0) {
      localTopics = await offlineDb.topics.toArray();
    }
    if (localProg.length === 0) {
      localProg = await offlineDb.progress.toArray();
    }
    if (allSessions.length === 0) {
      allSessions = await offlineDb.studySessions.toArray();
    }

    const cCount = localProg.filter((p) => p.isCompleted).length;
    const tSecs = allSessions
      .filter((s) => s.date === todayStr)
      .reduce((sum, s) => sum + (s.durationSeconds || 0), 0);
    const ySecs = allSessions
      .filter((s) => s.date === yestStr)
      .reduce((sum, s) => sum + (s.durationSeconds || 0), 0);

    const tMin = Math.round(tSecs / 60);
    const yMin = Math.round(ySecs / 60);

    const activeDates = new Set(
      allSessions
        .filter((s) => (s.durationSeconds || 0) >= 30)
        .map((s) => s.date)
    );

    let streak = 0;
    const cursor = new Date(now);
    if (!activeDates.has(toLocalDateStr(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (activeDates.has(toLocalDateStr(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    setSubjects(localSubs);
    setTopics(localTopics);
    setProgressList(localProg);
    setTodayMinutes(tMin);
    setYesterdayMinutes(yMin);
    setStreakDays(streak);

    const dayOfMonth = now.getDate();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const autoDlg = generateTultulDialogue({
      hour: now.getHours(),
      hoursAway: calcHoursAway,
      todayMinutes: tMin,
      yesterdayMinutes: yMin,
      completedCount: cCount,
      totalTopics: localTopics.length,
      daysToExam: dExam,
      isStartOfMonth: dayOfMonth === 1,
      isEndOfMonth: daysInMonth - dayOfMonth <= 2,
    });

    if (yMin > 0 && tMin < yMin) {
      autoDlg.text = `গতকাল এই সময়ের মধ্যে তুমি ${yMin} মিনিট পড়েছিলে—আজ এখন পর্যন্ত ${tMin} মিনিট হয়েছে। চলো, গতকালের রেকর্ডটা আজ ছাড়িয়ে যাই!`;
      autoDlg.tag = 'গতকালের তুলনা';
    }

    setDialogue(autoDlg);
  }, []);

  useEffect(() => {
    void loadDashboardData();
    const onSaved = () => void loadDashboardData();
    window.addEventListener('focus-session-saved', onSaved);
    return () => window.removeEventListener('focus-session-saved', onSaved);
  }, [loadDashboardData]);

  const completedCount = useMemo(
    () => progressList.filter((p) => p.isCompleted).length,
    [progressList]
  );

  const totalTopics = topics.length;
  const progressPct = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const points = completedCount * 40 + todayMinutes * 2 + yesterdayMinutes;
  const currentLevel = getPointLevel(points);
  const levelSpan = Math.max(1, currentLevel.nextPoints - currentLevel.minPoints);
  const levelPct = Math.min(
    100,
    Math.round(((points - currentLevel.minPoints) / levelSpan) * 100)
  );
  const pointsToNext = Math.max(0, currentLevel.nextPoints - points);

  const subjectProgressRows = useMemo(() => {
    const doneSet = new Set(
      progressList.filter((p) => p.isCompleted).map((p) => String(p.topicId))
    );
    return subjects.map((sub) => {
      const sid = String(sub._id);
      const subTopics = topics.filter((t) => String(t.subjectId) === sid);
      const done = subTopics.filter((t) => doneSet.has(String(t._id))).length;
      const pct = subTopics.length > 0 ? Math.round((done / subTopics.length) * 100) : 0;
      return {
        subject: sub,
        done,
        total: subTopics.length,
        pct,
        palette: getSubjectPaletteById(sid),
      };
    });
  }, [subjects, topics, progressList]);

  function startQuickTen() {
    openTimer({
      defaultMinutes: 10,
      autoStart: true,
      topicTitle: '১০ মিনিটের কুইক স্টার্ট',
    });
  }

  function openCustomFocus() {
    openTimer({
      defaultMinutes: 25,
      autoStart: false,
      topicTitle: 'কাস্টম ফোকাস সেশন',
    });
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8 lg:p-10">
        {/* Top Level & Streak Card */}
        <section
          className="animate-card-in mb-6 overflow-hidden rounded-3xl border p-5 shadow-2xl sm:p-6"
          style={{
            borderColor: currentLevel.color,
            background: `linear-gradient(135deg, ${currentLevel.color}30, rgba(11, 16, 29, 0.92) 70%)`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 text-4xl shadow-lg sm:h-20 sm:w-20 sm:text-5xl"
                style={{
                  borderColor: currentLevel.color,
                  backgroundColor: `${currentLevel.color}25`,
                }}
              >
                {currentLevel.badgeEmoji}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-slate-950"
                    style={{ backgroundColor: currentLevel.color }}
                  >
                    লেভেল {currentLevel.level} / ১০
                  </span>
                  <span className="text-xs font-semibold text-white/80">
                    {points} পয়েন্ট
                  </span>
                </div>
                <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  {currentLevel.name}
                </h1>
                <p className="text-xs text-white/75">{currentLevel.desc}</p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-2xl border border-amber-400/50 bg-amber-500/20 px-3.5 py-2 text-sm font-bold text-amber-200">
                  <Flame size={18} className="text-amber-400" />
                  <span>{streakDays} দিনের স্ট্রিক</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowStreakInfo(true)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
                  title="স্ট্রিক ও রিজার্ভ কী?"
                >
                  <Info size={16} />
                </button>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-medium text-cyan-200">
                <Shield size={12} /> রিজার্ভ (ফ্রিজ) বাকি: {STREAK_FREEZE_LEFT} দিন
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-[11px] text-white/80">
              <span>পরবর্তী লেভেল পর্যন্ত অগ্রগতি</span>
              <span>
                {levelPct}% ({pointsToNext} পয়েন্ট বাকি)
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${levelPct}%`, backgroundColor: currentLevel.color }}
              />
            </div>
          </div>
        </section>

        {/* Streak Info Modal */}
        {showStreakInfo && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setShowStreakInfo(false)}
          >
            <div
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-bold text-amber-300">
                  <Flame size={18} /> স্ট্রিক ও রিজার্ভ কী?
                </h3>
                <button
                  type="button"
                  onClick={() => setShowStreakInfo(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-white/85">
                প্রতিদিন অন্তত ১ মিনিট ফোকাস সেশনে পড়লে তোমার <strong>স্ট্রিক</strong> ১ দিন করে বাড়বে। টানা পড়াশোনা ধরে রাখার জন্য এটি তোমার ধারাবাহিকতার স্কোর।
              </p>
              <p className="text-sm leading-relaxed text-cyan-200">
                <strong>স্ট্রিক রিজার্ভ (২ দিন):</strong> কোনো কারণে ১ বা ২ দিন একদমই পড়তে না পারলে এই রিজার্ভ তোমার স্ট্রিক ভেঙে যাওয়া থেকে বাঁচাবে!
              </p>
            </div>
          </div>
        )}

        {/* Hero: Tultul */}
        <section className="animate-card-in mb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <TultulMascot mood={dialogue.mood} size={90} />

          <div className="hero-text-scrim flex-1 p-4 sm:p-5">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-emerald-300">তুলতুল</span>
              <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                {dialogue.tag}
              </span>
            </div>

            <p className="max-w-2xl text-base leading-relaxed font-medium text-white drop-shadow sm:text-xl">
              “{dialogue.text}”
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                onClick={startQuickTen}
                className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#071014] shadow-lg transition hover:opacity-90"
              >
                <Play size={15} fill="currentColor" /> এক ক্লিকে পড়াশোনা শুরু করো
              </button>

              <button
                onClick={openCustomFocus}
                className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                কাস্টম টাইমার
              </button>

              <Link
                href="/mind"
                className="flex items-center gap-1 rounded-xl border border-pink-400/25 bg-pink-500/15 px-3 py-2 text-xs font-semibold text-pink-200 transition hover:bg-pink-500/25"
              >
                <HeartHandshake size={13} /> সমাধান দরকার?
              </Link>
            </div>
          </div>
        </section>

        {/* Quick KPI Row */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/planner"
            className="app-card animate-card-in flex items-center justify-between p-5 transition hover:border-rose-400/40"
          >
            <div>
              <span className="text-xs text-[var(--muted)]">পরীক্ষার বাকি</span>
              <div className="mt-1 text-2xl font-bold text-[var(--text)]">
                {examDateLabel ? `${daysToExam} দিন` : 'তারিখ সেট করো'}
              </div>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                {examDateLabel ? `তারিখ: ${examDateLabel}` : 'প্ল্যানারে গিয়ে পরীক্ষার তারিখ দাও'}
              </p>
            </div>
            <CalendarClock size={26} className="text-[var(--danger)]" />
          </Link>

          <div className="app-card animate-card-in p-5">
            <span className="text-xs text-[var(--muted)]">আজ বনাম গতকালের পড়া</span>
            <div className="mt-1 text-2xl font-bold text-[var(--text)]">
              {todayMinutes} মিনিট
            </div>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              গতকাল পড়েছিলে: <strong className="text-[var(--accent)]">{yesterdayMinutes} মিনিট</strong>
            </p>
          </div>
        </div>

        {/* Collapsible Overall & Subject Progress */}
        <section className="app-card overflow-hidden">
          <button
            type="button"
            onClick={() => setProgressExpanded((p) => !p)}
            className="w-full p-5 text-left transition hover:bg-white/5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} className="text-cyan-300" />
                <div>
                  <h2 className="text-sm font-bold text-white sm:text-base">
                    সামগ্রিক অগ্রগতি ({subjects.length}টি বিষয়)
                  </h2>
                  <p className="text-[11px] text-[var(--muted)]">
                    মোট সম্পন্ন: {completedCount}/{totalTopics} টপিক •{' '}
                    {progressExpanded ? 'বন্ধ করতে ক্লিক করো' : 'বিষয়ভিত্তিক দেখতে ক্লিক করো'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-[var(--primary)]">
                  {progressPct}%
                </span>
                {progressExpanded ? (
                  <ChevronDown size={18} className="text-white/70" />
                ) : (
                  <ChevronRight size={18} className="text-white/70" />
                )}
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[var(--primary)] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </button>

          {progressExpanded && (
            <div className="grid grid-cols-1 gap-3 border-t border-white/10 bg-slate-950/35 p-4 md:grid-cols-2">
              {subjectProgressRows.length === 0 ? (
                <p className="text-xs text-[var(--muted)]">এখনো কোনো সাবজেক্ট যুক্ত করা হয়নি।</p>
              ) : (
                subjectProgressRows.map(({ subject, done, total, pct, palette }) => (
                  <div
                    key={String(subject._id)}
                    className="rounded-xl border p-3.5"
                    style={{
                      borderColor: palette.border,
                      background: `linear-gradient(135deg, ${palette.bgStrong}, ${palette.bg})`,
                    }}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold" style={{ color: palette.accent }}>
                        {subject.title}
                      </span>
                      <span className="font-semibold text-white">
                        {done}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: palette.bar }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}