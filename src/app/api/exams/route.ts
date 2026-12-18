import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import ExamMark from '@/models/ExamMark';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const filter = session.role === 'student' ? { studentId: session.userId } : {};
    const marks = await ExamMark.find(filter)
      .sort({ examDate: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({ ok: true, marks });
  } catch (err) {
    console.error('GET /api/exams error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load exams' }, { status: 500 });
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
      topicId: string;
      type?: 'manual' | 'mcq' | 'short' | 'long' | 'assignment';
      fullMarks?: number;
      obtainedMarks: number;
      feedback?: string;
    };

    if (!body.studentId || !body.topicId || body.obtainedMarks === undefined) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const mark = await ExamMark.create({
      studentId: body.studentId,
      teacherId: session.userId,
      topicId: body.topicId,
      type: body.type || 'manual',
      fullMarks: body.fullMarks ?? 10,
      obtainedMarks: body.obtainedMarks,
      feedback: body.feedback?.trim() || '',
      examDate: new Date(),
    });

    return NextResponse.json({ ok: true, mark });
  } catch (err) {
    console.error('POST /api/exams error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to save mark' }, { status: 500 });
  }
}