import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Assignment from '@/models/Assignment';
import { getSession } from '@/lib/auth';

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

    const created = await Assignment.create({
      teacherId: session.userId,
      studentId: body.studentId,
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