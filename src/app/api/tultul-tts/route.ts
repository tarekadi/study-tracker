import { NextRequest, NextResponse } from 'next/server';

/**
 * বড় বাংলা টেক্সটকে সর্বোচ্চ ১৮০ অক্ষরের ছোট চাঙ্কে ভাগ করে
 * যাতে Google Translate TTS কোনো লাইন না কাটে।
 */
function splitTextIntoChunks(text: string, maxLen = 180): string[] {
  const clean = text.replace(/[#*_`]/g, '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const words = clean.split(' ');
  const chunks: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxLen) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) chunks.push(current);
      current = word.length > maxLen ? word.slice(0, maxLen) : word;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export async function POST(req: NextRequest) {
  try {
    const { text, lang = 'bn' } = await req.json();

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'টেক্সট খালি রাখা যাবে না।' }, { status: 400 });
    }

    const chunks = splitTextIntoChunks(text, 180).slice(0, 8); // সর্বোচ্চ ~১৪০০ অক্ষর
    if (chunks.length === 0) {
      return NextResponse.json({ error: 'বৈধ টেক্সট পাওয়া যায়নি।' }, { status: 400 });
    }

    const buffers: Buffer[] = [];

    for (const chunk of chunks) {
      const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
        lang
      )}&q=${encodeURIComponent(chunk)}`;

      const res = await fetch(ttsUrl, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: `অডিও তৈরি করা যায়নি (কোড: ${res.status})।` },
          { status: 502 }
        );
      }

      const arrayBuffer = await res.arrayBuffer();
      buffers.push(Buffer.from(arrayBuffer));
    }

    const combined = Buffer.concat(buffers);

    return new NextResponse(combined, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'অডিও সার্ভারে সমস্যা হয়েছে, একটু পর আবার চেষ্টা করো।' },
      { status: 500 }
    );
  }
}