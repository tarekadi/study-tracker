'use client';

import { useState } from 'react';
import { CheckSquare, Square, Clock, ChevronDown, ChevronRight } from 'lucide-react';
import type { LocalSubject, LocalChapter, LocalTopic } from '@/lib/offlineDb';
import FocusTimerOverlay from '@/components/shared/FocusTimerOverlay';

interface SyllabusTreeProps {
  subjects: LocalSubject[];
  chapters: LocalChapter[];
  topics: LocalTopic[];
  completedMap: Record<string, boolean>;
  onToggleTopic: (topic: LocalTopic, next: boolean) => void;
  onToggleChapter: (chapter: LocalChapter, next: boolean) => void;
}

export default function SyllabusTree({
  subjects,
  chapters,
  topics,
  completedMap,
  onToggleTopic,
  onToggleChapter,
}: SyllabusTreeProps) {
  const [openSubjectId, setOpenSubjectId] = useState<string | null>(subjects[0]?._id ?? null);
  const [focusTopic, setFocusTopic] = useState<LocalTopic | null>(null);

  return (
    <div className="space-y-4">
      {subjects.map((sub) => {
        const subTopics = topics.filter((t) => t.subjectId === sub._id);
        const doneCount = subTopics.filter((t) => completedMap[t._id]).length;
        const pct = subTopics.length ? Math.round((doneCount / subTopics.length) * 100) : 0;
        const isOpen = openSubjectId === sub._id;
        const subChapters = chapters.filter((c) => c.subjectId === sub._id);

        return (
          <div key={sub._id} className="app-card overflow-hidden">
            <button
              onClick={() => setOpenSubjectId(isOpen ? null : sub._id)}
              className="flex w-full items-center justify-between gap-4 p-4 text-left transition hover:bg-[var(--card-hover)]"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {isOpen ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
                  <h3 className="text-base font-bold text-[var(--text)]">{sub.title}</h3>
                  <span
                    className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      background: sub.type === 'skill' ? 'var(--accent-soft)' : 'var(--primary-soft)',
                      color: sub.type === 'skill' ? 'var(--accent)' : 'var(--primary)',
                    }}
                  >
                    {sub.type === 'skill' ? 'স্কিল' : 'একাডেমিক'}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full max-w-sm overflow-hidden rounded-full bg-[var(--bg)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: sub.type === 'skill' ? 'var(--accent)' : 'var(--primary)',
                    }}
                  />
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-[var(--primary)]">{pct}%</div>
                <div className="text-xs text-[var(--muted)]">
                  {doneCount} / {subTopics.length} টপিক
                </div>
              </div>
            </button>

            {isOpen && (
              <div className="space-y-3 border-t border-[var(--border)] p-4">
                {subChapters.map((chap) => {
                  const chapTopics = topics.filter((t) => t.chapterId === chap._id);
                  const allDone = chapTopics.length > 0 && chapTopics.every((t) => completedMap[t._id]);

                  return (
                    <div
                      key={chap._id}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3"
                    >
                      <button
                        onClick={() => onToggleChapter(chap, !allDone)}
                        className="mb-2 flex w-full items-center justify-between text-left text-sm font-semibold text-[var(--text)]"
                      >
                        <span className="flex items-center gap-2">
                          {allDone ? (
                            <CheckSquare size={17} className="text-[var(--primary)]" />
                          ) : (
                            <Square size={17} className="text-[var(--muted)]" />
                          )}
                          <span>{chap.title}</span>
                        </span>
                        <span className="text-xs text-[var(--muted)]">
                          {chapTopics.filter((t) => completedMap[t._id]).length}/{chapTopics.length}
                        </span>
                      </button>

                      <div className="divide-y divide-[var(--border)]">
                        {chapTopics.map((topic) => {
                          const done = Boolean(completedMap[topic._id]);
                          return (
                            <div
                              key={topic._id}
                              className="flex items-center justify-between gap-2 py-2 text-sm"
                            >
                              <button
                                onClick={() => onToggleTopic(topic, !done)}
                                className="flex flex-1 items-center gap-2 text-left"
                              >
                                {done ? (
                                  <CheckSquare size={16} className="text-[var(--primary)]" />
                                ) : (
                                  <Square size={16} className="text-[var(--muted)]" />
                                )}
                                <span className={done ? 'text-[var(--muted)] line-through' : 'text-[var(--text)]'}>
                                  {topic.title}
                                </span>
                              </button>
                              <div className="flex items-center gap-2">
                                <span className="rounded-md bg-[var(--card)] px-2 py-0.5 text-xs text-[var(--muted)]">
                                  {topic.estimatedHours} ঘ.
                                </span>
                                <button
                                  onClick={() => setFocusTopic(topic)}
                                  className="flex items-center gap-1 rounded-lg bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)] transition hover:opacity-85"
                                  title="ফোকাস মোড চালু করুন"
                                >
                                  <Clock size={13} /> ফোকাস
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      <FocusTimerOverlay
        open={Boolean(focusTopic)}
        onClose={() => setFocusTopic(null)}
        topicId={focusTopic?._id}
        topicTitle={focusTopic?.title}
        subjectId={focusTopic?.subjectId}
      />
    </div>
  );
}