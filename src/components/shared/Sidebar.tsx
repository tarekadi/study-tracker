'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Target,
  KanbanSquare,
  FileText,
  AlertTriangle,
  Award,
  PenTool,
  History,
  Users,
  ClipboardCheck,
  Menu,
  X,
  HeartHandshake,
  Zap,
  ShieldAlert,
} from 'lucide-react';
import { initAutoSyncListener } from '@/lib/syncManager';
import AtmosphericSky from '@/components/shared/AtmosphericSky';

interface SidebarProps {
  role: 'student' | 'teacher' | 'admin';
  userCode?: string;
}

const studentLinks = [
  { href: '/dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
  { href: '/syllabus', label: 'সিলেবাস ও স্কিল', icon: BookOpen },
  { href: '/planner', label: 'প্ল্যানার ও টার্গেট', icon: Target },
  { href: '/kanban', label: 'কানবান বোর্ড', icon: KanbanSquare },
  { href: '/mind', label: 'মন ভালো নেই / টেনশন?', icon: HeartHandshake },
  { href: '/notes', label: 'নোটস', icon: FileText },
  { href: '/mistakes', label: 'ভুল প্রশ্নের বক্স', icon: AlertTriangle },
  { href: '/results', label: 'আমার রেজাল্ট', icon: Award },
  { href: '/history', label: 'স্টাডি হিস্ট্রি', icon: History },
  { href: '/creative', label: 'প্রকাশনা বিভাগ', icon: PenTool },
];

const teacherLinks = [
  { href: '/overview', label: 'শিক্ষক ওভারভিউ', icon: Users },
  { href: '/subjects', label: 'আমার বই ও সিলেবাস', icon: BookOpen },
  { href: '/assign', label: 'পড়া দিন (Assign)', icon: Target },
  { href: '/marking', label: 'খাতা ও মার্কিং', icon: ClipboardCheck },
  { href: '/creative-review', label: 'প্রকাশনা মূল্যায়ন', icon: PenTool },
];

const adminLinks = [
  { href: '/super-admin', label: 'সুপার অ্যাডমিন প্যানেল', icon: ShieldAlert },
  { href: '/overview', label: 'শিক্ষক ওভারভিউ', icon: Users },
  { href: '/subjects', label: 'বই ও সিলেবাস', icon: BookOpen },
];

export default function Sidebar({ role, userCode }: SidebarProps) {
  const pathname = usePathname();
  const [ecoMode, setEcoMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('study_eco_mode') === 'true';
    setEcoMode(saved);
    document.documentElement.setAttribute('data-mode', saved ? 'eco' : 'vibrant');

    setIsOnline(navigator.onLine);
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);

    const cleanupSync = initAutoSyncListener();
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      cleanupSync();
    };
  }, []);

  function toggleEcoMode() {
    const next = !ecoMode;
    setEcoMode(next);
    document.documentElement.setAttribute('data-mode', next ? 'eco' : 'vibrant');
    localStorage.setItem('study_eco_mode', String(next));
  }

  const links =
    role === 'admin'
      ? adminLinks
      : role === 'teacher'
      ? teacherLinks
      : studentLinks;

  const statusPill = (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 text-[11px] font-semibold">
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: isOnline ? '#10b981' : '#f59e0b' }}
      />
      <span style={{ color: isOnline ? '#34d399' : '#fbbf24' }}>
        {isOnline ? 'অনলাইন' : 'অফলাইন'}
      </span>
    </span>
  );

  const ecoToggle = (
    <button
      onClick={toggleEcoMode}
      className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--card-hover)]"
      title="অ্যানিমেশন ও ভারী ইফেক্ট বন্ধ করে ব্যাটারি ও চোখের আরাম বাড়ান"
    >
      <span className="flex items-center gap-1.5">
        <Zap size={14} className={ecoMode ? 'text-emerald-400' : 'text-amber-400'} />
        <span>ইকো মোড</span>
      </span>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          ecoMode ? 'bg-emerald-500' : 'bg-white/20'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
            ecoMode ? 'translate-x-4.5' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  );

  return (
    <>
      <AtmosphericSky />

      {/* Mobile Topbar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elev)]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--text)]"
            aria-label="মেনু খুলুন"
          >
            <Menu size={20} />
          </button>
          <span className="text-sm font-bold text-[var(--text)]">Pathshala Desk</span>
        </div>
        <div className="flex items-center gap-2">
          {ecoToggle}
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[var(--border)] bg-[var(--bg-elev)]/90 p-4 backdrop-blur-xl transition-transform duration-200 md:sticky md:top-0 md:h-screen md:w-64 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2 px-1">
          <div>
            <h2 className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-indigo-300 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              Pathshala Desk
            </h2>
            <p className="text-[11px] text-[var(--muted)]">
              {role === 'admin'
                ? 'সুপার অ্যাডমিন পোর্টাল'
                : role === 'teacher'
                ? 'শিক্ষক পোর্টাল'
                : 'শিক্ষার্থী ওয়ার্কস্পেস'}
              {userCode ? ` • ${userCode}` : ''}
            </p>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-[var(--muted)] hover:text-[var(--text)] md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-4 flex flex-col gap-2 px-1">
          {ecoToggle}
          <div>{statusPill}</div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-[var(--primary-soft)] to-transparent text-[var(--primary)] shadow-inner'
                    : 'text-[var(--muted)] hover:bg-[var(--card-hover)] hover:text-[var(--text)]'
                }`}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}