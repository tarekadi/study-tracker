'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import Papa from 'papaparse';
import Sidebar from '@/components/shared/Sidebar';
import { Copy, Upload, CheckCircle2 } from 'lucide-react';

interface TopicOpt {
  _id: string;
  title: string;
  defaultFullMarks: number;
}

interface ParsedQuestion {
  type?: string;
  question?: string;
  optionA?: string;
  optionB?: string;
  optionC?: string;
  optionD?: string;
  correctAnswer?: string;
  marks?: string;
}

export default function TeacherMarkingPage() {
  const [topics, setTopics] = useState<TopicOpt[]>([]);
  const [studentId, setStudentId] = useState('STD-2026-01');
  const [topicId, setTopicId] = useState('');
  const [fullMarks, setFullMarks] = useState(10);
  const [obtainedMarks, setObtainedMarks] = useState(8);
  const [feedback, setFeedback] = useState('');
  const [msg, setMsg] = useState('');

  // CSV Quiz state
  const [lessonSummary, setLessonSummary] = useState('');
  const [copied, setCopied] = useState(false);
  const [csvQuestions, setCsvQuestions] = useState<ParsedQuestion[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/subjects');
      const data = (await res.json()) as { ok?: boolean; topics?: TopicOpt[] };
      if (data.ok && data.topics) {
        setTopics(data.topics);
        if (data.topics[0]) {
          setTopicId(data.topics[0]._id);
          setFullMarks(data.topics[0].defaultFullMarks || 10);
        }
      }
    }
    void load();
  }, []);

  async function saveMark(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/exams', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId,
        topicId,
        fullMarks,
        obtainedMarks,
        feedback,
        type: 'manual',
      }),
    });
    if (res.ok) {
      setMsg('নম্বর ও মন্তব্য সফলভাবে সংরক্ষিত হয়েছে!');
      setFeedback('');
    }
  }

  function copyAiPrompt() {
    const prompt = `আমি আজ শিক্ষার্থীদের এই টপিকটি পড়িয়েছি: "${lessonSummary || '[টপিকের নাম লিখুন]'}"।
এটির ওপর ভিত্তি করে একটি ইউনিফাইড CSV ফরম্যাটে কুইজ ও অ্যাসাইনমেন্ট তৈরি করে দাও। শুধু CSV কোড ব্লক দেবে, অন্য কোনো ব্যাখ্যা লিখবে না।

কলাম হেডার হবে হুবহু এইরকম:
type,question,optionA,optionB,optionC,optionD,correctAnswer,marks

নিয়ম:
- ৫টি mcq প্রশ্ন (১ নম্বর করে)
- ২টি short প্রশ্ন (২ নম্বর করে)
- ১টি long প্রশ্ন (৫ নম্বর)
- ১টি assignment প্রশ্ন (১০ নম্বর)`;

    void navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function handleCsvUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse<ParsedQuestion>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setCsvQuestions(results.data);
      },
    });
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="text-2xl font-bold text-[var(--text)]">খাতা ও মার্কিং + CSV কুইজ</h1>
          <p className="text-sm text-[var(--muted)]">
            টপিকভিত্তিক নম্বর দিন অথবা AI দিয়ে বানানো CSV কুইজ আপলোড করুন
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Manual Topic Marking */}
          <form onSubmit={saveMark} className="app-card space-y-4 p-5">
            <h2 className="text-base font-bold text-[var(--text)]">ম্যানুয়াল টপিক মার্কিং</h2>

            <label className="block text-xs text-[var(--muted)]">
              শিক্ষার্থীর ID / কোড
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              টপিক নির্বাচন করুন
              <select
                value={topicId}
                onChange={(e) => {
                  const id = e.target.value;
                  setTopicId(id);
                  const found = topics.find((t) => t._id === id);
                  if (found) setFullMarks(found.defaultFullMarks || 10);
                }}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                {topics.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-[var(--muted)]">
                পূর্ণমান (ডিফল্ট ১০)
                <input
                  type="number"
                  min={1}
                  value={fullMarks}
                  onChange={(e) => setFullMarks(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                />
              </label>
              <label className="text-xs text-[var(--muted)]">
                প্রাপ্ত নম্বর
                <input
                  type="number"
                  min={0}
                  max={fullMarks}
                  value={obtainedMarks}
                  onChange={(e) => setObtainedMarks(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                />
              </label>
            </div>

            <label className="block text-xs text-[var(--muted)]">
              শিক্ষকের মন্তব্য
              <textarea
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="ভালো হয়েছে, তবে উদাহরণগুলো আরেকটু স্পষ্ট করো..."
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            {msg && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                <CheckCircle2 size={14} /> {msg}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#0b1014]"
            >
              নম্বর সংরক্ষণ করুন
            </button>
          </form>

          {/* AI-Friendly CSV Quiz Uploader */}
          <div className="app-card space-y-4 p-5">
            <h2 className="text-base font-bold text-[var(--text)]">
              AI-ফ্রেন্ডলি CSV কুইজ আপলোডার
            </h2>
            <p className="text-xs text-[var(--muted)]">
              আজ কী পড়িয়েছেন লিখে প্রম্পট কপি করুন → ChatGPT বা Gemini থেকে পাওয়া CSV এখানে আপলোড করুন।
            </p>

            <label className="block text-xs text-[var(--muted)]">
              আজ যা পড়িয়েছেন (সংক্ষেপে)
              <input
                type="text"
                placeholder="যেমন: ICT ৩য় অধ্যায় — বাইনারি থেকে ডেসিমাল"
                value={lessonSummary}
                onChange={(e) => setLessonSummary(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <button
              type="button"
              onClick={copyAiPrompt}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2 text-xs font-bold text-[var(--primary)]"
            >
              <Copy size={14} />
              {copied ? 'প্রম্পট কপি হয়েছে!' : 'AI প্রম্পট কপি করুন'}
            </button>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-elev)] p-5 text-center transition hover:border-[var(--primary)]">
              <Upload size={20} className="mb-1 text-[var(--muted)]" />
              <span className="text-xs font-semibold text-[var(--text)]">CSV ফাইল আপলোড করুন</span>
              <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
            </label>

            {csvQuestions.length > 0 && (
              <div className="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <p className="text-xs font-bold text-[var(--primary)]">
                  মোট {csvQuestions.length}টি প্রশ্ন পাওয়া গেছে:
                </p>
                {csvQuestions.map((q, idx) => (
                  <div key={idx} className="border-b border-[var(--border)] pb-1.5 text-xs text-[var(--text)] last:border-b-0">
                    <span className="mr-1.5 rounded bg-[var(--card)] px-1.5 py-0.5 text-[10px] uppercase text-[var(--accent)]">
                      {q.type || 'mcq'}
                    </span>
                    {q.question}
                    <span className="ml-1 text-[var(--muted)]">({q.marks || 1} নং)</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}