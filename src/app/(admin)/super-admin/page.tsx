'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import {
  ShieldAlert,
  MessageSquare,
  Trash2,
  Search,
  BookOpen,
  Heart,
  Clock,
  RefreshCw,
  CheckCircle2,
  Archive,
  Activity,
  UserCheck,
  GraduationCap,
  Users,
  UserPlus,
  Loader2,
  Shield,
} from 'lucide-react';
import type { ChatSession } from '@/app/(student)/mind/page';
import { SUPERADMIN_CHAT_LOGS_KEY } from '@/app/(student)/mind/page';
import {
  type ActivityLogEntry,
  type ActivityActorRole,
  getActivityLogs,
} from '@/lib/activityLogger';

type AdminTab = 'chats' | 'activity' | 'users';
type FilterType = 'all' | 'active' | 'deleted' | 'study' | 'flirty';
type RoleFilter = 'all' | ActivityActorRole;

interface UserRow {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'superadmin';
  userCode: string;
  createdAt?: string;
}

export default function SuperAdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('chats');

  // Chat Archive State
  const [logs, setLogs] = useState<ChatSession[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');

  // Activity Timeline State
  const [activities, setActivities] = useState<ActivityLogEntry[]>([]);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [activitySearch, setActivitySearch] = useState('');

  // Users Management State
  const [users, setUsers] = useState<UserRow[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [userSaving, setUserSaving] = useState(false);
  const [userMsg, setUserMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [uName, setUName] = useState('');
  const [uEmail, setUEmail] = useState('');
  const [uPassword, setUPassword] = useState('');
  const [uRole, setURole] = useState<'student' | 'teacher'>('student');

  const [lastRefreshed, setLastRefreshed] = useState<string>('');

  async function loadUsers() {
    setUsersLoading(true);
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json().catch(() => ({}));
      if (data?.ok && Array.isArray(data.users)) {
        setUsers(data.users);
      }
    } finally {
      setUsersLoading(false);
    }
  }

  function loadAllData() {
    try {
      const raw = localStorage.getItem(SUPERADMIN_CHAT_LOGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatSession[];
        if (Array.isArray(parsed)) {
          parsed.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
          setLogs(parsed);
          if (!selectedId && parsed.length > 0) {
            setSelectedId(parsed[0].id);
          }
        }
      } else {
        setLogs([]);
      }
    } catch {
      setLogs([]);
    }

    setActivities(getActivityLogs());
    void loadUsers();
    setLastRefreshed(new Date().toLocaleTimeString('bn-BD'));
  }

  useEffect(() => {
    loadAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setUserMsg(null);
    setUserSaving(true);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: uName,
          email: uEmail,
          password: uPassword,
          role: uRole,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setUsers((prev) => [data.user, ...prev]);
        setUName('');
        setUEmail('');
        setUPassword('');
        setUserMsg({
          type: 'ok',
          text: `সফলভাবে তৈরি হয়েছে! ইউজার কোড: ${data.user.userCode}`,
        });
      } else {
        setUserMsg({ type: 'err', text: data?.error || 'তৈরি করা যায়নি।' });
      }
    } finally {
      setUserSaving(false);
    }
  }

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((s) => {
      if (filter === 'active' && s.deletedByUser) return false;
      if (filter === 'deleted' && !s.deletedByUser) return false;
      if (filter === 'study' && s.mode !== 'study') return false;
      if (filter === 'flirty' && s.mode !== 'flirty') return false;

      if (!q) return true;
      const inTitle = s.title?.toLowerCase().includes(q);
      const inMsgs = s.messages?.some((m) => m.text.toLowerCase().includes(q));
      return inTitle || inMsgs;
    });
  }, [logs, filter, search]);

  const filteredActivities = useMemo(() => {
    const q = activitySearch.trim().toLowerCase();
    return activities.filter((a) => {
      if (roleFilter !== 'all' && a.actorRole !== roleFilter) return false;
      if (!q) return true;
      return (
        a.action.toLowerCase().includes(q) ||
        a.actorCode.toLowerCase().includes(q) ||
        (a.detail && a.detail.toLowerCase().includes(q)) ||
        (a.path && a.path.toLowerCase().includes(q))
      );
    });
  }, [activities, roleFilter, activitySearch]);

  const activeSession =
    filteredLogs.find((s) => s.id === selectedId) || filteredLogs[0] || null;

  const stats = useMemo(() => {
    const totalSessions = logs.length;
    const deletedSessions = logs.filter((s) => s.deletedByUser).length;
    const flirtySessions = logs.filter((s) => s.mode === 'flirty').length;
    const totalMessages = logs.reduce(
      (sum, s) => sum + (s.messages?.length || 0),
      0
    );
    return { totalSessions, deletedSessions, flirtySessions, totalMessages };
  }, [logs]);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="admin" userCode="SUPER-ADMIN" />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        {/* Header */}
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
                <ShieldAlert size={24} className="text-rose-400" /> সুপার অ্যাডমিন ড্যাশবোর্ড
              </h1>
              <p className="mt-0.5 text-sm text-white/80">
                চ্যাট আর্কাইভ, অ্যাক্টিভিটি হিস্ট্রি এবং স্টুডেন্ট-টিচার অ্যাকাউন্ট ব্যবস্থাপনা
              </p>
            </div>

            <button
              type="button"
              onClick={loadAllData}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/70 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <RefreshCw size={14} /> রিফ্রেশ
              {lastRefreshed && (
                <span className="text-[10px] font-normal text-white/60">
                  ({lastRefreshed})
                </span>
              )}
            </button>
          </div>

          {/* Primary Tabs */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('chats')}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'chats'
                  ? 'border-emerald-400 bg-emerald-500 text-slate-950 shadow'
                  : 'border-white/15 bg-slate-900/60 text-white hover:bg-slate-800'
              }`}
            >
              <Archive size={14} /> তুলতুল চ্যাট আর্কাইভ
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('activity')}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'activity'
                  ? 'border-cyan-400 bg-cyan-500 text-slate-950 shadow'
                  : 'border-white/15 bg-slate-900/60 text-white hover:bg-slate-800'
              }`}
            >
              <Activity size={14} /> ফুল অ্যাক্টিভিটি হিস্ট্রি ({activities.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'users'
                  ? 'border-amber-400 bg-amber-500 text-slate-950 shadow'
                  : 'border-white/15 bg-slate-900/60 text-white hover:bg-slate-800'
              }`}
            >
              <Users size={14} /> ব্যবহারকারী ও নতুন অ্যাকাউন্ট ({users.length})
            </button>
          </div>
        </header>

        {/* Overview Metrics */}
        <section className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
              <Archive size={14} /> মোট চ্যাট সেশন
            </div>
            <div className="text-2xl font-bold text-white">{stats.totalSessions}</div>
          </div>

          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <MessageSquare size={14} /> মোট মেসেজ
            </div>
            <div className="text-2xl font-bold text-white">{stats.totalMessages}</div>
          </div>

          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-rose-300">
              <Trash2 size={14} /> ইউজার ডিলিট করেছে
            </div>
            <div className="text-2xl font-bold text-white">{stats.deletedSessions}</div>
          </div>

          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Users size={14} /> মোট ব্যবহারকারী
            </div>
            <div className="text-2xl font-bold text-white">{users.length}</div>
          </div>
        </section>

        {/* TAB 1: Chat Archive */}
        {activeTab === 'chats' && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ['all', 'সব চ্যাট'],
                    ['active', 'সক্রিয়'],
                    ['deleted', 'ডিলিট করা'],
                    ['study', 'পড়াশোনা মোড'],
                    ['flirty', 'হিরো মোড'],
                  ] as [FilterType, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      filter === key
                        ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                        : 'border-white/15 bg-slate-900/60 text-white/80 hover:bg-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex w-full items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-1.5 sm:w-64">
                <Search size={14} className="text-white/50" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="চ্যাট বা মেসেজ খুঁজো..."
                  className="w-full bg-transparent text-xs text-white placeholder-white/45 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <aside className="app-card flex max-h-[560px] flex-col overflow-hidden lg:col-span-4">
                <div className="border-b border-white/10 px-4 py-3 text-xs font-bold text-white">
                  আর্কাইভ তালিকা ({filteredLogs.length})
                </div>

                <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
                  {filteredLogs.length === 0 ? (
                    <p className="py-8 text-center text-xs text-[var(--muted)]">
                      কোনো চ্যাট লগ পাওয়া যায়নি।
                    </p>
                  ) : (
                    filteredLogs.map((s) => {
                      const isActive = activeSession?.id === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedId(s.id)}
                          className={`w-full rounded-xl border p-3 text-left transition ${
                            isActive
                              ? 'border-emerald-400/50 bg-emerald-500/15'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-bold text-white">
                              {s.title || 'শিরোনামহীন চ্যাট'}
                            </span>
                            {s.deletedByUser ? (
                              <span className="shrink-0 rounded-md bg-rose-500/20 px-1.5 py-0.5 text-[9px] font-bold text-rose-300">
                                ডিলিট করা
                              </span>
                            ) : (
                              <span className="shrink-0 rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                                সক্রিয়
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between text-[10px] text-[var(--muted)]">
                            <span className="flex items-center gap-1">
                              {s.mode === 'flirty' ? (
                                <>
                                  <Heart size={10} className="text-pink-400" /> হিরো মোড
                                </>
                              ) : (
                                <>
                                  <BookOpen size={10} className="text-cyan-400" /> পড়াশোনা
                                </>
                              )}
                            </span>
                            <span>{s.messages?.length || 0} মেসেজ</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>

              <section className="app-card flex max-h-[560px] flex-col overflow-hidden lg:col-span-8">
                {activeSession ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-950/50 px-4 py-3">
                      <div>
                        <h2 className="text-sm font-bold text-white">
                          {activeSession.title}
                        </h2>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--muted)]">
                          <span className="flex items-center gap-1">
                            <Clock size={11} />
                            {activeSession.updatedAt
                              ? new Date(activeSession.updatedAt).toLocaleString('bn-BD')
                              : 'সময় নেই'}
                          </span>
                          <span>•</span>
                          <span>
                            {activeSession.deletedByUser ? (
                              <span className="text-rose-300">ইউজার ডিলিট করেছে</span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-emerald-300">
                                <CheckCircle2 size={11} /> সক্রিয় চ্যাট
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto p-4">
                      {activeSession.messages?.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${
                            msg.sender === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                              msg.sender === 'user'
                                ? 'border border-emerald-400/30 bg-emerald-500/20 text-emerald-50'
                                : msg.isError
                                ? 'border border-rose-400/40 bg-rose-950/70 text-rose-100'
                                : msg.mode === 'flirty'
                                ? 'border border-pink-400/30 bg-pink-500/15 text-white'
                                : 'border border-cyan-400/30 bg-cyan-500/15 text-cyan-50'
                            }`}
                          >
                            <div className="mb-0.5 text-[10px] font-bold opacity-75">
                              {msg.sender === 'user' ? 'শিক্ষার্থী' : 'তুলতুল'}
                            </div>
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-1 items-center justify-center p-8 text-sm text-[var(--muted)]">
                    বাম পাশ থেকে যেকোনো একটি চ্যাট সেশন নির্বাচন করো।
                  </div>
                )}
              </section>
            </div>
          </>
        )}

        {/* TAB 2: Full Activity History Timeline */}
        {activeTab === 'activity' && (
          <section className="app-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/50 p-4">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ['all', 'সবাই'],
                    ['student', 'শিক্ষার্থী'],
                    ['teacher', 'শিক্ষক'],
                    ['admin', 'অ্যাডমিন'],
                  ] as [RoleFilter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRoleFilter(key)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      roleFilter === key
                        ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                        : 'border-white/15 bg-slate-900/60 text-white/80 hover:bg-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex w-full items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-1.5 sm:w-64">
                <Search size={14} className="text-white/50" />
                <input
                  type="text"
                  value={activitySearch}
                  onChange={(e) => setActivitySearch(e.target.value)}
                  placeholder="অ্যাক্টিভিটি বা কোড খুঁজো..."
                  className="w-full bg-transparent text-xs text-white placeholder-white/45 outline-none"
                />
              </div>
            </div>

            <div className="max-h-[540px] divide-y divide-white/10 overflow-y-auto p-2">
              {filteredActivities.length === 0 ? (
                <div className="p-8 text-center text-sm text-[var(--muted)]">
                  এখনো কোনো অ্যাক্টিভিটি রেকর্ড জমা হয়নি।
                </div>
              ) : (
                filteredActivities.map((act) => (
                  <div
                    key={act.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl px-3 py-3 transition hover:bg-white/5"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                          act.actorRole === 'teacher'
                            ? 'border-amber-400/35 bg-amber-500/15 text-amber-300'
                            : act.actorRole === 'admin'
                            ? 'border-rose-400/35 bg-rose-500/15 text-rose-300'
                            : 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {act.actorRole === 'teacher' ? (
                          <GraduationCap size={16} />
                        ) : act.actorRole === 'admin' ? (
                          <ShieldAlert size={16} />
                        ) : (
                          <UserCheck size={16} />
                        )}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">
                            {act.action}
                          </span>
                          <span className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/85">
                            {act.actorCode}
                          </span>
                          {act.path && (
                            <span className="text-[11px] text-cyan-300">
                              {act.path}
                            </span>
                          )}
                        </div>
                        {act.detail && (
                          <p className="mt-0.5 text-xs text-[var(--muted)]">
                            {act.detail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-[var(--muted)]">
                      <Clock size={12} />
                      <span>{new Date(act.timestamp).toLocaleString('bn-BD')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 3: Users Management */}
        {activeTab === 'users' && (
          <div className="space-y-5">
            {/* Create Account Form */}
            <section className="app-card p-5">
              <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-white">
                <UserPlus size={18} className="text-amber-300" /> নতুন স্টুডেন্ট / টিচার অ্যাকাউন্ট তৈরি করো
              </h2>

              <form
                onSubmit={handleCreateUser}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
              >
                <input
                  type="text"
                  required
                  value={uName}
                  onChange={(e) => setUName(e.target.value)}
                  placeholder="পূর্ণ নাম"
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
                <input
                  type="email"
                  required
                  value={uEmail}
                  onChange={(e) => setUEmail(e.target.value)}
                  placeholder="ইমেইল ঠিকানা"
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={uPassword}
                  onChange={(e) => setUPassword(e.target.value)}
                  placeholder="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
                <select
                  value={uRole}
                  onChange={(e) => setURole(e.target.value as 'student' | 'teacher')}
                  className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white outline-none"
                >
                  <option value="student">স্টুডেন্ট</option>
                  <option value="teacher">টিচার</option>
                </select>
                <button
                  type="submit"
                  disabled={userSaving}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-50"
                >
                  {userSaving ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <UserPlus size={16} />
                  )}
                  তৈরি করো
                </button>
              </form>

              {userMsg && (
                <div
                  className={`mt-3 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold ${
                    userMsg.type === 'ok'
                      ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
                      : 'border-rose-400/40 bg-rose-500/20 text-rose-200'
                  }`}
                >
                  {userMsg.type === 'ok' && <CheckCircle2 size={14} />}
                  {userMsg.text}
                </div>
              )}
            </section>

            {/* Users Table */}
            <section className="app-card overflow-hidden">
              <div className="border-b border-white/10 p-4">
                <h2 className="text-sm font-bold text-white">
                  মোট নিবন্ধিত ব্যবহারকারী ({users.length})
                </h2>
              </div>

              {usersLoading ? (
                <p className="p-6 text-center text-xs text-[var(--muted)]">লোড হচ্ছে...</p>
              ) : users.length === 0 ? (
                <p className="p-6 text-center text-xs text-[var(--muted)]">
                  কোনো ব্যবহারকারী পাওয়া যায়নি।
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-white/10 bg-slate-950/50 text-xs text-[var(--muted)]">
                      <tr>
                        <th className="px-4 py-3">ইউজার কোড</th>
                        <th className="px-4 py-3">নাম</th>
                        <th className="px-4 py-3">ইমেইল</th>
                        <th className="px-4 py-3">রোল</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-white/90">
                      {users.map((u) => (
                        <tr key={u._id} className="hover:bg-white/5">
                          <td className="px-4 py-3 font-mono text-xs font-bold text-emerald-300">
                            {u.userCode}
                          </td>
                          <td className="px-4 py-3 font-semibold">{u.name}</td>
                          <td className="px-4 py-3 text-xs text-white/75">{u.email}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                u.role === 'teacher'
                                  ? 'bg-cyan-500/20 text-cyan-200'
                                  : u.role === 'superadmin'
                                  ? 'bg-rose-500/20 text-rose-200'
                                  : 'bg-emerald-500/20 text-emerald-200'
                              }`}
                            >
                              {u.role === 'student' ? (
                                <GraduationCap size={12} />
                              ) : (
                                <Shield size={12} />
                              )}
                              {u.role === 'student'
                                ? 'স্টুডেন্ট'
                                : u.role === 'teacher'
                                ? 'টিচার'
                                : 'সুপার অ্যাডমিন'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}