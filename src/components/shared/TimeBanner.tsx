'use client';

import { useEffect, useState } from 'react';

type DayPhase = 'morning' | 'afternoon' | 'evening' | 'night';

const PHASE_STYLE: Record<
  DayPhase,
  { bg: string; greeting: string; sub: string }
> = {
  morning: {
    bg: 'linear-gradient(125deg, #1d4ed8 0%, #f59e0b 55%, #fb7185 100%)',
    greeting: 'শুভ সকাল! নতুন শুরুটা হোক দারুণ',
    sub: 'সকালের শান্ত মনে একটু পড়লেই সারাদিন এগিয়ে থাকবে।',
  },
  afternoon: {
    bg: 'linear-gradient(125deg, #0284c7 0%, #06b6d4 52%, #10b981 100%)',
    greeting: 'দারুণ দুপুর! ছন্দটা ধরে রাখো',
    sub: 'ছোট ছোট ফোকাস সেশনই বড় সাফল্য আনে।',
  },
  evening: {
    bg: 'linear-gradient(125deg, #6d28d9 0%, #db2777 55%, #f97316 100%)',
    greeting: 'সন্ধ্যার আলোয় শেষ ধাপটা জিতে নাও',
    sub: 'আজকের বাকি পড়াগুলো গুছিয়ে নেওয়ার সেরা সময়।',
  },
  night: {
    bg: 'linear-gradient(125deg, #1e1b4b 0%, #4338ca 50%, #0f766e 100%)',
    greeting: 'নীরব রাতে গভীর ফোকাস',
    sub: 'শেষ করার আগে আমি বলব—কালকে আসবে তো? আমি অপেক্ষা করব!',
  },
};

function getPhase(hour: number): DayPhase {
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 19) return 'evening';
  return 'night';
}

export default function TimeBanner({ userName = 'চ্যাম্পিয়ন' }: { userName?: string }) {
  const [phase, setPhase] = useState<DayPhase>('night');

  useEffect(() => {
    const sync = () => setPhase(getPhase(new Date().getHours()));
    sync();
    const t = setInterval(sync, 60_000);
    return () => clearInterval(t);
  }, []);

  const st = PHASE_STYLE[phase];

  return (
    <div
      className="relative mb-6 min-h-[150px] overflow-hidden rounded-3xl border border-white/20 p-5 shadow-2xl sm:p-7"
      style={{ background: st.bg }}
    >
      {/* Safe-Positioned Sun / Moon (never clips on any screen) */}
      <div className="pointer-events-none absolute top-5 right-6 h-16 w-16 sm:top-6 sm:right-10 sm:h-20 sm:w-20">
        {phase === 'night' ? (
          <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_0_24px_rgba(255,255,255,0.55)]">
            <path
              d="M62 16a34 34 0 1 0 26 52 28 28 0 1 1-26-52z"
              fill="#f8fafc"
            />
          </svg>
        ) : (
          <div className="h-full w-full rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-400 shadow-[0_0_40px_rgba(253,224,71,0.75)]" />
        )}
      </div>

      {/* Subtle twinkling stars at night/evening */}
      {(phase === 'night' || phase === 'evening') && (
        <div className="pointer-events-none absolute inset-0">
          <span className="absolute top-6 left-[28%] h-1.5 w-1.5 animate-pulse rounded-full bg-white/90" />
          <span className="absolute top-12 left-[52%] h-1 w-1 rounded-full bg-white/75" />
          <span className="absolute top-8 left-[68%] h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-200" />
          <span className="absolute top-20 left-[42%] h-1 w-1 rounded-full bg-white/60" />
        </div>
      )}

      {/* Rolling Hills at Bottom */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-14 w-full sm:h-20"
      >
        <path
          d="M0,70 C240,10 420,115 700,45 C920,0 1080,85 1200,50 L1200,120 L0,120 Z"
          fill="rgba(15, 23, 42, 0.35)"
        />
        <path
          d="M0,90 C280,40 520,120 820,70 C1000,40 1120,95 1200,80 L1200,120 L0,120 Z"
          fill="rgba(9, 13, 26, 0.6)"
        />
      </svg>

      {/* Text Content */}
      <div className="relative z-10 max-w-[78%] sm:max-w-[70%]">
        <h2 className="text-xl font-bold tracking-tight text-white drop-shadow sm:text-3xl">
          {userName}, {st.greeting}
        </h2>
        <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-sm">{st.sub}</p>
      </div>
    </div>
  );
}