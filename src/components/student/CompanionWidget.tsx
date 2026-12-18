'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageCircleHeart, Sparkles } from 'lucide-react';

interface CompanionWidgetProps {
  todayMinutes: number;
  yesterdayMinutes: number;
  completedCount: number;
  totalTopics: number;
}

export default function CompanionWidget({
  todayMinutes,
  yesterdayMinutes,
  completedCount,
  totalTopics,
}: CompanionWidgetProps) {
  const [tipIndex, setTipIndex] = useState(0);

  const hour = typeof window !== 'undefined' ? new Date().getHours() : 20;
  const isLateNight = hour >= 22 || hour < 5;

  const messages = isLateNight
    ? [
        'রাত হয়ে গেছে! পড়া শেষ করে যাওয়ার আগে কথা দাও—কালকে আসবে তো? আমি অপেক্ষা করব!',
        `আজকে ${todayMinutes} মিনিট পড়েছো। যতটুকু করেছো, আলহামদুলিল্লাহ! একটু রেস্ট নিয়ে কাল আবার শুরু করো।`,
      ]
    : todayMinutes >= 30
    ? [
        `ওয়াও! আজ ইতিমধ্যেই ${todayMinutes} মিনিট ফোকাস করে ফেলেছো! তোমার গতি দারুণ!`,
        `গতকালের চেয়ে ভালো করছো—মোট ${completedCount}/${totalTopics} টপিক শেষ!`,
      ]
    : [
        'হেই বন্ধু! মন খারাপ বা টেনশন হচ্ছে? মাত্র ১০ মিনিট শুরু করো, আমি পাশে আছি।',
        `গতকাল ${yesterdayMinutes} মিনিট পড়েছিলে—আজও একটু ছুঁয়ে দাও, স্ট্রিকটা বাঁচিয়ে রাখো!`,
      ];

  const activeMsg = messages[tipIndex % messages.length];

  return (
    <div className="app-card mb-6 flex flex-col items-start gap-4 border border-indigo-400/25 bg-gradient-to-r from-indigo-950/60 via-slate-900/70 to-emerald-950/50 p-4 sm:flex-row sm:items-center sm:p-5">
      {/* Animated Mascot SVG */}
      <button
        onClick={() => setTipIndex((i) => i + 1)}
        className="group relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-indigo-500 p-0.5 shadow-lg shadow-indigo-950/60 transition hover:scale-105"
        title="কথা বলতে ক্লিক করো!"
      >
        <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#0f172a]">
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            {/* Cute Glowing Owl/Buddy */}
            <circle cx="32" cy="34" r="20" fill="#10b981" />
            <circle cx="32" cy="38" r="13" fill="#d1fae5" />
            <circle cx="24" cy="29" r="5.5" fill="#fff" />
            <circle cx="40" cy="29" r="5.5" fill="#fff" />
            <circle cx="25" cy="29" r="2.6" fill="#0f172a" className="animate-pulse" />
            <circle cx="41" cy="29" r="2.6" fill="#0f172a" className="animate-pulse" />
            <polygon points="32,33 28,39 36,39" fill="#f59e0b" />
          </svg>
        </div>
        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[#0f172a] shadow">
          <Sparkles size={11} />
        </span>
      </button>

      {/* Speech Bubble */}
      <div className="flex-1">
        <div className="text-[11px] font-bold tracking-wide text-emerald-400">
          তোমার স্টাডি বন্ধু
        </div>
        <p className="mt-0.5 text-sm leading-relaxed text-white sm:text-base">{activeMsg}</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            onClick={() => setTipIndex((i) => i + 1)}
            className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            আরেকটি কথা বলো
          </button>
          <Link
            href="/mind"
            className="flex items-center gap-1 rounded-lg bg-pink-500/20 px-3 py-1 text-xs font-bold text-pink-300 transition hover:bg-pink-500/30"
          >
            <MessageCircleHeart size={13} /> ভালো লাগছে না? / টেনশন?
          </Link>
        </div>
      </div>
    </div>
  );
}