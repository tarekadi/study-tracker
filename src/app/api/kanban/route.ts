import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import KanbanTask from '@/models/KanbanTask';
import TopicProgress from '@/models/TopicProgress';
import Topic from '@/models/Topic';
import DailySnapshot from '@/models/DailySnapshot';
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
    const { code } = await resolveStudentKey(searchParams.get('studentId'));

    const tasks = await KanbanTask.find({ studentId: code })
      .sort({ orderIndex: 1, updatedAt: -1 })
      .lean();

    return NextResponse.json({ ok: true, tasks });
  } catch (err) {
    console.error('GET /api/kanban error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load kanban' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = (await req.json()) as {
      studentId?: string;
      topicId?: string;
      topicIds?: string[]; // প্ল্যানার থেকে বাল্ক ইম্পোর্টের জন্য
      targetId?: string;
      status?: 'planned' | 'reading' | 'done';
      fromStatus?: string;
    };

    const { code, objectId } = await resolveStudentKey(body.studentId);
    const status = body.status || 'planned';

    // ১. প্ল্যানার থেকে একাধিক টপিক একসাথে ইম্পোর্ট
    if (Array.isArray(body.topicIds) && body.topicIds.length > 0) {
      const validIds = body.topicIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
      const ops = validIds.map((tid) => ({
        updateOne: {
          filter: { studentId: code, topicId: tid },
          update: {
            $setOnInsert: {
              studentId: code,
              topicId: tid,
              targetId:
                body.targetId && mongoose.Types.ObjectId.isValid(body.targetId)
                  ? body.targetId
                  : undefined,
              status: 'planned',
              orderIndex: 0,
            },
          },
          upsert: true,
        },
      }));
      if (ops.length > 0) {
        await KanbanTask.bulkWrite(ops);
      }
      const tasks = await KanbanTask.find({ studentId: code }).sort({ updatedAt: -1 }).lean();
      return NextResponse.json({ ok: true, tasks });
    }

    // ২. একটি টপিক যোগ বা স্ট্যাটাস পরিবর্তন
    if (!body.topicId || !mongoose.Types.ObjectId.isValid(body.topicId)) {
      return NextResponse.json({ ok: false, error: 'Valid topicId required' }, { status: 400 });
    }

    const task = await KanbanTask.findOneAndUpdate(
      { studentId: code, topicId: body.topicId },
      {
        $set: {
          studentId: code,
          topicId: body.topicId,
          targetId:
            body.targetId && mongoose.Types.ObjectId.isValid(body.targetId)
              ? body.targetId
              : undefined,
          status,
        },
      },
      { upsert: true, returnDocument: 'after' }
    ).lean();

    // ৩. TopicProgress অটো-সিঙ্ক (যাতে ড্যাশবোর্ডের সামগ্রিক অগ্রগতি সরাসরি বাড়ে)
    if (objectId) {
      const topic = await Topic.findById(body.topicId).select('subjectId chapterId').lean();
      if (topic) {
        await TopicProgress.findOneAndUpdate(
          { studentId: objectId, topicId: body.topicId },
          {
            $set: {
              studentId: objectId,
              topicId: body.topicId,
              chapterId: topic.chapterId,
              subjectId: topic.subjectId,
              isCompleted: status === 'done',
            },
          },
          { upsert: true }
        );
      }
    }

    // ৪. DailySnapshot-এ কানবান হিস্ট্রি সংরক্ষণ
    if (body.fromStatus && body.fromStatus !== status) {
      const today = new Date().toISOString().split('T')[0];
      await DailySnapshot.findOneAndUpdate(
        { studentId: code, date: today },
        {
          $push: {
            kanbanHistory: {
              topicId: body.topicId,
              fromStatus: body.fromStatus,
              toStatus: status,
              changedAt: new Date(),
            },
          },
        },
        { upsert: true }
      );
    }

    return NextResponse.json({ ok: true, task });
  } catch (err) {
    console.error('POST /api/kanban error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to update kanban' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const topicId = searchParams.get('topicId');
    const { code } = await resolveStudentKey(searchParams.get('studentId'));

    if (!topicId || !mongoose.Types.ObjectId.isValid(topicId)) {
      return NextResponse.json({ ok: false, error: 'Invalid topicId' }, { status: 400 });
    }

    await KanbanTask.findOneAndDelete({ studentId: code, topicId });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/kanban error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to delete card' }, { status: 500 });
  }
}