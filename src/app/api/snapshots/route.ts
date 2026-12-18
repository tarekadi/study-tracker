import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import DailySnapshot from '@/models/DailySnapshot';
import StudySession from '@/models/StudySession';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

    const students = await User.find({ role: 'student' })
      .select('_id userCode name dailyTargetMinutes streakCount')
      .lean();

    const reports = await Promise.all(
      students.map(async (st) => {
        const [snapshot, sessions] = await Promise.all([
          DailySnapshot.findOne({ studentId: st._id, date }).lean(),
          StudySession.find({ studentId: st._id, date }).lean(),
        ]);

        const totalSeconds = sessions.reduce((sum, s) => sum + (s.durationSeconds || 0), 0);
        const totalMinutes = Math.round(totalSeconds / 60);

        return {
          studentId: String(st._id),
          userCode: st.userCode,
          name: st.name,
          dailyTargetMinutes: st.dailyTargetMinutes ?? 448,
          streakCount: st.streakCount ?? 0,
          date,
          totalMinutes,
          sessionCount: sessions.length,
          teacherReactions: snapshot?.teacherReactions ?? [],
        };
      })
    );

    return NextResponse.json({ ok: true, reports });
  } catch (err) {
    console.error('GET /api/snapshots error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load snapshots' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session || session.role === 'student') {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }

    const { studentId, date, reaction, comment } = (await req.json()) as {
      studentId: string;
      date: string;
      reaction: string;
      comment?: string;
    };

    if (!studentId || !date || !reaction) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const snapshot = await DailySnapshot.findOneAndUpdate(
      { studentId, date },
      {
        $push: {
          teacherReactions: {
            teacherId: session.userId,
            reaction,
            comment: comment?.trim() || '',
            createdAt: new Date(),
          },
        },
      },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json({ ok: true, snapshot });
  } catch (err) {
    console.error('POST /api/snapshots error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to save reaction' }, { status: 500 });
  }
}