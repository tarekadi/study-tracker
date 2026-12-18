'use client';

import { useEffect, useState } from 'react';
import { Minimize2, Pause, Play, X, SkipForward, Maximize2 } from 'lucide-react';
import { offlineDb } from '@/lib/offlineDb';
import { queueOrSync } from '@/lib/syncManager';
import { playVictorySound } from '@/lib/subjectColors';

interface FocusTimerOverlayProps {
  open: boolean;
  onClose: () => void;
  topicId?: string;
  topicTitle?: string;
  subjectId?: string;
  studentId?: string;
  defaultMinutes?: number;
  autoStart?: boolean;
}

export default function FocusTimerOverlay({
  open,
  onClose,
  topicId,
  topicTitle = 'ফোকাস সেশন',
  subjectId,
  studentId = 'STD-2026-01',
  defaultMinutes = 25,
  autoStart = false,
}: FocusTimerOverlayProps) {
  const [stage, setStage] = useState<'setup' | 'running' | 'minimized'>('setup');
  const [mode, setMode] = useState<'timer' | 'stopwatch'>('timer');
  const [studyMins, setStudyMins] = useState(defaultMinutes);
  const [studySecs, setStudySecs] = useState(0);
  const [breakMins, setBreakMins] = useState(5);
  const [isBreak, setIsBreak] = useState(false);
  const [seconds, setSeconds] = useState(defaultMinutes * 60);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [paused, setPaused] = useState(false);
  const [startedAt, setStartedAt] = useState<string>('');

  useEffect(() => {
    if (!open) {
      setStage('setup');
      setPaused(false);
      setIsBreak(false);
      setElapsedSec(0);
      return;
    }

    setStudyMins(defaultMinutes);
    setStudySecs(0);
    setSeconds(defaultMinutes * 60);
    setMode('timer');
    setPaused(false);
    setIsBreak(false);
    setElapsedSec(0);

    if (autoStart) {
      setStartedAt(new Date().toISOString());
      setStage('running');
    } else {
      setStage('setup');
    }
  }, [open, defaultMinutes, autoStart]);

  useEffect(() => {
    if (!open || stage === 'setup' || paused) return;
    const id = setInterval(() => {
      if (mode === 'timer') {
        setSeconds((prev) => {
          if (prev > 1) {
            if (!isBreak) setElapsedSec((e) => e + 1);
            return prev - 1;
          }
          playVictorySound();
          if (!isBreak) {
            setIsBreak(true);
            return Math.max(1, breakMins) * 60;
          }
          setIsBreak(false);
          return Math.max(1, studyMins * 60 + studySecs);
        });
      } else {
        setSeconds((prev) => prev + 1);
        setElapsedSec((e) => e + 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [open, stage, paused, mode, isBreak, studyMins, studySecs, breakMins]);

  if (!open) return null;

  function startSession() {
    const total = Math.max(1, studyMins * 60 + studySecs);
    setStartedAt(new Date().toISOString());
    setIsBreak(false);
    setElapsedSec(0);
    setPaused(false);
    setSeconds(mode === 'timer' ? total : 0);
    setStage('running');
  }

  function skipBreak() {
    setIsBreak(false);
    setSeconds(Math.max(1, studyMins * 60 + studySecs));
  }

  async function closeAndSave() {
    if (elapsedSec >= 10) {
      const endIso = new Date().toISOString();
      const session = {
        _id: `sess-${Date.now()}`,
        studentId,
        topicId,
        subjectId,
        startTime: startedAt || endIso,
        endTime: endIso,
        durationSeconds: elapsedSec,
        mode,
        date: endIso.split('T')[0],
      };
      await offlineDb.studySessions.put(session);
      await queueOrSync('/api/focus-sessions', 'POST', session);
      playVictorySound();
    }
    onClose();
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  if (stage === 'setup') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
        <div className="app-card animate-card-in w-full max-w-md p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-[var(--text)]">ফোকাস মোড সেটআপ</h3>
              <p className="text-xs text-[var(--muted)]">{topicTitle}</p>
            </div>
            <button onClick={onClose} className="text-[var(--muted)] hover:text-[var(--text)]">
              <X size={18} />
            </button>
          </div>

          <div className="mb-4 grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode('timer')}
              className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                mode === 'timer'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              কাস্টম টাইমার
            </button>
            <button
              onClick={() => setMode('stopwatch')}
              className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                mode === 'stopwatch'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              স্টপওয়াচ
            </button>
          </div>

          {mode === 'timer' && (
            <div className="mb-5 grid grid-cols-3 gap-2.5">
              <label className="text-xs text-[var(--muted)]">
                মিনিট
                <input
                  type="number"
                  min={0}
                  value={studyMins}
                  onChange={(e) => setStudyMins(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                />
              </label>
              <label className="text-xs text-[var(--muted)]">
                সেকেন্ড
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={studySecs}
                  onChange={(e) => setStudySecs(Math.min(59, Math.max(0, Number(e.target.value))))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                />
              </label>
              <label className="text-xs text-[var(--muted)]">
                ব্রেক (মিনিট)
                <input
                  type="number"
                  min={1}
                  value={breakMins}
                  onChange={(e) => setBreakMins(Math.max(1, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                />
              </label>
            </div>
          )}

          <button
            onClick={startSession}
            className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#081014] transition hover:opacity-90"
          >
            ফোকাস শুরু করুন
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'minimized') {
    return (
      <div className="app-card fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-full px-4 py-2">
        <span className="font-mono text-sm font-bold text-[var(--primary)]">
          {mm}:{ss}
        </span>
        <button onClick={() => setPaused((p) => !p)} className="text-[var(--text)]" title="পজ/চালু">
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <button onClick={() => setStage('running')} className="text-[var(--primary)]" title="বড় করুন">
          <Maximize2 size={15} />
        </button>
        <button onClick={() => void closeAndSave()} className="text-[var(--muted)] hover:text-[var(--danger)]" title="বন্ধ ও সেভ">
          <X size={15} />
        </button>
      </div>
    );
  }

  return (
    <div className="zen-ambient fixed inset-0 z-50 flex flex-col items-center justify-center p-6 select-none">
      <div className="fixed top-6 right-6 flex items-center gap-2 opacity-65 transition hover:opacity-100">
        <button
          onClick={() => setStage('minimized')}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--text)]"
        >
          <Minimize2 size={14} /> মিনিমাইজ
        </button>
        <button
          onClick={() => void closeAndSave()}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--text)]"
        >
          <X size={14} /> শেষ ও সেভ
        </button>
      </div>

      <span className="mb-2 text-xs font-semibold tracking-widest uppercase text-[var(--primary)]">
        {isBreak ? 'ব্রেক টাইম' : mode === 'stopwatch' ? 'স্টপওয়াচ' : 'ফোকাস সেশন'}
      </span>
      <p className="mb-3 text-sm text-[var(--muted)]">{topicTitle}</p>

      <button
        onClick={() => setPaused((p) => !p)}
        className="font-mono text-[clamp(4.5rem,16vw,10.5rem)] leading-none font-bold tracking-tight text-[var(--text)] drop-shadow-[0_0_45px_rgba(82,183,136,0.22)] transition hover:opacity-95"
        title="ক্লিক করে পজ / চালু করুন"
      >
        {mm}:{ss}
      </button>

      <div className="mt-8 flex items-center gap-3 opacity-60 transition hover:opacity-100">
        <button
          onClick={() => setPaused((p) => !p)}
          className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-2 text-sm font-semibold text-[var(--text)]"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
          <span>{paused ? 'চালু করুন' : 'পজ করুন'}</span>
        </button>
        {isBreak && (
          <button
            onClick={skipBreak}
            className="flex items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--accent)]"
          >
            <SkipForward size={16} /> ব্রেক স্কিপ
          </button>
        )}
      </div>
    </div>
  );
}