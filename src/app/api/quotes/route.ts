import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import DailyQuote from '@/models/DailyQuote';

export async function GET() {
  try {
    await connectDB();
    const quotes = await DailyQuote.find({}).lean();
    return NextResponse.json({ ok: true, quotes });
  } catch (err) {
    console.error('GET /api/quotes error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load quotes' }, { status: 500 });
  }
}