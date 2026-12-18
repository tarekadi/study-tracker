'use client';

export type TultulMood = 'happy' | 'sleepy' | 'pouting' | 'proud' | 'thinking';
export type TultulSkin = 'white' | 'cream' | 'tabby';

interface TultulMascotProps {
  mood?: TultulMood;
  skin?: TultulSkin;
  size?: number;
  onClick?: () => void;
}

const SKIN_COLORS: Record<TultulSkin, { fur: string; belly: string; earInner: string; collar: string }> = {
  white: { fur: '#f8fafc', belly: '#fde68a', earInner: '#fda4af', collar: '#10b981' },
  cream: { fur: '#fef3c7', belly: '#fffbeb', earInner: '#fca5a5', collar: '#f59e0b' },
  tabby: { fur: '#cbd5e1', belly: '#f1f5f9', earInner: '#f9a8d4', collar: '#38bdf8' },
};

export default function TultulMascot({
  mood = 'happy',
  skin = 'white',
  size = 84,
  onClick,
}: TultulMascotProps) {
  const palette = SKIN_COLORS[skin];

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative shrink-0 cursor-pointer focus:outline-none"
      style={{ width: size, height: size }}
      title="তুলতুলের সাথে কথা বলতে ক্লিক করো!"
    >
      <svg
        viewBox="0 0 100 100"
        className="animate-float-slow h-full w-full drop-shadow-[0_12px_24px_rgba(52,211,153,0.22)] transition-transform duration-200 group-hover:scale-105"
      >
        {/* Tail */}
        <path
          d="M72 78 C88 76, 92 56, 80 50"
          fill="none"
          stroke={palette.fur}
          strokeWidth="6.5"
          strokeLinecap="round"
          className="animate-tail"
        />

        {/* Body */}
        <ellipse cx="50" cy="76" rx="26" ry="18" fill={palette.fur} />
        <ellipse cx="50" cy="78" rx="15" ry="10" fill={palette.belly} opacity="0.65" />

        {/* Collar */}
        <path
          d="M32 66 Q50 74 68 66"
          fill="none"
          stroke={palette.collar}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="50" cy="71" r="2.8" fill="#fde047" />

        {/* Ears */}
        <polygon points="24,42 30,14 48,32" fill={palette.fur} />
        <polygon points="28,38 32,20 43,32" fill={palette.earInner} />
        <polygon points="76,42 70,14 52,32" fill={palette.fur} />
        <polygon points="72,38 68,20 57,32" fill={palette.earInner} />

        {/* Head */}
        <ellipse cx="50" cy="48" rx="29" ry="25" fill={palette.fur} />

        {/* Soft Blush Cheeks */}
        <ellipse cx="30" cy="54" rx="5" ry="3" fill="#fda4af" opacity="0.7" />
        <ellipse cx="70" cy="54" rx="5" ry="3" fill="#fda4af" opacity="0.7" />

        {/* Eyes based on mood */}
        {mood === 'sleepy' ? (
          <g stroke="#1e293b" strokeWidth="2.8" fill="none" strokeLinecap="round">
            <path d="M33 48 Q38 52 43 48" />
            <path d="M57 48 Q62 52 67 48" />
          </g>
        ) : (
          <g className="animate-blink">
            <circle cx="38" cy="46" r="4.8" fill="#0f172a" />
            <circle cx="62" cy="46" r="4.8" fill="#0f172a" />
            <circle cx="39.6" cy="44.4" r="1.6" fill="#ffffff" />
            <circle cx="63.6" cy="44.4" r="1.6" fill="#ffffff" />
          </g>
        )}

        {/* Proud Glasses */}
        {mood === 'proud' && (
          <g fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="2.2">
            <circle cx="38" cy="46" r="8.5" />
            <circle cx="62" cy="46" r="8.5" />
            <line x1="46.5" y1="46" x2="53.5" y2="46" />
          </g>
        )}

        {/* Nose & Mouth */}
        <polygon points="50,51 47,54.5 53,54.5" fill="#fb7185" />
        {mood === 'pouting' ? (
          <path d="M44 60 Q50 56 56 60" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M44 58 Q47 62 50 58 Q53 62 56 58" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        )}

        {/* Little Whiskers */}
        <g stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round">
          <line x1="18" y1="48" x2="27" y2="49" />
          <line x1="18" y1="54" x2="27" y2="53" />
          <line x1="82" y1="48" x2="73" y2="49" />
          <line x1="82" y1="54" x2="73" y2="53" />
        </g>

        {/* Sleepy Zzz */}
        {mood === 'sleepy' && (
          <text x="72" y="24" fill="#e0f2fe" fontSize="11" fontWeight="bold" className="animate-pulse">
            Zzz
          </text>
        )}
      </svg>
    </button>
  );
}