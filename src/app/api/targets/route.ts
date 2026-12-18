import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import Target from '@/models/Target';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

async function resolveStudentObjectId(input?: string | null): Promise<string | null> {
  if (input && mongoose.Types.ObjectId.isValid(input)) return input;
  const session = await getSession();
  if (session?.userId && mongoose.Types.ObjectId.isValid(session.userId)) {
    return session.userId;
  }
  const code = input?.trim().toUpperCase() || session?.userCode || 'STD-2026-01';
  const user = await User.findOne({ userCode: code }).select('_id').lean();
  return user ? String(user._id) : null;
}

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const studentId = await resolveStudentObjectId(searchParams.get('studentId'));
    if (!studentId) {
      return NextResponse.json({ ok: false, error: 'Student not found' }, { status: 404 });
    }

    const targets = await Target.find({ studentId }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ ok: true, targets });
  } catch (err) {
    console.error('GET /api/targets error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load targets' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = (await req.json()) as {
      studentId?: string;
      title: string;
      durationType?: 'weekly' | 'monthly' | 'custom';
      startDate: string;
      endDate: string;
      topicIds: string[];
    };

    const studentId = await resolveStudentObjectId(body.studentId);
    if (!studentId || !body.title?.trim() || !body.startDate || !body.endDate) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const validTopicIds = (body.topicIds || []).filter((id) =>
      mongoose.Types.ObjectId.isValid(id)
    );

    const created = await Target.create({
      studentId,
      title: body.title.trim(),
      durationType: body.durationType || 'weekly',
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
      topicIds: validTopicIds,
    });

    return NextResponse.json({ ok: true, target: created });
  } catch (err) {
    console.error('POST /api/targets error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to create target' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ ok: false, error: 'Invalid target id' }, { status: 400 });
    }
    await Target.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/targets error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to delete target' }, { status: 500 });
  }
}