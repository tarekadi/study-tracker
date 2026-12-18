import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import Subject from '@/models/Subject';
import Chapter from '@/models/Chapter';
import Topic from '@/models/Topic';
import TopicProgress from '@/models/TopicProgress';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

async function resolveStudentKey(input?: string | null): Promise<{
  code: string;
  objectId: string | null;
}> {
  const session = await getSession();
  const code = input?.trim().toUpperCase() || session?.userCode || 'STD-2026-01';
  if (session?.userId && mongoose.Types.ObjectId.isValid(session.userId)) {
    return { code, objectId: session.userId };
  }
  const user = await User.findOne({ userCode: code }).select('_id').lean();
  return { code, objectId: user ? String(user._id) : null };
}

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const { code, objectId } = await resolveStudentKey(searchParams.get('studentId'));

    // শুধু এই স্টুডেন্টের নিজের সাবজেক্ট, চ্যাপ্টার ও টপিক লোড হবে
    const [subjects, chapters, topics, progress] = await Promise.all([
      Subject.find({ studentId: code }).sort({ orderIndex: 1, createdAt: 1 }).lean(),
      Chapter.find({ studentId: code }).sort({ orderIndex: 1, createdAt: 1 }).lean(),
      Topic.find({ studentId: code }).sort({ orderIndex: 1, createdAt: 1 }).lean(),
      objectId
        ? TopicProgress.find({ studentId: objectId }).lean()
        : Promise.resolve([]),
    ]);

    return NextResponse.json({ ok: true, subjects, chapters, topics, progress });
  } catch (err) {
    console.error('GET /api/subjects error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load syllabus' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = (await req.json()) as {
      studentId?: string;
      kind: 'subject' | 'chapter' | 'topic';
      title: string;
      type?: 'academic' | 'skill';
      subjectId?: string;
      chapterId?: string;
      estimatedHours?: number;
    };

    const { code } = await resolveStudentKey(body.studentId);
    const title = body.title?.trim();
    if (!title || !body.kind) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    if (body.kind === 'subject') {
      const count = await Subject.countDocuments({ studentId: code });
      const item = await Subject.create({
        studentId: code,
        title,
        type: body.type || 'academic',
        isGlobal: false,
        orderIndex: count,
      });
      return NextResponse.json({ ok: true, item });
    }

    if (body.kind === 'chapter') {
      if (!body.subjectId || !mongoose.Types.ObjectId.isValid(body.subjectId)) {
        return NextResponse.json({ ok: false, error: 'Valid subjectId required' }, { status: 400 });
      }
      const count = await Chapter.countDocuments({ studentId: code, subjectId: body.subjectId });
      const item = await Chapter.create({
        studentId: code,
        subjectId: body.subjectId,
        title,
        orderIndex: count,
      });
      return NextResponse.json({ ok: true, item });
    }

    if (body.kind === 'topic') {
      if (
        !body.subjectId ||
        !mongoose.Types.ObjectId.isValid(body.subjectId) ||
        !body.chapterId ||
        !mongoose.Types.ObjectId.isValid(body.chapterId)
      ) {
        return NextResponse.json(
          { ok: false, error: 'Valid subjectId and chapterId required' },
          { status: 400 }
        );
      }
      const count = await Topic.countDocuments({ studentId: code, chapterId: body.chapterId });
      const item = await Topic.create({
        studentId: code,
        subjectId: body.subjectId,
        chapterId: body.chapterId,
        title,
        estimatedHours: Number(body.estimatedHours) || 1,
        orderIndex: count,
      });
      return NextResponse.json({ ok: true, item });
    }

    return NextResponse.json({ ok: false, error: 'Invalid kind' }, { status: 400 });
  } catch (err) {
    console.error('POST /api/subjects error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to create item' }, { status: 500 });
  }
}