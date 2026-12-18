import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import StudySession from '@/models/StudySession';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const filter = session.role === 'student' ? { studentId: session.userId } : {};
    const sessions = await StudySession.find(filter)
      .sort({ startTime: -1 })
      .limit(200)
      .lean();

    return NextResponse.json({ ok: true, sessions });
  } catch (err) {
    console.error('GET /api/focus-sessions error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load sessions' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = (await req.json()) as {
      topicId?: string;
      subjectId?: string;
      startTime: string;
      endTime: string;
      durationSeconds: number;
      mode?: 'timer' | 'stopwatch';
      date?: string;
    };

    if (!body.durationSeconds || body.durationSeconds < 1) {
      return NextResponse.json({ ok: false, error: 'Invalid duration' }, { status: 400 });
    }

    const end = body.endTime ? new Date(body.endTime) : new Date();
    const start = body.startTime ? new Date(body.startTime) : end;

    const created = await StudySession.create({
      studentId: session.userId,
      topicId: body.topicId || undefined,
      subjectId: body.subjectId || undefined,
      startTime: start,
      endTime: end,
      durationSeconds: Math.round(body.durationSeconds),
      mode: body.mode || 'timer',
      date: body.date || end.toISOString().split('T')[0],
    });

    return NextResponse.json({ ok: true, session: created });
  } catch (err) {
    console.error('POST /api/focus-sessions error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to save session' }, { status: 500 });
  }
}