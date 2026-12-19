import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

// .env.local বা .env থেকে MONGODB_URI পড়া
function loadEnv() {
  for (const name of ['.env.local', '.env']) {
    const envPath = path.resolve(process.cwd(), name);
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) process.env[key] = val;
      }
    }
  }
}

loadEnv();

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI পাওয়া যায়নি (.env.local ফাইল চেক করো)।');
  process.exit(1);
}

const STUDENT_ID = 'STD-2026-02';

// Mongoose Schemas (strict: false দিয়ে বিদ্যমান মডেলের সাথে ১০০% সামঞ্জস্য রাখা হলো)
const SubjectSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    type: { type: String, default: 'academic' },
    isGlobal: { type: Boolean, default: false },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true, strict: false }
);

const ChapterSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
    title: { type: String, required: true },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true, strict: false }
);

const TopicSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
    chapterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chapter', required: true },
    title: { type: String, required: true },
    estimatedHours: { type: Number, default: 1 },
    defaultFullMarks: { type: Number, default: 10 },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true, strict: false }
);

const Subject = mongoose.models.Subject || mongoose.model('Subject', SubjectSchema);
const Chapter = mongoose.models.Chapter || mongoose.model('Chapter', ChapterSchema);
const Topic = mongoose.models.Topic || mongoose.model('Topic', TopicSchema);

// বাংলা ১ম পত্রের ১২টি গদ্য ও ১২টি পদ্য
const BANGLA_PROSE = [
  'অপরিচিতা',
  'বিলাসী',
  'আমার পথ',
  'মানব-কল্যাণ',
  'মাসি-পিসি',
  'বায়ান্নর দিনগুলো',
  'রেইনকোট',
  'মহাজাগতিক কিউরেটর',
  'নেকলেস',
  'সাহিত্য খেলা',
  'আহ্বান',
  'প্রতিদান ও গদ্য রিভিশন',
];

const BANGLA_POETRY = [
  'সোনার তরী',
  'বিদ্রোহী',
  'প্রতিদান',
  'তাহারেই পড়ে মনে',
  'আঠারো বছর বয়স',
  'ফেব্রুয়ারি ১৯৬৯',
  'আমি কিংবদন্তির কথা বলছি',
  'নূরলদীনের কথা মনে পড়ে যায়',
  'ছবি',
  'সাম্যবাদী',
  'রক্তে আমার অনাদি অস্থি',
  'লোক-লোকান্তর',
];

// আলিম ১২টি বিষয়ের পূর্ণাঙ্গ সিলেবাস ডেটা
const ALIM_SYLLABUS = [
  {
    title: 'কুরআন মাজীদ',
    type: 'academic',
    chapters: [
      {
        title: 'বড় প্রশ্নাবলি (২৯টি)',
        topics: Array.from({ length: 29 }, (_, i) => ({
          title: `প্রশ্ন নং ${i + 1}`,
          hours: 2,
        })),
      },
      {
        title: 'শানে নুযুল (৪টি)',
        topics: Array.from({ length: 4 }, (_, i) => ({
          title: `শানে নুযুল নং ${i + 1}`,
          hours: 2.5,
        })),
      },
    ],
  },
  {
    title: 'হাদিস শরীফ',
    type: 'academic',
    chapters: [
      {
        title: 'বড় প্রশ্নাবলি (৩৬টি)',
        topics: Array.from({ length: 36 }, (_, i) => ({
          title: `বড় প্রশ্ন নং ${i + 1}`,
          hours: 2,
        })),
      },
      {
        title: 'রাবিদের জীবনী (৯টি)',
        topics: Array.from({ length: 9 }, (_, i) => ({
          title: `রাবি জীবনী নং ${i + 1}`,
          hours: 2,
        })),
      },
      {
        title: 'উসুল হাদিস (১২টি)',
        topics: Array.from({ length: 12 }, (_, i) => ({
          title: `উসুল হাদিস প্রশ্ন নং ${i + 1}`,
          hours: 2,
        })),
      },
    ],
  },
  {
    title: 'ফিকহ প্রথম পত্র',
    type: 'academic',
    chapters: [
      {
        title: 'প্রশ্নাবলি (২৫টি)',
        topics: Array.from({ length: 25 }, (_, i) => ({
          title: `প্রশ্ন নং ${i + 1}`,
          hours: 2.5,
        })),
      },
    ],
  },
  {
    title: 'বাংলা প্রথম পত্র',
    type: 'academic',
    chapters: [
      ...BANGLA_PROSE.map((name, i) => ({
        title: `গদ্য ${i + 1}: ${name}`,
        topics: [
          { title: `${name} — বেসিক ও মূলভাব`, hours: 1.7 },
          { title: `${name} — MCQ অনুশীলন`, hours: 1.2 },
          { title: `${name} — CQ (সৃজনশীল)`, hours: 1.3 },
        ],
      })),
      ...BANGLA_POETRY.map((name, i) => ({
        title: `পদ্য ${i + 1}: ${name}`,
        topics: [
          { title: `${name} — বেসিক ও মূলভাব`, hours: 1.7 },
          { title: `${name} — MCQ অনুশীলন`, hours: 1.2 },
          { title: `${name} — CQ (সৃজনশীল)`, hours: 1.2 },
        ],
      })),
    ],
  },
  {
    title: 'ইংরেজি প্রথম পত্র',
    type: 'academic',
    chapters: [
      {
        title: 'Unit 1: People or Institutions Making History',
        topics: [
          { title: 'Lesson 1: The Unforgettable History', hours: 2.5 },
          { title: 'Lesson 2: Nelson Mandela', hours: 2.5 },
          { title: 'Lesson 3: Two Women', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 2: Dreams',
        topics: [
          { title: 'Lesson 1: What is a Dream?', hours: 2.5 },
          { title: 'Lesson 2: Dream Poems', hours: 2.5 },
          { title: 'Lesson 3: I Have a Dream', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 3: Lifestyle',
        topics: [
          { title: 'Lesson 1: Manners Around the World', hours: 2.5 },
          { title: 'Lesson 2: Etiquette Netiquette', hours: 2.5 },
          { title: 'Lesson 3: Food Trends', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 4: Adolescence',
        topics: [
          { title: 'Lesson 1: The Storm and Stress of Adolescence', hours: 2.5 },
          { title: 'Lesson 2: Adolescence and Some (Related) Problems', hours: 2.5 },
          { title: 'Lesson 3: Why Does a Child Hate School?', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 5: Youthful Achievers',
        topics: [
          { title: 'Lesson 1: Sheikh Kamal', hours: 2.5 },
          { title: 'Lesson 2: Affectionate, Lively and Always Smiling', hours: 2.5 },
          { title: 'Lesson 3: Brojen Das & Scaling a Mountain Peak', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 6: Relationships',
        topics: [
          { title: 'Lesson 1: Family Relationship', hours: 2.5 },
          { title: 'Lesson 2: Love and Friendship', hours: 2.5 },
          { title: 'Lesson 3: A Mother in Mannville', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 7: Human Rights',
        topics: [
          { title: 'Lesson 1: Are We Aware of These Rights?', hours: 2.5 },
          { title: 'Lesson 2: Rights to Health and Education', hours: 2.5 },
          { title: 'Lesson 3: Amerigo, a Street Child', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 8: Peace and Conflict',
        topics: [
          { title: 'Lesson 1: Conflicts: Causes and Types', hours: 2.5 },
          { title: 'Lesson 2: Cruelties of Conflict', hours: 2.5 },
          { title: 'Lesson 3: The Old Man at the Bridge', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 9: Tours and Travels',
        topics: [
          { title: 'Lesson 1: Travelling to a Village in Bangladesh', hours: 2.5 },
          { title: 'Lesson 2: Arriving in the Orient', hours: 2.5 },
          { title: 'Lesson 3: Eco-tourism', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 10: Environment and Nature',
        topics: [
          { title: 'Lesson 1: Water, Water Everywhere...', hours: 2.5 },
          { title: 'Lesson 2: The Hakaluki Haor', hours: 2.5 },
          { title: 'Lesson 3: The Giant Panda & Threats to Tigers', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 11: Art and Craft',
        topics: [
          { title: 'Lesson 1: What is Beauty?', hours: 2.5 },
          { title: 'Lesson 2: Folk Music', hours: 2.5 },
          { title: 'Lesson 3: Crafts in Our Time', hours: 2.5 },
        ],
      },
      {
        title: 'Unit 12: Myths and Literature',
        topics: [
          { title: 'Lesson 1: Bengal’s Face', hours: 2.5 },
          { title: 'Lesson 2: Orpheus', hours: 2.5 },
          { title: 'Lesson 3: The Legend of Gazi', hours: 2.5 },
        ],
      },
      {
        title: 'Reading & Writing Items (১–১২ নং দাগ)',
        topics: [
          { title: '১ ও ২ নং দাগ: Seen Comprehension (২০টি প্যাসেজ)', hours: 20 },
          { title: '৩ নং দাগ: Information Transfer / Flowchart', hours: 7 },
          { title: '৪ নং দাগ: Summarizing', hours: 6 },
          { title: '৫ নং দাগ: Fill in the Blanks (With Clues)', hours: 8 },
          { title: '৬ নং দাগ: Fill in the Blanks (Without Clues)', hours: 7 },
          { title: '৭ নং দাগ: Rearranging', hours: 4.5 },
          { title: 'ফ্রি হ্যান্ড রাইটিং বেসিক দক্ষতা', hours: 20 },
          { title: '৮ নং দাগ: Paragraph Writing', hours: 8 },
          { title: '৯ নং দাগ: Completing Story', hours: 7 },
          { title: '১০ নং দাগ: Informal Letter / Email', hours: 3 },
          { title: '১১ নং দাগ: Analyzing Map / Graph / Chart', hours: 8 },
          { title: '১২ নং দাগ: Appreciating Short Story or Poem', hours: 8 },
        ],
      },
    ],
  },
  {
    title: 'অর্থনীতি প্রথম পত্র',
    type: 'academic',
    chapters: [
      {
        title: '১ম অধ্যায়: মৌলিক অর্থনৈতিক সমস্যা ও এর সমাধান',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 6 },
          { title: 'MCQ (১২৫টি)', hours: 5 },
          { title: "'ক' দাগ (৪৩টি)", hours: 3 },
          { title: "'খ' দাগ (১২টি)", hours: 1 },
          { title: 'সৃজনশীল / CQ (১৫টি)', hours: 3 },
        ],
      },
      {
        title: '২য় অধ্যায়: ভোক্তা ও উৎপাদকের আচরণ',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 10 },
          { title: 'MCQ (১৯৩টি)', hours: 8 },
          { title: "'ক' দাগ (২৯টি)", hours: 3 },
          { title: "'খ' দাগ (৬টি)", hours: 1 },
          { title: 'সৃজনশীল / CQ (১৫টি)', hours: 6 },
        ],
      },
      {
        title: '৩য় অধ্যায়: উৎপাদন, উৎপাদন ব্যয় ও আয়',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 9 },
          { title: 'MCQ (১৭১টি)', hours: 7.13 },
          { title: "'ক' দাগ (২৮টি)", hours: 3 },
          { title: "'খ' দাগ (১২টি)", hours: 2 },
          { title: 'সৃজনশীল / CQ (১৫টি)', hours: 6 },
        ],
      },
      {
        title: '৪র্থ অধ্যায়: বাজার',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 6 },
          { title: 'MCQ (১৮০টি)', hours: 3 },
          { title: "'ক' দাগ (২৮টি)", hours: 3 },
          { title: "'খ' দাগ (১১টি)", hours: 2 },
          { title: 'সৃজনশীল / CQ (১০টি)', hours: 4 },
        ],
      },
      {
        title: '৫ম অধ্যায়: শ্রমবাজার',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 5 },
          { title: 'MCQ (৫৬টি)', hours: 1.87 },
          { title: "'ক' দাগ (২০টি)", hours: 2 },
          { title: "'খ' দাগ (৬টি)", hours: 1 },
          { title: 'সৃজনশীল / CQ (১০টি)', hours: 3 },
        ],
      },
      {
        title: '৬ষ্ঠ অধ্যায়: মূলধন',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 5 },
          { title: 'MCQ (৪৭টি)', hours: 1.57 },
          { title: "'ক' দাগ (৩৬টি)", hours: 3 },
          { title: "'খ' দাগ (১৯টি)", hours: 2 },
          { title: 'সৃজনশীল / CQ (১০টি)', hours: 3 },
        ],
      },
      {
        title: '৭ম অধ্যায়: সংগঠন',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 5 },
          { title: 'MCQ (৪৮টি)', hours: 1.6 },
          { title: "'ক' দাগ (১৩টি)", hours: 1 },
          { title: "'খ' দাগ (৬টি)", hours: 1 },
          { title: 'সৃজনশীল / CQ (১১টি)', hours: 3 },
        ],
      },
      {
        title: '৮ম অধ্যায়: খাজনা',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 5 },
          { title: 'MCQ (৫০টি)', hours: 1.67 },
          { title: "'ক' দাগ (২৬টি)", hours: 2 },
          { title: "'খ' দাগ (১০টি)", hours: 2 },
          { title: 'সৃজনশীল / CQ (৯টি)', hours: 3 },
        ],
      },
      {
        title: '৯ম অধ্যায়: সামগ্রিক আয় ও ব্যয়',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 6 },
          { title: 'MCQ (১১৩টি)', hours: 4 },
          { title: "'ক' দাগ (২১টি)", hours: 2 },
          { title: "'খ' দাগ (১১টি)", hours: 2 },
          { title: 'সৃজনশীল / CQ (১৫টি)', hours: 3 },
        ],
      },
      {
        title: '১০ম অধ্যায়: মুদ্রা ও ব্যাংক',
        topics: [
          { title: 'বেসিক কনসেপ্ট', hours: 5 },
          { title: 'MCQ (১৪৫টি)', hours: 5 },
          { title: "'ক' দাগ (৫২টি)", hours: 4 },
          { title: "'খ' দাগ (১৯টি)", hours: 3 },
          { title: 'সৃজনশীল / CQ (১৩টি)', hours: 4 },
        ],
      },
    ],
  },
  {
    title: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
    type: 'academic',
    chapters: [
      {
        title: 'প্রথম অধ্যায়: বিশ্ব ও বাংলাদেশ প্রেক্ষিত',
        topics: [
          { title: 'বেসিক: বিশ্বগ্রাম, VR, AI, রোবটিক্স, ক্রায়োসার্জারি, বায়োমেট্রিক্স, জেনেটিক ইঞ্জিনিয়ারিং', hours: 7 },
          { title: 'MCQ অনুশীলন', hours: 3 },
          { title: "'ক' দাগ (১৬টি)", hours: 1 },
          { title: "'খ' দাগ (৩৪টি)", hours: 3 },
          { title: 'সৃজনশীল / CQ (৮টি)', hours: 2 },
        ],
      },
      {
        title: 'দ্বিতীয় অধ্যায়: কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং',
        topics: [
          { title: 'বেসিক: ডেটা ট্রান্সমিশন, মাধ্যম, ওয়্যারলেস, নেটওয়ার্ক টপোলজি ও ক্লাউড কম্পিউটিং', hours: 8 },
          { title: 'মুখস্থ বিষয় এক্সট্রা অনুশীলন', hours: 2 },
          { title: 'MCQ অনুশীলন', hours: 4 },
          { title: "'ক' দাগ (৩৫টি)", hours: 3 },
          { title: "'খ' দাগ (৪০টি)", hours: 4 },
          { title: 'সৃজনশীল / CQ (১২টি)', hours: 2.5 },
        ],
      },
      {
        title: 'তৃতীয় অধ্যায়: সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস',
        topics: [
          { title: 'বেসিক: সংখ্যা পদ্ধতি রূপান্তর, ২-এর পরিপূরক, কোড', hours: 10 },
          { title: 'বেসিক: বুলিয়ান অ্যালজেবরা, লজিক গেট, অ্যাডার ও ফ্লিপ-ফ্লপ', hours: 10 },
          { title: 'গাণিতিক সমস্যা (৫৫টি)', hours: 6 },
          { title: 'MCQ অনুশীলন', hours: 8 },
          { title: "'ক' দাগ (৪২টি)", hours: 3 },
          { title: "'খ' দাগ (৭২টি)", hours: 5 },
          { title: 'সৃজনশীল / CQ (১৫টি)', hours: 3 },
        ],
      },
    ],
  },
  {
    title: 'আরবি প্রথম পত্র',
    type: 'academic',
    chapters: [
      {
        title: 'ইয়ার ফাইনাল নির্ধারিত সিলেবাস',
        topics: [
          { title: 'নির্ধারিত গদ্য ও অনুবাদ অনুশীলন', hours: 15 },
          { title: 'নির্ধারিত পদ্য ও ব্যাখ্যা অনুশীলন', hours: 15 },
          { title: 'পরীক্ষার চূড়ান্ত প্রস্তুতি ও রিভিশন', hours: 10 },
        ],
      },
    ],
  },
  {
    title: 'আরবি দ্বিতীয় পত্র',
    type: 'academic',
    chapters: [
      {
        title: 'ব্যাকরণ, তাহকিক, তারকিব ও রাইটিং',
        topics: [
          { title: 'সরফ বেসিক', hours: 7 },
          { title: 'তাহকিক অনুশীলন', hours: 15 },
          { title: 'নাহু বেসিক (বিস্তারিত)', hours: 18 },
          { title: 'তারকিব অনুশীলন', hours: 8 },
          { title: 'আরবি ফ্রি হ্যান্ড রাইটিং দক্ষতা', hours: 20 },
          { title: 'কাওয়াইদ যাচাই প্র্যাকটিস', hours: 6 },
          { title: 'পরীক্ষার অতিরিক্ত প্রস্তুতি', hours: 20 },
        ],
      },
    ],
  },
  {
    title: 'ফারায়েজ',
    type: 'academic',
    chapters: [
      {
        title: 'ফারায়েজ বেসিক ও মাসআলা (পূর্ণ সিলেবাস)',
        topics: [
          { title: 'বেসিক: আসহাবুল ফুরুজ ও নির্ধারিত অংশসমূহ', hours: 5 },
          { title: 'বেসিক: আসাবা, হাজব ও বঞ্চনার নিয়ম', hours: 5 },
          { title: 'বেসিক: আউল, রদ ও তাসহীহ', hours: 5 },
          { title: 'বেসিক: মুনাসাখা ও বিশেষ মাসআলা', hours: 5 },
          { title: 'প্র্যাকটিস: বিভিন্ন বণ্টন অঙ্ক সমাধান ১', hours: 5 },
          { title: 'প্র্যাকটিস: বোর্ড প্রশ্ন ও চূড়ান্ত সমাধান ২', hours: 5 },
        ],
      },
    ],
  },
  {
    title: 'বালাগাত ও মানতিক',
    type: 'academic',
    chapters: [
      {
        title: 'প্রশ্নাবলি (৩২টি)',
        topics: Array.from({ length: 32 }, (_, i) => ({
          title: `প্রশ্ন নং ${i + 1}`,
          hours: 1.1,
        })),
      },
    ],
  },
  {
    title: 'ইসলামের ইতিহাস',
    type: 'academic',
    chapters: [
      {
        title: 'প্রথম অধ্যায়: প্রাক-ইসলামি আরব',
        topics: [
          { title: 'ভৌগোলিক অবস্থান ও আইয়্যামে জাহেলিয়াত', hours: 6 },
          { title: 'রাজনৈতিক, সামাজিক ও অর্থনৈতিক অবস্থা', hours: 6 },
        ],
      },
      {
        title: 'দ্বিতীয় অধ্যায়: মহানবি (সা.)-এর জীবন ও মদিনা সনদ',
        topics: [
          { title: 'মক্কা জীবন ও হিজরত', hours: 6.5 },
          { title: 'মদিনা সনদ ও প্রধান যুদ্ধসমূহ', hours: 6.5 },
        ],
      },
      {
        title: 'তৃতীয় অধ্যায়: খোলাফায়ে রাশেদিন',
        topics: [
          { title: 'হযরত আবু বকর (রা.) ও হযরত উমর (রা.)', hours: 6 },
          { title: 'হযরত উসমান (রা.) ও হযরত আলী (রা.)', hours: 6 },
        ],
      },
    ],
  },
];

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log(`✅ MongoDB-তে কানেক্ট হয়েছে। ${STUDENT_ID}-এর জন্য আলিম সিলেবাস যুক্ত হচ্ছে...`);

  // আগের ডুপ্লিকেট এড়াতে চাইলে এই স্টুডেন্টের পুরোনো সাবজেক্ট মুছে নতুন করে বসানো
  await Topic.deleteMany({ studentId: STUDENT_ID });
  await Chapter.deleteMany({ studentId: STUDENT_ID });
  await Subject.deleteMany({ studentId: STUDENT_ID });

  let totalSubjects = 0;
  let totalChapters = 0;
  let totalTopics = 0;

  for (let si = 0; si < ALIM_SYLLABUS.length; si++) {
    const subDef = ALIM_SYLLABUS[si];
    const sub = await Subject.create({
      studentId: STUDENT_ID,
      title: subDef.title,
      type: subDef.type,
      isGlobal: false,
      orderIndex: si,
    });
    totalSubjects++;

    for (let ci = 0; ci < subDef.chapters.length; ci++) {
      const chapDef = subDef.chapters[ci];
      const chap = await Chapter.create({
        studentId: STUDENT_ID,
        subjectId: sub._id,
        title: chapDef.title,
        orderIndex: ci,
      });
      totalChapters++;

      const topicDocs = chapDef.topics.map((t, ti) => ({
        studentId: STUDENT_ID,
        subjectId: sub._id,
        chapterId: chap._id,
        title: t.title,
        estimatedHours: t.hours,
        defaultFullMarks: 10,
        orderIndex: ti,
      }));

      if (topicDocs.length > 0) {
        await Topic.insertMany(topicDocs);
        totalTopics += topicDocs.length;
      }
    }
  }

  console.log('🎉 সফলভাবে আলিম সিলেবাস সিড হয়েছে!');
  console.log(`📌 স্টুডেন্ট কোড: ${STUDENT_ID}`);
  console.log(`📚 মোট সাবজেক্ট: ${totalSubjects}`);
  console.log(`📂 মোট চ্যাপ্টার: ${totalChapters}`);
  console.log(`📝 মোট টপিক: ${totalTopics}`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('❌ সিড এরর:', err);
  process.exit(1);
});


