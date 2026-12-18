import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import CreativePost from '@/models/CreativePost';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const filter = session.role === 'student' ? { studentId: session.userId } : {};
    const posts = await CreativePost.find(filter).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ ok: true, posts });
  } catch (err) {
    console.error('GET /api/creative error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load posts' }, { status: 500 });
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
      category?: 'কবিতা' | 'গল্প' | 'প্রবন্ধ';
      title: string;
      body: string;
    };

    if (!body.title || !body.body) {
      return NextResponse.json({ ok: false, error: 'Title and body required' }, { status: 400 });
    }

    const created = await CreativePost.create({
      studentId: session.userId,
      category: body.category || 'কবিতা',
      title: body.title.trim(),
      body: body.body.trim(),
    });

    return NextResponse.json({ ok: true, post: created });
  } catch (err) {
    console.error('POST /api/creative error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to create post' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session || session.role === 'student') {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }

    const body = (await req.json()) as {
      postId: string;
      teacherMarks?: number;
      teacherFeedback?: string;
    };

    if (!body.postId) {
      return NextResponse.json({ ok: false, error: 'postId required' }, { status: 400 });
    }

    const updated = await CreativePost.findByIdAndUpdate(
      body.postId,
      {
        $set: {
          teacherMarks: body.teacherMarks,
          teacherFeedback: body.teacherFeedback?.trim() || '',
        },
      },
      { new: true }
    ).lean();

    return NextResponse.json({ ok: true, post: updated });
  } catch (err) {
    console.error('PATCH /api/creative error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to review post' }, { status: 500 });
  }
}