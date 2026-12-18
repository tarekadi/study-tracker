export interface XpLevelInfo {
  level: number;
  name: string;
  minPoints: number;
  nextPoints: number;
  color: string;
  badgeEmoji: string;
  desc: string;
}

export const POINT_LEVELS: XpLevelInfo[] = [
  { level: 1, name: 'নবীন অভিযাত্রী', minPoints: 0, nextPoints: 200, color: '#10b981', badgeEmoji: '🌱', desc: 'দারুণ শুরু! ছোট ছোট ধাপে এগিয়ে যাও।' },
  { level: 2, name: 'সচেতন শিক্ষার্থী', minPoints: 200, nextPoints: 500, color: '#34d399', badgeEmoji: '📘', desc: 'তুমি নিয়মিত হওয়ার দারুণ চেষ্টা করছো।' },
  { level: 3, name: 'স্থিরচেতা', minPoints: 500, nextPoints: 900, color: '#f59e0b', badgeEmoji: '🔥', desc: 'পড়াশোনার ছন্দ এখন তোমার হাতে!' },
  { level: 4, name: 'সময়জয়ী', minPoints: 900, nextPoints: 1400, color: '#38bdf8', badgeEmoji: '⚡', desc: 'সময়কে দারুণভাবে কাজে লাগাচ্ছো।' },
  { level: 5, name: 'মনোযোগের কারিগর', minPoints: 1400, nextPoints: 2100, color: '#60a5fa', badgeEmoji: '🎯', desc: 'ফোকাস ধরে রাখা এখন তোমার অভ্যাস।' },
  { level: 6, name: 'জ্ঞানযোদ্ধা', minPoints: 2100, nextPoints: 3000, color: '#a855f7', badgeEmoji: '🛡️', desc: 'কঠিন অধ্যায়ও এখন তোমার কাছে সহজ।' },
  { level: 7, name: 'অদম্য প্রতিভা', minPoints: 3000, nextPoints: 4200, color: '#ec4899', badgeEmoji: '💎', desc: 'তোমার ধারাবাহিকতা সত্যিই প্রশংসনীয়!' },
  { level: 8, name: 'মাস্টার লার্নার', minPoints: 4200, nextPoints: 5800, color: '#fb923c', badgeEmoji: '🚀', desc: 'তুমি এখন সবার জন্য দারুণ অনুপ্রেরণা।' },
  { level: 9, name: 'সেরা পথপ্রদর্শক', minPoints: 5800, nextPoints: 8000, color: '#facc15', badgeEmoji: '👑', desc: 'সর্বোচ্চ শিখরের ঠিক এক ধাপ নিচে!' },
  { level: 10, name: 'লেজেন্ড স্কলার', minPoints: 8000, nextPoints: 12000, color: '#fbbf24', badgeEmoji: '🏆', desc: 'অসাধারণ! তুমি নিজের সেরাটা দিয়েছো!' },
];

export function getPointLevel(points: number): XpLevelInfo {
  for (let i = POINT_LEVELS.length - 1; i >= 0; i--) {
    if (points >= POINT_LEVELS[i].minPoints) return POINT_LEVELS[i];
  }
  return POINT_LEVELS[0];
}