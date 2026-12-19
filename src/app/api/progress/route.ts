import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import TopicProgress from '@/models/TopicProgress';
import Topic from '@/models/Topic';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

async function resolveUserId(input?: string | null): Promise<string | null> {
  if (input) {
    if (mongoose.Types.ObjectId.isValid(input)) return input;
    const user = await User.findOne({ userCode: input.trim().toUpperCase() }).select('_id').lean();
    if (user) return String(user._id);
  }
  const session = await getSession();
  if (session?.userId && mongoose.Types.ObjectId.isValid(session.userId)) {
    return session.userId;
  }
  return null;
}

interface ProgressPayload {
  studentId?: string;
  mode: 'topic' | 'chapter';
  topicId?: string;
  chapterId?: string;
  subjectId: string;
  isCompleted: boolean;
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = (await req.json()) as ProgressPayload;
    const { studentId: rawStudentId, mode, topicId, chapterId, subjectId, isCompleted } = body;

    const studentId = await resolveUserId(rawStudentId);
    if (!studentId || !subjectId) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    if (mode === 'chapter' && chapterId) {
      const topics = await Topic.find({ chapterId }).select('_id').lean();
      const ops = topics.map((t) => ({
        updateOne: {
          filter: { studentId, topicId: t._id },
          update: {
            $set: {
              studentId,
              topicId: t._id,
              chapterId,
              subjectId,
              isCompleted,
            },
          },
          upsert: true,
        },
      }));
      if (ops.length > 0) await TopicProgress.bulkWrite(ops);
      return NextResponse.json({ ok: true, updatedCount: ops.length });
    }

    if (mode === 'topic' && topicId && chapterId) {
      const updated = await TopicProgress.findOneAndUpdate(
        { studentId, topicId },
        { $set: { studentId, topicId, chapterId, subjectId, isCompleted } },
        { upsert: true, new: true }
      ).lean();
      return NextResponse.json({ ok: true, data: updated });
    }

    return NextResponse.json({ ok: false, error: 'Invalid mode' }, { status: 400 });
  } catch (err) {
    console.error('POST /api/progress error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to update progress' }, { status: 500 });
  }
}