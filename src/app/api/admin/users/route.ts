import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ ok: false, error: 'অনুমতি নেই' }, { status: 403 });
    }

    await connectDB();
    const users = await User.find({})
      .select('name email role userCode createdAt')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ ok: true, users });
  } catch (err) {
    console.error('GET /api/admin/users error:', err);
    return NextResponse.json(
      { ok: false, error: 'ব্যবহারকারী তালিকা লোড করা যায়নি' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ ok: false, error: 'অনুমতি নেই' }, { status: 403 });
    }

    await connectDB();
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      password?: string;
      role?: 'student' | 'teacher';
    };

    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password?.trim();
    const role = body.role === 'teacher' ? 'teacher' : 'student';

    if (!name || !email || !password || password.length < 6) {
      return NextResponse.json(
        { ok: false, error: 'নাম, ইমেইল এবং অন্তত ৬ অক্ষরের পাসওয়ার্ড দিন' },
        { status: 400 }
      );
    }

    const exists = await User.findOne({ email }).select('_id').lean();
    if (exists) {
      return NextResponse.json(
        { ok: false, error: 'এই ইমেইল দিয়ে ইতিমধ্যেই একটি অ্যাকাউন্ট আছে' },
        { status: 409 }
      );
    }

    const prefix = role === 'teacher' ? 'TCH' : 'STD';
    const year = new Date().getFullYear();
    const count = await User.countDocuments({ role });
    const userCode = `${prefix}-${year}-${String(count + 1).padStart(2, '0')}`;

    const passwordHash = await bcrypt.hash(password, 10);

    const created = await User.create({
      name,
      email,
      passwordHash,
      role,
      userCode,
    });

    return NextResponse.json({
      ok: true,
      user: {
        _id: created._id,
        name: created.name,
        email: created.email,
        role: created.role,
        userCode: created.userCode,
      },
    });
  } catch (err) {
    console.error('POST /api/admin/users error:', err);
    return NextResponse.json(
      { ok: false, error: 'অ্যাকাউন্ট তৈরি করা যায়নি' },
      { status: 500 }
    );
  }
}