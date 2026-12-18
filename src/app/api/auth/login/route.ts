import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { userCode, password } = (await req.json()) as {
      userCode?: string;
      password?: string;
    };

    if (!userCode || !password) {
      return NextResponse.json(
        { ok: false, error: 'ইউজার কোড ও পাসওয়ার্ড দিন' },
        { status: 400 }
      );
    }

    const user = await User.findOne({ userCode: userCode.trim().toUpperCase() }).lean();
    if (!user) {
      return NextResponse.json(
        { ok: false, error: 'ইউজার কোড বা পাসওয়ার্ড ভুল' },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { ok: false, error: 'ইউজার কোড বা পাসওয়ার্ড ভুল' },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      userId: String(user._id),
      userCode: user.userCode,
      name: user.name,
      role: user.role,
    });

    const res = NextResponse.json({
      ok: true,
      user: { userCode: user.userCode, name: user.name, role: user.role },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 365, // ১ বছর
    });

    return res;
  } catch (err) {
    console.error('POST /api/auth/login error:', err);
    return NextResponse.json({ ok: false, error: 'লগইন করা যায়নি' }, { status: 500 });
  }
}