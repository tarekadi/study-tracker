import Dexie, { type Table } from 'dexie';

export interface LocalSubject {
  _id: string;
  title: string;
  type: 'academic' | 'skill';
  isGlobal: boolean;
  assignedTeacherId?: string;
  orderIndex: number;
  updatedAt: string;
}

export interface LocalChapter {
  _id: string;
  subjectId: string;
  title: string;
  orderIndex: number;
  updatedAt: string;
}

export interface LocalTopic {
  _id: string;
  subjectId: string;
  chapterId: string;
  title: string;
  estimatedHours: number;
  defaultFullMarks: number;
  globalNote: string;
  lesson: { text: string; videoUrl: string; resourceUrl: string };
  orderIndex: number;
  updatedAt: string;
}

export interface LocalTopicProgress {
  _id: string;
  studentId: string;
  topicId: string;
  chapterId: string;
  subjectId: string;
  isCompleted: boolean;
  totalTimeSpentSec: number;
  personalNote: string;
  updatedAt: string;
}

export interface LocalKanbanTask {
  _id: string;
  studentId: string;
  topicId: string;
  targetId?: string;
  status: 'planned' | 'reading' | 'done';
  orderIndex: number;
  updatedAt: string;
}

export interface LocalStudySession {
  _id: string;
  studentId: string;
  topicId?: string;
  subjectId?: string;
  startTime: string;
  endTime: string;
  durationSeconds: number;
  mode: 'timer' | 'stopwatch';
  date: string; // YYYY-MM-DD
}

export interface SyncQueueItem {
  id?: number;
  endpoint: string;
  method: 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  payload: unknown;
  createdAt: string;
  retries: number;
}

class StudyTrackerOfflineDB extends Dexie {
  subjects!: Table<LocalSubject, string>;
  chapters!: Table<LocalChapter, string>;
  topics!: Table<LocalTopic, string>;
  progress!: Table<LocalTopicProgress, string>;
  kanban!: Table<LocalKanbanTask, string>;
  studySessions!: Table<LocalStudySession, string>;
  syncQueue!: Table<SyncQueueItem, number>;

  constructor() {
    super('StudyTrackerOfflineDB');
    this.version(1).stores({
      subjects: '_id, type, orderIndex',
      chapters: '_id, subjectId, orderIndex',
      topics: '_id, subjectId, chapterId, orderIndex',
      progress: '_id, studentId, topicId, chapterId, subjectId',
      kanban: '_id, studentId, topicId, status',
      studySessions: '_id, studentId, date, topicId',
      syncQueue: '++id, endpoint, createdAt',
    });
  }
}

export const offlineDb = new StudyTrackerOfflineDB();