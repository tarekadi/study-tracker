export interface SubjectPalette {
  name: string;
  accent: string;
  bg: string;
  bgStrong: string;
  border: string;
  bar: string;
}

export const SUBJECT_PALETTES: SubjectPalette[] = [
  { name: 'Sky', accent: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)', bgStrong: 'rgba(56, 189, 248, 0.24)', border: 'rgba(56, 189, 248, 0.45)', bar: '#38bdf8' },
  { name: 'Emerald', accent: '#34d399', bg: 'rgba(52, 211, 153, 0.14)', bgStrong: 'rgba(52, 211, 153, 0.24)', border: 'rgba(52, 211, 153, 0.45)', bar: '#34d399' },
  { name: 'Pink', accent: '#f472b6', bg: 'rgba(244, 114, 182, 0.14)', bgStrong: 'rgba(244, 114, 182, 0.24)', border: 'rgba(244, 114, 182, 0.45)', bar: '#f472b6' },
  { name: 'Amber', accent: '#fbbf24', bg: 'rgba(251, 191, 36, 0.14)', bgStrong: 'rgba(251, 191, 36, 0.24)', border: 'rgba(251, 191, 36, 0.45)', bar: '#fbbf24' },
  { name: 'Violet', accent: '#a78bfa', bg: 'rgba(167, 139, 250, 0.14)', bgStrong: 'rgba(167, 139, 250, 0.24)', border: 'rgba(167, 139, 250, 0.45)', bar: '#a78bfa' },
  { name: 'Orange', accent: '#fb923c', bg: 'rgba(251, 146, 60, 0.14)', bgStrong: 'rgba(251, 146, 60, 0.24)', border: 'rgba(251, 146, 60, 0.45)', bar: '#fb923c' },
  { name: 'Teal', accent: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.14)', bgStrong: 'rgba(45, 212, 191, 0.24)', border: 'rgba(45, 212, 191, 0.45)', bar: '#2dd4bf' },
  { name: 'Red', accent: '#f87171', bg: 'rgba(248, 113, 113, 0.14)', bgStrong: 'rgba(248, 113, 113, 0.24)', border: 'rgba(248, 113, 113, 0.45)', bar: '#f87171' },
  { name: 'Indigo', accent: '#818cf8', bg: 'rgba(129, 140, 248, 0.14)', bgStrong: 'rgba(129, 140, 248, 0.24)', border: 'rgba(129, 140, 248, 0.45)', bar: '#818cf8' },
  { name: 'Lime', accent: '#a3e635', bg: 'rgba(163, 230, 53, 0.14)', bgStrong: 'rgba(163, 230, 53, 0.24)', border: 'rgba(163, 230, 53, 0.45)', bar: '#a3e635' },
  { name: 'Fuchsia', accent: '#e879f9', bg: 'rgba(232, 121, 249, 0.14)', bgStrong: 'rgba(232, 121, 249, 0.24)', border: 'rgba(232, 121, 249, 0.45)', bar: '#e879f9' },
  { name: 'Cyan', accent: '#22d3ee', bg: 'rgba(34, 211, 238, 0.14)', bgStrong: 'rgba(34, 211, 238, 0.24)', border: 'rgba(34, 211, 238, 0.45)', bar: '#22d3ee' },
  { name: 'Rose', accent: '#fb7185', bg: 'rgba(251, 113, 133, 0.14)', bgStrong: 'rgba(251, 113, 133, 0.24)', border: 'rgba(251, 113, 133, 0.45)', bar: '#fb7185' },
  { name: 'Yellow', accent: '#facc15', bg: 'rgba(250, 204, 21, 0.14)', bgStrong: 'rgba(250, 204, 21, 0.24)', border: 'rgba(250, 204, 21, 0.45)', bar: '#facc15' },
  { name: 'Green', accent: '#4ade80', bg: 'rgba(74, 222, 128, 0.14)', bgStrong: 'rgba(74, 222, 128, 0.24)', border: 'rgba(74, 222, 128, 0.45)', bar: '#4ade80' },
  { name: 'Blue', accent: '#60a5fa', bg: 'rgba(96, 165, 250, 0.14)', bgStrong: 'rgba(96, 165, 250, 0.24)', border: 'rgba(96, 165, 250, 0.45)', bar: '#60a5fa' },
  { name: 'Purple', accent: '#c084fc', bg: 'rgba(192, 132, 252, 0.14)', bgStrong: 'rgba(192, 132, 252, 0.24)', border: 'rgba(192, 132, 252, 0.45)', bar: '#c084fc' },
  { name: 'Coral', accent: '#fda4af', bg: 'rgba(253, 164, 175, 0.14)', bgStrong: 'rgba(253, 164, 175, 0.24)', border: 'rgba(253, 164, 175, 0.45)', bar: '#fda4af' },
  { name: 'Ice', accent: '#67e8f9', bg: 'rgba(103, 232, 249, 0.14)', bgStrong: 'rgba(103, 232, 249, 0.24)', border: 'rgba(103, 232, 249, 0.45)', bar: '#67e8f9' },
  { name: 'Peach', accent: '#fdba74', bg: 'rgba(253, 186, 116, 0.14)', bgStrong: 'rgba(253, 186, 116, 0.24)', border: 'rgba(253, 186, 116, 0.45)', bar: '#fdba74' },
];

export function getSubjectPaletteByIndex(index: number): SubjectPalette {
  return SUBJECT_PALETTES[Math.abs(index) % SUBJECT_PALETTES.length];
}

export function getSubjectPaletteById(subjectId: string): SubjectPalette {
  let hash = 0;
  for (let i = 0; i < subjectId.length; i++) {
    hash = (hash * 31 + subjectId.charCodeAt(i)) >>> 0;
  }
  return SUBJECT_PALETTES[hash % SUBJECT_PALETTES.length];
}
export function playVictorySound() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.09);

      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.26);
    });
  } catch {
    // অডিও ব্লক থাকলে সাইলেন্টলি ইগনোর করবে
  }
}