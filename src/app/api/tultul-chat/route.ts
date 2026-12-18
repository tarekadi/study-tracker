import { NextResponse } from 'next/server';

const FALLBACK_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-flash-latest',
  'gemini-2.5-flash-lite',
];

interface IncomingHistoryItem {
  sender: 'user' | 'tultul';
  text: string;
  isError?: boolean;
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'GEMINI_API_KEY সেট করা নেই (.env.local চেক করো)।',
          errorType: 'missing_key',
        },
        { status: 500 }
      );
    }

    const {
      message,
      history = [],
      mode,
      explainMore = false,
      chatMinutes = 0,
      totalMinutes = 0,
      completedCount = 0,
    } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'মেসেজ খালি রাখা যাবে না।', errorType: 'bad_request' },
        { status: 400 }
      );
    }

    const shouldRemindStudy = chatMinutes >= 10;

    // কনটেক্সট সাজানো: এরর মেসেজ বাদ দিয়ে সর্বশেষ ১৪টি মেসেজ Gemini ফরম্যাটে নেওয়া
    const validHistory = (Array.isArray(history) ? history : [])
      .filter((item: IncomingHistoryItem) => !item.isError && item.text?.trim())
      .slice(-14)
      .map((item: IncomingHistoryItem) => ({
        role: item.sender === 'user' ? 'user' : 'model',
        parts: [{ text: item.text.replace(/^\[ব্যাখ্যা সহ লেখো\]\s*/, '') }],
      }));

    // Gemini API নিয়ম অনুযায়ী contents সবসময় 'user' রোল দিয়ে শুরু হতে হয়
    while (validHistory.length > 0 && validHistory[0].role === 'model') {
      validHistory.shift();
    }

    const contents = [
      ...validHistory,
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const isOngoingChat = validHistory.length > 0;

    const commonRules = `
সাধারণ ও কঠোর নিয়ম:
- ${isOngoingChat ? 'এটি একটি চলমান কথোপকথন—তাই কোনো অবস্থাতেই আবার "আসসালামু আলাইকুম", "হাই", "হেই" বা কোনো সালাম/সম্ভাষণ দেবে না। সরাসরি আগের কথার সূত্র ধরে মূল উত্তর দাও।' : 'সম্ভাষণের প্রয়োজন হলে কখনোই "নমস্কার" বলবে না; শুধু ব্যবহারকারী সালাম দিলে উত্তর দেবে, নাহলে সরাসরি মূল উত্তরে চলে যাবে।'}
- বারবার নিজের পরিচয় দেবে না ("আমি তুলতুল...", "আমি একজন...")।
- অপ্রয়োজনীয় ভূমিকা ("এটা খুব গুরুত্বপূর্ণ", "চলুন উদাহরণ দিচ্ছি") বাদ দিয়ে সরাসরি মূল উত্তরে চলে যাবে।
- লেখার মধ্যে কোনো মার্কডাউন চিহ্ন যেমন *, **, #, ##, _, বা --- ব্যবহার করবে না। কোনো শিরোনাম/হেডলাইন দরকার হলে আলাদা লাইনে শেষে কোলন (:) দিয়ে লিখবে এবং নিচে সাধারণ বাক্যে লিখবে।
- ব্যবহারকারী বাংলিশে (ইংরেজি অক্ষরে বাংলা) লিখলেও স্বাভাবিক বাংলায় উত্তর দেবে।
- আগের কথার কনটেক্সট মনে রাখবে। ব্যবহারকারী যদি বলে "এভাবে না, ওভাবে লেখো", "আরও ছোট করো", বা "আগেরটা বুঝিয়ে বলো"—তবে অবশ্যই আগের উত্তরটির ওপর ভিত্তি করে পরিবর্তন করবে।
`.trim();

    let systemInstruction = '';

    if (mode === 'flirty') {
      systemInstruction = shouldRemindStudy
        ? `${commonRules}
বর্তমান টোন (হিরো/দুষ্টুমি মোড - ১০ মিনিট পার):
তুমি স্মার্ট ও একটু দুষ্টু হিরো-স্বভাবের বন্ধু। স্বাভাবিকভাবে, মিষ্টি ও খুনসুটিপূর্ণ বাংলায় গল্প করো। যেহেতু ইতিমধ্যেই ${Math.floor(chatMinutes)} মিনিট পার হয়েছে, তাই কথার ফাঁকে ভালোবাসার সুরে মনে করিয়ে দাও যে এখন একটু পড়তে বসতে হবে—তোমার লক্ষ্য অনেক বড়! শিক্ষার্থীর ডেটা: মোট পড়েছে ${totalMinutes} মিনিট, শেষ করেছে ${completedCount}টি টপিক। তবে সে পড়াশোনার প্রশ্ন করলে সরাসরি সঠিক উত্তর দাও।`
        : `${commonRules}
বর্তমান টোন (হিরো/দুষ্টুমি মোড):
তুমি স্মার্ট ও একটু দুষ্টু হিরো-স্বভাবের বন্ধু। একদম স্বাভাবিক মানুষের মতো মিষ্টি, খুনসুটিপূর্ণ ও হালকা রোমান্টিক ভঙ্গিতে কথা বলো। প্রশ্নের টোন ও দৈর্ঘ্য বুঝে উত্তর দাও। এখনো ১০ মিনিট হয়নি (${Math.floor(chatMinutes)} মিনিট)—তাই সাধারণ গল্পের সময় নিজে থেকে পড়ার কথা বলবে না। তবে ব্যবহারকারী পড়াশোনার প্রশ্ন করলে সরাসরি সেটার উত্তর দাও।`;
    } else {
      systemInstruction = explainMore
        ? `${commonRules}
বর্তমান টোন (পড়াশোনা মোড - বিস্তারিত):
সরাসরি বিস্তারিত, সহজ ও গুছানো বাংলায় উত্তর দাও। ছোট ছোট হেডলাইন (শেষে : দিয়ে) ব্যবহার করো। কোনো কাঁচা মার্কডাউন চিহ্ন (*, #, -, _) দেবে না।`
        : `${commonRules}
বর্তমান টোন (পড়াশোনা মোড - স্মার্ট):
সাধারণ প্রশ্নে (যেমন: "wonderful er mane ki?") একদম টু দ্য পয়েন্ট ও সংক্ষিপ্ত উত্তর দাও (১-২ লাইনে)। তবে ব্যবহারকারী নিজেই যদি "বিস্তারিত", "ব্যাখ্যা", "কেন", "কীভাবে" ইত্যাদি চায়, তবে ডিফল্ট মোডে থাকলেও সরাসরি বিস্তারিত ও গুছানো উত্তর দেবে (কোনো *, #, - চিহ্ন ছাড়া)।`;
    }

    const envModel = process.env.GEMINI_MODEL?.trim();
    const modelsToTry = Array.from(
      new Set([...(envModel ? [envModel] : []), ...FALLBACK_MODELS])
    );

    let lastError = 'Gemini API থেকে উত্তর পাওয়া যায়নি।';
    let lastStatus = 502;

    for (const model of modelsToTry) {
      let response: Response;
      try {
        response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: systemInstruction }],
              },
              contents,
              generationConfig: {
                temperature: mode === 'flirty' ? 0.9 : explainMore ? 0.45 : 0.35,
                maxOutputTokens: explainMore ? 700 : 450,
              },
            }),
          }
        );
      } catch {
        return NextResponse.json(
          {
            error: 'ইন্টারনেট বা গুগল সার্ভারে সংযোগ করা যায়নি (নেটওয়ার্ক সমস্যা)।',
            errorType: 'network_error',
          },
          { status: 503 }
        );
      }

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          'দুঃখিত, আমি এই মুহূর্তে উত্তর তৈরি করতে পারিনি। আরেকবার বলো?';
        return NextResponse.json({ reply, modelUsed: model });
      }

      lastStatus = response.status;
      lastError = data?.error?.message || lastError;

      if (response.status !== 404 && response.status !== 400) {
        break;
      }
    }

    return NextResponse.json(
      {
        error: `API সমস্যা (${lastStatus}): ${lastError}`,
        errorType: 'api_error',
      },
      { status: lastStatus }
    );
  } catch {
    return NextResponse.json(
      {
        error: 'সার্ভারে অপ্রত্যাশিত সমস্যা হয়েছে, একটু পর আবার চেষ্টা করো।',
        errorType: 'server_error',
      },
      { status: 500 }
    );
  }
}