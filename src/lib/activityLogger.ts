export type ActivityActorRole = 'student' | 'teacher' | 'admin' | 'system';

export interface ActivityLogEntry {
  id: string;
  actorRole: ActivityActorRole;
  actorCode: string; // যেমন: 'STD-2026-01', 'TCH-01'
  action: string;    // সংক্ষিপ্ত শিরোনাম (যেমন: 'লগইন করেছে', 'কানবান আপডেট')
  detail?: string;   // বিস্তারিত তথ্য
  path?: string;     // কোন পেজে ঘটেছে (যেমন: '/mind', '/syllabus')
  timestamp: number;
}

export const ACTIVITY_LOGS_KEY = 'superadmin_activity_logs_v1';

/**
 * যেকোনো অ্যাক্টিভিটি সুপার অ্যাডমিন অডিট লগে সংরক্ষণ করে
 */
export function logActivity(
  entry: Omit<ActivityLogEntry, 'id' | 'timestamp'>
) {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(ACTIVITY_LOGS_KEY);
    const existing: ActivityLogEntry[] = raw ? JSON.parse(raw) : [];
    const newItem: ActivityLogEntry = {
      ...entry,
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: Date.now(),
    };
    // সর্বোচ্চ সর্বশেষ ৫০০টি লগ রাখা হবে যাতে ব্রাউজার স্লো না হয়
    const next = [newItem, ...existing].slice(0, 500);
    localStorage.setItem(ACTIVITY_LOGS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

export function getActivityLogs(): ActivityLogEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ACTIVITY_LOGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ActivityLogEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}