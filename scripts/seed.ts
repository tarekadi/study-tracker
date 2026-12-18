import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import bcrypt from 'bcryptjs';
import { connectDB } from '../src/lib/mongodb';
import User from '../src/models/User';
import Subject from '../src/models/Subject';
import Chapter from '../src/models/Chapter';
import Topic from '../src/models/Topic';
import DailyQuote from '../src/models/DailyQuote';

async function seed() {
  await connectDB();
  console.log('Connected to MongoDB. Seeding...');

  const passwordHash = await bcrypt.hash('123456', 10);

  // 1. Teachers & Student
  const t1 = await User.findOneAndUpdate(
    { userCode: 'TCH-101' },
    { userCode: 'TCH-101', name: 'শিক্ষক ০১ (কুরআন ও হাদিস)', email: 't1@study.local', passwordHash, role: 'teacher' },
    { upsert: true, new: true }
  );
  const t2 = await User.findOneAndUpdate(
    { userCode: 'TCH-102' },
    { userCode: 'TCH-102', name: 'শিক্ষক ০২ (ইংরেজি ও স্কিল)', email: 't2@study.local', passwordHash, role: 'teacher' },
    { upsert: true, new: true }
  );
  const t3 = await User.findOneAndUpdate(
    { userCode: 'TCH-103' },
    { userCode: 'TCH-103', name: 'শিক্ষক ০৩ (অর্থনীতি ও আইসিটি)', email: 't3@study.local', passwordHash, role: 'teacher' },
    { upsert: true, new: true }
  );

  const examDate = new Date();
  examDate.setDate(examDate.getDate() + 140);

  await User.findOneAndUpdate(
    { userCode: 'STD-2026-01' },
    {
      userCode: 'STD-2026-01',
      name: 'ট্রায়াল শিক্ষার্থী',
      email: 'student@study.local',
      passwordHash,
      role: 'student',
      assignedTeacherIds: [t1._id, t2._id, t3._id],
      examDate,
      dailyTargetMinutes: 448, // 7h 28m
      streakCount: 0,
      streakFreezeLeft: 2,
    },
    { upsert: true, new: true }
  );

  // 2. Daily Quotes (Islamic + Islamic Stories + Motivational Stories)
  await DailyQuote.deleteMany({});
  await DailyQuote.insertMany([
    {
      type: 'islamic',
      title: 'জ্ঞান অর্জনের মর্যাদা',
      body: '“যে ব্যক্তি জ্ঞান অন্বেষণের পথে চলে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করে দেন।”',
      sourceOrChallenge: 'সহীহ মুসলিম • আজকের পড়াটাও একটি ইবাদত হিসেবে নিয়ত করে শুরু করো।',
    },
    {
      type: 'islamic',
      title: 'সময়ের মূল্য (ইসলামিক গল্প)',
      body: 'ইমাম বুখারী (রহ.) রাতে ঘুমানোর আগে অসংখ্যবার উঠে প্রদীপ জ্বালিয়ে হাদিসের পয়েন্ট লিখে রাখতেন। তাঁর কাছে প্রতিটি মুহূর্ত ছিল হীরার মতো দামি। তিনি জানতেন, আজ যে সময়টা নষ্ট হবে তা কিয়ামত পর্যন্ত আর ফিরে আসবে না।',
      sourceOrChallenge: 'তুমিও আজকের প্রতিটি মিনিট কাজে লাগাও—একটা ছোট টপিক হলেও এখনই শেষ করো।',
    },
    {
      type: 'islamic',
      title: 'ধৈর্য ও ধারাবাহিকতা (ইসলামিক গল্প)',
      body: 'সাহাবি হযরত আব্দুল্লাহ ইবনে আব্বাস (রা.) ছোটবেলায় কোনো বড় আলেমের কাছে হাদিস শিখতে গিয়ে রোদের মধ্যে তাঁর দরজার সামনে চাদর বিছিয়ে অপেক্ষা করতেন, ধুলোবালি গায়ে লাগত তবু বিরক্ত হতেন না। সেই ধৈর্য আর আগ্রহই তাঁকে বানিয়েছিল “উম্মাহর শ্রেষ্ঠ মুফাসসির”।',
      sourceOrChallenge: 'আজ পড়াটা কঠিন মনে হলেও হাল ছেড়ে দিও না—ধৈর্যের ফল অবশ্যই মিষ্টি হয়।',
    },
    {
      type: 'story',
      title: 'নিক ভুয়িচিকের ঘুরে দাঁড়ানো',
      body: 'নিক ভুয়িচিক জন্মগতভাবেই হাত-পা ছাড়া পৃথিবীতে এসেছিলেন। শৈশবে স্কুলে তাঁকে নিয়ে হাসাহাসি করা হতো, একসময় তিনি চরম হতাশায় ভেঙে পড়েছিলেন। কিন্তু তিনি নিজের সীমাবদ্ধতাকে অজুহাত না বানিয়ে ধীরে ধীরে পা ছাড়াই লেখা, সাঁতার কাটা এবং কথা বলার দক্ষতা গড়ে তোলেন। আজ তিনি শুধু একজন আন্তর্জাতিক বক্তাই নন—নিজের একটি সফল কোম্পানির প্রতিষ্ঠাতা এবং লক্ষ লক্ষ মানুষের অনুপ্রেরণা।',
      sourceOrChallenge: 'তাঁর তো হাত-পা ছিল না, তোমার তো সুস্থ হাত-পা ও চোখ আছে—তাহলে আজকের নির্ধারিত পড়াটা শেষ করতে তোমার অজুহাত কী?',
    },
  ]);

  // 3. Subjects, Chapters & Individual Topics (Sample core structure)
  const subjectDefs = [
    {
      title: 'কুরআন মাজীদ',
      type: 'academic' as const,
      teacherId: t1._id,
      chapters: [
        {
          title: 'বড় প্রশ্নাবলি',
          topics: Array.from({ length: 5 }, (_, i) => ({ title: `প্রশ্ন নং ${i + 1}`, hours: 2 })),
        },
        {
          title: 'শানে নুযুল',
          topics: Array.from({ length: 4 }, (_, i) => ({ title: `শানে নুযুল ${i + 1}`, hours: 2.5 })),
        },
      ],
    },
    {
      title: 'ইংরেজি ১ম পত্র',
      type: 'academic' as const,
      teacherId: t2._id,
      chapters: [
        {
          title: 'English For Today (Units)',
          topics: [
            { title: 'Unit 1: Lesson 1', hours: 2 },
            { title: 'Unit 1: Lesson 2', hours: 2 },
          ],
        },
      ],
    },
    {
      title: 'অর্থনীতি ১ম পত্র',
      type: 'academic' as const,
      teacherId: t3._id,
      chapters: [
        {
          title: '১ম অধ্যায়: মৌলিক অর্থনৈতিক সমস্যা',
          topics: [
            { title: 'বেসিক কনসেপ্ট (অভাব ও দুষ্প্রাপ্যতা)', hours: 3 },
            { title: 'উৎপাদন সম্ভাবনা রেখা (PPC)', hours: 3 },
          ],
        },
      ],
    },
    {
      title: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
      type: 'academic' as const,
      teacherId: t3._id,
      chapters: [
        {
          title: '৩য় অধ্যায়: সংখ্যা পদ্ধতি',
          topics: [
            { title: 'ডেসিমাল থেকে বাইনারি রূপান্তর', hours: 2 },
            { title: 'বাইনারি যোগ ও বিয়োগ', hours: 2 },
          ],
        },
      ],
    },
    {
      title: 'ফ্রি হ্যান্ড রাইটিং ও স্কিল',
      type: 'skill' as const,
      teacherId: t2._id,
      chapters: [
        {
          title: 'ইংরেজি রাইটিং ও হাতের লেখা',
          topics: [
            { title: 'Sentence Structure - Practice 1', hours: 1.5 },
            { title: 'হাতের লেখা সুন্দর করার অনুশীলন - দিন ১', hours: 1 },
          ],
        },
      ],
    },
  ];

  for (let si = 0; si < subjectDefs.length; si++) {
    const sDef = subjectDefs[si];
    const sub = await Subject.findOneAndUpdate(
      { title: sDef.title },
      { title: sDef.title, type: sDef.type, isGlobal: true, assignedTeacherId: sDef.teacherId, createdBy: t1._id, orderIndex: si },
      { upsert: true, new: true }
    );

    for (let ci = 0; ci < sDef.chapters.length; ci++) {
      const cDef = sDef.chapters[ci];
      const chap = await Chapter.findOneAndUpdate(
        { subjectId: sub._id, title: cDef.title },
        { subjectId: sub._id, title: cDef.title, orderIndex: ci },
        { upsert: true, new: true }
      );

      for (let ti = 0; ti < cDef.topics.length; ti++) {
        const tDef = cDef.topics[ti];
        await Topic.findOneAndUpdate(
          { chapterId: chap._id, title: tDef.title },
          {
            subjectId: sub._id,
            chapterId: chap._id,
            title: tDef.title,
            estimatedHours: tDef.hours,
            defaultFullMarks: 10,
            orderIndex: ti,
          },
          { upsert: true, new: true }
        );
      }
    }
  }

  console.log('✅ Seeding completed successfully!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed error:', err);
  process.exit(1);
});