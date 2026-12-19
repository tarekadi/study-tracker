import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import Assignment from '@/models/Assignment';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

async function resolveStudentObjectId(input: string): Promise<string | null> {
  if (mongoose.Types.ObjectId.isValid(input)) return input;
  const user = await User.findOne({ userCode: input.trim().toUpperCase() }).select('_id').lean();
  return user ? String(user._id) : null;
}

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const filter =
      session.role === 'student'
        ? { studentId: session.userId }
        : { teacherId: session.userId };

    const assignments = await Assignment.find(filter)
      .sort({ dueDate: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({ ok: true, assignments });
  } catch (err) {
    console.error('GET /api/assignments error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load assignments' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session || session.role === 'student') {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }

    const body = (await req.json()) as {
      studentId: string;
      subjectId: string;
      topicId?: string;
      instruction: string;
      dueDate: string;
    };

    if (!body.studentId || !body.subjectId || !body.instruction || !body.dueDate) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const resolvedStudentId = await resolveStudentObjectId(body.studentId);
    if (!resolvedStudentId) {
      return NextResponse.json({ ok: false, error: 'Student not found' }, { status: 404 });
    }

    const created = await Assignment.create({
      teacherId: session.userId,
      studentId: resolvedStudentId,
      subjectId: body.subjectId,
      topicId: body.topicId || undefined,
      instruction: body.instruction.trim(),
      dueDate: new Date(body.dueDate),
      status: 'assigned',
    });

    return NextResponse.json({ ok: true, assignment: created });
  } catch (err) {
    console.error('POST /api/assignments error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to create assignment' }, { status: 500 });
  }
}