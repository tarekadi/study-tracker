'use client';

import { useState } from 'react';
import { Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import type { LocalKanbanTask, LocalTopic } from '@/lib/offlineDb';
import FocusTimerOverlay from '@/components/shared/FocusTimerOverlay';

interface KanbanBoardProps {
  tasks: LocalKanbanTask[];
  topics: LocalTopic[];
  onMoveTask: (task: LocalKanbanTask, toStatus: 'planned' | 'reading' | 'done') => void;
}

const COLUMNS: { id: 'planned' | 'reading' | 'done'; label: string; color: string }[] = [
  { id: 'planned', label: 'প্লান্ড (Planned)', color: 'var(--accent)' },
  { id: 'reading', label: 'ডুইং / রিডিং', color: 'var(--primary)' },
  { id: 'done', label: 'রিড / ডান', color: '#52b788' },
];

export default function KanbanBoard({ tasks, topics, onMoveTask }: KanbanBoardProps) {
  const [focusTopic, setFocusTopic] = useState<LocalTopic | null>(null);

  const getTopic = (topicId: string) => topics.find((t) => t._id === topicId);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {COLUMNS.map((col, idx) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="app-card flex min-h-[340px] flex-col p-4">
              <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                <h3 className="text-sm font-bold text-[var(--text)]">{col.label}</h3>
                <span
                  className="rounded-full px-2 py-0.5 text-xs font-bold"
                  style={{ backgroundColor: 'var(--bg)', color: col.color }}
                >
                  {colTasks.length}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {colTasks.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[var(--muted)]">কোনো টাস্ক নেই</p>
                ) : (
                  colTasks.map((task) => {
                    const topic = getTopic(task.topicId);
                    if (!topic) return null;
                    return (
                      <div
                        key={task._id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3 transition hover:border-[var(--primary)]"
                      >
                        <div className="text-sm font-semibold text-[var(--text)]">{topic.title}</div>
                        <div className="mt-1 text-xs text-[var(--muted)]">
                          আনুমানিক সময়: {topic.estimatedHours} ঘণ্টা
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <button
                            onClick={() => setFocusTopic(topic)}
                            className="flex items-center gap-1 rounded-lg bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)]"
                            title="স্টপওয়াচ / ফোকাস মোড চালু করুন"
                          >
                            <Clock size={13} /> ফোকাস
                          </button>

                          <div className="flex items-center gap-1">
                            {idx > 0 && (
                              <button
                                onClick={() => onMoveTask(task, COLUMNS[idx - 1].id)}
                                className="rounded-lg border border-[var(--border)] p-1 text-[var(--muted)] hover:text-[var(--text)]"
                                title="আগের কলামে নিন"
                              >
                                <ArrowLeft size={14} />
                              </button>
                            )}
                            {idx < COLUMNS.length - 1 && (
                              <button
                                onClick={() => onMoveTask(task, COLUMNS[idx + 1].id)}
                                className="rounded-lg border border-[var(--border)] p-1 text-[var(--muted)] hover:text-[var(--text)]"
                                title="পরের কলামে নিন"
                              >
                                <ArrowRight size={14} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      <FocusTimerOverlay
        open={Boolean(focusTopic)}
        onClose={() => setFocusTopic(null)}
        topicId={focusTopic?._id}
        topicTitle={focusTopic?.title}
        subjectId={focusTopic?.subjectId}
      />
    </>
  );
}