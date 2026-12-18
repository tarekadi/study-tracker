'use client';

import { useEffect, useState } from 'react';

export type DayPhase = 'morning' | 'afternoon' | 'lateAfternoon' | 'evening' | 'night';

// সকালের মিষ্টি হলুদ-সোনালি রঙ ফিরিয়ে আনা হলো + বাকি ৪টি সময় ব্যালেন্সড
const PHASE_GRADIENT: Record<DayPhase, string> = {
  morning:
    'linear-gradient(180deg, #1d4ed8 0%, #3b82f6 28%, #f59e0b 58%, #fde047 85%, #fef08a 100%)',
  afternoon:
    'linear-gradient(180deg, #0369a1 0%, #0284c7 35%, #38bdf8 70%, #bae6fd 100%)',
  lateAfternoon:
    'linear-gradient(180deg, #1e3a8a 0%, #6d28d9 32%, #db2777 62%, #fb923c 100%)',
  evening:
    'linear-gradient(180deg, #1e1b4b 0%, #581c87 35%, #9d174d 68%, #ea580c 100%)',
  night:
    'linear-gradient(180deg, #070c1f 0%, #172554 38%, #1e1b4b 72%, #132a3a 100%)',
};

const TWINKLE_STARS = [
  { top: '12%', left: '16%', size: 3, delay: '0s' },
  { top: '24%', left: '34%', size: 2.5, delay: '0.8s' },
  { top: '10%', left: '54%', size: 3.5, delay: '1.4s' },
  { top: '30%', left: '72%', size: 2.5, delay: '0.4s' },
  { top: '18%', left: '86%', size: 3, delay: '1.9s' },
  { top: '42%', left: '22%', size: 2, delay: '1.1s' },
  { top: '38%', left: '61%', size: 2.5, delay: '2.2s' },
  { top: '50%', left: '46%', size: 2, delay: '0.6s' },
  { top: '26%', left: '9%', size: 2.5, delay: '1.7s' },
  { top: '46%', left: '80%', size: 2.5, delay: '0.2s' },
];

function getPhase(hour: number, minute: number): DayPhase {
  const hm = hour + minute / 60;
  if (hm >= 5 && hm < 11) return 'morning';
  if (hm >= 11 && hm < 15.5) return 'afternoon';
  if (hm >= 15.5 && hm < 17.5) return 'lateAfternoon';
  if (hm >= 17.5 && hm < 19) return 'evening';
  return 'night';
}

export default function AtmosphericSky() {
  const [phase, setPhase] = useState<DayPhase>('night');
  const [ecoMode, setEcoMode] = useState(false);

  useEffect(() => {
    const syncPhase = () => {
      const override = localStorage.getItem('dev_sky_phase') as DayPhase | null;
      if (override) {
        setPhase(override);
      } else {
        const now = new Date();
        setPhase(getPhase(now.getHours(), now.getMinutes()));
      }
    };
    const syncEco = () => setEcoMode(document.documentElement.getAttribute('data-mode') === 'eco');

    syncPhase();
    syncEco();

    const onPreviewChange = () => syncPhase();
    window.addEventListener('sky-phase-change', onPreviewChange);

    const phaseTimer = setInterval(syncPhase, 60_000);
    const observer = new MutationObserver(syncEco);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });

    return () => {
      clearInterval(phaseTimer);
      window.removeEventListener('sky-phase-change', onPreviewChange);
      observer.disconnect();
    };
  }, []);

  if (ecoMode) return null;

  const isStarry = phase === 'night' || phase === 'evening';
  const showBirds = phase === 'morning' || phase === 'lateAfternoon' || phase === 'evening';

  const backHillFill =
    phase === 'night'
      ? 'rgba(30, 41, 82, 0.78)'
      : phase === 'evening' || phase === 'lateAfternoon'
      ? 'rgba(49, 27, 69, 0.7)'
      : 'rgba(15, 42, 74, 0.52)';

  const frontVillageFill =
    phase === 'night'
      ? 'rgba(11, 17, 34, 0.95)'
      : phase === 'evening' || phase === 'lateAfternoon'
      ? 'rgba(20, 12, 34, 0.9)'
      : 'rgba(10, 22, 38, 0.82)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[340px] overflow-hidden sm:h-[380px]"
    >
      {/* Sky Gradient */}
      <div
        className="absolute inset-0 opacity-90 transition-all duration-700"
        style={{ background: PHASE_GRADIENT[phase] }}
      />

      {/* Static Starfield (0% CPU) */}
      {isStarry && (
        <div className="starfield-static absolute inset-0 opacity-85" />
      )}

      {/* Twinkling Stars */}
      {isStarry && (
        <div className="absolute inset-0">
          {TWINKLE_STARS.map((star, idx) => (
            <span
              key={idx}
              className="animate-twinkle absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Crescent Moon or Sun */}
      <div className="absolute top-6 right-8 sm:top-8 sm:right-14">
        {phase === 'night' ? (
          <svg
            viewBox="0 0 80 80"
            className="h-14 w-14 drop-shadow-[0_0_24px_rgba(224,242,254,0.75)] sm:h-16 sm:w-16"
          >
            <path d="M50 12a26 26 0 1 0 20 40 21 21 0 1 1-20-40z" fill="#f8fafc" />
          </svg>
        ) : phase === 'afternoon' ? (
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-yellow-100 via-amber-200 to-yellow-400 shadow-[0_0_50px_rgba(253,224,71,0.7)] sm:h-18 sm:w-18" />
        ) : (
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-400 shadow-[0_0_55px_rgba(251,146,60,0.65)] sm:h-18 sm:w-18" />
        )}
      </div>

      {/* Flying Birds */}
      {showBirds && (
        <>
          <svg
            viewBox="0 0 40 20"
            className="animate-fly absolute top-[95px] left-0 h-4 w-8 text-slate-900/70"
          >
            <path
              d="M2 12 Q10 4 18 12 Q26 4 34 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 40 20"
            className="animate-fly-slow absolute top-[125px] left-0 h-3.5 w-7 text-slate-900/60"
          >
            <path
              d="M2 12 Q10 4 18 12 Q26 4 34 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}

      {/* Distant Mountains, Village Hut & Trees (এখন তুলতুলের ঠিক পেছন/নিচ অবধি সীমাবদ্ধ) */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-36 w-full sm:h-44"
      >
        <path
          d="M0,120 Q190,30 390,100 T800,65 T1160,105 T1440,55 L1440,200 L0,200 Z"
          fill={backHillFill}
        />

        <path
          d="M0,145 Q280,95 580,145 T1120,120 T1440,135 L1440,200 L0,200 Z"
          fill={frontVillageFill}
        />

        {/* Village Huts */}
        <g transform="translate(260, 102)" fill={frontVillageFill}>
          <polygon points="0,24 26,0 52,24" />
          <rect x="7" y="24" width="38" height="24" />
          {(phase === 'night' || phase === 'evening') && (
            <rect
              x="20"
              y="31"
              width="12"
              height="10"
              rx="1.5"
              fill="#fbbf24"
              className="animate-window-glow"
            />
          )}
        </g>

        <g transform="translate(335, 114)" fill={frontVillageFill}>
          <polygon points="0,18 18,0 36,18" />
          <rect x="5" y="18" width="26" height="18" />
          {(phase === 'night' || phase === 'evening') && (
            <rect
              x="14"
              y="23"
              width="8"
              height="7"
              rx="1.5"
              fill="#fde047"
              className="animate-window-glow"
            />
          )}
        </g>

        {/* Simple Trees */}
        <g fill={frontVillageFill}>
          <polygon points="210,148 226,95 242,148" />
          <polygon points="395,146 409,102 423,146" />
          <polygon points="1160,142 1176,88 1192,142" />
          <polygon points="1190,148 1210,76 1230,148" />
        </g>
      </svg>

      {/* নিচের প্রান্তে মসৃণ ফেড, যাতে বডি ব্যাকগ্রাউন্ডের সাথে মিশে যায় */}
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{
          background: 'linear-gradient(180deg, rgba(7, 11, 20, 0) 0%, #070b14 100%)',
        }}
      />
    </div>
  );
}