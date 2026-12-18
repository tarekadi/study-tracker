'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Sidebar from '@/components/shared/Sidebar';
import TultulMascot from '@/components/student/TultulMascot';
import {
  HeartHandshake,
  Brain,
  Sparkles,
  ShieldCheck,
  Send,
  BookOpen,
  Heart,
  Maximize2,
  Minimize2,
  WifiOff,
  Loader2,
  History,
  Plus,
  Trash2,
  X,
  AlertTriangle,
  Mic,
  MicOff,
  Volume2,
  Square,
} from 'lucide-react';
import { offlineDb } from '@/lib/offlineDb';

type RescueMood = 'down' | 'tension' | 'unfocused' | null;
type ChatMode = 'study' | 'flirty';
type VoiceProfile = 'tultul' | 'normal';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'tultul';
  mode: ChatMode;
  text: string;
  isError?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: number;
  mode: ChatMode;
  messages: ChatMessage[];
  deletedByUser?: boolean;
}

export const CHAT_STORAGE_KEY = 'tultul_chat_sessions_v1';
export const SUPERADMIN_CHAT_LOGS_KEY = 'tultul_superadmin_chat_logs_v1';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'init-1',
  sender: 'tultul',
  mode: 'study',
  text: 'আসসালামু আলাইকুম! বাংলিশে যেকোনো প্রশ্ন করো—আমি সরাসরি মূল উত্তর দেব। বিস্তারিত চাইলে “ব্যাখ্যা সহ লেখো” বাটনে ক্লিক করো!',
};

const PSYCHOLOGY_TIPS = [
  {
    title: '৫ মিনিটের নিয়ম (Zeigarnik Effect)',
    body: 'মন একদম না চাইলে পুরো অধ্যায় নয়—শুধু ৫ মিনিট বই খুলে বসো। মস্তিষ্ক একবার শুরু করে দিলে বাকিটা নিজেই টেনে নিয়ে যায়।',
  },
  {
    title: 'টেনশন কমায় “লেখা” (Brain Dump)',
    body: 'পরীক্ষার ভয় লাগলে মাথায় যা ঘুরছে তা একটি কাগজে লিখে ফেলো। ভয়টা কাগজে নামলেই মস্তিষ্ক হালকা হয়ে যায়।',
  },
  {
    title: '৪-৭-৮ শ্বাসপ্রশ্বাস',
    body: '৪ সেকেন্ড নাক দিয়ে শ্বাস নাও, ৭ সেকেন্ড ধরে রাখো, আর ৮ সেকেন্ড ধরে মুখ দিয়ে ধীরে ছাড়ো—১ মিনিটেই হার্টবিট শান্ত হবে।',
  },
];

function createNewSession(mode: ChatMode = 'study'): ChatSession {
  return {
    id: `chat-${Date.now()}`,
    title: 'নতুন কথোপকথন',
    updatedAt: Date.now(),
    mode,
    messages: [INITIAL_MESSAGE],
  };
}

function FormattedReply({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) =>
      line
        .replace(/^#{1,6}\s*/, '')
        .replace(/^[-*•_]+\s+/, '')
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/__/g, '')
        .trim()
    )
    .filter((line) => line.length > 0);

  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        const isHeadline =
          (line.endsWith(':') || line.endsWith('ঃ')) && line.length <= 55;
        if (isHeadline) {
          return (
            <h4
              key={i}
              className="pt-1 text-sm font-bold tracking-wide text-amber-200"
            >
              {line.slice(0, -1)}
            </h4>
          );
        }
        return (
          <p key={i} className="text-sm leading-relaxed">
            {line}
          </p>
        );
      })}
    </div>
  );
}

function syncToSuperAdminArchive(session: ChatSession) {
  try {
    const raw = localStorage.getItem(SUPERADMIN_CHAT_LOGS_KEY);
    const existing: ChatSession[] = raw ? JSON.parse(raw) : [];
    const idx = existing.findIndex((s) => s.id === session.id);
    if (idx >= 0) {
      existing[idx] = { ...existing[idx], ...session };
    } else {
      existing.unshift(session);
    }
    existing.sort((a, b) => b.updatedAt - a.updatedAt);
    localStorage.setItem(SUPERADMIN_CHAT_LOGS_KEY, JSON.stringify(existing));
  } catch {
    // ignore quota error
  }
}

export default function MindRescuePage() {
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<RescueMood>(null);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [totalTopics, setTotalTopics] = useState(0);

  // Chat State
  const [chatMode, setChatMode] = useState<ChatMode>('study');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [explainMore, setExplainMore] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Voice State (Input & Output via /api/tultul-tts)
  const [voiceProfile, setVoiceProfile] = useState<VoiceProfile>('tultul');
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  const [chatStartTime, setChatStartTime] = useState<number | null>(null);
  const [chatMinutes, setChatMinutes] = useState(0);

  // Multi-session History
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setChatStartTime(Date.now());

    try {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatSession[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setActiveSessionId(parsed[0].id);
          setMessages(parsed[0].messages);
          setChatMode(parsed[0].mode || 'study');
          return;
        }
      }
    } catch {
      // ignore
    }

    const fresh = createNewSession('study');
    setSessions([fresh]);
    setActiveSessionId(fresh.id);
    setMessages(fresh.messages);
  }, []);

  useEffect(() => {
    async function load() {
      const [topics, prog, studySessions] = await Promise.all([
        offlineDb.topics.toArray(),
        offlineDb.progress.toArray(),
        offlineDb.studySessions.toArray(),
      ]);
      setTotalTopics(topics.length);
      setCompletedCount(prog.filter((p) => p.isCompleted).length);
      const secs = studySessions.reduce((sum, s) => sum + (s.durationSeconds || 0), 0);
      setTotalMinutes(Math.round(secs / 60));
    }
    void load();
  }, []);

  useEffect(() => {
    if (!chatStartTime) return;
    const timer = setInterval(() => {
      setChatMinutes((Date.now() - chatStartTime) / 60000);
    }, 15000);
    return () => clearInterval(timer);
  }, [chatStartTime]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (deleteTargetId) setDeleteTargetId(null);
        else if (historyOpen) setHistoryOpen(false);
        else if (isFullscreen) setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, historyOpen, deleteTargetId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  // Cleanup audio & mic on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  function stopAudio() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setSpeakingMsgId(null);
  }

  function toggleVoiceInput() {
    if (typeof window === 'undefined') return;
    const SpeechRec =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRec) {
      setStatusError('তোমার ব্রাউজারে ভয়েস ইনপুট সাপোর্ট করে না (Chrome বা Edge ব্যবহার করো)।');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    setStatusError(null);
    const recognition = new SpeechRec();
    recognition.lang = 'bn-BD';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event?.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
      setStatusError('ভয়েস বোঝা যায়নি বা মাইক্রোফোনের অনুমতি দেওয়া হয়নি।');
    };
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }

  async function toggleSpeakMessage(msg: ChatMessage) {
    if (speakingMsgId === msg.id) {
      stopAudio();
      return;
    }

    stopAudio();
    setStatusError(null);
    setSpeakingMsgId(msg.id);

    try {
      const res = await fetch('/api/tultul-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: msg.text, lang: 'bn' }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setStatusError(errData?.error || 'অডিও চালু করা যায়নি।');
        setSpeakingMsgId(null);
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;

      const audio = new Audio(url);
      audio.playbackRate = voiceProfile === 'tultul' ? 1.12 : 0.98;
      audio.onended = () => stopAudio();
      audio.onerror = () => {
        setStatusError('অডিও প্লে করতে সমস্যা হয়েছে।');
        stopAudio();
      };

      audioRef.current = audio;
      await audio.play();
    } catch {
      setStatusError('ইন্টারনেট বা অডিও সার্ভারে সমস্যা হয়েছে।');
      stopAudio();
    }
  }

  function persistSessions(next: ChatSession[]) {
    setSessions(next);
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function syncActiveSession(nextMessages: ChatMessage[], titleCandidate?: string, mode = chatMode) {
    setMessages(nextMessages);
    setSessions((prev) => {
      let targetSession: ChatSession | null = null;
      const updated = prev.map((s) => {
        if (s.id !== activeSessionId) return s;
        const shouldSetTitle = s.title === 'নতুন কথোপকথন' && titleCandidate;
        targetSession = {
          ...s,
          title: shouldSetTitle ? titleCandidate.slice(0, 32) : s.title,
          mode,
          updatedAt: Date.now(),
          messages: nextMessages,
        };
        return targetSession;
      });
      updated.sort((a, b) => b.updatedAt - a.updatedAt);
      try {
        localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      if (targetSession) {
        syncToSuperAdminArchive(targetSession);
      }
      return updated;
    });
  }

  function handleNewChat() {
    stopAudio();
    const fresh = createNewSession(chatMode);
    const next = [fresh, ...sessions];
    persistSessions(next);
    setActiveSessionId(fresh.id);
    setMessages(fresh.messages);
    setChatStartTime(Date.now());
    setChatMinutes(0);
    setStatusError(null);
    setHistoryOpen(false);
  }

  function handleSelectSession(session: ChatSession) {
    stopAudio();
    setActiveSessionId(session.id);
    setMessages(session.messages);
    setChatMode(session.mode || 'study');
    setStatusError(null);
    setHistoryOpen(false);
  }

  function confirmDeleteSession() {
    if (!deleteTargetId) return;

    const target = sessions.find((s) => s.id === deleteTargetId);
    if (target) {
      syncToSuperAdminArchive({ ...target, deletedByUser: true });
    }

    const remaining = sessions.filter((s) => s.id !== deleteTargetId);
    if (remaining.length === 0) {
      const fresh = createNewSession(chatMode);
      persistSessions([fresh]);
      setActiveSessionId(fresh.id);
      setMessages(fresh.messages);
    } else {
      persistSessions(remaining);
      if (activeSessionId === deleteTargetId) {
        setActiveSessionId(remaining[0].id);
        setMessages(remaining[0].messages);
      }
    }
    setDeleteTargetId(null);
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    setStatusError(null);

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      const offlineText = 'তুমি এখন অফলাইনে আছো। ইন্টারনেট সংযোগ চালু করে আবার চেষ্টা করো!';
      setStatusError(offlineText);
      const nextMsgs: ChatMessage[] = [
        ...messages,
        { id: `u-${Date.now()}`, sender: 'user', mode: chatMode, text: trimmed },
        { id: `err-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: offlineText, isError: true },
      ];
      syncActiveSession(nextMsgs, trimmed);
      setInput('');
      return;
    }

    const displayUserText = explainMore ? `[ব্যাখ্যা সহ লেখো] ${trimmed}` : trimmed;
    const elapsedMinutes = chatStartTime ? (Date.now() - chatStartTime) / 60000 : 0;

    const withUser: ChatMessage[] = [
      ...messages,
      { id: `u-${Date.now()}`, sender: 'user', mode: chatMode, text: displayUserText },
    ];
    syncActiveSession(withUser, trimmed);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/tultul-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages,
          mode: chatMode,
          explainMore,
          chatMinutes: elapsedMinutes,
          totalMinutes,
          completedCount,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const errMsg =
          data?.error || `সার্ভার বা API-তে সমস্যা হয়েছে (কোড: ${res.status})।`;
        setStatusError(errMsg);
        syncActiveSession([
          ...withUser,
          { id: `err-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: errMsg, isError: true },
        ]);
      } else {
        syncActiveSession([
          ...withUser,
          { id: `t-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: data.reply },
        ]);
      }
    } catch {
      const netErr = 'অনলাইনে সংযোগ করা যাচ্ছে না—তোমার ইন্টারনেট বা সার্ভারে সমস্যা হয়েছে।';
      setStatusError(netErr);
      syncActiveSession([
        ...withUser,
        { id: `err-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: netErr, isError: true },
      ]);
    } finally {
      setSending(false);
    }
  }

  const mascotMood =
    chatMode === 'flirty'
      ? 'proud'
      : selected === 'tension'
      ? 'proud'
      : selected === 'unfocused'
      ? 'thinking'
      : 'happy';

  const chatWidget = (
    <section
      className={`flex flex-col overflow-hidden border border-white/15 bg-[#0b101d]/95 transition-all ${
        isFullscreen
          ? 'fixed inset-0 z-[9999] h-screen w-screen rounded-none backdrop-blur-xl'
          : 'app-card relative mb-8'
      }`}
    >
      {/* Delete Confirmation Modal */}
      {deleteTargetId && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setDeleteTargetId(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center gap-2.5 text-rose-400">
              <AlertTriangle size={20} />
              <h3 className="text-base font-bold text-white">চ্যাটটি মুছে ফেলবে?</h3>
            </div>
            <p className="mb-5 text-xs leading-relaxed text-[var(--muted)]">
              এই কথোপকথনটি তোমার চ্যাট হিস্ট্রি থেকে মুছে যাবে। তুমি কি নিশ্চিত?
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={confirmDeleteSession}
                className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-600"
              >
                হ্যাঁ, মুছে ফেলো
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Collapsible Chat History Drawer */}
      {historyOpen && (
        <div
          className="absolute inset-0 z-30 flex bg-black/50 backdrop-blur-xs"
          onClick={() => setHistoryOpen(false)}
        >
          <aside
            className="flex h-full w-72 max-w-[82vw] flex-col border-r border-white/15 bg-[#0f172a] p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="flex items-center gap-1.5 text-sm font-bold text-white">
                <History size={16} className="text-emerald-400" /> চ্যাট হিস্ট্রি
              </span>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              className="mb-3 flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/20 px-3 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/30"
            >
              <Plus size={14} /> নতুন চ্যাট শুরু করো
            </button>

            <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs transition ${
                    s.id === activeSessionId
                      ? 'bg-white/15 font-semibold text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSession(s)}
                    className="flex-1 truncate text-left"
                  >
                    {s.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTargetId(s.id)}
                    className="opacity-60 hover:text-rose-400 hover:opacity-100"
                    title="মুছে ফেলো"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Chat Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/60 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-white/90 transition hover:bg-white/15"
            title="চ্যাট হিস্ট্রি খুলো"
          >
            <History size={14} />
            <span className="hidden sm:inline">হিস্ট্রি</span>
          </button>

          <button
            type="button"
            onClick={handleNewChat}
            className="flex items-center gap-1 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            title="নতুন চ্যাট শুরু করো"
          >
            <Plus size={14} />
            <span className="hidden sm:inline">নতুন চ্যাট</span>
          </button>

          <TultulMascot mood={mascotMood} size={40} />
          <div className="hidden sm:block">
            <h2 className="text-sm font-bold text-white">তুলতুল</h2>
            <p className="text-[11px] text-[var(--muted)]">
              {chatMode === 'flirty'
                ? chatMinutes >= 10
                  ? 'হিরো মোড • ১০ মি.+'
                  : 'হিরো / ফ্লার্ট মোড'
                : explainMore
                ? 'পড়াশোনা • বিস্তারিত'
                : 'পড়াশোনা • স্মার্ট'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setChatMode('study')}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              chatMode === 'study'
                ? 'bg-cyan-500 text-slate-950 shadow'
                : 'border border-white/15 bg-white/5 text-white/80 hover:bg-white/15'
            }`}
          >
            <BookOpen size={13} /> পড়াশোনা মোড
          </button>

          <button
            type="button"
            onClick={() => setChatMode('flirty')}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              chatMode === 'flirty'
                ? 'bg-pink-500 text-white shadow'
                : 'border border-white/15 bg-white/5 text-white/80 hover:bg-white/15'
            }`}
          >
            <Heart size={13} /> দুষ্টুমি / হিরো মোড
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            title={isFullscreen ? 'ছোট করো (Esc)' : 'ফুল স্ক্রিন করো'}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span className="hidden sm:inline">
              {isFullscreen ? 'ছোট করো' : 'ফুল স্ক্রিন'}
            </span>
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {statusError && (
        <div className="flex items-center gap-2 border-b border-rose-500/30 bg-rose-950/60 px-4 py-2 text-xs font-medium text-rose-200">
          <WifiOff size={14} className="shrink-0 text-rose-400" />
          <span>{statusError}</span>
        </div>
      )}

      {/* Messages */}
      <div
        className={`flex flex-col gap-3 overflow-y-auto p-4 sm:p-5 ${
          isFullscreen ? 'flex-1' : 'max-h-[380px]'
        }`}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow sm:max-w-[75%] ${
                msg.sender === 'user'
                  ? 'border border-emerald-400/30 bg-emerald-500/25 text-sm text-emerald-50'
                  : msg.isError
                  ? 'border border-rose-400/40 bg-rose-950/70 text-sm text-rose-100'
                  : msg.mode === 'flirty'
                  ? 'border border-pink-400/30 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 text-white'
                  : 'border border-cyan-400/30 bg-cyan-500/15 text-cyan-50'
              }`}
            >
              {msg.sender === 'tultul' && (
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span
                    className={`text-[10px] font-bold ${
                      msg.isError
                        ? 'text-rose-300'
                        : msg.mode === 'flirty'
                        ? 'text-pink-300'
                        : 'text-cyan-300'
                    }`}
                  >
                    {msg.isError
                      ? 'সিস্টেম নোটিশ'
                      : msg.mode === 'flirty'
                      ? 'তুলতুল (হিরো মোড)'
                      : 'তুলতুল (টিউটর)'}
                  </span>

                  {!msg.isError && (
                    <button
                      type="button"
                      onClick={() => toggleSpeakMessage(msg)}
                      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold transition ${
                        speakingMsgId === msg.id
                          ? 'bg-emerald-500/30 text-emerald-200'
                          : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                      }`}
                      title={speakingMsgId === msg.id ? 'বন্ধ করো' : 'ভয়েসে শুনো'}
                    >
                      {speakingMsgId === msg.id ? (
                        <>
                          <Square size={9} fill="currentColor" /> থামাও
                        </>
                      ) : (
                        <>
                          <Volume2 size={11} /> শুনুন
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {msg.sender === 'user' || msg.isError ? (
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
              ) : (
                <FormattedReply text={msg.text} />
              )}
            </div>
          </div>
        ))}

        {sending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75">
              <Loader2 size={14} className="animate-spin text-emerald-400" />
              <span>তুলতুল উত্তর লিখছে...</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Bar + Voice Profile Toggle + Mic */}
      <form
        onSubmit={sendMessage}
        className="flex flex-col gap-2 border-t border-white/10 bg-slate-950/40 p-3 sm:p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setExplainMore((prev) => !prev)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                explainMore
                  ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                  : 'border-white/15 bg-white/5 text-white/70 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Sparkles size={12} />
              {explainMore ? 'ব্যাখ্যা সহ লেখো (চালু)' : 'ব্যাখ্যা সহ লেখো'}
            </button>

            <button
              type="button"
              onClick={() =>
                setVoiceProfile((prev) => (prev === 'tultul' ? 'normal' : 'tultul'))
              }
              className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-white/85 transition hover:bg-white/15"
              title="ভয়েস পরিবর্তন করো"
            >
              <Volume2 size={12} className="text-emerald-300" />
              <span>
                ভয়েস: {voiceProfile === 'tultul' ? 'তুলতুল (কিউট)' : 'স্বাভাবিক'}
              </span>
            </button>
          </div>

          <span className="hidden text-[11px] text-[var(--muted)] sm:inline">
            {isListening ? 'শুনছি... কথা বলো' : 'মাইকে ক্লিক করেও প্রশ্ন করতে পারো'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 focus-within:border-emerald-400/60">
            {explainMore && (
              <button
                type="button"
                onClick={() => setExplainMore(false)}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/20 px-2 py-1 text-[11px] font-bold text-amber-200 transition hover:bg-amber-500/35"
                title="ক্লিক করলে ডিসিলেক্ট হয়ে যাবে"
              >
                <span>ব্যাখ্যা সহ লেখো</span>
                <X size={11} />
              </button>
            )}

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isListening
                  ? 'কথা বলো, আমি লিখছি...'
                  : chatMode === 'flirty'
                  ? 'তুলতুলকে কিছু বলো বা খুনসুটি করো...'
                  : 'যেমন: wonderful er mane ki?'
              }
              className="w-full bg-transparent py-1 text-sm text-white placeholder-white/45 outline-none"
            />
          </div>

          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`flex shrink-0 items-center justify-center rounded-xl border p-2.5 transition ${
              isListening
                ? 'animate-pulse border-rose-400 bg-rose-500/30 text-rose-200'
                : 'border-white/15 bg-white/10 text-white hover:bg-white/20'
            }`}
            title={isListening ? 'রেকর্ডিং বন্ধ করো' : 'কথা বলে লেখো'}
          >
            {isListening ? <MicOff size={17} /> : <Mic size={17} />}
          </button>

          <button
            type="submit"
            disabled={sending}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#071014] transition hover:opacity-90 disabled:opacity-50"
          >
            <Send size={15} />
            <span className="hidden sm:inline">পাঠাও</span>
          </button>
        </div>
      </form>
    </section>
  );

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode="STD-2026-01" />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
            <HeartHandshake size={24} className="text-pink-400" /> মন ভালো নেই / টেনশন?
          </h1>
          <p className="mt-0.5 text-sm text-[var(--muted)]">
            বাংলিশে বা মুখে বলে প্রশ্ন করো—উত্তর পড়তে পারো অথবা ভয়েসেও শুনতে পারো!
          </p>
        </header>

        {/* Mood Picker Buttons */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            onClick={() => setSelected('down')}
            className={`app-card flex flex-col items-start gap-1.5 p-4 text-left transition ${
              selected === 'down' ? 'border-pink-400 bg-pink-500/20' : ''
            }`}
          >
            <span className="text-base font-bold text-white">ভালো লাগছে না</span>
            <span className="text-xs text-[var(--muted)]">মন ভারী বা ক্লান্ত লাগছে</span>
          </button>

          <button
            onClick={() => setSelected('tension')}
            className={`app-card flex flex-col items-start gap-1.5 p-4 text-left transition ${
              selected === 'tension' ? 'border-emerald-400 bg-emerald-500/20' : ''
            }`}
          >
            <span className="text-base font-bold text-white">পরীক্ষার টেনশন হচ্ছে</span>
            <span className="text-xs text-[var(--muted)]">মনে হচ্ছে কিছুই শেষ হয়নি</span>
          </button>

          <button
            onClick={() => setSelected('unfocused')}
            className={`app-card flex flex-col items-start gap-1.5 p-4 text-left transition ${
              selected === 'unfocused' ? 'border-cyan-400 bg-cyan-500/20' : ''
            }`}
          >
            <span className="text-base font-bold text-white">মনোযোগ বসছে না</span>
            <span className="text-xs text-[var(--muted)]">বারবার অন্যদিকে মন চলে যাচ্ছে</span>
          </button>
        </div>

        {/* Data-Backed Response */}
        {selected && (
          <div className="app-card animate-card-in mb-6 flex flex-col items-start gap-4 border-emerald-400/30 bg-emerald-950/35 p-5 sm:flex-row sm:items-center">
            <TultulMascot mood={mascotMood} size={82} />
            <div>
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <ShieldCheck size={14} /> তুলতুলের ডেটা-ভিত্তিক সান্ত্বনা
              </div>
              {selected === 'tension' && (
                <p className="text-sm leading-relaxed text-white sm:text-base">
                  থামো, একটু শ্বাস নাও! তোমার নিজের ডেটাই বলছে—তুমি ইতিমধ্যেই মোট{' '}
                  <strong className="text-emerald-300">{totalMinutes} মিনিট</strong> পড়েছো এবং{' '}
                  <strong className="text-amber-300">
                    {completedCount}/{totalTopics}টি টপিক
                  </strong>{' '}
                  সম্পন্ন করেছো। তুমি শূন্যে নেই!
                </p>
              )}
              {selected === 'down' && (
                <p className="text-sm leading-relaxed text-white sm:text-base">
                  মন খারাপ থাকলে জোর করে বড় পড়া পড়তে হবে না। আজ শুধু{' '}
                  <strong className="text-pink-300">১০ মিনিট</strong> হালকা রিভিশন দাও বা নিচে
                  তুলতুলের সাথে দুষ্টুমি মোডে একটু গল্প করো!
                </p>
              )}
              {selected === 'unfocused' && (
                <p className="text-sm leading-relaxed text-white sm:text-base">
                  মনোযোগ উড়ে যাওয়া খুব সাধারণ ব্যাপার। ফোনটা ১০ মিনিটের জন্য দূরে রেখে{' '}
                  <strong>কানবান বোর্ডের ‘এখন পড়ছি’</strong> থেকে শুধু ১টা ছোট টপিক ধরে ফোকাস
                  টাইমার চালিয়ে দাও!
                </p>
              )}
            </div>
          </div>
        )}

        {isFullscreen && mounted ? createPortal(chatWidget, document.body) : chatWidget}

        {/* Psychology Cards */}
        {!isFullscreen && (
          <>
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-white">
              <Brain size={18} className="text-cyan-300" /> কেন এমন হয় ও সহজ সমাধান
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {PSYCHOLOGY_TIPS.map((tip) => (
                <div key={tip.title} className="app-card p-5">
                  <div className="mb-2 flex items-center gap-1.5 text-sm font-bold text-white">
                    <Sparkles size={14} className="text-amber-300" />
                    <span>{tip.title}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{tip.body}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}