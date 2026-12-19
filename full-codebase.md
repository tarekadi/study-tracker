# Full Project Codebase Export

## 📂 Project File Tree (84 files)

```text
eslint.config.mjs
next-env.d.ts
next.config.ts
package.json
scripts/create-admin.mjs
scripts/seed-alim.mjs
scripts/seed.ts
src/app/(admin)/super-admin/page.tsx
src/app/(auth)/login/page.tsx
src/app/(student)/creative/page.tsx
src/app/(student)/dashboard/page.tsx
src/app/(student)/history/page.tsx
src/app/(student)/kanban/page.tsx
src/app/(student)/mind/page.tsx
src/app/(student)/mistakes/page.tsx
src/app/(student)/notes/page.tsx
src/app/(student)/planner/page.tsx
src/app/(student)/results/page.tsx
src/app/(student)/syllabus/page.tsx
src/app/(teacher)/assign/page.tsx
src/app/(teacher)/creative-review/page.tsx
src/app/(teacher)/marking/page.tsx
src/app/(teacher)/overview/page.tsx
src/app/(teacher)/subjects/page.tsx
src/app/api/admin/users/route.ts
src/app/api/assignments/route.ts
src/app/api/auth/login/route.ts
src/app/api/auth/logout/route.ts
src/app/api/auth/me/route.ts
src/app/api/chapters/route.ts
src/app/api/creative/route.ts
src/app/api/exams/route.ts
src/app/api/focus-sessions/route.ts
src/app/api/kanban/route.ts
src/app/api/progress/route.ts
src/app/api/quotes/route.ts
src/app/api/snapshots/route.ts
src/app/api/subjects/route.ts
src/app/api/targets/route.ts
src/app/api/topics/route.ts
src/app/api/tultul-chat/route.ts
src/app/api/tultul-tts/route.ts
src/app/globals.css
src/app/layout.tsx
src/app/page.tsx
src/components/shared/AtmosphericSky.tsx
src/components/shared/FocusTimerOverlay.tsx
src/components/shared/GlobalActivityTracker.tsx
src/components/shared/GlobalFocusProvider.tsx
src/components/shared/Sidebar.tsx
src/components/shared/TimeBanner.tsx
src/components/student/AddSyllabusForm.tsx
src/components/student/CompanionWidget.tsx
src/components/student/DailyQuotes.tsx
src/components/student/KanbanBoard.tsx
src/components/student/SyllabusTree.tsx
src/components/student/TultulMascot.tsx
src/components/teacher/AssignTaskForm.tsx
src/components/teacher/MarkingForm.tsx
src/lib/activityLogger.ts
src/lib/auth.ts
src/lib/mongodb.ts
src/lib/offlineDb.ts
src/lib/subjectColors.ts
src/lib/syncManager.ts
src/lib/tultulDialogue.ts
src/lib/utils.ts
src/lib/xpSystem.ts
src/middleware.ts
src/models/Assignment.ts
src/models/Chapter.ts
src/models/CreativePost.ts
src/models/DailyQuote.ts
src/models/DailySnapshot.ts
src/models/ExamMark.ts
src/models/KanbanTask.ts
src/models/StudySession.ts
src/models/Subject.ts
src/models/Target.ts
src/models/Topic.ts
src/models/TopicProgress.ts
src/models/User.ts
src/types/index.ts
tsconfig.json
```


// ===================================================
// FILE: eslint.config.mjs
// ===================================================

```javascript
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

```


// ===================================================
// FILE: next-env.d.ts
// ===================================================

```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/types/routes.d.ts";
import "./.next/types/root-params.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.

```


// ===================================================
// FILE: next.config.ts
// ===================================================

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

```


// ===================================================
// FILE: package.json
// ===================================================

```json
{
  "name": "study-tracker",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@dnd-kit/core": "^6.3.1",
    "@dnd-kit/sortable": "^10.0.0",
    "@dnd-kit/utilities": "^3.2.2",
    "bcryptjs": "^3.0.3",
    "dexie": "^4.4.7",
    "dotenv": "^18.0.10",
    "jose": "^6.3.1",
    "lucide-react": "^1.93.0",
    "mongoose": "^9.13.6",
    "next": "16.5.2",
    "papaparse": "^5.7.2",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@tailwindcss/turbopack": "4.3.3",
    "@types/bcryptjs": "^2.4.6",
    "@types/node": "^20",
    "@types/papaparse": "^5.5.3",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^10",
    "eslint-config-next": "16.5.2",
    "tailwindcss": "4.3.3",
    "tsx": "^4.23.16",
    "typescript": "^5"
  }
}

```


// ===================================================
// FILE: scripts/create-admin.mjs
// ===================================================

```javascript
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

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

const ADMIN_NAME = 'Super Admin';
const ADMIN_EMAIL = 'admin@studytracker.com';
const ADMIN_PASSWORD = 'admin123456';
const ADMIN_CODE = 'ADM-2026-01';

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    passwordHash: String,
    role: String,
    userCode: String,
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function main() {
  await mongoose.connect(MONGODB_URI);
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  const existing = await User.findOne({
    $or: [{ email: ADMIN_EMAIL }, { userCode: ADMIN_CODE }],
  });

  if (existing) {
    existing.name = ADMIN_NAME;
    existing.email = ADMIN_EMAIL;
    existing.role = 'admin';
    existing.passwordHash = passwordHash;
    existing.userCode = ADMIN_CODE;
    await existing.save();
    console.log('✅ বিদ্যমান অ্যাকাউন্টটি অ্যাডমিন হিসেবে আপডেট হয়েছে!');
  } else {
    await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
      userCode: ADMIN_CODE,
    });
    console.log('✅ নতুন সুপার অ্যাডমিন অ্যাকাউন্ট তৈরি হয়েছে!');
  }

  console.log(`ইউজার কোড (লগইন করার জন্য): ${ADMIN_CODE}`);
  console.log(`ইমেইল: ${ADMIN_EMAIL}`);
  console.log(`পাসওয়ার্ড: ${ADMIN_PASSWORD}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('❌ এরর:', err);
  process.exit(1);
});
```


// ===================================================
// FILE: scripts/seed-alim.mjs
// ===================================================

```javascript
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
          { title: 'বেসিক: মুনাসاخা ও বিশেষ মাসআলা', hours: 5 },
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
})



```


// ===================================================
// FILE: scripts/seed.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/(admin)/super-admin/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import {
  ShieldAlert,
  MessageSquare,
  Trash2,
  Search,
  BookOpen,
  Heart,
  Clock,
  RefreshCw,
  CheckCircle2,
  Archive,
  Activity,
  UserCheck,
  GraduationCap,
  Users,
  UserPlus,
  Loader2,
  Shield,
} from 'lucide-react';
import type { ChatSession } from '@/app/(student)/mind/page';
import { SUPERADMIN_CHAT_LOGS_KEY } from '@/app/(student)/mind/page';
import {
  type ActivityLogEntry,
  type ActivityActorRole,
  getActivityLogs,
} from '@/lib/activityLogger';

type AdminTab = 'chats' | 'activity' | 'users';
type FilterType = 'all' | 'active' | 'deleted' | 'study' | 'flirty';
type RoleFilter = 'all' | ActivityActorRole;

interface UserRow {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'superadmin';
  userCode: string;
  createdAt?: string;
}

export default function SuperAdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('chats');

  // Chat Archive State
  const [logs, setLogs] = useState<ChatSession[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');

  // Activity Timeline State
  const [activities, setActivities] = useState<ActivityLogEntry[]>([]);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [activitySearch, setActivitySearch] = useState('');

  // Users Management State
  const [users, setUsers] = useState<UserRow[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [userSaving, setUserSaving] = useState(false);
  const [userMsg, setUserMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [uName, setUName] = useState('');
  const [uEmail, setUEmail] = useState('');
  const [uPassword, setUPassword] = useState('');
  const [uRole, setURole] = useState<'student' | 'teacher'>('student');

  const [lastRefreshed, setLastRefreshed] = useState<string>('');

  async function loadUsers() {
    setUsersLoading(true);
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json().catch(() => ({}));
      if (data?.ok && Array.isArray(data.users)) {
        setUsers(data.users);
      }
    } finally {
      setUsersLoading(false);
    }
  }

  function loadAllData() {
    try {
      const raw = localStorage.getItem(SUPERADMIN_CHAT_LOGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatSession[];
        if (Array.isArray(parsed)) {
          parsed.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
          setLogs(parsed);
          if (!selectedId && parsed.length > 0) {
            setSelectedId(parsed[0].id);
          }
        }
      } else {
        setLogs([]);
      }
    } catch {
      setLogs([]);
    }

    setActivities(getActivityLogs());
    void loadUsers();
    setLastRefreshed(new Date().toLocaleTimeString('bn-BD'));
  }

  useEffect(() => {
    loadAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setUserMsg(null);
    setUserSaving(true);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: uName,
          email: uEmail,
          password: uPassword,
          role: uRole,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setUsers((prev) => [data.user, ...prev]);
        setUName('');
        setUEmail('');
        setUPassword('');
        setUserMsg({
          type: 'ok',
          text: `সফলভাবে তৈরি হয়েছে! ইউজার কোড: ${data.user.userCode}`,
        });
      } else {
        setUserMsg({ type: 'err', text: data?.error || 'তৈরি করা যায়নি।' });
      }
    } finally {
      setUserSaving(false);
    }
  }

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((s) => {
      if (filter === 'active' && s.deletedByUser) return false;
      if (filter === 'deleted' && !s.deletedByUser) return false;
      if (filter === 'study' && s.mode !== 'study') return false;
      if (filter === 'flirty' && s.mode !== 'flirty') return false;

      if (!q) return true;
      const inTitle = s.title?.toLowerCase().includes(q);
      const inMsgs = s.messages?.some((m) => m.text.toLowerCase().includes(q));
      return inTitle || inMsgs;
    });
  }, [logs, filter, search]);

  const filteredActivities = useMemo(() => {
    const q = activitySearch.trim().toLowerCase();
    return activities.filter((a) => {
      if (roleFilter !== 'all' && a.actorRole !== roleFilter) return false;
      if (!q) return true;
      return (
        a.action.toLowerCase().includes(q) ||
        a.actorCode.toLowerCase().includes(q) ||
        (a.detail && a.detail.toLowerCase().includes(q)) ||
        (a.path && a.path.toLowerCase().includes(q))
      );
    });
  }, [activities, roleFilter, activitySearch]);

  const activeSession =
    filteredLogs.find((s) => s.id === selectedId) || filteredLogs[0] || null;

  const stats = useMemo(() => {
    const totalSessions = logs.length;
    const deletedSessions = logs.filter((s) => s.deletedByUser).length;
    const flirtySessions = logs.filter((s) => s.mode === 'flirty').length;
    const totalMessages = logs.reduce(
      (sum, s) => sum + (s.messages?.length || 0),
      0
    );
    return { totalSessions, deletedSessions, flirtySessions, totalMessages };
  }, [logs]);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="admin" userCode="SUPER-ADMIN" />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        {/* Header */}
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
                <ShieldAlert size={24} className="text-rose-400" /> সুপার অ্যাডমিন ড্যাশবোর্ড
              </h1>
              <p className="mt-0.5 text-sm text-white/80">
                চ্যাট আর্কাইভ, অ্যাক্টিভিটি হিস্ট্রি এবং স্টুডেন্ট-টিচার অ্যাকাউন্ট ব্যবস্থাপনা
              </p>
            </div>

            <button
              type="button"
              onClick={loadAllData}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/70 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              <RefreshCw size={14} /> রিফ্রেশ
              {lastRefreshed && (
                <span className="text-[10px] font-normal text-white/60">
                  ({lastRefreshed})
                </span>
              )}
            </button>
          </div>

          {/* Primary Tabs */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('chats')}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'chats'
                  ? 'border-emerald-400 bg-emerald-500 text-slate-950 shadow'
                  : 'border-white/15 bg-slate-900/60 text-white hover:bg-slate-800'
              }`}
            >
              <Archive size={14} /> তুলতুল চ্যাট আর্কাইভ
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('activity')}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'activity'
                  ? 'border-cyan-400 bg-cyan-500 text-slate-950 shadow'
                  : 'border-white/15 bg-slate-900/60 text-white hover:bg-slate-800'
              }`}
            >
              <Activity size={14} /> ফুল অ্যাক্টিভিটি হিস্ট্রি ({activities.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'users'
                  ? 'border-amber-400 bg-amber-500 text-slate-950 shadow'
                  : 'border-white/15 bg-slate-900/60 text-white hover:bg-slate-800'
              }`}
            >
              <Users size={14} /> ব্যবহারকারী ও নতুন অ্যাকাউন্ট ({users.length})
            </button>
          </div>
        </header>

        {/* Overview Metrics */}
        <section className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
              <Archive size={14} /> মোট চ্যাট সেশন
            </div>
            <div className="text-2xl font-bold text-white">{stats.totalSessions}</div>
          </div>

          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <MessageSquare size={14} /> মোট মেসেজ
            </div>
            <div className="text-2xl font-bold text-white">{stats.totalMessages}</div>
          </div>

          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-rose-300">
              <Trash2 size={14} /> ইউজার ডিলিট করেছে
            </div>
            <div className="text-2xl font-bold text-white">{stats.deletedSessions}</div>
          </div>

          <div className="app-card p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Users size={14} /> মোট ব্যবহারকারী
            </div>
            <div className="text-2xl font-bold text-white">{users.length}</div>
          </div>
        </section>

        {/* TAB 1: Chat Archive */}
        {activeTab === 'chats' && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ['all', 'সব চ্যাট'],
                    ['active', 'সক্রিয়'],
                    ['deleted', 'ডিলিট করা'],
                    ['study', 'পড়াশোনা মোড'],
                    ['flirty', 'হিরো মোড'],
                  ] as [FilterType, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      filter === key
                        ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                        : 'border-white/15 bg-slate-900/60 text-white/80 hover:bg-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex w-full items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-1.5 sm:w-64">
                <Search size={14} className="text-white/50" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="চ্যাট বা মেসেজ খুঁজো..."
                  className="w-full bg-transparent text-xs text-white placeholder-white/45 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <aside className="app-card flex max-h-[560px] flex-col overflow-hidden lg:col-span-4">
                <div className="border-b border-white/10 px-4 py-3 text-xs font-bold text-white">
                  আর্কাইভ তালিকা ({filteredLogs.length})
                </div>

                <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
                  {filteredLogs.length === 0 ? (
                    <p className="py-8 text-center text-xs text-[var(--muted)]">
                      কোনো চ্যাট লগ পাওয়া যায়নি।
                    </p>
                  ) : (
                    filteredLogs.map((s) => {
                      const isActive = activeSession?.id === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedId(s.id)}
                          className={`w-full rounded-xl border p-3 text-left transition ${
                            isActive
                              ? 'border-emerald-400/50 bg-emerald-500/15'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-bold text-white">
                              {s.title || 'শিরোনামহীন চ্যাট'}
                            </span>
                            {s.deletedByUser ? (
                              <span className="shrink-0 rounded-md bg-rose-500/20 px-1.5 py-0.5 text-[9px] font-bold text-rose-300">
                                ডিলিট করা
                              </span>
                            ) : (
                              <span className="shrink-0 rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                                সক্রিয়
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between text-[10px] text-[var(--muted)]">
                            <span className="flex items-center gap-1">
                              {s.mode === 'flirty' ? (
                                <>
                                  <Heart size={10} className="text-pink-400" /> হিরো মোড
                                </>
                              ) : (
                                <>
                                  <BookOpen size={10} className="text-cyan-400" /> পড়াশোনা
                                </>
                              )}
                            </span>
                            <span>{s.messages?.length || 0} মেসেজ</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>

              <section className="app-card flex max-h-[560px] flex-col overflow-hidden lg:col-span-8">
                {activeSession ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-950/50 px-4 py-3">
                      <div>
                        <h2 className="text-sm font-bold text-white">
                          {activeSession.title}
                        </h2>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--muted)]">
                          <span className="flex items-center gap-1">
                            <Clock size={11} />
                            {activeSession.updatedAt
                              ? new Date(activeSession.updatedAt).toLocaleString('bn-BD')
                              : 'সময় নেই'}
                          </span>
                          <span>•</span>
                          <span>
                            {activeSession.deletedByUser ? (
                              <span className="text-rose-300">ইউজার ডিলিট করেছে</span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-emerald-300">
                                <CheckCircle2 size={11} /> সক্রিয় চ্যাট
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto p-4">
                      {activeSession.messages?.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${
                            msg.sender === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                              msg.sender === 'user'
                                ? 'border border-emerald-400/30 bg-emerald-500/20 text-emerald-50'
                                : msg.isError
                                ? 'border border-rose-400/40 bg-rose-950/70 text-rose-100'
                                : msg.mode === 'flirty'
                                ? 'border border-pink-400/30 bg-pink-500/15 text-white'
                                : 'border border-cyan-400/30 bg-cyan-500/15 text-cyan-50'
                            }`}
                          >
                            <div className="mb-0.5 text-[10px] font-bold opacity-75">
                              {msg.sender === 'user' ? 'শিক্ষার্থী' : 'তুলতুল'}
                            </div>
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-1 items-center justify-center p-8 text-sm text-[var(--muted)]">
                    বাম পাশ থেকে যেকোনো একটি চ্যাট সেশন নির্বাচন করো।
                  </div>
                )}
              </section>
            </div>
          </>
        )}

        {/* TAB 2: Full Activity History Timeline */}
        {activeTab === 'activity' && (
          <section className="app-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/50 p-4">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ['all', 'সবাই'],
                    ['student', 'শিক্ষার্থী'],
                    ['teacher', 'শিক্ষক'],
                    ['admin', 'অ্যাডমিন'],
                  ] as [RoleFilter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRoleFilter(key)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      roleFilter === key
                        ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                        : 'border-white/15 bg-slate-900/60 text-white/80 hover:bg-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex w-full items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-1.5 sm:w-64">
                <Search size={14} className="text-white/50" />
                <input
                  type="text"
                  value={activitySearch}
                  onChange={(e) => setActivitySearch(e.target.value)}
                  placeholder="অ্যাক্টিভিটি বা কোড খুঁজো..."
                  className="w-full bg-transparent text-xs text-white placeholder-white/45 outline-none"
                />
              </div>
            </div>

            <div className="max-h-[540px] divide-y divide-white/10 overflow-y-auto p-2">
              {filteredActivities.length === 0 ? (
                <div className="p-8 text-center text-sm text-[var(--muted)]">
                  এখনো কোনো অ্যাক্টিভিটি রেকর্ড জমা হয়নি।
                </div>
              ) : (
                filteredActivities.map((act) => (
                  <div
                    key={act.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl px-3 py-3 transition hover:bg-white/5"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                          act.actorRole === 'teacher'
                            ? 'border-amber-400/35 bg-amber-500/15 text-amber-300'
                            : act.actorRole === 'admin'
                            ? 'border-rose-400/35 bg-rose-500/15 text-rose-300'
                            : 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {act.actorRole === 'teacher' ? (
                          <GraduationCap size={16} />
                        ) : act.actorRole === 'admin' ? (
                          <ShieldAlert size={16} />
                        ) : (
                          <UserCheck size={16} />
                        )}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">
                            {act.action}
                          </span>
                          <span className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/85">
                            {act.actorCode}
                          </span>
                          {act.path && (
                            <span className="text-[11px] text-cyan-300">
                              {act.path}
                            </span>
                          )}
                        </div>
                        {act.detail && (
                          <p className="mt-0.5 text-xs text-[var(--muted)]">
                            {act.detail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-[var(--muted)]">
                      <Clock size={12} />
                      <span>{new Date(act.timestamp).toLocaleString('bn-BD')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 3: Users Management */}
        {activeTab === 'users' && (
          <div className="space-y-5">
            {/* Create Account Form */}
            <section className="app-card p-5">
              <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-white">
                <UserPlus size={18} className="text-amber-300" /> নতুন স্টুডেন্ট / টিচার অ্যাকাউন্ট তৈরি করো
              </h2>

              <form
                onSubmit={handleCreateUser}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
              >
                <input
                  type="text"
                  required
                  value={uName}
                  onChange={(e) => setUName(e.target.value)}
                  placeholder="পূর্ণ নাম"
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
                <input
                  type="email"
                  required
                  value={uEmail}
                  onChange={(e) => setUEmail(e.target.value)}
                  placeholder="ইমেইল ঠিকানা"
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={uPassword}
                  onChange={(e) => setUPassword(e.target.value)}
                  placeholder="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
                <select
                  value={uRole}
                  onChange={(e) => setURole(e.target.value as 'student' | 'teacher')}
                  className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white outline-none"
                >
                  <option value="student">স্টুডেন্ট</option>
                  <option value="teacher">টিচার</option>
                </select>
                <button
                  type="submit"
                  disabled={userSaving}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-50"
                >
                  {userSaving ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <UserPlus size={16} />
                  )}
                  তৈরি করো
                </button>
              </form>

              {userMsg && (
                <div
                  className={`mt-3 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold ${
                    userMsg.type === 'ok'
                      ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
                      : 'border-rose-400/40 bg-rose-500/20 text-rose-200'
                  }`}
                >
                  {userMsg.type === 'ok' && <CheckCircle2 size={14} />}
                  {userMsg.text}
                </div>
              )}
            </section>

            {/* Users Table */}
            <section className="app-card overflow-hidden">
              <div className="border-b border-white/10 p-4">
                <h2 className="text-sm font-bold text-white">
                  মোট নিবন্ধিত ব্যবহারকারী ({users.length})
                </h2>
              </div>

              {usersLoading ? (
                <p className="p-6 text-center text-xs text-[var(--muted)]">লোড হচ্ছে...</p>
              ) : users.length === 0 ? (
                <p className="p-6 text-center text-xs text-[var(--muted)]">
                  কোনো ব্যবহারকারী পাওয়া যায়নি।
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-white/10 bg-slate-950/50 text-xs text-[var(--muted)]">
                      <tr>
                        <th className="px-4 py-3">ইউজার কোড</th>
                        <th className="px-4 py-3">নাম</th>
                        <th className="px-4 py-3">ইমেইল</th>
                        <th className="px-4 py-3">রোল</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-white/90">
                      {users.map((u) => (
                        <tr key={u._id} className="hover:bg-white/5">
                          <td className="px-4 py-3 font-mono text-xs font-bold text-emerald-300">
                            {u.userCode}
                          </td>
                          <td className="px-4 py-3 font-semibold">{u.name}</td>
                          <td className="px-4 py-3 text-xs text-white/75">{u.email}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                u.role === 'teacher'
                                  ? 'bg-cyan-500/20 text-cyan-200'
                                  : u.role === 'superadmin'
                                  ? 'bg-rose-500/20 text-rose-200'
                                  : 'bg-emerald-500/20 text-emerald-200'
                              }`}
                            >
                              {u.role === 'student' ? (
                                <GraduationCap size={12} />
                              ) : (
                                <Shield size={12} />
                              )}
                              {u.role === 'student'
                                ? 'স্টুডেন্ট'
                                : u.role === 'teacher'
                                ? 'টিচার'
                                : 'সুপার অ্যাডমিন'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(auth)/login/page.tsx
// ===================================================

```typescript
'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [userCode, setUserCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userCode, password }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: { role: string };
      };

      if (!res.ok || !data.ok) {
        setError(data.error || 'লগইন ব্যর্থ হয়েছে');
        setLoading(false);
        return;
      }

      const role = data.user?.role;
      const target =
        role === 'admin'
          ? '/super-admin'
          : role === 'teacher'
          ? '/overview'
          : '/dashboard';

      router.push(target);
      router.refresh();
    } catch {
      setError('সার্ভারে কানেক্ট করা যায়নি');
      setLoading(false);
    }
  }

  return (
    <main className="zen-ambient flex min-h-screen items-center justify-center p-4">
      <div className="app-card w-full max-w-md p-7">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <Lock size={22} />
          </div>
          <h1 className="text-xl font-bold text-[var(--text)]">Pathshala Desk</h1>
          <p className="mt-1 text-xs text-[var(--muted)]">
            আপনার ইউজার কোড ও পাসওয়ার্ড দিয়ে প্রবেশ করুন
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs font-medium text-[var(--muted)]">
            ইউজার কোড
            <input
              type="text"
              required
              placeholder="যেমন: ADM-2026-01 বা STD-2026-01"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
            />
          </label>

          <label className="block text-xs font-medium text-[var(--muted)]">
            পাসওয়ার্ড
            <div className="relative mt-1.5">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="আপনার পাসওয়ার্ড"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 pr-10 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--muted)] transition hover:text-[var(--text)]"
                title={showPassword ? 'পাসওয়ার্ড লুকাও' : 'পাসওয়ার্ড দেখো'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          {error && (
            <p className="rounded-lg border border-[var(--danger)] bg-[var(--danger-soft)] px-3 py-2 text-xs text-[var(--danger)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#0b1014] transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? 'প্রবেশ করা হচ্ছে...' : 'লগইন করুন'}
          </button>
        </form>
      </div>
    </main>
  );
}
```


// ===================================================
// FILE: src/app/(student)/creative/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { PenTool, CheckCircle2 } from 'lucide-react';

interface CreativePostItem {
  _id: string;
  category: 'কবিতা' | 'গল্প' | 'প্রবন্ধ';
  title: string;
  body: string;
  teacherMarks?: number;
  teacherFeedback?: string;
  createdAt: string;
}

export default function CreativePage() {
  const [posts, setPosts] = useState<CreativePostItem[]>([]);
  const [category, setCategory] = useState<'কবিতা' | 'গল্প' | 'প্রবন্ধ'>('কবিতা');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [msg, setMsg] = useState('');

  async function loadPosts() {
    if (!navigator.onLine) return;
    const res = await fetch('/api/creative');
    const data = (await res.json()) as { ok?: boolean; posts?: CreativePostItem[] };
    if (data.ok && data.posts) setPosts(data.posts);
  }

  useEffect(() => {
    void loadPosts();
  }, []);

  async function submitPost(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/creative', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category, title, body }),
    });
    if (res.ok) {
      setMsg('আপনার লেখাটি সফলভাবে জমা হয়েছে!');
      setTitle('');
      setBody('');
      await loadPosts();
    }
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <PenTool size={22} className="text-[var(--accent)]" /> প্রকাশনা বিভাগ
          </h1>
          <p className="text-sm text-[var(--muted)]">
            আপনার লেখা কবিতা, গল্প বা প্রবন্ধ জমা দিন এবং শিক্ষকের মূল্যায়ন দেখুন
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form onSubmit={submitPost} className="app-card space-y-4 p-5">
            <h2 className="text-base font-bold text-[var(--text)]">নতুন লেখা জমা দিন</h2>

            <div className="flex gap-2">
              {(['কবিতা', 'গল্প', 'প্রবন্ধ'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border)] text-[var(--muted)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="block text-xs text-[var(--muted)]">
              শিরোনাম
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="আপনার লেখার সুন্দর একটি শিরোনাম"
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              মূল লেখা
              <textarea
                rows={7}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="এখানে আপনার লেখাটি লিখুন..."
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            {msg && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                <CheckCircle2 size={14} /> {msg}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#0b1014]"
            >
              প্রকাশ করুন
            </button>
          </form>

          <div className="space-y-3">
            {posts.length === 0 ? (
              <div className="app-card p-6 text-center text-xs text-[var(--muted)]">
                এখনো কোনো লেখা জমা দেওয়া হয়নি।
              </div>
            ) : (
              posts.map((p) => (
                <div key={p._id} className="app-card p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">
                      {p.category}
                    </span>
                    {p.teacherMarks !== undefined && (
                      <span className="text-xs font-bold text-[var(--primary)]">
                        নম্বর: {p.teacherMarks} / 10
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-[var(--text)]">{p.title}</h3>
                  <p className="mt-1 whitespace-pre-line text-sm text-[var(--muted)]">{p.body}</p>
                  {p.teacherFeedback && (
                    <p className="mt-3 rounded-lg bg-[var(--bg-elev)] px-3 py-2 text-xs text-[var(--text)]">
                      শিক্ষকের মন্তব্য: {p.teacherFeedback}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/dashboard/page.tsx
// ===================================================

```typescript
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/shared/Sidebar';
import { useGlobalFocus } from '@/components/shared/GlobalFocusProvider';
import TultulMascot from '@/components/student/TultulMascot';
import {
  generateTultulDialogue,
  type DialogueResult,
} from '@/lib/tultulDialogue';
import {
  Flame,
  CalendarClock,
  HeartHandshake,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Play,
  Info,
  Shield,
  X,
} from 'lucide-react';
import {
  offlineDb,
  type LocalSubject,
  type LocalTopic,
  type LocalTopicProgress,
  type LocalStudySession,
} from '@/lib/offlineDb';
import { getSubjectPaletteById } from '@/lib/subjectColors';
import { getPointLevel } from '@/lib/xpSystem';

const EXAM_DATE_STORAGE_KEY = 'smart_planner_exam_date_v1';
const STREAK_FREEZE_LEFT = 2;

function toLocalDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function StudentDashboardPage() {
  const { openTimer } = useGlobalFocus();
  const [userCode, setUserCode] = useState('STUDENT');

  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [progressList, setProgressList] = useState<LocalTopicProgress[]>([]);
  const [todayMinutes, setTodayMinutes] = useState(0);
  const [yesterdayMinutes, setYesterdayMinutes] = useState(0);
  const [streakDays, setStreakDays] = useState(0);
  const [daysToExam, setDaysToExam] = useState<number>(0);
  const [examDateLabel, setExamDateLabel] = useState<string>('');

  const [progressExpanded, setProgressExpanded] = useState(false);
  const [showStreakInfo, setShowStreakInfo] = useState(false);

  const [dialogue, setDialogue] = useState<DialogueResult>({
    mood: 'happy',
    tag: 'তুলতুল',
    accent: '#34d399',
    text: 'হেই বন্ধু! চলো আজকের ছোট্ট একটা জয় দিয়ে শুরু করি।',
  });

  const loadDashboardData = useCallback(async () => {
    const now = new Date();
    const todayStr = toLocalDateStr(now);

    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    const yestStr = toLocalDateStr(yest);

    const lastVisitRaw = localStorage.getItem('tultul_last_visit');
    let calcHoursAway = 0;
    if (lastVisitRaw) {
      calcHoursAway = (now.getTime() - Number(lastVisitRaw)) / (1000 * 60 * 60);
    }
    localStorage.setItem('tultul_last_visit', String(now.getTime()));

    const savedExam =
      localStorage.getItem(EXAM_DATE_STORAGE_KEY) ||
      localStorage.getItem('exam_date');
    let dExam = 0;
    if (savedExam) {
      const diffMs = new Date(savedExam).getTime() - now.getTime();
      dExam = Math.max(0, Math.ceil(diffMs / 86400000));
      setExamDateLabel(savedExam);
    }
    setDaysToExam(dExam);

    let localSubs: LocalSubject[] = [];
    let localTopics: LocalTopic[] = [];
    let localProg: LocalTopicProgress[] = [];
    let allSessions: LocalStudySession[] = [];

    if (typeof navigator !== 'undefined' && navigator.onLine) {
      try {
        const [meRes, subRes, sessRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
          fetch('/api/focus-sessions'),
        ]);

        const meData = await meRes.json().catch(() => ({}));
        if (meData?.ok && meData.user?.userCode) {
          setUserCode(meData.user.userCode);
        }

        const subData = await subRes.json().catch(() => ({}));
        if (subData?.ok) {
          localSubs = subData.subjects || [];
          localTopics = subData.topics || [];
          localProg = subData.progress || [];

          if (localSubs.length) await offlineDb.subjects.bulkPut(localSubs);
          if (localTopics.length) await offlineDb.topics.bulkPut(localTopics);
        }

        const sessData = await sessRes.json().catch(() => ({}));
        if (sessData?.ok && Array.isArray(sessData.sessions)) {
          allSessions = sessData.sessions;
          if (allSessions.length) await offlineDb.studySessions.bulkPut(allSessions);
        }
      } catch {
        // নেটওয়ার্ক সমস্যা হলে নিচের offlineDb ফলব্যাক চলবে
      }
    }

    if (localSubs.length === 0) {
      localSubs = await offlineDb.subjects.orderBy('orderIndex').toArray();
    }
    if (localTopics.length === 0) {
      localTopics = await offlineDb.topics.toArray();
    }
    if (localProg.length === 0) {
      localProg = await offlineDb.progress.toArray();
    }
    if (allSessions.length === 0) {
      allSessions = await offlineDb.studySessions.toArray();
    }

    const cCount = localProg.filter((p) => p.isCompleted).length;
    const tSecs = allSessions
      .filter((s) => s.date === todayStr)
      .reduce((sum, s) => sum + (s.durationSeconds || 0), 0);
    const ySecs = allSessions
      .filter((s) => s.date === yestStr)
      .reduce((sum, s) => sum + (s.durationSeconds || 0), 0);

    const tMin = Math.round(tSecs / 60);
    const yMin = Math.round(ySecs / 60);

    const activeDates = new Set(
      allSessions
        .filter((s) => (s.durationSeconds || 0) >= 30)
        .map((s) => s.date)
    );

    let streak = 0;
    const cursor = new Date(now);
    if (!activeDates.has(toLocalDateStr(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (activeDates.has(toLocalDateStr(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    setSubjects(localSubs);
    setTopics(localTopics);
    setProgressList(localProg);
    setTodayMinutes(tMin);
    setYesterdayMinutes(yMin);
    setStreakDays(streak);

    const dayOfMonth = now.getDate();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const autoDlg = generateTultulDialogue({
      hour: now.getHours(),
      hoursAway: calcHoursAway,
      todayMinutes: tMin,
      yesterdayMinutes: yMin,
      completedCount: cCount,
      totalTopics: localTopics.length,
      daysToExam: dExam,
      isStartOfMonth: dayOfMonth === 1,
      isEndOfMonth: daysInMonth - dayOfMonth <= 2,
    });

    if (yMin > 0 && tMin < yMin) {
      autoDlg.text = `গতকাল এই সময়ের মধ্যে তুমি ${yMin} মিনিট পড়েছিলে—আজ এখন পর্যন্ত ${tMin} মিনিট হয়েছে। চলো, গতকালের রেকর্ডটা আজ ছাড়িয়ে যাই!`;
      autoDlg.tag = 'গতকালের তুলনা';
    }

    setDialogue(autoDlg);
  }, []);

  useEffect(() => {
    void loadDashboardData();
    const onSaved = () => void loadDashboardData();
    window.addEventListener('focus-session-saved', onSaved);
    return () => window.removeEventListener('focus-session-saved', onSaved);
  }, [loadDashboardData]);

  const completedCount = useMemo(
    () => progressList.filter((p) => p.isCompleted).length,
    [progressList]
  );

  const totalTopics = topics.length;
  const progressPct = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const points = completedCount * 40 + todayMinutes * 2 + yesterdayMinutes;
  const currentLevel = getPointLevel(points);
  const levelSpan = Math.max(1, currentLevel.nextPoints - currentLevel.minPoints);
  const levelPct = Math.min(
    100,
    Math.round(((points - currentLevel.minPoints) / levelSpan) * 100)
  );
  const pointsToNext = Math.max(0, currentLevel.nextPoints - points);

  const subjectProgressRows = useMemo(() => {
    const doneSet = new Set(
      progressList.filter((p) => p.isCompleted).map((p) => String(p.topicId))
    );
    return subjects.map((sub) => {
      const sid = String(sub._id);
      const subTopics = topics.filter((t) => String(t.subjectId) === sid);
      const done = subTopics.filter((t) => doneSet.has(String(t._id))).length;
      const pct = subTopics.length > 0 ? Math.round((done / subTopics.length) * 100) : 0;
      return {
        subject: sub,
        done,
        total: subTopics.length,
        pct,
        palette: getSubjectPaletteById(sid),
      };
    });
  }, [subjects, topics, progressList]);

  function startQuickTen() {
    openTimer({
      defaultMinutes: 10,
      autoStart: true,
      topicTitle: '১০ মিনিটের কুইক স্টার্ট',
    });
  }

  function openCustomFocus() {
    openTimer({
      defaultMinutes: 25,
      autoStart: false,
      topicTitle: 'কাস্টম ফোকাস সেশন',
    });
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8 lg:p-10">
        {/* Top Level & Streak Card */}
        <section
          className="animate-card-in mb-6 overflow-hidden rounded-3xl border p-5 shadow-2xl sm:p-6"
          style={{
            borderColor: currentLevel.color,
            background: `linear-gradient(135deg, ${currentLevel.color}30, rgba(11, 16, 29, 0.92) 70%)`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 text-4xl shadow-lg sm:h-20 sm:w-20 sm:text-5xl"
                style={{
                  borderColor: currentLevel.color,
                  backgroundColor: `${currentLevel.color}25`,
                }}
              >
                {currentLevel.badgeEmoji}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-slate-950"
                    style={{ backgroundColor: currentLevel.color }}
                  >
                    লেভেল {currentLevel.level} / ১০
                  </span>
                  <span className="text-xs font-semibold text-white/80">
                    {points} পয়েন্ট
                  </span>
                </div>
                <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  {currentLevel.name}
                </h1>
                <p className="text-xs text-white/75">{currentLevel.desc}</p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-2xl border border-amber-400/50 bg-amber-500/20 px-3.5 py-2 text-sm font-bold text-amber-200">
                  <Flame size={18} className="text-amber-400" />
                  <span>{streakDays} দিনের স্ট্রিক</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowStreakInfo(true)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
                  title="স্ট্রিক ও রিজার্ভ কী?"
                >
                  <Info size={16} />
                </button>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-medium text-cyan-200">
                <Shield size={12} /> রিজার্ভ (ফ্রিজ) বাকি: {STREAK_FREEZE_LEFT} দিন
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-[11px] text-white/80">
              <span>পরবর্তী লেভেল পর্যন্ত অগ্রগতি</span>
              <span>
                {levelPct}% ({pointsToNext} পয়েন্ট বাকি)
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${levelPct}%`, backgroundColor: currentLevel.color }}
              />
            </div>
          </div>
        </section>

        {/* Streak Info Modal */}
        {showStreakInfo && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setShowStreakInfo(false)}
          >
            <div
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-bold text-amber-300">
                  <Flame size={18} /> স্ট্রিক ও রিজার্ভ কী?
                </h3>
                <button
                  type="button"
                  onClick={() => setShowStreakInfo(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-white/85">
                প্রতিদিন অন্তত ১ মিনিট ফোকাস সেশনে পড়লে তোমার <strong>স্ট্রিক</strong> ১ দিন করে বাড়বে। টানা পড়াশোনা ধরে রাখার জন্য এটি তোমার ধারাবাহিকতার স্কোর।
              </p>
              <p className="text-sm leading-relaxed text-cyan-200">
                <strong>স্ট্রিক রিজার্ভ (২ দিন):</strong> কোনো কারণে ১ বা ২ দিন একদমই পড়তে না পারলে এই রিজার্ভ তোমার স্ট্রিক ভেঙে যাওয়া থেকে বাঁচাবে!
              </p>
            </div>
          </div>
        )}

        {/* Hero: Tultul */}
        <section className="animate-card-in mb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <TultulMascot mood={dialogue.mood} size={90} />

          <div className="hero-text-scrim flex-1 p-4 sm:p-5">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-emerald-300">তুলতুল</span>
              <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                {dialogue.tag}
              </span>
            </div>

            <p className="max-w-2xl text-base leading-relaxed font-medium text-white drop-shadow sm:text-xl">
              “{dialogue.text}”
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                onClick={startQuickTen}
                className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#071014] shadow-lg transition hover:opacity-90"
              >
                <Play size={15} fill="currentColor" /> এক ক্লিকে পড়াশোনা শুরু করো
              </button>

              <button
                onClick={openCustomFocus}
                className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                কাস্টম টাইমার
              </button>

              <Link
                href="/mind"
                className="flex items-center gap-1 rounded-xl border border-pink-400/25 bg-pink-500/15 px-3 py-2 text-xs font-semibold text-pink-200 transition hover:bg-pink-500/25"
              >
                <HeartHandshake size={13} /> সমাধান দরকার?
              </Link>
            </div>
          </div>
        </section>

        {/* Quick KPI Row */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/planner"
            className="app-card animate-card-in flex items-center justify-between p-5 transition hover:border-rose-400/40"
          >
            <div>
              <span className="text-xs text-[var(--muted)]">পরীক্ষার বাকি</span>
              <div className="mt-1 text-2xl font-bold text-[var(--text)]">
                {examDateLabel ? `${daysToExam} দিন` : 'তারিখ সেট করো'}
              </div>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                {examDateLabel ? `তারিখ: ${examDateLabel}` : 'প্ল্যানারে গিয়ে পরীক্ষার তারিখ দাও'}
              </p>
            </div>
            <CalendarClock size={26} className="text-[var(--danger)]" />
          </Link>

          <div className="app-card animate-card-in p-5">
            <span className="text-xs text-[var(--muted)]">আজ বনাম গতকালের পড়া</span>
            <div className="mt-1 text-2xl font-bold text-[var(--text)]">
              {todayMinutes} মিনিট
            </div>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              গতকাল পড়েছিলে: <strong className="text-[var(--accent)]">{yesterdayMinutes} মিনিট</strong>
            </p>
          </div>
        </div>

        {/* Collapsible Overall & Subject Progress */}
        <section className="app-card overflow-hidden">
          <button
            type="button"
            onClick={() => setProgressExpanded((p) => !p)}
            className="w-full p-5 text-left transition hover:bg-white/5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} className="text-cyan-300" />
                <div>
                  <h2 className="text-sm font-bold text-white sm:text-base">
                    সামগ্রিক অগ্রগতি ({subjects.length}টি বিষয়)
                  </h2>
                  <p className="text-[11px] text-[var(--muted)]">
                    মোট সম্পন্ন: {completedCount}/{totalTopics} টপিক •{' '}
                    {progressExpanded ? 'বন্ধ করতে ক্লিক করো' : 'বিষয়ভিত্তিক দেখতে ক্লিক করো'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-[var(--primary)]">
                  {progressPct}%
                </span>
                {progressExpanded ? (
                  <ChevronDown size={18} className="text-white/70" />
                ) : (
                  <ChevronRight size={18} className="text-white/70" />
                )}
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[var(--primary)] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </button>

          {progressExpanded && (
            <div className="grid grid-cols-1 gap-3 border-t border-white/10 bg-slate-950/35 p-4 md:grid-cols-2">
              {subjectProgressRows.length === 0 ? (
                <p className="text-xs text-[var(--muted)]">এখনো কোনো সাবজেক্ট যুক্ত করা হয়নি।</p>
              ) : (
                subjectProgressRows.map(({ subject, done, total, pct, palette }) => (
                  <div
                    key={String(subject._id)}
                    className="rounded-xl border p-3.5"
                    style={{
                      borderColor: palette.border,
                      background: `linear-gradient(135deg, ${palette.bgStrong}, ${palette.bg})`,
                    }}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold" style={{ color: palette.accent }}>
                        {subject.title}
                      </span>
                      <span className="font-semibold text-white">
                        {done}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: palette.bar }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/history/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Clock, Calendar } from 'lucide-react';
import { offlineDb, type LocalStudySession, type LocalTopic } from '@/lib/offlineDb';

export default function StudyHistoryPage() {
  const [sessions, setSessions] = useState<LocalStudySession[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [localSessions, localTopics] = await Promise.all([
        offlineDb.studySessions.orderBy('date').reverse().toArray(),
        offlineDb.topics.toArray(),
      ]);
      setSessions(localSessions);
      setTopics(localTopics);
      setLoading(false);

      if (navigator.onLine) {
        try {
          const res = await fetch('/api/focus-sessions');
          const data = (await res.json()) as {
            ok?: boolean;
            sessions?: LocalStudySession[];
          };
          if (data.ok && data.sessions) {
            await offlineDb.studySessions.bulkPut(data.sessions);
            setSessions(data.sessions);
          }
        } catch {
          // Offline fallback handled silently
        }
      }
    }
    void load();
  }, []);

  const getTopicTitle = (topicId?: string) => {
    if (!topicId) return 'সাধারণ ফোকাস সেশন';
    return topics.find((t) => t._id === topicId)?.title || 'নির্ধারিত টপিক';
  };

  const totalMinutes = Math.round(
    sessions.reduce((sum, s) => sum + (s.durationSeconds || 0), 0) / 60
  );

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">আজীবনের স্টাডি হিস্ট্রি</h1>
            <p className="text-sm text-[var(--muted)]">
              কোন তারিখে, কোন টপিক ও কতক্ষণ পড়েছেন—তার স্থায়ী লগ
            </p>
          </div>
          <div className="app-card px-4 py-2 text-right">
            <span className="text-[11px] text-[var(--muted)]">মোট ফোকাস সময়</span>
            <div className="text-lg font-bold text-[var(--primary)]">{totalMinutes} মিনিট</div>
          </div>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : sessions.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            এখনো কোনো ফোকাস সেশন রেকর্ড হয়নি। একটি ফোকাস সেশন শেষ করলে এখানে জমা হবে।
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((s) => {
              const mins = Math.max(1, Math.round(s.durationSeconds / 60));
              const timeStr = s.startTime
                ? new Date(s.startTime).toLocaleTimeString('bn-BD', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '';

              return (
                <div
                  key={s._id}
                  className="app-card flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text)]">
                      {getTopicTitle(s.topicId)}
                    </h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-[var(--muted)]">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {s.date}
                      </span>
                      {timeStr && <span>{timeStr}</span>}
                      <span className="rounded bg-[var(--bg)] px-1.5 py-0.5 text-[10px] uppercase">
                        {s.mode}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-bold text-[var(--primary)]">
                    <Clock size={13} /> {mins} মিনিট
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/kanban/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { useGlobalFocus } from '@/components/shared/GlobalFocusProvider';
import {
  KanbanSquare,
  Play,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Clock,
  Plus,
  X,
  Trash2,
  Download,
} from 'lucide-react';
import {
  offlineDb,
  type LocalTopic,
  type LocalSubject,
  type LocalChapter,
} from '@/lib/offlineDb';
import { getSubjectPaletteById, playVictorySound } from '@/lib/subjectColors';

type KanbanStatus = 'planned' | 'reading' | 'done';

interface KanbanTaskItem {
  _id: string;
  studentId: string;
  topicId: string;
  targetId?: string;
  status: KanbanStatus;
}

interface TargetItem {
  _id: string;
  title: string;
  durationType: 'weekly' | 'monthly' | 'custom';
  topicIds: string[];
}

const COLUMNS: {
  id: KanbanStatus;
  title: string;
  accent: string;
  bgSoft: string;
}[] = [
  { id: 'planned', title: 'আজকের লক্ষ্য', accent: '#38bdf8', bgSoft: 'rgba(56, 189, 248, 0.14)' },
  { id: 'reading', title: 'এখন পড়ছি', accent: '#f59e0b', bgSoft: 'rgba(245, 158, 11, 0.16)' },
  { id: 'done', title: 'সম্পন্ন / জয়ী', accent: '#10b981', bgSoft: 'rgba(16, 185, 129, 0.16)' },
];

export default function KanbanPage() {
  const { openTimer } = useGlobalFocus();
  const [userCode, setUserCode] = useState('STUDENT');

  const [loading, setLoading] = useState(true);
  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [chapters, setChapters] = useState<LocalChapter[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [tasks, setTasks] = useState<KanbanTaskItem[]>([]);
  const [targets, setTargets] = useState<TargetItem[]>([]);

  const [celebrateMsg, setCelebrateMsg] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [selectedSubFilter, setSelectedSubFilter] = useState<string>('all');
  const [selectedTargetId, setSelectedTargetId] = useState<string>('');

  async function loadAllData() {
    setLoading(true);
    try {
      if (navigator.onLine) {
        const [meRes, subRes, kbRes, tgtRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
          fetch('/api/kanban'),
          fetch('/api/targets'),
        ]);

        const meData = await meRes.json().catch(() => ({}));
        if (meData?.ok && meData.user?.userCode) {
          setUserCode(meData.user.userCode);
        }

        const subData = await subRes.json().catch(() => ({}));
        if (subData?.ok) {
          setSubjects(subData.subjects || []);
          setChapters(subData.chapters || []);
          setTopics(subData.topics || []);
          if (subData.subjects?.length) await offlineDb.subjects.bulkPut(subData.subjects);
          if (subData.chapters?.length) await offlineDb.chapters.bulkPut(subData.chapters);
          if (subData.topics?.length) await offlineDb.topics.bulkPut(subData.topics);
        }

        const kbData = await kbRes.json().catch(() => ({}));
        if (kbData?.ok && Array.isArray(kbData.tasks)) {
          setTasks(kbData.tasks);
        }

        const tgtData = await tgtRes.json().catch(() => ({}));
        if (tgtData?.ok && Array.isArray(tgtData.targets)) {
          setTargets(tgtData.targets);
          if (tgtData.targets.length > 0 && !selectedTargetId) {
            setSelectedTargetId(tgtData.targets[0]._id);
          }
        }
      } else {
        const [subs, chaps, tops] = await Promise.all([
          offlineDb.subjects.orderBy('orderIndex').toArray(),
          offlineDb.chapters.orderBy('orderIndex').toArray(),
          offlineDb.topics.orderBy('orderIndex').toArray(),
        ]);
        setSubjects(subs);
        setChapters(chaps);
        setTopics(tops);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function addTopicToBoard(topicId: string, targetId?: string) {
    if (tasks.some((t) => String(t.topicId) === topicId)) return;

    const res = await fetch('/api/kanban', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topicId,
        targetId,
        status: 'planned',
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.ok && data.task) {
      setTasks((prev) => [data.task, ...prev]);
    }
  }

  async function removeCard(topicId: string) {
    setTasks((prev) => prev.filter((t) => String(t.topicId) !== topicId));
    await fetch(`/api/kanban?topicId=${topicId}`, {
      method: 'DELETE',
    });
  }

  async function moveCard(topic: LocalTopic, fromStatus: KanbanStatus, target: KanbanStatus) {
    const tid = String(topic._id);

    setTasks((prev) =>
      prev.map((t) => (String(t.topicId) === tid ? { ...t, status: target } : t))
    );

    await fetch('/api/kanban', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topicId: tid,
        status: target,
        fromStatus,
      }),
    });

    await offlineDb.progress.put({
      _id: `prog-${tid}`,
      studentId: userCode,
      topicId: tid,
      chapterId: String(topic.chapterId),
      subjectId: String(topic.subjectId),
      isCompleted: target === 'done',
      totalTimeSpentSec: 0,
      personalNote: '',
      updatedAt: new Date().toISOString(),
    });

    if (target === 'done') {
      playVictorySound();
      setCelebrateMsg(`সাবাশ! “${topic.title}” সম্পন্ন হয়েছে! (+৪০ পয়েন্ট)`);
      setTimeout(() => setCelebrateMsg(''), 3500);
    }
  }

  const topicMap = useMemo(() => {
    const m = new Map<string, LocalTopic>();
    for (const t of topics) m.set(String(t._id), t);
    return m;
  }, [topics]);

  const subjectMap = useMemo(() => {
    const m = new Map<string, LocalSubject>();
    for (const s of subjects) m.set(String(s._id), s);
    return m;
  }, [subjects]);

  const onBoardSet = useMemo(
    () => new Set(tasks.map((t) => String(t.topicId))),
    [tasks]
  );

  const totalCards = tasks.length;
  const doneCards = tasks.filter((t) => t.status === 'done').length;
  const todayPct = totalCards > 0 ? Math.round((doneCards / totalCards) * 100) : 0;

  const remainingHours = useMemo(() => {
    return tasks
      .filter((t) => t.status !== 'done')
      .reduce((sum, t) => sum + (topicMap.get(String(t.topicId))?.estimatedHours || 0), 0);
  }, [tasks, topicMap]);

  const availableTopics = useMemo(() => {
    return topics.filter((t) => {
      const tid = String(t._id);
      if (onBoardSet.has(tid)) return false;
      if (selectedSubFilter !== 'all' && String(t.subjectId) !== selectedSubFilter) return false;
      return true;
    });
  }, [topics, onBoardSet, selectedSubFilter]);

  const activeTargetForImport = targets.find((t) => t._id === selectedTargetId) || targets[0] || null;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-5 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
              <KanbanSquare size={24} className="text-emerald-400" /> কানবান বোর্ড
            </h1>
            <p className="mt-0.5 text-sm text-white/85">
              সম্পন্ন: <strong>{todayPct}%</strong> ({doneCards}/{totalCards}) • বাকি:{' '}
              <strong>{remainingHours.toFixed(1)} ঘণ্টা</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowImportModal(true)}
              className="flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-3.5 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/30"
            >
              <Download size={14} /> প্ল্যান থেকে নাও
            </button>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-emerald-300"
            >
              <Plus size={15} /> টপিক যোগ করো
            </button>
          </div>
        </header>

        <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-500"
            style={{ width: `${todayPct}%` }}
          />
        </div>

        {celebrateMsg && (
          <div className="animate-card-in mb-4 flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-2.5 text-sm font-bold text-emerald-200">
            <Sparkles size={16} className="text-amber-300" />
            <span>{celebrateMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            লোড হচ্ছে...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {COLUMNS.map((col) => {
              const colCards = tasks.filter((t) => t.status === col.id);

              return (
                <section
                  key={col.id}
                  className="app-card flex min-h-[360px] flex-col p-3.5"
                  style={{ borderTop: `3px solid ${col.accent}` }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-sm font-bold text-white">{col.title}</h2>
                    <span
                      className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                      style={{ background: col.bgSoft, color: col.accent }}
                    >
                      {colCards.length}
                    </span>
                  </div>

                  {colCards.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-5 text-center text-xs text-[var(--muted)]">
                      <p>এখানে কোনো কার্ড নেই</p>
                      {col.id === 'planned' && (
                        <button
                          type="button"
                          onClick={() => setShowAddModal(true)}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-300"
                        >
                          <Plus size={13} /> টপিক যোগ করো
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {colCards.map((item) => {
                        const tid = String(item.topicId);
                        const topic = topicMap.get(tid);
                        if (!topic) return null;
                        const sid = String(topic.subjectId);
                        const palette = getSubjectPaletteById(sid);
                        const subTitle = subjectMap.get(sid)?.title || 'বিষয়';

                        return (
                          <article
                            key={tid}
                            className="rounded-xl border px-3 py-2 transition"
                            style={{
                              borderColor: palette.border,
                              backgroundColor: palette.bgStrong,
                            }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 text-[10px] font-bold">
                                  <span style={{ color: palette.accent }}>{subTitle}</span>
                                  <span className="text-white/60">•</span>
                                  <span className="inline-flex items-center gap-0.5 text-white/80">
                                    <Clock size={10} /> {topic.estimatedHours} ঘ.
                                  </span>
                                </div>
                                <h3 className="truncate text-xs font-bold text-white sm:text-sm">
                                  {topic.title}
                                </h3>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeCard(tid)}
                                className="shrink-0 rounded-md p-1 text-white/55 hover:bg-black/25 hover:text-rose-300"
                                title="বোর্ড থেকে সরাও"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>

                            <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
                              <div className="flex items-center gap-1.5">
                                {col.id !== 'planned' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      moveCard(
                                        topic,
                                        col.id,
                                        col.id === 'done' ? 'reading' : 'planned'
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg bg-slate-950/50 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-950/75"
                                  >
                                    <ArrowLeft size={11} /> পেছনে
                                  </button>
                                )}

                                {col.id !== 'done' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      moveCard(
                                        topic,
                                        col.id,
                                        col.id === 'planned' ? 'reading' : 'done'
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#071014]"
                                    style={{
                                      background: col.id === 'planned' ? '#f59e0b' : '#10b981',
                                    }}
                                  >
                                    {col.id === 'planned' ? 'শুরু করি' : 'সম্পন্ন!'}
                                    <ArrowRight size={11} />
                                  </button>
                                )}
                              </div>

                              {col.id === 'reading' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openTimer({
                                      topicId: tid,
                                      topicTitle: topic.title,
                                      subjectId: sid,
                                      defaultMinutes: 25,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg bg-amber-400/30 px-2.5 py-1 text-[11px] font-bold text-amber-100 hover:bg-amber-400/45"
                                >
                                  <Play size={11} /> ফোকাস
                                </button>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* Selective Import from Planner Target Modal */}
        {showImportModal && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            onClick={() => setShowImportModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h2 className="text-base font-bold text-white">প্ল্যান থেকে বেছে টপিক নাও</h2>
                <button
                  type="button"
                  onClick={() => setShowImportModal(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              {targets.length === 0 ? (
                <p className="p-8 text-center text-xs text-[var(--muted)]">
                  প্ল্যানারে এখনো কোনো টার্গেট তৈরি করা হয়নি।
                </p>
              ) : (
                <>
                  <div className="border-b border-white/10 p-3">
                    <select
                      value={activeTargetForImport?._id || ''}
                      onChange={(e) => setSelectedTargetId(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs font-bold text-white outline-none"
                    >
                      {targets.map((tgt) => (
                        <option key={tgt._id} value={tgt._id}>
                          {tgt.title} ({tgt.topicIds?.length || 0}টি টপিক)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex-1 space-y-2 overflow-y-auto p-3">
                    {(activeTargetForImport?.topicIds || []).map((rawId) => {
                      const tid = String(rawId);
                      const top = topicMap.get(tid);
                      if (!top) return null;
                      const sid = String(top.subjectId);
                      const palette = getSubjectPaletteById(sid);
                      const subTitle = subjectMap.get(sid)?.title || 'বিষয়';
                      const alreadyAdded = onBoardSet.has(tid);

                      return (
                        <div
                          key={tid}
                          className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2"
                          style={{
                            borderColor: palette.border,
                            backgroundColor: palette.bg,
                          }}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-bold" style={{ color: palette.accent }}>
                              {subTitle} • {top.estimatedHours} ঘ.
                            </div>
                            <div className="truncate text-xs font-semibold text-white">
                              {top.title}
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() => addTopicToBoard(tid, activeTargetForImport?._id)}
                            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                              alreadyAdded
                                ? 'bg-white/10 text-emerald-300 opacity-75'
                                : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                            }`}
                          >
                            <CheckCircle2 size={13} />
                            {alreadyAdded ? 'বোর্ডে আছে' : '+ যোগ করো'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Add Single Topic Modal */}
        {showAddModal && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            onClick={() => setShowAddModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h2 className="text-base font-bold text-white">সিলেবাস থেকে টপিক যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="border-b border-white/10 p-3">
                <select
                  value={selectedSubFilter}
                  onChange={(e) => setSelectedSubFilter(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs font-semibold text-white outline-none"
                >
                  <option value="all">সব সাবজেক্ট ({topics.length} টপিক)</option>
                  {subjects.map((s) => (
                    <option key={String(s._id)} value={String(s._id)}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto p-3">
                {availableTopics.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[var(--muted)]">
                    সব টপিক ইতিমধ্যেই বোর্ডে আছে অথবা সিলেবাসে কোনো টপিক নেই।
                  </p>
                ) : (
                  availableTopics.map((top) => {
                    const tid = String(top._id);
                    const sid = String(top.subjectId);
                    const palette = getSubjectPaletteById(sid);
                    const subTitle = subjectMap.get(sid)?.title || 'বিষয়';
                    const chapTitle = chapters.find(
                      (c) => String(c._id) === String(top.chapterId)
                    )?.title;
                    return (
                      <div
                        key={tid}
                        className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2"
                        style={{
                          borderColor: palette.border,
                          backgroundColor: palette.bg,
                        }}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-bold" style={{ color: palette.accent }}>
                            {subTitle} {chapTitle ? `• ${chapTitle}` : ''}
                          </div>
                          <div className="truncate text-xs font-semibold text-white">
                            {top.title}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addTopicToBoard(tid)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-300"
                        >
                          <CheckCircle2 size={13} /> যোগ করো
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/mind/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Sidebar from '@/components/shared/Sidebar';
import TultulMascot from '@/components/student/TultulMascot';
import {
  HeartHandshake,
  Brain,
  Sparkles,
  ShieldCheck,
  Send,
  BookOpen,
  Heart,
  Maximize2,
  Minimize2,
  WifiOff,
  Loader2,
  History,
  Plus,
  Trash2,
  X,
  AlertTriangle,
  Mic,
  MicOff,
  Volume2,
  Square,
} from 'lucide-react';
import { offlineDb } from '@/lib/offlineDb';

type RescueMood = 'down' | 'tension' | 'unfocused' | null;
type ChatMode = 'study' | 'flirty';
type VoiceProfile = 'tultul' | 'normal';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'tultul';
  mode: ChatMode;
  text: string;
  isError?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: number;
  mode: ChatMode;
  messages: ChatMessage[];
  deletedByUser?: boolean;
}

export const CHAT_STORAGE_KEY = 'tultul_chat_sessions_v1';
export const SUPERADMIN_CHAT_LOGS_KEY = 'tultul_superadmin_chat_logs_v1';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'init-1',
  sender: 'tultul',
  mode: 'study',
  text: 'আসসালামু আলাইকুম! বাংলিশে যেকোনো প্রশ্ন করো—আমি সরাসরি মূল উত্তর দেব। বিস্তারিত চাইলে “ব্যাখ্যা সহ লেখো” বাটনে ক্লিক করো!',
};

const PSYCHOLOGY_TIPS = [
  {
    title: '৫ মিনিটের নিয়ম (Zeigarnik Effect)',
    body: 'মন একদম না চাইলে পুরো অধ্যায় নয়—শুধু ৫ মিনিট বই খুলে বসো। মস্তিষ্ক একবার শুরু করে দিলে বাকিটা নিজেই টেনে নিয়ে যায়।',
  },
  {
    title: 'টেনশন কমায় “লেখা” (Brain Dump)',
    body: 'পরীক্ষার ভয় লাগলে মাথায় যা ঘুরছে তা একটি কাগজে লিখে ফেলো। ভয়টা কাগজে নামলেই মস্তিষ্ক হালকা হয়ে যায়।',
  },
  {
    title: '৪-৭-৮ শ্বাসপ্রশ্বাস',
    body: '৪ সেকেন্ড নাক দিয়ে শ্বাস নাও, ৭ সেকেন্ড ধরে রাখো, আর ৮ সেকেন্ড ধরে মুখ দিয়ে ধীরে ছাড়ো—১ মিনিটেই হার্টবিট শান্ত হবে।',
  },
];

function createNewSession(mode: ChatMode = 'study'): ChatSession {
  return {
    id: `chat-${Date.now()}`,
    title: 'নতুন কথোপকথন',
    updatedAt: Date.now(),
    mode,
    messages: [INITIAL_MESSAGE],
  };
}

function FormattedReply({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) =>
      line
        .replace(/^#{1,6}\s*/, '')
        .replace(/^[-*•_]+\s+/, '')
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/__/g, '')
        .trim()
    )
    .filter((line) => line.length > 0);

  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        const isHeadline =
          (line.endsWith(':') || line.endsWith('ঃ')) && line.length <= 55;
        if (isHeadline) {
          return (
            <h4
              key={i}
              className="pt-1 text-sm font-bold tracking-wide text-amber-200"
            >
              {line.slice(0, -1)}
            </h4>
          );
        }
        return (
          <p key={i} className="text-sm leading-relaxed">
            {line}
          </p>
        );
      })}
    </div>
  );
}

function syncToSuperAdminArchive(session: ChatSession) {
  try {
    const raw = localStorage.getItem(SUPERADMIN_CHAT_LOGS_KEY);
    const existing: ChatSession[] = raw ? JSON.parse(raw) : [];
    const idx = existing.findIndex((s) => s.id === session.id);
    if (idx >= 0) {
      existing[idx] = { ...existing[idx], ...session };
    } else {
      existing.unshift(session);
    }
    existing.sort((a, b) => b.updatedAt - a.updatedAt);
    localStorage.setItem(SUPERADMIN_CHAT_LOGS_KEY, JSON.stringify(existing));
  } catch {
    // ignore quota error
  }
}

export default function MindRescuePage() {
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<RescueMood>(null);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [totalTopics, setTotalTopics] = useState(0);

  // Chat State
  const [chatMode, setChatMode] = useState<ChatMode>('study');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [explainMore, setExplainMore] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Voice State (Input & Output via /api/tultul-tts)
  const [voiceProfile, setVoiceProfile] = useState<VoiceProfile>('tultul');
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  const [chatStartTime, setChatStartTime] = useState<number | null>(null);
  const [chatMinutes, setChatMinutes] = useState(0);

  // Multi-session History
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setChatStartTime(Date.now());

    try {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatSession[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setActiveSessionId(parsed[0].id);
          setMessages(parsed[0].messages);
          setChatMode(parsed[0].mode || 'study');
          return;
        }
      }
    } catch {
      // ignore
    }

    const fresh = createNewSession('study');
    setSessions([fresh]);
    setActiveSessionId(fresh.id);
    setMessages(fresh.messages);
  }, []);

  useEffect(() => {
    async function load() {
      const [topics, prog, studySessions] = await Promise.all([
        offlineDb.topics.toArray(),
        offlineDb.progress.toArray(),
        offlineDb.studySessions.toArray(),
      ]);
      setTotalTopics(topics.length);
      setCompletedCount(prog.filter((p) => p.isCompleted).length);
      const secs = studySessions.reduce((sum, s) => sum + (s.durationSeconds || 0), 0);
      setTotalMinutes(Math.round(secs / 60));
    }
    void load();
  }, []);

  useEffect(() => {
    if (!chatStartTime) return;
    const timer = setInterval(() => {
      setChatMinutes((Date.now() - chatStartTime) / 60000);
    }, 15000);
    return () => clearInterval(timer);
  }, [chatStartTime]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (deleteTargetId) setDeleteTargetId(null);
        else if (historyOpen) setHistoryOpen(false);
        else if (isFullscreen) setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, historyOpen, deleteTargetId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  // Cleanup audio & mic on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  function stopAudio() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setSpeakingMsgId(null);
  }

  function toggleVoiceInput() {
    if (typeof window === 'undefined') return;
    const SpeechRec =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRec) {
      setStatusError('তোমার ব্রাউজারে ভয়েস ইনপুট সাপোর্ট করে না (Chrome বা Edge ব্যবহার করো)।');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    setStatusError(null);
    const recognition = new SpeechRec();
    recognition.lang = 'bn-BD';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event?.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
      setStatusError('ভয়েস বোঝা যায়নি বা মাইক্রোফোনের অনুমতি দেওয়া হয়নি।');
    };
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }

  async function toggleSpeakMessage(msg: ChatMessage) {
    if (speakingMsgId === msg.id) {
      stopAudio();
      return;
    }

    stopAudio();
    setStatusError(null);
    setSpeakingMsgId(msg.id);

    try {
      const res = await fetch('/api/tultul-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: msg.text, lang: 'bn' }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setStatusError(errData?.error || 'অডিও চালু করা যায়নি।');
        setSpeakingMsgId(null);
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;

      const audio = new Audio(url);
      audio.playbackRate = voiceProfile === 'tultul' ? 1.12 : 0.98;
      audio.onended = () => stopAudio();
      audio.onerror = () => {
        setStatusError('অডিও প্লে করতে সমস্যা হয়েছে।');
        stopAudio();
      };

      audioRef.current = audio;
      await audio.play();
    } catch {
      setStatusError('ইন্টারনেট বা অডিও সার্ভারে সমস্যা হয়েছে।');
      stopAudio();
    }
  }

  function persistSessions(next: ChatSession[]) {
    setSessions(next);
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function syncActiveSession(nextMessages: ChatMessage[], titleCandidate?: string, mode = chatMode) {
    setMessages(nextMessages);
    setSessions((prev) => {
      let targetSession: ChatSession | null = null;
      const updated = prev.map((s) => {
        if (s.id !== activeSessionId) return s;
        const shouldSetTitle = s.title === 'নতুন কথোপকথন' && titleCandidate;
        targetSession = {
          ...s,
          title: shouldSetTitle ? titleCandidate.slice(0, 32) : s.title,
          mode,
          updatedAt: Date.now(),
          messages: nextMessages,
        };
        return targetSession;
      });
      updated.sort((a, b) => b.updatedAt - a.updatedAt);
      try {
        localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      if (targetSession) {
        syncToSuperAdminArchive(targetSession);
      }
      return updated;
    });
  }

  function handleNewChat() {
    stopAudio();
    const fresh = createNewSession(chatMode);
    const next = [fresh, ...sessions];
    persistSessions(next);
    setActiveSessionId(fresh.id);
    setMessages(fresh.messages);
    setChatStartTime(Date.now());
    setChatMinutes(0);
    setStatusError(null);
    setHistoryOpen(false);
  }

  function handleSelectSession(session: ChatSession) {
    stopAudio();
    setActiveSessionId(session.id);
    setMessages(session.messages);
    setChatMode(session.mode || 'study');
    setStatusError(null);
    setHistoryOpen(false);
  }

  function confirmDeleteSession() {
    if (!deleteTargetId) return;

    const target = sessions.find((s) => s.id === deleteTargetId);
    if (target) {
      syncToSuperAdminArchive({ ...target, deletedByUser: true });
    }

    const remaining = sessions.filter((s) => s.id !== deleteTargetId);
    if (remaining.length === 0) {
      const fresh = createNewSession(chatMode);
      persistSessions([fresh]);
      setActiveSessionId(fresh.id);
      setMessages(fresh.messages);
    } else {
      persistSessions(remaining);
      if (activeSessionId === deleteTargetId) {
        setActiveSessionId(remaining[0].id);
        setMessages(remaining[0].messages);
      }
    }
    setDeleteTargetId(null);
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    setStatusError(null);

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      const offlineText = 'তুমি এখন অফলাইনে আছো। ইন্টারনেট সংযোগ চালু করে আবার চেষ্টা করো!';
      setStatusError(offlineText);
      const nextMsgs: ChatMessage[] = [
        ...messages,
        { id: `u-${Date.now()}`, sender: 'user', mode: chatMode, text: trimmed },
        { id: `err-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: offlineText, isError: true },
      ];
      syncActiveSession(nextMsgs, trimmed);
      setInput('');
      return;
    }

    const displayUserText = explainMore ? `[ব্যাখ্যা সহ লেখো] ${trimmed}` : trimmed;
    const elapsedMinutes = chatStartTime ? (Date.now() - chatStartTime) / 60000 : 0;

    const withUser: ChatMessage[] = [
      ...messages,
      { id: `u-${Date.now()}`, sender: 'user', mode: chatMode, text: displayUserText },
    ];
    syncActiveSession(withUser, trimmed);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/tultul-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages,
          mode: chatMode,
          explainMore,
          chatMinutes: elapsedMinutes,
          totalMinutes,
          completedCount,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const errMsg =
          data?.error || `সার্ভার বা API-তে সমস্যা হয়েছে (কোড: ${res.status})।`;
        setStatusError(errMsg);
        syncActiveSession([
          ...withUser,
          { id: `err-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: errMsg, isError: true },
        ]);
      } else {
        syncActiveSession([
          ...withUser,
          { id: `t-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: data.reply },
        ]);
      }
    } catch {
      const netErr = 'অনলাইনে সংযোগ করা যাচ্ছে না—তোমার ইন্টারনেট বা সার্ভারে সমস্যা হয়েছে।';
      setStatusError(netErr);
      syncActiveSession([
        ...withUser,
        { id: `err-${Date.now() + 1}`, sender: 'tultul', mode: chatMode, text: netErr, isError: true },
      ]);
    } finally {
      setSending(false);
    }
  }

  const mascotMood =
    chatMode === 'flirty'
      ? 'proud'
      : selected === 'tension'
      ? 'proud'
      : selected === 'unfocused'
      ? 'thinking'
      : 'happy';

  const chatWidget = (
    <section
      className={`flex flex-col overflow-hidden border border-white/15 bg-[#0b101d]/95 transition-all ${
        isFullscreen
          ? 'fixed inset-0 z-[9999] h-screen w-screen rounded-none backdrop-blur-xl'
          : 'app-card relative mb-8'
      }`}
    >
      {/* Delete Confirmation Modal */}
      {deleteTargetId && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setDeleteTargetId(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center gap-2.5 text-rose-400">
              <AlertTriangle size={20} />
              <h3 className="text-base font-bold text-white">চ্যাটটি মুছে ফেলবে?</h3>
            </div>
            <p className="mb-5 text-xs leading-relaxed text-[var(--muted)]">
              এই কথোপকথনটি তোমার চ্যাট হিস্ট্রি থেকে মুছে যাবে। তুমি কি নিশ্চিত?
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={confirmDeleteSession}
                className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-600"
              >
                হ্যাঁ, মুছে ফেলো
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Collapsible Chat History Drawer */}
      {historyOpen && (
        <div
          className="absolute inset-0 z-30 flex bg-black/50 backdrop-blur-xs"
          onClick={() => setHistoryOpen(false)}
        >
          <aside
            className="flex h-full w-72 max-w-[82vw] flex-col border-r border-white/15 bg-[#0f172a] p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="flex items-center gap-1.5 text-sm font-bold text-white">
                <History size={16} className="text-emerald-400" /> চ্যাট হিস্ট্রি
              </span>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              className="mb-3 flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/20 px-3 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/30"
            >
              <Plus size={14} /> নতুন চ্যাট শুরু করো
            </button>

            <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs transition ${
                    s.id === activeSessionId
                      ? 'bg-white/15 font-semibold text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSession(s)}
                    className="flex-1 truncate text-left"
                  >
                    {s.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTargetId(s.id)}
                    className="opacity-60 hover:text-rose-400 hover:opacity-100"
                    title="মুছে ফেলো"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Chat Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/60 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-white/90 transition hover:bg-white/15"
            title="চ্যাট হিস্ট্রি খুলো"
          >
            <History size={14} />
            <span className="hidden sm:inline">হিস্ট্রি</span>
          </button>

          <button
            type="button"
            onClick={handleNewChat}
            className="flex items-center gap-1 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            title="নতুন চ্যাট শুরু করো"
          >
            <Plus size={14} />
            <span className="hidden sm:inline">নতুন চ্যাট</span>
          </button>

          <TultulMascot mood={mascotMood} size={40} />
          <div className="hidden sm:block">
            <h2 className="text-sm font-bold text-white">তুলতুল</h2>
            <p className="text-[11px] text-[var(--muted)]">
              {chatMode === 'flirty'
                ? chatMinutes >= 10
                  ? 'হিরো মোড • ১০ মি.+'
                  : 'হিরো / ফ্লার্ট মোড'
                : explainMore
                ? 'পড়াশোনা • বিস্তারিত'
                : 'পড়াশোনা • স্মার্ট'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setChatMode('study')}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              chatMode === 'study'
                ? 'bg-cyan-500 text-slate-950 shadow'
                : 'border border-white/15 bg-white/5 text-white/80 hover:bg-white/15'
            }`}
          >
            <BookOpen size={13} /> পড়াশোনা মোড
          </button>

          <button
            type="button"
            onClick={() => setChatMode('flirty')}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              chatMode === 'flirty'
                ? 'bg-pink-500 text-white shadow'
                : 'border border-white/15 bg-white/5 text-white/80 hover:bg-white/15'
            }`}
          >
            <Heart size={13} /> দুষ্টুমি / হিরো মোড
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            title={isFullscreen ? 'ছোট করো (Esc)' : 'ফুল স্ক্রিন করো'}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span className="hidden sm:inline">
              {isFullscreen ? 'ছোট করো' : 'ফুল স্ক্রিন'}
            </span>
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {statusError && (
        <div className="flex items-center gap-2 border-b border-rose-500/30 bg-rose-950/60 px-4 py-2 text-xs font-medium text-rose-200">
          <WifiOff size={14} className="shrink-0 text-rose-400" />
          <span>{statusError}</span>
        </div>
      )}

      {/* Messages */}
      <div
        className={`flex flex-col gap-3 overflow-y-auto p-4 sm:p-5 ${
          isFullscreen ? 'flex-1' : 'max-h-[380px]'
        }`}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow sm:max-w-[75%] ${
                msg.sender === 'user'
                  ? 'border border-emerald-400/30 bg-emerald-500/25 text-sm text-emerald-50'
                  : msg.isError
                  ? 'border border-rose-400/40 bg-rose-950/70 text-sm text-rose-100'
                  : msg.mode === 'flirty'
                  ? 'border border-pink-400/30 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 text-white'
                  : 'border border-cyan-400/30 bg-cyan-500/15 text-cyan-50'
              }`}
            >
              {msg.sender === 'tultul' && (
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span
                    className={`text-[10px] font-bold ${
                      msg.isError
                        ? 'text-rose-300'
                        : msg.mode === 'flirty'
                        ? 'text-pink-300'
                        : 'text-cyan-300'
                    }`}
                  >
                    {msg.isError
                      ? 'সিস্টেম নোটিশ'
                      : msg.mode === 'flirty'
                      ? 'তুলতুল (হিরো মোড)'
                      : 'তুলতুল (টিউটর)'}
                  </span>

                  {!msg.isError && (
                    <button
                      type="button"
                      onClick={() => toggleSpeakMessage(msg)}
                      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold transition ${
                        speakingMsgId === msg.id
                          ? 'bg-emerald-500/30 text-emerald-200'
                          : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                      }`}
                      title={speakingMsgId === msg.id ? 'বন্ধ করো' : 'ভয়েসে শুনো'}
                    >
                      {speakingMsgId === msg.id ? (
                        <>
                          <Square size={9} fill="currentColor" /> থামাও
                        </>
                      ) : (
                        <>
                          <Volume2 size={11} /> শুনুন
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {msg.sender === 'user' || msg.isError ? (
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
              ) : (
                <FormattedReply text={msg.text} />
              )}
            </div>
          </div>
        ))}

        {sending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75">
              <Loader2 size={14} className="animate-spin text-emerald-400" />
              <span>তুলতুল উত্তর লিখছে...</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Bar + Voice Profile Toggle + Mic */}
      <form
        onSubmit={sendMessage}
        className="flex flex-col gap-2 border-t border-white/10 bg-slate-950/40 p-3 sm:p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setExplainMore((prev) => !prev)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                explainMore
                  ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                  : 'border-white/15 bg-white/5 text-white/70 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Sparkles size={12} />
              {explainMore ? 'ব্যাখ্যা সহ লেখো (চালু)' : 'ব্যাখ্যা সহ লেখো'}
            </button>

            <button
              type="button"
              onClick={() =>
                setVoiceProfile((prev) => (prev === 'tultul' ? 'normal' : 'tultul'))
              }
              className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-white/85 transition hover:bg-white/15"
              title="ভয়েস পরিবর্তন করো"
            >
              <Volume2 size={12} className="text-emerald-300" />
              <span>
                ভয়েস: {voiceProfile === 'tultul' ? 'তুলতুল (কিউট)' : 'স্বাভাবিক'}
              </span>
            </button>
          </div>

          <span className="hidden text-[11px] text-[var(--muted)] sm:inline">
            {isListening ? 'শুনছি... কথা বলো' : 'মাইকে ক্লিক করেও প্রশ্ন করতে পারো'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 focus-within:border-emerald-400/60">
            {explainMore && (
              <button
                type="button"
                onClick={() => setExplainMore(false)}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/20 px-2 py-1 text-[11px] font-bold text-amber-200 transition hover:bg-amber-500/35"
                title="ক্লিক করলে ডিসিলেক্ট হয়ে যাবে"
              >
                <span>ব্যাখ্যা সহ লেখো</span>
                <X size={11} />
              </button>
            )}

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isListening
                  ? 'কথা বলো, আমি লিখছি...'
                  : chatMode === 'flirty'
                  ? 'তুলতুলকে কিছু বলো বা খুনসুটি করো...'
                  : 'যেমন: wonderful er mane ki?'
              }
              className="w-full bg-transparent py-1 text-sm text-white placeholder-white/45 outline-none"
            />
          </div>

          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`flex shrink-0 items-center justify-center rounded-xl border p-2.5 transition ${
              isListening
                ? 'animate-pulse border-rose-400 bg-rose-500/30 text-rose-200'
                : 'border-white/15 bg-white/10 text-white hover:bg-white/20'
            }`}
            title={isListening ? 'রেকর্ডিং বন্ধ করো' : 'কথা বলে লেখো'}
          >
            {isListening ? <MicOff size={17} /> : <Mic size={17} />}
          </button>

          <button
            type="submit"
            disabled={sending}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#071014] transition hover:opacity-90 disabled:opacity-50"
          >
            <Send size={15} />
            <span className="hidden sm:inline">পাঠাও</span>
          </button>
        </div>
      </form>
    </section>
  );

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode="STD-2026-01" />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
            <HeartHandshake size={24} className="text-pink-400" /> মন ভালো নেই / টেনশন?
          </h1>
          <p className="mt-0.5 text-sm text-[var(--muted)]">
            বাংলিশে বা মুখে বলে প্রশ্ন করো—উত্তর পড়তে পারো অথবা ভয়েসেও শুনতে পারো!
          </p>
        </header>

        {/* Mood Picker Buttons */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            onClick={() => setSelected('down')}
            className={`app-card flex flex-col items-start gap-1.5 p-4 text-left transition ${
              selected === 'down' ? 'border-pink-400 bg-pink-500/20' : ''
            }`}
          >
            <span className="text-base font-bold text-white">ভালো লাগছে না</span>
            <span className="text-xs text-[var(--muted)]">মন ভারী বা ক্লান্ত লাগছে</span>
          </button>

          <button
            onClick={() => setSelected('tension')}
            className={`app-card flex flex-col items-start gap-1.5 p-4 text-left transition ${
              selected === 'tension' ? 'border-emerald-400 bg-emerald-500/20' : ''
            }`}
          >
            <span className="text-base font-bold text-white">পরীক্ষার টেনশন হচ্ছে</span>
            <span className="text-xs text-[var(--muted)]">মনে হচ্ছে কিছুই শেষ হয়নি</span>
          </button>

          <button
            onClick={() => setSelected('unfocused')}
            className={`app-card flex flex-col items-start gap-1.5 p-4 text-left transition ${
              selected === 'unfocused' ? 'border-cyan-400 bg-cyan-500/20' : ''
            }`}
          >
            <span className="text-base font-bold text-white">মনোযোগ বসছে না</span>
            <span className="text-xs text-[var(--muted)]">বারবার অন্যদিকে মন চলে যাচ্ছে</span>
          </button>
        </div>

        {/* Data-Backed Response */}
        {selected && (
          <div className="app-card animate-card-in mb-6 flex flex-col items-start gap-4 border-emerald-400/30 bg-emerald-950/35 p-5 sm:flex-row sm:items-center">
            <TultulMascot mood={mascotMood} size={82} />
            <div>
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <ShieldCheck size={14} /> তুলতুলের ডেটা-ভিত্তিক সান্ত্বনা
              </div>
              {selected === 'tension' && (
                <p className="text-sm leading-relaxed text-white sm:text-base">
                  থামো, একটু শ্বাস নাও! তোমার নিজের ডেটাই বলছে—তুমি ইতিমধ্যেই মোট{' '}
                  <strong className="text-emerald-300">{totalMinutes} মিনিট</strong> পড়েছো এবং{' '}
                  <strong className="text-amber-300">
                    {completedCount}/{totalTopics}টি টপিক
                  </strong>{' '}
                  সম্পন্ন করেছো। তুমি শূন্যে নেই!
                </p>
              )}
              {selected === 'down' && (
                <p className="text-sm leading-relaxed text-white sm:text-base">
                  মন খারাপ থাকলে জোর করে বড় পড়া পড়তে হবে না। আজ শুধু{' '}
                  <strong className="text-pink-300">১০ মিনিট</strong> হালকা রিভিশন দাও বা নিচে
                  তুলতুলের সাথে দুষ্টুমি মোডে একটু গল্প করো!
                </p>
              )}
              {selected === 'unfocused' && (
                <p className="text-sm leading-relaxed text-white sm:text-base">
                  মনোযোগ উড়ে যাওয়া খুব সাধারণ ব্যাপার। ফোনটা ১০ মিনিটের জন্য দূরে রেখে{' '}
                  <strong>কানবান বোর্ডের ‘এখন পড়ছি’</strong> থেকে শুধু ১টা ছোট টপিক ধরে ফোকাস
                  টাইমার চালিয়ে দাও!
                </p>
              )}
            </div>
          </div>
        )}

        {isFullscreen && mounted ? createPortal(chatWidget, document.body) : chatWidget}

        {/* Psychology Cards */}
        {!isFullscreen && (
          <>
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-white">
              <Brain size={18} className="text-cyan-300" /> কেন এমন হয় ও সহজ সমাধান
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {PSYCHOLOGY_TIPS.map((tip) => (
                <div key={tip.title} className="app-card p-5">
                  <div className="mb-2 flex items-center gap-1.5 text-sm font-bold text-white">
                    <Sparkles size={14} className="text-amber-300" />
                    <span>{tip.title}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{tip.body}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/mistakes/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { AlertTriangle, Clock } from 'lucide-react';
import { offlineDb, type LocalTopic } from '@/lib/offlineDb';
import FocusTimerOverlay from '@/components/shared/FocusTimerOverlay';

interface ExamMarkItem {
  _id: string;
  topicId: string;
  fullMarks: number;
  obtainedMarks: number;
  feedback: string;
}

export default function MistakesPage() {
  const [weakItems, setWeakItems] = useState<ExamMarkItem[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [focusTopic, setFocusTopic] = useState<LocalTopic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const localTopics = await offlineDb.topics.toArray();
      setTopics(localTopics);

      if (navigator.onLine) {
        try {
          const res = await fetch('/api/exams');
          const data = (await res.json()) as { ok?: boolean; marks?: ExamMarkItem[] };
          if (data.ok && data.marks) {
            const weak = data.marks.filter(
              (m) => (m.obtainedMarks / (m.fullMarks || 10)) * 100 < 60
            );
            setWeakItems(weak);
          }
        } catch {
          // Offline fallback
        }
      }
      setLoading(false);
    }
    void load();
  }, []);

  const getTopic = (topicId: string) => topics.find((t) => t._id === topicId);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <AlertTriangle size={22} style={{ color: 'var(--danger)' }} />
            ভুল প্রশ্নের বক্স (Red Zone)
          </h1>
          <p className="text-sm text-[var(--muted)]">
            যেসব টপিকে ৬০%-এর কম নম্বর এসেছে, সেগুলো এখানে অটোমেটিক জমা থাকে—দ্রুত রিভিশন দিন
          </p>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : weakItems.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--primary)]">
            অসাধারণ! এই মুহূর্তে ভুল প্রশ্নের বক্সে কোনো দুর্বল টপিক নেই।
          </div>
        ) : (
          <div className="space-y-3">
            {weakItems.map((m) => {
              const topic = getTopic(m.topicId);
              const pct = Math.round((m.obtainedMarks / (m.fullMarks || 10)) * 100);
              return (
                <div
                  key={m._id}
                  className="app-card flex flex-wrap items-center justify-between gap-4 p-4"
                  style={{ borderLeft: '4px solid var(--danger)' }}
                >
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text)]">
                      {topic?.title || 'দুর্বল টপিক'}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--danger)]">
                      প্রাপ্ত নম্বর: {m.obtainedMarks}/{m.fullMarks} ({pct}%)
                    </p>
                    {m.feedback && (
                      <p className="mt-1 text-xs text-[var(--muted)]">{m.feedback}</p>
                    )}
                  </div>
                  {topic && (
                    <button
                      onClick={() => setFocusTopic(topic)}
                      className="flex items-center gap-1.5 rounded-xl bg-[var(--danger-soft)] px-3 py-1.5 text-xs font-bold text-[var(--danger)]"
                    >
                      <Clock size={14} /> এখনই রিভিশন দিন
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      <FocusTimerOverlay
        open={Boolean(focusTopic)}
        onClose={() => setFocusTopic(null)}
        topicId={focusTopic?._id}
        topicTitle={focusTopic?.title}
        subjectId={focusTopic?.subjectId}
      />
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/notes/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { FileText, Save } from 'lucide-react';
import { offlineDb, type LocalTopic } from '@/lib/offlineDb';

const STUDENT_ID = 'STD-2026-01';

export default function NotesPage() {
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [note, setNote] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    async function load() {
      const localTopics = await offlineDb.topics.orderBy('orderIndex').toArray();
      setTopics(localTopics);
      if (localTopics[0]) {
        setSelectedId(localTopics[0]._id);
        const prog = await offlineDb.progress.get(`${STUDENT_ID}-${localTopics[0]._id}`);
        setNote(prog?.personalNote || '');
      }
    }
    void load();
  }, []);

  async function selectTopic(id: string) {
    setSelectedId(id);
    setSavedMsg('');
    const prog = await offlineDb.progress.get(`${STUDENT_ID}-${id}`);
    setNote(prog?.personalNote || '');
  }

  async function saveNote() {
    if (!selectedId) return;
    const topic = topics.find((t) => t._id === selectedId);
    if (!topic) return;

    const existing = await offlineDb.progress.get(`${STUDENT_ID}-${selectedId}`);
    await offlineDb.progress.put({
      _id: `${STUDENT_ID}-${selectedId}`,
      studentId: STUDENT_ID,
      topicId: selectedId,
      chapterId: topic.chapterId,
      subjectId: topic.subjectId,
      isCompleted: existing?.isCompleted ?? false,
      totalTimeSpentSec: existing?.totalTimeSpentSec ?? 0,
      personalNote: note,
      updatedAt: new Date().toISOString(),
    });

    setSavedMsg('নোট লোকালি সংরক্ষিত হয়েছে!');
    setTimeout(() => setSavedMsg(''), 2500);
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <FileText size={22} className="text-[var(--primary)]" /> আমার নোটস
          </h1>
          <p className="text-sm text-[var(--muted)]">
            যেকোনো টপিকের গুরুত্বপূর্ণ পয়েন্ট, সূত্র বা সারাংশ লিখে রাখুন (অফলাইনেও সেভ থাকে)
          </p>
        </header>

        <div className="app-card space-y-4 p-5">
          <label className="block text-xs text-[var(--muted)]">
            টপিক নির্বাচন করুন
            <select
              value={selectedId}
              onChange={(e) => void selectTopic(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
            >
              {topics.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>

          <textarea
            rows={10}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="এখানে আপনার নোট লিখুন..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
          />

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[var(--primary)]">{savedMsg}</span>
            <button
              onClick={() => void saveNote()}
              className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#0b1014]"
            >
              <Save size={15} /> নোট সেভ করুন
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/planner/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Sidebar from '@/components/shared/Sidebar';
import {
  CalendarDays,
  Target,
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  Clock,
  Flame,
  BookOpen,
  X,
  Send,
  Loader2,
  KanbanSquare,
} from 'lucide-react';
import {
  offlineDb,
  type LocalSubject,
  type LocalChapter,
  type LocalTopic,
  type LocalTopicProgress,
} from '@/lib/offlineDb';
import { getSubjectPaletteById } from '@/lib/subjectColors';

type PlanDuration = 'weekly' | 'monthly' | 'custom';

interface TargetItem {
  _id: string;
  studentId: string;
  title: string;
  durationType: PlanDuration;
  startDate: string;
  endDate: string;
  topicIds: string[];
}

const EXAM_DATE_STORAGE_KEY = 'smart_planner_exam_date_v1';

const DURATION_LABEL: Record<PlanDuration, { label: string; badge: string }> = {
  weekly: {
    label: 'সাপ্তাহিক',
    badge: 'border-cyan-400/40 bg-cyan-500/20 text-cyan-200',
  },
  monthly: {
    label: 'মাসিক',
    badge: 'border-purple-400/40 bg-purple-500/20 text-purple-200',
  },
  custom: {
    label: 'কাস্টম',
    badge: 'border-amber-400/40 bg-amber-500/20 text-amber-200',
  },
};

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function getMonthRange(ym: string): { start: string; end: string } {
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m) return { start: '', end: '' };
  const start = `${y}-${String(m).padStart(2, '0')}-01`;
  const lastDay = new Date(y, m, 0).getDate();
  const end = `${y}-${String(m).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
  return { start, end };
}

export default function SmartPlannerPage() {
  const [mounted, setMounted] = useState(false);
  const [userCode, setUserCode] = useState('STUDENT');
  const [loading, setLoading] = useState(true);
  const [examDate, setExamDate] = useState<string>('');
  const [daysLeft, setDaysLeft] = useState<number>(0);

  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [chapters, setChapters] = useState<LocalChapter[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [completedIds, setCompletedIds] = useState(() => new Set<string>());

  const [targets, setTargets] = useState<TargetItem[]>([]);
  const [toastMsg, setToastMsg] = useState('');
  const [sendingKanbanId, setSendingKanbanId] = useState<string | null>(null);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDuration, setNewDuration] = useState<PlanDuration>('weekly');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);

  async function loadAllData() {
    setLoading(true);
    try {
      if (navigator.onLine) {
        const [meRes, subRes, tgtRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
          fetch('/api/targets'),
        ]);

        const meData = await meRes.json().catch(() => ({}));
        if (meData?.ok && meData.user?.userCode) {
          setUserCode(meData.user.userCode);
        }

        const subData = await subRes.json().catch(() => ({}));
        if (subData?.ok) {
          setSubjects(subData.subjects || []);
          setChapters(subData.chapters || []);
          setTopics(subData.topics || []);
          const progs = (subData.progress || []) as LocalTopicProgress[];
          setCompletedIds(
            new Set(progs.filter((p) => p.isCompleted).map((p) => String(p.topicId)))
          );

          if (subData.subjects?.length) await offlineDb.subjects.bulkPut(subData.subjects);
          if (subData.chapters?.length) await offlineDb.chapters.bulkPut(subData.chapters);
          if (subData.topics?.length) await offlineDb.topics.bulkPut(subData.topics);
        }

        const tgtData = await tgtRes.json().catch(() => ({}));
        if (tgtData?.ok && Array.isArray(tgtData.targets)) {
          setTargets(tgtData.targets);
        }
      } else {
        const [subs, chaps, tops, progs] = await Promise.all([
          offlineDb.subjects.orderBy('orderIndex').toArray(),
          offlineDb.chapters.orderBy('orderIndex').toArray(),
          offlineDb.topics.orderBy('orderIndex').toArray(),
          offlineDb.progress.toArray(),
        ]);
        setSubjects(subs);
        setChapters(chaps);
        setTopics(tops);
        setCompletedIds(
          new Set(progs.filter((p) => p.isCompleted).map((p) => p.topicId))
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setMounted(true);

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    setSelectedMonth(now.toISOString().slice(0, 7));
    setStartDate(todayStr);
    setEndDate(addDays(todayStr, 6));

    try {
      const savedExam = localStorage.getItem(EXAM_DATE_STORAGE_KEY);
      if (savedExam) {
        setExamDate(savedExam);
      } else {
        setExamDate(addDays(todayStr, 140));
      }
    } catch {
      // ignore
    }
    void loadAllData();
  }, []);

  useEffect(() => {
    if (!mounted || !examDate) return;
    const diffMs = new Date(examDate).getTime() - Date.now();
    setDaysLeft(Math.max(0, Math.ceil(diffMs / 86400000)));
    try {
      localStorage.setItem(EXAM_DATE_STORAGE_KEY, examDate);
    } catch {
      // ignore
    }
  }, [examDate, mounted]);

  function handleDurationChange(dur: PlanDuration) {
    setNewDuration(dur);
    if (dur === 'monthly' && selectedMonth) {
      const range = getMonthRange(selectedMonth);
      setStartDate(range.start);
      setEndDate(range.end);
    } else if (dur === 'weekly' && startDate) {
      setEndDate(addDays(startDate, 6));
    }
  }

  function handleMonthChange(ym: string) {
    setSelectedMonth(ym);
    const range = getMonthRange(ym);
    setStartDate(range.start);
    setEndDate(range.end);
  }

  function handleStartDateChange(val: string) {
    setStartDate(val);
    if (newDuration === 'weekly') {
      setEndDate(addDays(val, 6));
    }
  }

  function togglePickTopic(topicId: string) {
    setSelectedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  }

  function togglePickChapter(chapTopics: LocalTopic[]) {
    const ids = chapTopics.map((t) => String(t._id));
    const allSelected = ids.length > 0 && ids.every((id) => selectedTopicIds.includes(id));
    if (allSelected) {
      setSelectedTopicIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setSelectedTopicIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  }

  async function handleCreateTarget(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim() || selectedTopicIds.length === 0 || saving) return;

    setSaving(true);
    try {
      const res = await fetch('/api/targets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle.trim(),
          durationType: newDuration,
          startDate,
          endDate,
          topicIds: selectedTopicIds,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setTargets((prev) => [data.target, ...prev]);
        setNewTitle('');
        setSelectedTopicIds([]);
        setShowCreateModal(false);
        showToast('নতুন টার্গেট সফলভাবে সেভ হয়েছে!');
      } else {
        showToast(data?.error || 'টার্গেট সেভ করা যায়নি।');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteTarget(id: string) {
    const res = await fetch(`/api/targets?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTargets((prev) => prev.filter((t) => t._id !== id));
      showToast('টার্গেট মুছে ফেলা হয়েছে।');
    }
  }

  async function handleSendToKanban(target: TargetItem) {
    if (!target.topicIds?.length) return;
    setSendingKanbanId(target._id);
    try {
      const res = await fetch('/api/kanban', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetId: target._id,
          topicIds: target.topicIds.map(String),
        }),
      });
      if (res.ok) {
        showToast(`“${target.title}”-এর ${target.topicIds.length}টি টপিক কানবান বোর্ডে পাঠানো হয়েছে!`);
      } else {
        showToast('কানবান বোর্ডে পাঠানো যায়নি।');
      }
    } finally {
      setSendingKanbanId(null);
    }
  }

  function showToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  }

  const remainingTopics = Math.max(0, topics.length - completedIds.size);
  const dailyRecommendedTopics =
    daysLeft > 0 ? Math.ceil(remainingTopics / daysLeft) : remainingTopics;

  const topicMap = useMemo(() => {
    const m = new Map<string, LocalTopic>();
    for (const t of topics) m.set(String(t._id), t);
    return m;
  }, [topics]);

  const subjectMap = useMemo(() => {
    const m = new Map<string, LocalSubject>();
    for (const s of subjects) m.set(String(s._id), s);
    return m;
  }, [subjects]);

  const createTargetModal = showCreateModal ? (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-5"
      onClick={() => setShowCreateModal(false)}
    >
      <form
        onSubmit={handleCreateTarget}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <h2 className="text-base font-bold text-white">
            নতুন সাপ্তাহিক / মাসিক / কাস্টম টার্গেট
          </h2>
          <button
            type="button"
            onClick={() => setShowCreateModal(false)}
            className="rounded-lg p-1 text-white/60 hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 border-b border-white/10 bg-slate-950/40 p-4 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-semibold text-white/80">
              টার্গেটের নাম
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="যেমন: ডিসেম্বর ICT রিভিশন"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-white/80">
              ধরন
            </label>
            <select
              value={newDuration}
              onChange={(e) => handleDurationChange(e.target.value as PlanDuration)}
              className="w-full rounded-xl border border-white/15 bg-slate-900 px-2.5 py-2 text-xs font-bold text-white outline-none"
            >
              <option value="weekly">সাপ্তাহিক (৭ দিন)</option>
              <option value="monthly">মাসিক</option>
              <option value="custom">কাস্টম</option>
            </select>
          </div>

          {newDuration === 'monthly' ? (
            <div className="sm:col-span-6">
              <label className="mb-1 block text-xs font-semibold text-white/80">
                মাস সিলেক্ট করো (শুরু ও শেষ অটোমেটিক বসবে: {startDate} → {endDate})
              </label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => handleMonthChange(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white outline-none [color-scheme:dark]"
              />
            </div>
          ) : (
            <>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-semibold text-white/80">
                  শুরুর তারিখ
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => handleStartDateChange(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-white outline-none [color-scheme:dark]"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-semibold text-white/80">
                  শেষের তারিখ
                </label>
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-white outline-none [color-scheme:dark]"
                />
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <span className="text-xs font-bold text-white">
            গ্যালারি ভিউ — স্ক্রল করে টপিক সিলেক্ট করো
          </span>
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
            নির্বাচিত: {selectedTopicIds.length}টি
          </span>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {subjects.map((sub) => {
            const sid = String(sub._id);
            const palette = getSubjectPaletteById(sid);
            const subChaps = chapters.filter((c) => String(c.subjectId) === sid);
            const subTopics = topics.filter((t) => String(t.subjectId) === sid);
            if (subTopics.length === 0) return null;

            return (
              <div
                key={sid}
                className="rounded-2xl border p-3.5"
                style={{ borderColor: palette.border, backgroundColor: palette.bg }}
              >
                <h3 className="mb-2.5 text-sm font-bold" style={{ color: palette.accent }}>
                  {sub.title} ({sub.type === 'skill' ? 'স্কিল' : 'একাডেমিক'})
                </h3>

                <div className="space-y-3">
                  {subChaps.map((chap) => {
                    const cid = String(chap._id);
                    const chapTopics = subTopics.filter((t) => String(t.chapterId) === cid);
                    if (chapTopics.length === 0) return null;
                    const allChecked = chapTopics.every((t) =>
                      selectedTopicIds.includes(String(t._id))
                    );

                    return (
                      <div key={cid} className="rounded-xl bg-slate-950/45 p-2.5">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white/90">
                            {chap.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => togglePickChapter(chapTopics)}
                            className={`rounded-md px-2.5 py-1 text-[10px] font-bold transition ${
                              allChecked
                                ? 'bg-emerald-400 text-slate-950'
                                : 'bg-white/15 text-white hover:bg-white/25'
                            }`}
                          >
                            {allChecked ? 'সব বাদ দাও' : 'পুরো চ্যাপ্টার'}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                          {chapTopics.map((top) => {
                            const tid = String(top._id);
                            const checked = selectedTopicIds.includes(tid);
                            return (
                              <button
                                key={tid}
                                type="button"
                                onClick={() => togglePickTopic(tid)}
                                className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                                  checked
                                    ? 'border-emerald-400 bg-emerald-500/25 font-bold text-emerald-100'
                                    : 'border-white/10 bg-white/5 text-white/85 hover:bg-white/10'
                                }`}
                              >
                                {checked ? (
                                  <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
                                ) : (
                                  <Circle size={14} className="shrink-0 text-white/35" />
                                )}
                                <span className="truncate">{top.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-white/10 p-4">
          <button
            type="button"
            onClick={() => setShowCreateModal(false)}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
          >
            বাতিল
          </button>
          <button
            type="submit"
            disabled={saving || selectedTopicIds.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-5 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
          >
            {saving && <Loader2 size={14} className="animate-spin" />}
            সেভ করো
          </button>
        </div>
      </form>
    </div>
  ) : null;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
                <CalendarDays size={24} className="text-emerald-300" /> প্ল্যানার ও টার্গেট
              </h1>
              <p className="mt-0.5 text-sm text-white/85">
                সাপ্তাহিক বা মাসিক টার্গেট তৈরি করো এবং প্রয়োজনমতো কানবান বোর্ডে পাঠাও।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-2">
                <span className="text-xs text-[var(--muted)]">পরীক্ষার তারিখ:</span>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="bg-transparent text-xs font-bold text-white outline-none [color-scheme:dark]"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-emerald-300"
              >
                <Plus size={15} /> নতুন টার্গেট তৈরি করো
              </button>
            </div>
          </div>
        </header>

        {toastMsg && (
          <div className="animate-card-in mb-5 flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-3 text-xs font-bold text-emerald-100">
            <span>{toastMsg}</span>
            <Link
              href="/kanban"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1 text-xs font-bold text-slate-950"
            >
              <KanbanSquare size={13} /> কানবানে যাও
            </Link>
          </div>
        )}

        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="app-card p-5">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-amber-300">
              <Flame size={15} /> পরীক্ষার কাউন্টডাউন
            </div>
            <div className="text-2xl font-bold text-white">
              {mounted ? `${daysLeft} দিন বাকি` : '...'}
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">ড্যাশবোর্ডেও একই হিসাব দেখাবে</p>
          </div>

          <div className="app-card p-5">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-cyan-300">
              <Target size={15} /> দৈনিক গড় টার্গেট
            </div>
            <div className="text-2xl font-bold text-white">
              {dailyRecommendedTopics}টি টপিক / দিন
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">
              বাকি টপিক: {remainingTopics}টি ({completedIds.size}/{topics.length} শেষ)
            </p>
          </div>

          <div className="app-card p-5">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <BookOpen size={15} /> সক্রিয় টার্গেট
            </div>
            <div className="text-2xl font-bold text-white">{targets.length}টি</div>
            <p className="mt-1 text-xs text-[var(--muted)]">সব ডিভাইস থেকে অ্যাক্সেসযোগ্য</p>
          </div>
        </section>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            লোড হচ্ছে...
          </div>
        ) : targets.length === 0 ? (
          <div className="app-card p-8 text-center">
            <p className="mb-3 text-sm text-[var(--muted)]">
              এখনো কোনো সাপ্তাহিক বা মাসিক টার্গেট তৈরি করা হয়নি।
            </p>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950"
            >
              <Plus size={14} /> প্রথম টার্গেট তৈরি করো
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {targets.map((tgt) => {
              const tgtTopics = (tgt.topicIds || [])
                .map((id) => topicMap.get(String(id)))
                .filter(Boolean) as LocalTopic[];
              const doneCount = tgtTopics.filter((t) => completedIds.has(String(t._id))).length;
              const pct =
                tgtTopics.length > 0 ? Math.round((doneCount / tgtTopics.length) * 100) : 0;
              const remainingHours = tgtTopics
                .filter((t) => !completedIds.has(String(t._id)))
                .reduce((s, t) => s + (t.estimatedHours || 0), 0);
              const startStr = tgt.startDate ? String(tgt.startDate).slice(0, 10) : '';
              const endStr = tgt.endDate ? String(tgt.endDate).slice(0, 10) : '';
              const dStyle = DURATION_LABEL[tgt.durationType] || DURATION_LABEL.custom;

              return (
                <section key={tgt._id} className="app-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold text-white sm:text-lg">
                          {tgt.title}
                        </h2>
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${dStyle.badge}`}
                        >
                          {dStyle.label}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                        <span>সময়কাল: {startStr} → {endStr}</span>
                        <span className="flex items-center gap-1 text-amber-300">
                          <Clock size={12} /> বাকি: {remainingHours.toFixed(1)} ঘণ্টা
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={sendingKanbanId === tgt._id}
                        onClick={() => handleSendToKanban(tgt)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
                      >
                        <Send size={13} />
                        {sendingKanbanId === tgt._id ? 'পাঠাচ্ছে...' : 'কানবানে পাঠাও'}
                      </button>

                      <span className="text-lg font-bold text-emerald-300">{pct}%</span>

                      <button
                        type="button"
                        onClick={() => handleDeleteTarget(tgt._id)}
                        className="rounded-lg p-1.5 text-white/45 hover:bg-rose-500/20 hover:text-rose-300"
                        title="টার্গেট মুছে ফেলো"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {tgtTopics.map((top) => {
                      const tid = String(top._id);
                      const sub = subjectMap.get(String(top.subjectId));
                      const palette = getSubjectPaletteById(String(top.subjectId));
                      const done = completedIds.has(tid);
                      return (
                        <span
                          key={tid}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs ${
                            done ? 'opacity-65 line-through' : ''
                          }`}
                          style={{
                            borderColor: palette.border,
                            backgroundColor: palette.bg,
                            color: '#f8fafc',
                          }}
                        >
                          {done ? (
                            <CheckCircle2 size={12} className="text-emerald-400" />
                          ) : (
                            <Circle size={12} style={{ color: palette.accent }} />
                          )}
                          <span className="font-semibold" style={{ color: palette.accent }}>
                            {sub?.title || 'বিষয়'}:
                          </span>
                          <span>{top.title}</span>
                        </span>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      {mounted && createTargetModal ? createPortal(createTargetModal, document.body) : null}
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/results/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Award } from 'lucide-react';
import { offlineDb, type LocalTopic } from '@/lib/offlineDb';

interface ExamMarkItem {
  _id: string;
  topicId: string;
  type: string;
  fullMarks: number;
  obtainedMarks: number;
  feedback: string;
  examDate: string;
}

export default function ResultsPage() {
  const [marks, setMarks] = useState<ExamMarkItem[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const localTopics = await offlineDb.topics.toArray();
      setTopics(localTopics);

      if (navigator.onLine) {
        try {
          const res = await fetch('/api/exams');
          const data = (await res.json()) as { ok?: boolean; marks?: ExamMarkItem[] };
          if (data.ok && data.marks) setMarks(data.marks);
        } catch {
          // Offline fallback
        }
      }
      setLoading(false);
    }
    void load();
  }, []);

  const getTopicTitle = (topicId: string) =>
    topics.find((t) => t._id === topicId)?.title || 'টপিক মূল্যায়ন';

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="text-2xl font-bold text-[var(--text)]">আমার রেজাল্ট</h1>
          <p className="text-sm text-[var(--muted)]">
            সকল এক্সাম, কুইজ ও শিক্ষকের দেওয়া মন্তব্যসমূহ
          </p>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : marks.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            এখনো কোনো রেজাল্ট প্রকাশিত হয়নি।
          </div>
        ) : (
          <div className="space-y-3">
            {marks.map((m) => {
              const pct = Math.round((m.obtainedMarks / (m.fullMarks || 10)) * 100);
              const isWeak = pct < 60;

              return (
                <div key={m._id} className="app-card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                        <Award
                          size={15}
                          style={{ color: isWeak ? 'var(--danger)' : 'var(--primary)' }}
                        />
                        {getTopicTitle(m.topicId)}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {new Date(m.examDate).toLocaleDateString('bn-BD')} • ধরন: {m.type}
                      </p>
                    </div>
                    <div className="text-right">
                      <div
                        className="text-lg font-bold"
                        style={{ color: isWeak ? 'var(--danger)' : 'var(--primary)' }}
                      >
                        {m.obtainedMarks} / {m.fullMarks}
                      </div>
                      <span className="text-[11px] text-[var(--muted)]">{pct}%</span>
                    </div>
                  </div>
                  {m.feedback && (
                    <p className="mt-3 rounded-lg bg-[var(--bg-elev)] px-3 py-2 text-xs text-[var(--text)]">
                      শিক্ষকের মন্তব্য: {m.feedback}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(student)/syllabus/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Search,
  Layers,
  GraduationCap,
  Sparkles,
  Plus,
  X,
  FolderPlus,
  FilePlus2,
  Loader2,
} from 'lucide-react';
import {
  offlineDb,
  type LocalSubject,
  type LocalChapter,
  type LocalTopic,
  type LocalTopicProgress,
} from '@/lib/offlineDb';
import { getSubjectPaletteById } from '@/lib/subjectColors';

export default function SyllabusPage() {
  const [userCode, setUserCode] = useState('STUDENT');
  const [subjects, setSubjects] = useState<LocalSubject[]>([]);
  const [chapters, setChapters] = useState<LocalChapter[]>([]);
  const [topics, setTopics] = useState<LocalTopic[]>([]);
  const [progressMap, setProgressMap] = useState(
    () => new Map() as Map<string, LocalTopicProgress>
  );

  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'all' | 'academic' | 'skill'>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubTitle, setNewSubTitle] = useState('');
  const [newSubType, setNewSubType] = useState<'academic' | 'skill'>('academic');

  const [chapterModalSubjectId, setChapterModalSubjectId] = useState<string | null>(null);
  const [newChapterTitle, setNewChapterTitle] = useState('');

  const [topicModalSubjectId, setTopicModalSubjectId] = useState<string | null>(null);
  const [newTopicChapterId, setNewTopicChapterId] = useState<string>('');
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicHours, setNewTopicHours] = useState(2);

  async function loadSyllabus() {
    setLoading(true);
    try {
      let subs: LocalSubject[] = [];
      let chaps: LocalChapter[] = [];
      let tops: LocalTopic[] = [];
      let progs: LocalTopicProgress[] = [];

      if (typeof navigator !== 'undefined' && navigator.onLine) {
        const [meRes, res] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/subjects'),
        ]);

        const meData = await meRes.json().catch(() => ({}));
        if (meData?.ok && meData.user?.userCode) {
          setUserCode(meData.user.userCode);
        }

        const data = await res.json().catch(() => ({}));
        if (data?.ok) {
          subs = data.subjects || [];
          chaps = data.chapters || [];
          tops = data.topics || [];
          progs = data.progress || [];

          if (subs.length) await offlineDb.subjects.bulkPut(subs);
          if (chaps.length) await offlineDb.chapters.bulkPut(chaps);
          if (tops.length) await offlineDb.topics.bulkPut(tops);
        }
      }

      if (subs.length === 0) subs = await offlineDb.subjects.orderBy('orderIndex').toArray();
      if (chaps.length === 0) chaps = await offlineDb.chapters.orderBy('orderIndex').toArray();
      if (tops.length === 0) tops = await offlineDb.topics.orderBy('orderIndex').toArray();
      if (progs.length === 0) progs = await offlineDb.progress.toArray();

      setSubjects(subs);
      setChapters(chaps);
      setTopics(tops);

      const pMap = new Map<string, LocalTopicProgress>();
      for (const p of progs) {
        pMap.set(String(p.topicId), p);
      }
      setProgressMap(pMap);

      if (subs.length > 0 && Object.keys(expandedSubjects).length === 0) {
        setExpandedSubjects({ [String(subs[0]._id)]: true });
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadSyllabus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleAddSubject(e: React.FormEvent) {
    e.preventDefault();
    const title = newSubTitle.trim();
    if (!title || saving) return;

    setSaving(true);
    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'subject', title, type: newSubType }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok && data.item) {
        const created: LocalSubject = {
          ...data.item,
          _id: String(data.item._id),
          updatedAt: new Date().toISOString(),
        };
        await offlineDb.subjects.put(created);
        setSubjects((prev) => [...prev, created]);
        setExpandedSubjects((prev) => ({ ...prev, [created._id]: true }));
        setNewSubTitle('');
        setShowAddSubject(false);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleAddChapter(e: React.FormEvent) {
    e.preventDefault();
    if (!chapterModalSubjectId || saving) return;
    const title = newChapterTitle.trim();
    if (!title) return;

    setSaving(true);
    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'chapter',
          title,
          subjectId: chapterModalSubjectId,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok && data.item) {
        const created: LocalChapter = {
          ...data.item,
          _id: String(data.item._id),
          subjectId: String(data.item.subjectId),
          updatedAt: new Date().toISOString(),
        };
        await offlineDb.chapters.put(created);
        setChapters((prev) => [...prev, created]);
        setExpandedSubjects((prev) => ({ ...prev, [chapterModalSubjectId]: true }));
        setExpandedChapters((prev) => ({ ...prev, [created._id]: true }));
        setNewChapterTitle('');
        setChapterModalSubjectId(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleAddTopic(e: React.FormEvent) {
    e.preventDefault();
    if (!topicModalSubjectId || saving) return;
    const title = newTopicTitle.trim();
    if (!title) return;

    setSaving(true);
    try {
      let targetChapterId = newTopicChapterId;

      if (!targetChapterId) {
        const existingDef = chapters.find(
          (c) =>
            String(c.subjectId) === topicModalSubjectId &&
            c.title === 'সাধারণ / সরাসরি টপিক'
        );
        if (existingDef) {
          targetChapterId = String(existingDef._id);
        } else {
          const chapRes = await fetch('/api/subjects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              kind: 'chapter',
              title: 'সাধারণ / সরাসরি টপিক',
              subjectId: topicModalSubjectId,
            }),
          });
          const chapData = await chapRes.json().catch(() => ({}));
          if (chapRes.ok && chapData?.ok && chapData.item) {
            const defChap: LocalChapter = {
              ...chapData.item,
              _id: String(chapData.item._id),
              subjectId: String(chapData.item.subjectId),
              updatedAt: new Date().toISOString(),
            };
            await offlineDb.chapters.put(defChap);
            setChapters((prev) => [...prev, defChap]);
            targetChapterId = defChap._id;
          }
        }
      }

      if (!targetChapterId) return;

      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'topic',
          title,
          subjectId: topicModalSubjectId,
          chapterId: targetChapterId,
          estimatedHours: Number(newTopicHours) || 1,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok && data.item) {
        const created: LocalTopic = {
          ...data.item,
          _id: String(data.item._id),
          subjectId: String(data.item.subjectId),
          chapterId: String(data.item.chapterId),
          updatedAt: new Date().toISOString(),
        };
        await offlineDb.topics.put(created);
        setTopics((prev) => [...prev, created]);
        setExpandedSubjects((prev) => ({ ...prev, [topicModalSubjectId]: true }));
        setExpandedChapters((prev) => ({ ...prev, [targetChapterId]: true }));
        setNewTopicTitle('');
        setNewTopicChapterId('');
        setTopicModalSubjectId(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleTopicComplete(topic: LocalTopic) {
    const tid = String(topic._id);
    const sid = String(topic.subjectId);
    const cid = String(topic.chapterId);

    const existing = progressMap.get(tid);
    const nextState = !(existing?.isCompleted ?? false);
    const now = new Date().toISOString();

    const updated: LocalTopicProgress = existing
      ? { ...existing, isCompleted: nextState, updatedAt: now }
      : {
          _id: `prog-${tid}`,
          studentId: userCode,
          topicId: tid,
          chapterId: cid,
          subjectId: sid,
          isCompleted: nextState,
          totalTimeSpentSec: 0,
          personalNote: '',
          updatedAt: now,
        };

    setProgressMap((prev) => {
      const copy = new Map(prev);
      copy.set(tid, updated);
      return copy;
    });
    await offlineDb.progress.put(updated);

    if (typeof navigator !== 'undefined' && navigator.onLine) {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'topic',
          topicId: tid,
          chapterId: cid,
          subjectId: sid,
          isCompleted: nextState,
        }),
      });
    }
  }

  const filteredSubjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return subjects.filter((sub) => {
      if (activeTab !== 'all' && sub.type !== activeTab) return false;
      if (!q) return true;
      const sid = String(sub._id);
      if (sub.title.toLowerCase().includes(q)) return true;
      const hasMatchingChap = chapters.some(
        (c) => String(c.subjectId) === sid && c.title.toLowerCase().includes(q)
      );
      const hasMatchingTopic = topics.some(
        (t) => String(t.subjectId) === sid && t.title.toLowerCase().includes(q)
      );
      return hasMatchingChap || hasMatchingTopic;
    });
  }, [subjects, chapters, topics, activeTab, search]);

  const totalTopics = topics.length;
  const totalCompleted = topics.filter(
    (t) => progressMap.get(String(t._id))?.isCompleted
  ).length;
  const overallPercent =
    totalTopics > 0 ? Math.round((totalCompleted / totalTopics) * 100) : 0;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="student" userCode={userCode} />

      <main className="relative z-10 flex-1 p-5 sm:p-6 md:p-8">
        <header className="hero-text-scrim mb-6 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-white drop-shadow">
                <BookOpen size={24} className="text-emerald-300" /> সিলেবাস ও স্কিল ট্রি
              </h1>
              <p className="mt-0.5 text-sm text-white/85">
                সাবজেক্ট → চ্যাপ্টার → টপিক • সম্পন্ন: {totalCompleted}/
                {totalTopics} ({overallPercent}%)
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddSubject(true)}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 shadow transition hover:bg-emerald-300"
            >
              <FolderPlus size={15} /> + নতুন সাবজেক্ট / বই
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              style={
                activeTab === 'all'
                  ? { backgroundColor: '#10b981', color: '#052e16', borderColor: '#34d399' }
                  : undefined
              }
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'all'
                  ? 'shadow-lg ring-2 ring-emerald-300/70'
                  : 'border-white/20 bg-slate-900/70 text-white hover:bg-slate-800'
              }`}
            >
              <Layers size={14} /> সবগুলো ({subjects.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('academic')}
              style={
                activeTab === 'academic'
                  ? { backgroundColor: '#06b6d4', color: '#083344', borderColor: '#67e8f9' }
                  : undefined
              }
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'academic'
                  ? 'shadow-lg ring-2 ring-cyan-300/70'
                  : 'border-white/20 bg-slate-900/70 text-white hover:bg-slate-800'
              }`}
            >
              <GraduationCap size={14} /> একাডেমিক (
              {subjects.filter((s) => s.type === 'academic').length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('skill')}
              style={
                activeTab === 'skill'
                  ? { backgroundColor: '#f59e0b', color: '#451a03', borderColor: '#fcd34d' }
                  : undefined
              }
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                activeTab === 'skill'
                  ? 'shadow-lg ring-2 ring-amber-300/70'
                  : 'border-white/20 bg-slate-900/70 text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles size={14} /> স্কিলসমূহ (
              {subjects.filter((s) => s.type === 'skill').length})
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-2">
            <Search size={16} className="text-white/60" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="সাবজেক্ট, চ্যাপ্টার বা টপিক খুঁজো..."
              className="w-full bg-transparent text-sm text-white placeholder-white/50 outline-none"
            />
          </div>
        </header>

        {showAddSubject && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setShowAddSubject(false)}
          >
            <form
              onSubmit={handleAddSubject}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-white">নতুন সাবজেক্ট / বই যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setShowAddSubject(false)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={newSubTitle}
                  onChange={(e) => setNewSubTitle(e.target.value)}
                  placeholder="যেমন: HSC ICT বা Spoken English"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewSubType('academic')}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                      newSubType === 'academic'
                        ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200'
                        : 'border-white/15 bg-white/5 text-white/70'
                    }`}
                  >
                    একাডেমিক
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewSubType('skill')}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                      newSubType === 'skill'
                        ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                        : 'border-white/15 bg-white/5 text-white/70'
                    }`}
                  >
                    স্কিলসমূহ
                  </button>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddSubject(false)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
                >
                  {saving && <Loader2 size={13} className="animate-spin" />}
                  সেভ করো
                </button>
              </div>
            </form>
          </div>
        )}

        {chapterModalSubjectId && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setChapterModalSubjectId(null)}
          >
            <form
              onSubmit={handleAddChapter}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-white">নতুন চ্যাপ্টার / অধ্যায় যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setChapterModalSubjectId(null)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <input
                type="text"
                required
                value={newChapterTitle}
                onChange={(e) => setNewChapterTitle(e.target.value)}
                placeholder="যেমন: ৩য় অধ্যায় — সংখ্যা পদ্ধতি"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
              />
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setChapterModalSubjectId(null)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
                >
                  {saving && <Loader2 size={13} className="animate-spin" />}
                  চ্যাপ্টার সেভ করো
                </button>
              </div>
            </form>
          </div>
        )}

        {topicModalSubjectId && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setTopicModalSubjectId(null)}
          >
            <form
              onSubmit={handleAddTopic}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-white">নতুন টপিক যোগ করো</h2>
                <button
                  type="button"
                  onClick={() => setTopicModalSubjectId(null)}
                  className="rounded-lg p-1 text-white/60 hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    চ্যাপ্টার (চাইলে স্কিপ করতে পারো)
                  </label>
                  <select
                    value={newTopicChapterId}
                    onChange={(e) => setNewTopicChapterId(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-sm text-white outline-none"
                  >
                    <option value="">চ্যাপ্টার ছাড়াই সরাসরি যোগ করো</option>
                    {chapters
                      .filter((c) => String(c.subjectId) === topicModalSubjectId)
                      .map((c) => (
                        <option key={String(c._id)} value={String(c._id)}>
                          {c.title}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    টপিকের নাম
                  </label>
                  <input
                    type="text"
                    required
                    value={newTopicTitle}
                    onChange={(e) => setNewTopicTitle(e.target.value)}
                    placeholder="যেমন: বাইনারি যোগ ও বিয়োগ"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    আনুমানিক সময় (ঘণ্টা)
                  </label>
                  <input
                    type="number"
                    min={0.5}
                    step={0.5}
                    value={newTopicHours}
                    onChange={(e) => setNewTopicHours(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
                  />
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTopicModalSubjectId(null)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-50"
                >
                  {saving && <Loader2 size={13} className="animate-spin" />}
                  টপিক যোগ করো
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="app-card p-6 text-center text-sm text-[var(--muted)]">
            লোড হচ্ছে...
          </div>
        ) : filteredSubjects.length === 0 ? (
          <div className="app-card p-8 text-center">
            <p className="mb-3 text-sm text-[var(--muted)]">কোনো সাবজেক্ট বা বই পাওয়া যায়নি।</p>
            <button
              type="button"
              onClick={() => setShowAddSubject(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950"
            >
              <Plus size={14} /> নতুন সাবজেক্ট যোগ করো
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSubjects.map((sub) => {
              const sid = String(sub._id);
              const palette = getSubjectPaletteById(sid);
              const subTopics = topics.filter((t) => String(t.subjectId) === sid);
              const subChapters = chapters.filter((c) => String(c.subjectId) === sid);
              const done = subTopics.filter(
                (t) => progressMap.get(String(t._id))?.isCompleted
              ).length;
              const pct =
                subTopics.length > 0 ? Math.round((done / subTopics.length) * 100) : 0;
              const isSubOpen = Boolean(expandedSubjects[sid]) || Boolean(search.trim());

              return (
                <div
                  key={sid}
                  className="app-card overflow-hidden"
                  style={{
                    borderColor: palette.border,
                    background: `linear-gradient(135deg, ${palette.bg}, rgba(11, 16, 29, 0.92))`,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSubjects((prev) => ({ ...prev, [sid]: !prev[sid] }))
                      }
                      className="flex flex-1 items-center gap-3 text-left"
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: palette.bgStrong,
                          color: palette.accent,
                          border: `1px solid ${palette.border}`,
                        }}
                      >
                        {isSubOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-bold sm:text-lg" style={{ color: palette.accent }}>
                            {sub.title}
                          </h2>
                          <span className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/80">
                            {sub.type === 'skill' ? 'স্কিল' : 'একাডেমিক'}
                          </span>
                        </div>
                        <p className="text-xs text-white/75">
                          {subChapters.length} চ্যাপ্টার • {done}/{subTopics.length} টপিক ({pct}%)
                        </p>
                      </div>
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChapterModalSubjectId(sid)}
                        className="flex items-center gap-1 rounded-xl border border-cyan-400/30 bg-cyan-500/15 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25"
                      >
                        <FolderPlus size={13} /> + চ্যাপ্টার
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTopicModalSubjectId(sid);
                          setNewTopicChapterId(subChapters[0] ? String(subChapters[0]._id) : '');
                        }}
                        className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                      >
                        <FilePlus2 size={13} /> + টপিক
                      </button>
                    </div>
                  </div>

                  {isSubOpen && (
                    <div className="space-y-3 border-t border-white/10 bg-slate-950/35 p-3 sm:p-4">
                      {subChapters.length === 0 ? (
                        <p className="py-4 text-center text-xs text-white/60">
                          এখনো কোনো চ্যাপ্টার বা টপিক নেই। উপর থেকে যোগ করো!
                        </p>
                      ) : (
                        subChapters.map((chap) => {
                          const cid = String(chap._id);
                          const chapTopics = subTopics.filter((t) => String(t.chapterId) === cid);
                          const chapDone = chapTopics.filter(
                            (t) => progressMap.get(String(t._id))?.isCompleted
                          ).length;
                          const isChapOpen =
                            Boolean(expandedChapters[cid]) || Boolean(search.trim());

                          return (
                            <div
                              key={cid}
                              className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/50"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedChapters((prev) => ({
                                    ...prev,
                                    [cid]: !prev[cid],
                                  }))
                                }
                                className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition hover:bg-white/5"
                              >
                                <span className="flex items-center gap-2 text-sm font-bold text-white/95">
                                  {isChapOpen ? (
                                    <ChevronDown size={15} className="text-white/60" />
                                  ) : (
                                    <ChevronRight size={15} className="text-white/60" />
                                  )}
                                  {chap.title}
                                </span>
                                <span className="text-[11px] font-semibold text-white/65">
                                  {chapDone}/{chapTopics.length} সম্পন্ন
                                </span>
                              </button>

                              {isChapOpen && (
                                <div className="grid grid-cols-1 gap-2 border-t border-white/5 p-2.5 md:grid-cols-2">
                                  {chapTopics.length === 0 ? (
                                    <p className="text-xs text-white/50">এই চ্যাপ্টারে কোনো টপিক নেই।</p>
                                  ) : (
                                    chapTopics.map((topic) => {
                                      const tid = String(topic._id);
                                      const isDone = Boolean(progressMap.get(tid)?.isCompleted);
                                      return (
                                        <button
                                          key={tid}
                                          type="button"
                                          onClick={() => toggleTopicComplete(topic)}
                                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition ${
                                            isDone
                                              ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-100'
                                              : 'border-white/10 bg-white/5 text-white/90 hover:bg-white/10'
                                          }`}
                                        >
                                          <span className="flex items-center gap-2">
                                            {isDone ? (
                                              <CheckCircle2
                                                size={15}
                                                className="shrink-0 text-emerald-400"
                                              />
                                            ) : (
                                              <Circle
                                                size={15}
                                                className="shrink-0 text-white/40"
                                              />
                                            )}
                                            <span className={isDone ? 'line-through opacity-85' : ''}>
                                              {topic.title}
                                            </span>
                                          </span>
                                          <span className="shrink-0 text-[10px] text-white/55">
                                            {topic.estimatedHours} ঘ.
                                          </span>
                                        </button>
                                      );
                                    })
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(teacher)/assign/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Target, CheckCircle2, Calendar } from 'lucide-react';

interface SubjectOpt {
  _id: string;
  title: string;
}

interface TopicOpt {
  _id: string;
  subjectId: string;
  title: string;
}

interface AssignmentItem {
  _id: string;
  subjectId: string;
  topicId?: string;
  instruction: string;
  dueDate: string;
  status: string;
}

export default function TeacherAssignPage() {
  const [subjects, setSubjects] = useState<SubjectOpt[]>([]);
  const [topics, setTopics] = useState<TopicOpt[]>([]);
  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);

  const [studentId, setStudentId] = useState('STD-2026-01');
  const [subjectId, setSubjectId] = useState('');
  const [topicId, setTopicId] = useState('');
  const [instruction, setInstruction] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [msg, setMsg] = useState('');

  async function loadAll() {
    const [subRes, asgRes] = await Promise.all([
      fetch('/api/subjects'),
      fetch('/api/assignments'),
    ]);
    const subData = (await subRes.json()) as {
      ok?: boolean;
      subjects?: SubjectOpt[];
      topics?: TopicOpt[];
    };
    if (subData.ok && subData.subjects) {
      setSubjects(subData.subjects);
      if (!subjectId && subData.subjects[0]) setSubjectId(subData.subjects[0]._id);
    }
    if (subData.ok && subData.topics) {
      setTopics(subData.topics);
    }

    const asgData = (await asgRes.json()) as {
      ok?: boolean;
      assignments?: AssignmentItem[];
    };
    if (asgData.ok && asgData.assignments) {
      setAssignments(asgData.assignments);
    }
  }

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    setDueDate(d.toISOString().split('T')[0]);
    void loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, subjectId, topicId, instruction, dueDate }),
    });
    if (res.ok) {
      setMsg('পড়া সফলভাবে অ্যাসাইন করা হয়েছে!');
      setInstruction('');
      await loadAll();
    }
  }

  const filteredTopics = topics.filter((t) => t.subjectId === subjectId);
  const getSubjectTitle = (id: string) => subjects.find((s) => s._id === id)?.title || 'বিষয়';

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <Target size={22} className="text-[var(--primary)]" /> পড়া দিন (Assign)
          </h1>
          <p className="text-sm text-[var(--muted)]">
            নির্দিষ্ট শিক্ষার্থীর জন্য আজকের বা আগামীকালের পড়ার নির্দেশনা পাঠান
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="app-card space-y-4 p-5">
            <label className="block text-xs text-[var(--muted)]">
              শিক্ষার্থীর ID / কোড
              <input
                type="text"
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              সাবজেক্ট
              <select
                value={subjectId}
                onChange={(e) => {
                  setSubjectId(e.target.value);
                  setTopicId('');
                }}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs text-[var(--muted)]">
              টপিক (ঐচ্ছিক)
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                <option value="">সাধারণ পড়া (নির্দিষ্ট টপিক নয়)</option>
                {filteredTopics.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs text-[var(--muted)]">
              জমা দেওয়ার শেষ তারিখ
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              পড়ার নির্দেশনা
              <textarea
                rows={3}
                required
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="যেমন: ২টি শানে নুযুল পড়ে খাতায় লিখে রাখবে..."
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            {msg && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                <CheckCircle2 size={14} /> {msg}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#0b1014]"
            >
              পড়া পাঠান
            </button>
          </form>

          <div className="app-card p-5">
            <h2 className="mb-3 text-base font-bold text-[var(--text)]">দেওয়া পড়াসমূহ</h2>
            {assignments.length === 0 ? (
              <p className="text-xs text-[var(--muted)]">এখনো কোনো পড়া অ্যাসাইন করা হয়নি।</p>
            ) : (
              <div className="space-y-3">
                {assignments.map((a) => (
                  <div
                    key={a._id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--primary)]">
                        {getSubjectTitle(a.subjectId)}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-[var(--muted)]">
                        <Calendar size={11} />
                        {new Date(a.dueDate).toLocaleDateString('bn-BD')}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text)]">{a.instruction}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(teacher)/creative-review/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { PenTool, Send } from 'lucide-react';

interface CreativePostItem {
  _id: string;
  category: string;
  title: string;
  body: string;
  teacherMarks?: number;
  teacherFeedback?: string;
}

export default function CreativeReviewPage() {
  const [posts, setPosts] = useState<CreativePostItem[]>([]);
  const [marksMap, setMarksMap] = useState<Record<string, number>>({});
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState('');

  async function loadPosts() {
    const res = await fetch('/api/creative');
    const data = (await res.json()) as { ok?: boolean; posts?: CreativePostItem[] };
    if (data.ok && data.posts) setPosts(data.posts);
  }

  useEffect(() => {
    void loadPosts();
  }, []);

  async function submitReview(postId: string) {
    const res = await fetch('/api/creative', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        postId,
        teacherMarks: marksMap[postId] ?? 8,
        teacherFeedback: feedbackMap[postId] ?? '',
      }),
    });
    if (res.ok) {
      setMsg('মূল্যায়ন সফলভাবে সংরক্ষিত হয়েছে!');
      await loadPosts();
      setTimeout(() => setMsg(''), 3000);
    }
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <PenTool size={22} className="text-[var(--accent)]" /> প্রকাশনা মূল্যায়ন
          </h1>
          <p className="text-sm text-[var(--muted)]">
            শিক্ষার্থীদের গল্প, কবিতা ও প্রবন্ধ পড়ে নম্বর ও উৎসাহমূলক মন্তব্য দিন
          </p>
        </header>

        {msg && (
          <div className="mb-4 rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2 text-xs font-semibold text-[var(--primary)]">
            {msg}
          </div>
        )}

        {posts.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            এখনো মূল্যায়নের জন্য কোনো লেখা জমা পড়েনি।
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((p) => (
              <div key={p._id} className="app-card p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">
                    {p.category}
                  </span>
                  {p.teacherMarks !== undefined && (
                    <span className="text-xs font-bold text-[var(--primary)]">
                      দেওয়া নম্বর: {p.teacherMarks}/10
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-bold text-[var(--text)]">{p.title}</h3>
                <p className="mt-1 whitespace-pre-line text-sm text-[var(--muted)]">{p.body}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
                  <input
                    type="number"
                    min={0}
                    max={10}
                    placeholder="নম্বর"
                    value={marksMap[p._id] ?? p.teacherMarks ?? 8}
                    onChange={(e) =>
                      setMarksMap((prev) => ({ ...prev, [p._id]: Number(e.target.value) }))
                    }
                    className="w-20 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                  <input
                    type="text"
                    placeholder="১–২ লাইনের মন্তব্য..."
                    value={feedbackMap[p._id] ?? p.teacherFeedback ?? ''}
                    onChange={(e) =>
                      setFeedbackMap((prev) => ({ ...prev, [p._id]: e.target.value }))
                    }
                    className="min-w-[220px] flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                  <button
                    onClick={() => submitReview(p._id)}
                    className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#0b1014]"
                  >
                    <Send size={14} /> সেভ করুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(teacher)/marking/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import Papa from 'papaparse';
import Sidebar from '@/components/shared/Sidebar';
import { Copy, Upload, CheckCircle2 } from 'lucide-react';

interface TopicOpt {
  _id: string;
  title: string;
  defaultFullMarks: number;
}

interface ParsedQuestion {
  type?: string;
  question?: string;
  optionA?: string;
  optionB?: string;
  optionC?: string;
  optionD?: string;
  correctAnswer?: string;
  marks?: string;
}

export default function TeacherMarkingPage() {
  const [topics, setTopics] = useState<TopicOpt[]>([]);
  const [studentId, setStudentId] = useState('STD-2026-01');
  const [topicId, setTopicId] = useState('');
  const [fullMarks, setFullMarks] = useState(10);
  const [obtainedMarks, setObtainedMarks] = useState(8);
  const [feedback, setFeedback] = useState('');
  const [msg, setMsg] = useState('');

  // CSV Quiz state
  const [lessonSummary, setLessonSummary] = useState('');
  const [copied, setCopied] = useState(false);
  const [csvQuestions, setCsvQuestions] = useState<ParsedQuestion[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/subjects');
      const data = (await res.json()) as { ok?: boolean; topics?: TopicOpt[] };
      if (data.ok && data.topics) {
        setTopics(data.topics);
        if (data.topics[0]) {
          setTopicId(data.topics[0]._id);
          setFullMarks(data.topics[0].defaultFullMarks || 10);
        }
      }
    }
    void load();
  }, []);

  async function saveMark(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/exams', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId,
        topicId,
        fullMarks,
        obtainedMarks,
        feedback,
        type: 'manual',
      }),
    });
    if (res.ok) {
      setMsg('নম্বর ও মন্তব্য সফলভাবে সংরক্ষিত হয়েছে!');
      setFeedback('');
    }
  }

  function copyAiPrompt() {
    const prompt = `আমি আজ শিক্ষার্থীদের এই টপিকটি পড়িয়েছি: "${lessonSummary || '[টপিকের নাম লিখুন]'}"।
এটির ওপর ভিত্তি করে একটি ইউনিফাইড CSV ফরম্যাটে কুইজ ও অ্যাসাইনমেন্ট তৈরি করে দাও। শুধু CSV কোড ব্লক দেবে, অন্য কোনো ব্যাখ্যা লিখবে না।

কলাম হেডার হবে হুবহু এইরকম:
type,question,optionA,optionB,optionC,optionD,correctAnswer,marks

নিয়ম:
- ৫টি mcq প্রশ্ন (১ নম্বর করে)
- ২টি short প্রশ্ন (২ নম্বর করে)
- ১টি long প্রশ্ন (৫ নম্বর)
- ১টি assignment প্রশ্ন (১০ নম্বর)`;

    void navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function handleCsvUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse<ParsedQuestion>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setCsvQuestions(results.data);
      },
    });
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="text-2xl font-bold text-[var(--text)]">খাতা ও মার্কিং + CSV কুইজ</h1>
          <p className="text-sm text-[var(--muted)]">
            টপিকভিত্তিক নম্বর দিন অথবা AI দিয়ে বানানো CSV কুইজ আপলোড করুন
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Manual Topic Marking */}
          <form onSubmit={saveMark} className="app-card space-y-4 p-5">
            <h2 className="text-base font-bold text-[var(--text)]">ম্যানুয়াল টপিক মার্কিং</h2>

            <label className="block text-xs text-[var(--muted)]">
              শিক্ষার্থীর ID / কোড
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <label className="block text-xs text-[var(--muted)]">
              টপিক নির্বাচন করুন
              <select
                value={topicId}
                onChange={(e) => {
                  const id = e.target.value;
                  setTopicId(id);
                  const found = topics.find((t) => t._id === id);
                  if (found) setFullMarks(found.defaultFullMarks || 10);
                }}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              >
                {topics.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-[var(--muted)]">
                পূর্ণমান (ডিফল্ট ১০)
                <input
                  type="number"
                  min={1}
                  value={fullMarks}
                  onChange={(e) => setFullMarks(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                />
              </label>
              <label className="text-xs text-[var(--muted)]">
                প্রাপ্ত নম্বর
                <input
                  type="number"
                  min={0}
                  max={fullMarks}
                  value={obtainedMarks}
                  onChange={(e) => setObtainedMarks(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                />
              </label>
            </div>

            <label className="block text-xs text-[var(--muted)]">
              শিক্ষকের মন্তব্য
              <textarea
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="ভালো হয়েছে, তবে উদাহরণগুলো আরেকটু স্পষ্ট করো..."
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            {msg && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                <CheckCircle2 size={14} /> {msg}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#0b1014]"
            >
              নম্বর সংরক্ষণ করুন
            </button>
          </form>

          {/* AI-Friendly CSV Quiz Uploader */}
          <div className="app-card space-y-4 p-5">
            <h2 className="text-base font-bold text-[var(--text)]">
              AI-ফ্রেন্ডলি CSV কুইজ আপলোডার
            </h2>
            <p className="text-xs text-[var(--muted)]">
              আজ কী পড়িয়েছেন লিখে প্রম্পট কপি করুন → ChatGPT বা Gemini থেকে পাওয়া CSV এখানে আপলোড করুন।
            </p>

            <label className="block text-xs text-[var(--muted)]">
              আজ যা পড়িয়েছেন (সংক্ষেপে)
              <input
                type="text"
                placeholder="যেমন: ICT ৩য় অধ্যায় — বাইনারি থেকে ডেসিমাল"
                value={lessonSummary}
                onChange={(e) => setLessonSummary(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
              />
            </label>

            <button
              type="button"
              onClick={copyAiPrompt}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2 text-xs font-bold text-[var(--primary)]"
            >
              <Copy size={14} />
              {copied ? 'প্রম্পট কপি হয়েছে!' : 'AI প্রম্পট কপি করুন'}
            </button>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-elev)] p-5 text-center transition hover:border-[var(--primary)]">
              <Upload size={20} className="mb-1 text-[var(--muted)]" />
              <span className="text-xs font-semibold text-[var(--text)]">CSV ফাইল আপলোড করুন</span>
              <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
            </label>

            {csvQuestions.length > 0 && (
              <div className="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <p className="text-xs font-bold text-[var(--primary)]">
                  মোট {csvQuestions.length}টি প্রশ্ন পাওয়া গেছে:
                </p>
                {csvQuestions.map((q, idx) => (
                  <div key={idx} className="border-b border-[var(--border)] pb-1.5 text-xs text-[var(--text)] last:border-b-0">
                    <span className="mr-1.5 rounded bg-[var(--card)] px-1.5 py-0.5 text-[10px] uppercase text-[var(--accent)]">
                      {q.type || 'mcq'}
                    </span>
                    {q.question}
                    <span className="ml-1 text-[var(--muted)]">({q.marks || 1} নং)</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(teacher)/overview/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { Flame, Clock, Send } from 'lucide-react';

interface TeacherReaction {
  teacherId: string;
  reaction: string;
  comment: string;
  createdAt: string;
}

interface StudentReport {
  studentId: string;
  userCode: string;
  name: string;
  dailyTargetMinutes: number;
  streakCount: number;
  date: string;
  totalMinutes: number;
  sessionCount: number;
  teacherReactions: TeacherReaction[];
}

const QUICK_REACTIONS = [
  { emoji: '🔥', label: 'দারুণ গতি' },
  { emoji: '👏', label: 'গর্বিত' },
  { emoji: '💪', label: 'আরেকটু চেষ্টা' },
  { emoji: '❤️', label: 'পাশে আছি' },
];

export default function TeacherOverviewPage() {
  const [date, setDate] = useState('');
  const [reports, setReports] = useState<StudentReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReaction, setSelectedReaction] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [statusMsg, setStatusMsg] = useState('');

  async function loadReports(targetDate: string) {
    setLoading(true);
    try {
      const res = await fetch(`/api/snapshots?date=${targetDate}`);
      const data = (await res.json()) as { ok?: boolean; reports?: StudentReport[] };
      if (data.ok && data.reports) setReports(data.reports);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  useEffect(() => {
    if (!date) return;
    void loadReports(date);
  }, [date]);

  async function sendReaction(studentId: string) {
    const reaction = selectedReaction[studentId] || '🔥';
    const comment = comments[studentId] || '';

    const res = await fetch('/api/snapshots', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, date, reaction, comment }),
    });

    if (res.ok) {
      setStatusMsg('রিয়্যাক্ট ও মন্তব্য সফলভাবে পাঠানো হয়েছে!');
      setComments((prev) => ({ ...prev, [studentId]: '' }));
      await loadReports(date);
      setTimeout(() => setStatusMsg(''), 3000);
    }
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">শিক্ষক ওভারভিউ</h1>
            <p className="text-sm text-[var(--muted)]">
              শিক্ষার্থীর দৈনিক পড়াশোনার সারাংশ দেখুন এবং উৎসাহমূলক রিয়্যাক্ট বা মন্তব্য দিন
            </p>
          </div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--text)] outline-none"
          />
        </header>

        {statusMsg && (
          <div className="mb-4 rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--primary)]">
            {statusMsg}
          </div>
        )}

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : reports.length === 0 ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">
            কোনো শিক্ষার্থীর তথ্য পাওয়া যায়নি।
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map((r) => {
              const pct = Math.min(100, Math.round((r.totalMinutes / r.dailyTargetMinutes) * 100));
              const activeEmoji = selectedReaction[r.studentId] || '🔥';

              return (
                <div key={r.studentId} className="app-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text)]">
                        {r.name}{' '}
                        <span className="text-xs font-normal text-[var(--muted)]">
                          ({r.userCode})
                        </span>
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                        <span className="flex items-center gap-1">
                          <Clock size={13} className="text-[var(--primary)]" />
                          মোট পড়েছে: <strong className="text-[var(--text)]">{r.totalMinutes} মিনিট</strong>
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame size={13} className="text-[var(--accent)]" />
                          স্ট্রিক: {r.streakCount} দিন
                        </span>
                        <span>সেশন: {r.sessionCount} টি</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-bold text-[var(--primary)]">{pct}%</span>
                      <p className="text-[11px] text-[var(--muted)]">দৈনিক লক্ষ্যমাত্রার</p>
                    </div>
                  </div>

                  {r.totalMinutes === 0 && (
                    <div
                      className="mt-3 rounded-lg border px-3 py-2 text-xs"
                      style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}
                    >
                      এই দিনে এখনো কোনো পড়া রেকর্ড হয়নি — লজ্জা না দিয়ে ছোট একটি উৎসাহমূলক বার্তা পাঠান।
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {QUICK_REACTIONS.map((item) => (
                      <button
                        key={item.emoji}
                        onClick={() =>
                          setSelectedReaction((prev) => ({ ...prev, [r.studentId]: item.emoji }))
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${activeEmoji === item.emoji
                            ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                            : 'border-[var(--border)] text-[var(--muted)]'
                          }`}
                      >
                        {item.emoji} {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <input
                      type="text"
                      placeholder="১ লাইনের উৎসাহমূলক মন্তব্য লিখুন..."
                      value={comments[r.studentId] || ''}
                      onChange={(e) =>
                        setComments((prev) => ({ ...prev, [r.studentId]: e.target.value }))
                      }
                      className="min-w-[220px] flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                    />
                    <button
                      onClick={() => sendReaction(r.studentId)}
                      className="flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[#0b1014]"
                    >
                      <Send size={14} /> পাঠান
                    </button>
                  </div>

                  {r.teacherReactions.length > 0 && (
                    <div className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3">
                      <p className="text-[11px] font-semibold text-[var(--muted)]">পাঠানো রিয়্যাক্টসমূহ:</p>
                      {r.teacherReactions.map((tr, i) => (
                        <div key={i} className="text-xs text-[var(--text)]">
                          <span className="mr-1.5">{tr.reaction}</span>
                          {tr.comment || 'কোনো মন্তব্য নেই'}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/(teacher)/subjects/page.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/shared/Sidebar';
import { BookOpen } from 'lucide-react';

interface SubjectItem {
  _id: string;
  title: string;
  type: 'academic' | 'skill';
}

interface ChapterItem {
  _id: string;
  subjectId: string;
  title: string;
}

interface TopicItem {
  _id: string;
  subjectId: string;
  chapterId: string;
  title: string;
  estimatedHours: number;
}

export default function TeacherSubjectsPage() {
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [chapters, setChapters] = useState<ChapterItem[]>([]);
  const [topics, setTopics] = useState<TopicItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/subjects');
        const data = (await res.json()) as {
          ok?: boolean;
          subjects?: SubjectItem[];
          chapters?: ChapterItem[];
          topics?: TopicItem[];
        };
        if (data.ok) {
          setSubjects(data.subjects || []);
          setChapters(data.chapters || []);
          setTopics(data.topics || []);
        }
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar role="teacher" />
      <main className="flex-1 p-5 md:p-8">
        <header className="mb-6 border-b border-[var(--border)] pb-4">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[var(--text)]">
            <BookOpen size={22} className="text-[var(--primary)]" /> আমার বই ও সিলেবাস
          </h1>
          <p className="text-sm text-[var(--muted)]">
            সকল সাবজেক্ট, অধ্যায় এবং একক টপিকের পূর্ণাঙ্গ তালিকা
          </p>
        </header>

        {loading ? (
          <div className="app-card p-8 text-center text-sm text-[var(--muted)]">লোড হচ্ছে...</div>
        ) : (
          <div className="space-y-4">
            {subjects.map((sub) => {
              const subChapters = chapters.filter((c) => c.subjectId === sub._id);
              return (
                <div key={sub._id} className="app-card p-5">
                  <h2 className="text-base font-bold text-[var(--text)]">{sub.title}</h2>
                  <div className="mt-3 space-y-3">
                    {subChapters.map((ch) => {
                      const chTopics = topics.filter((t) => t.chapterId === ch._id);
                      return (
                        <div
                          key={ch._id}
                          className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3"
                        >
                          <h3 className="text-sm font-semibold text-[var(--primary)]">
                            {ch.title}
                          </h3>
                          <ul className="mt-2 space-y-1 text-xs text-[var(--text)]">
                            {chTopics.map((t) => (
                              <li key={t._id} className="flex justify-between">
                                <span>• {t.title}</span>
                                <span className="text-[var(--muted)]">{t.estimatedHours} ঘ.</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
```


// ===================================================
// FILE: src/app/api/admin/users/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/api/assignments/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Assignment from '@/models/Assignment';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const filter =
      session.role === 'student'
        ? { studentId: session.userId }
        : { teacherId: session.userId };

    const assignments = await Assignment.find(filter)
      .sort({ dueDate: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({ ok: true, assignments });
  } catch (err) {
    console.error('GET /api/assignments error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load assignments' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session || session.role === 'student') {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }

    const body = (await req.json()) as {
      studentId: string;
      subjectId: string;
      topicId?: string;
      instruction: string;
      dueDate: string;
    };

    if (!body.studentId || !body.subjectId || !body.instruction || !body.dueDate) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const created = await Assignment.create({
      teacherId: session.userId,
      studentId: body.studentId,
      subjectId: body.subjectId,
      topicId: body.topicId || undefined,
      instruction: body.instruction.trim(),
      dueDate: new Date(body.dueDate),
      status: 'assigned',
    });

    return NextResponse.json({ ok: true, assignment: created });
  } catch (err) {
    console.error('POST /api/assignments error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to create assignment' }, { status: 500 });
  }
}
```


// ===================================================
// FILE: src/app/api/auth/login/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/api/auth/logout/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    maxAge: 0,
  });
  return res;
}
```


// ===================================================
// FILE: src/app/api/auth/me/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ ok: false, user: null }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    user: {
      userId: session.userId,
      userCode: session.userCode,
      role: session.role,
    },
  });
}
```


// ===================================================
// FILE: src/app/api/chapters/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
export async function GET() { return NextResponse.json({ route: 'chapters', ok: true }); }

```


// ===================================================
// FILE: src/app/api/creative/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/api/exams/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import ExamMark from '@/models/ExamMark';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const filter = session.role === 'student' ? { studentId: session.userId } : {};
    const marks = await ExamMark.find(filter)
      .sort({ examDate: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({ ok: true, marks });
  } catch (err) {
    console.error('GET /api/exams error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load exams' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getSession();
    if (!session || session.role === 'student') {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }

    const body = (await req.json()) as {
      studentId: string;
      topicId: string;
      type?: 'manual' | 'mcq' | 'short' | 'long' | 'assignment';
      fullMarks?: number;
      obtainedMarks: number;
      feedback?: string;
    };

    if (!body.studentId || !body.topicId || body.obtainedMarks === undefined) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const mark = await ExamMark.create({
      studentId: body.studentId,
      teacherId: session.userId,
      topicId: body.topicId,
      type: body.type || 'manual',
      fullMarks: body.fullMarks ?? 10,
      obtainedMarks: body.obtainedMarks,
      feedback: body.feedback?.trim() || '',
      examDate: new Date(),
    });

    return NextResponse.json({ ok: true, mark });
  } catch (err) {
    console.error('POST /api/exams error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to save mark' }, { status: 500 });
  }
}
```


// ===================================================
// FILE: src/app/api/focus-sessions/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import StudySession from '@/models/StudySession';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const filter = session.role === 'student' ? { studentId: session.userId } : {};
    const sessions = await StudySession.find(filter)
      .sort({ startTime: -1 })
      .limit(200)
      .lean();

    return NextResponse.json({ ok: true, sessions });
  } catch (err) {
    console.error('GET /api/focus-sessions error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load sessions' }, { status: 500 });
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
      topicId?: string;
      subjectId?: string;
      startTime: string;
      endTime: string;
      durationSeconds: number;
      mode?: 'timer' | 'stopwatch';
      date?: string;
    };

    if (!body.durationSeconds || body.durationSeconds < 1) {
      return NextResponse.json({ ok: false, error: 'Invalid duration' }, { status: 400 });
    }

    const end = body.endTime ? new Date(body.endTime) : new Date();
    const start = body.startTime ? new Date(body.startTime) : end;

    const created = await StudySession.create({
      studentId: session.userId,
      topicId: body.topicId || undefined,
      subjectId: body.subjectId || undefined,
      startTime: start,
      endTime: end,
      durationSeconds: Math.round(body.durationSeconds),
      mode: body.mode || 'timer',
      date: body.date || end.toISOString().split('T')[0],
    });

    return NextResponse.json({ ok: true, session: created });
  } catch (err) {
    console.error('POST /api/focus-sessions error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to save session' }, { status: 500 });
  }
}
```


// ===================================================
// FILE: src/app/api/kanban/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import KanbanTask from '@/models/KanbanTask';
import TopicProgress from '@/models/TopicProgress';
import Topic from '@/models/Topic';
import DailySnapshot from '@/models/DailySnapshot';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

async function resolveStudentKey(input?: string | null): Promise<{
  code: string;
  objectId: string | null;
}> {
  const session = await getSession();
  const code = input?.trim().toUpperCase() || session?.userCode || 'STD-2026-01';
  if (session?.userId && mongoose.Types.ObjectId.isValid(session.userId)) {
    return { code, objectId: session.userId };
  }
  const user = await User.findOne({ userCode: code }).select('_id').lean();
  return { code, objectId: user ? String(user._id) : null };
}

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const { code } = await resolveStudentKey(searchParams.get('studentId'));

    const tasks = await KanbanTask.find({ studentId: code })
      .sort({ orderIndex: 1, updatedAt: -1 })
      .lean();

    return NextResponse.json({ ok: true, tasks });
  } catch (err) {
    console.error('GET /api/kanban error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load kanban' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = (await req.json()) as {
      studentId?: string;
      topicId?: string;
      topicIds?: string[]; // প্ল্যানার থেকে বাল্ক ইম্পোর্টের জন্য
      targetId?: string;
      status?: 'planned' | 'reading' | 'done';
      fromStatus?: string;
    };

    const { code, objectId } = await resolveStudentKey(body.studentId);
    const status = body.status || 'planned';

    // ১. প্ল্যানার থেকে একাধিক টপিক একসাথে ইম্পোর্ট
    if (Array.isArray(body.topicIds) && body.topicIds.length > 0) {
      const validIds = body.topicIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
      const ops = validIds.map((tid) => ({
        updateOne: {
          filter: { studentId: code, topicId: tid },
          update: {
            $setOnInsert: {
              studentId: code,
              topicId: tid,
              targetId:
                body.targetId && mongoose.Types.ObjectId.isValid(body.targetId)
                  ? body.targetId
                  : undefined,
              status: 'planned',
              orderIndex: 0,
            },
          },
          upsert: true,
        },
      }));
      if (ops.length > 0) {
        await KanbanTask.bulkWrite(ops);
      }
      const tasks = await KanbanTask.find({ studentId: code }).sort({ updatedAt: -1 }).lean();
      return NextResponse.json({ ok: true, tasks });
    }

    // ২. একটি টপিক যোগ বা স্ট্যাটাস পরিবর্তন
    if (!body.topicId || !mongoose.Types.ObjectId.isValid(body.topicId)) {
      return NextResponse.json({ ok: false, error: 'Valid topicId required' }, { status: 400 });
    }

    const task = await KanbanTask.findOneAndUpdate(
      { studentId: code, topicId: body.topicId },
      {
        $set: {
          studentId: code,
          topicId: body.topicId,
          targetId:
            body.targetId && mongoose.Types.ObjectId.isValid(body.targetId)
              ? body.targetId
              : undefined,
          status,
        },
      },
      { upsert: true, returnDocument: 'after' }
    ).lean();

    // ৩. TopicProgress অটো-সিঙ্ক (যাতে ড্যাশবোর্ডের সামগ্রিক অগ্রগতি সরাসরি বাড়ে)
    if (objectId) {
      const topic = await Topic.findById(body.topicId).select('subjectId chapterId').lean();
      if (topic) {
        await TopicProgress.findOneAndUpdate(
          { studentId: objectId, topicId: body.topicId },
          {
            $set: {
              studentId: objectId,
              topicId: body.topicId,
              chapterId: topic.chapterId,
              subjectId: topic.subjectId,
              isCompleted: status === 'done',
            },
          },
          { upsert: true }
        );
      }
    }

    // ৪. DailySnapshot-এ কানবান হিস্ট্রি সংরক্ষণ
    if (body.fromStatus && body.fromStatus !== status) {
      const today = new Date().toISOString().split('T')[0];
      await DailySnapshot.findOneAndUpdate(
        { studentId: code, date: today },
        {
          $push: {
            kanbanHistory: {
              topicId: body.topicId,
              fromStatus: body.fromStatus,
              toStatus: status,
              changedAt: new Date(),
            },
          },
        },
        { upsert: true }
      );
    }

    return NextResponse.json({ ok: true, task });
  } catch (err) {
    console.error('POST /api/kanban error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to update kanban' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const topicId = searchParams.get('topicId');
    const { code } = await resolveStudentKey(searchParams.get('studentId'));

    if (!topicId || !mongoose.Types.ObjectId.isValid(topicId)) {
      return NextResponse.json({ ok: false, error: 'Invalid topicId' }, { status: 400 });
    }

    await KanbanTask.findOneAndDelete({ studentId: code, topicId });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/kanban error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to delete card' }, { status: 500 });
  }
}
```


// ===================================================
// FILE: src/app/api/progress/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import TopicProgress from '@/models/TopicProgress';
import Topic from '@/models/Topic';
import User from '@/models/User';

async function resolveUserId(input?: string | null): Promise<string | null> {
  if (!input) return null;
  if (mongoose.Types.ObjectId.isValid(input)) return input;
  const user = await User.findOne({ userCode: input.trim().toUpperCase() }).select('_id').lean();
  return user ? String(user._id) : null;
}

interface ProgressPayload {
  studentId: string;
  mode: 'topic' | 'chapter';
  topicId?: string;
  chapterId?: string;
  subjectId: string;
  isCompleted: boolean;
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = (await req.json()) as ProgressPayload;
    const { studentId: rawStudentId, mode, topicId, chapterId, subjectId, isCompleted } = body;

    const studentId = await resolveUserId(rawStudentId);
    if (!studentId || !subjectId) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    if (mode === 'chapter' && chapterId) {
      const topics = await Topic.find({ chapterId }).select('_id').lean();
      const ops = topics.map((t) => ({
        updateOne: {
          filter: { studentId, topicId: t._id },
          update: {
            $set: {
              studentId,
              topicId: t._id,
              chapterId,
              subjectId,
              isCompleted,
            },
          },
          upsert: true,
        },
      }));
      if (ops.length > 0) await TopicProgress.bulkWrite(ops);
      return NextResponse.json({ ok: true, updatedCount: ops.length });
    }

    if (mode === 'topic' && topicId && chapterId) {
      const updated = await TopicProgress.findOneAndUpdate(
        { studentId, topicId },
        { $set: { studentId, topicId, chapterId, subjectId, isCompleted } },
        { upsert: true, new: true }
      ).lean();
      return NextResponse.json({ ok: true, data: updated });
    }

    return NextResponse.json({ ok: false, error: 'Invalid mode' }, { status: 400 });
  } catch (err) {
    console.error('POST /api/progress error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to update progress' }, { status: 500 });
  }
}
```


// ===================================================
// FILE: src/app/api/quotes/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/api/snapshots/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/api/subjects/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import Subject from '@/models/Subject';
import Chapter from '@/models/Chapter';
import Topic from '@/models/Topic';
import TopicProgress from '@/models/TopicProgress';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

async function resolveStudentKey(input?: string | null): Promise<{
  code: string;
  objectId: string | null;
}> {
  const session = await getSession();
  const code = input?.trim().toUpperCase() || session?.userCode || 'STD-2026-01';
  if (session?.userId && mongoose.Types.ObjectId.isValid(session.userId)) {
    return { code, objectId: session.userId };
  }
  const user = await User.findOne({ userCode: code }).select('_id').lean();
  return { code, objectId: user ? String(user._id) : null };
}

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const { code, objectId } = await resolveStudentKey(searchParams.get('studentId'));

    // শুধু এই স্টুডেন্টের নিজের সাবজেক্ট, চ্যাপ্টার ও টপিক লোড হবে
    const [subjects, chapters, topics, progress] = await Promise.all([
      Subject.find({ studentId: code }).sort({ orderIndex: 1, createdAt: 1 }).lean(),
      Chapter.find({ studentId: code }).sort({ orderIndex: 1, createdAt: 1 }).lean(),
      Topic.find({ studentId: code }).sort({ orderIndex: 1, createdAt: 1 }).lean(),
      objectId
        ? TopicProgress.find({ studentId: objectId }).lean()
        : Promise.resolve([]),
    ]);

    return NextResponse.json({ ok: true, subjects, chapters, topics, progress });
  } catch (err) {
    console.error('GET /api/subjects error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to load syllabus' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = (await req.json()) as {
      studentId?: string;
      kind: 'subject' | 'chapter' | 'topic';
      title: string;
      type?: 'academic' | 'skill';
      subjectId?: string;
      chapterId?: string;
      estimatedHours?: number;
    };

    const { code } = await resolveStudentKey(body.studentId);
    const title = body.title?.trim();
    if (!title || !body.kind) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    if (body.kind === 'subject') {
      const count = await Subject.countDocuments({ studentId: code });
      const item = await Subject.create({
        studentId: code,
        title,
        type: body.type || 'academic',
        isGlobal: false,
        orderIndex: count,
      });
      return NextResponse.json({ ok: true, item });
    }

    if (body.kind === 'chapter') {
      if (!body.subjectId || !mongoose.Types.ObjectId.isValid(body.subjectId)) {
        return NextResponse.json({ ok: false, error: 'Valid subjectId required' }, { status: 400 });
      }
      const count = await Chapter.countDocuments({ studentId: code, subjectId: body.subjectId });
      const item = await Chapter.create({
        studentId: code,
        subjectId: body.subjectId,
        title,
        orderIndex: count,
      });
      return NextResponse.json({ ok: true, item });
    }

    if (body.kind === 'topic') {
      if (
        !body.subjectId ||
        !mongoose.Types.ObjectId.isValid(body.subjectId) ||
        !body.chapterId ||
        !mongoose.Types.ObjectId.isValid(body.chapterId)
      ) {
        return NextResponse.json(
          { ok: false, error: 'Valid subjectId and chapterId required' },
          { status: 400 }
        );
      }
      const count = await Topic.countDocuments({ studentId: code, chapterId: body.chapterId });
      const item = await Topic.create({
        studentId: code,
        subjectId: body.subjectId,
        chapterId: body.chapterId,
        title,
        estimatedHours: Number(body.estimatedHours) || 1,
        orderIndex: count,
      });
      return NextResponse.json({ ok: true, item });
    }

    return NextResponse.json({ ok: false, error: 'Invalid kind' }, { status: 400 });
  } catch (err) {
    console.error('POST /api/subjects error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to create item' }, { status: 500 });
  }
}
```


// ===================================================
// FILE: src/app/api/targets/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/api/topics/route.ts
// ===================================================

```typescript
import { NextResponse } from 'next/server';
export async function GET() { return NextResponse.json({ route: 'topics', ok: true }); }

```


// ===================================================
// FILE: src/app/api/tultul-chat/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/api/tultul-tts/route.ts
// ===================================================

```typescript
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
```


// ===================================================
// FILE: src/app/globals.css
// ===================================================

```css
@import "tailwindcss";

:root {
  --bg: #070b14;
  --bg-elev: rgba(11, 16, 28, 0.85);
  --card: rgba(18, 25, 43, 0.56);
  --card-hover: rgba(26, 36, 62, 0.72);
  --border: rgba(255, 255, 255, 0.12);
  --text: #f8fafc;
  --muted: #94a3b8;
  --primary: #34d399;
  --primary-soft: rgba(52, 211, 153, 0.16);
  --accent: #fbbf24;
  --accent-soft: rgba(251, 191, 36, 0.16);
  --danger: #fb7185;
  --danger-soft: rgba(251, 113, 133, 0.16);
  --card-shadow: 0 14px 36px -14px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

/* ইকো / শান্ত মোড (ব্যাটারি ও চোখের আরাম — ভারী ইফেক্ট ও ব্লার বন্ধ) */
[data-mode="eco"] {
  --bg: #12161f;
  --bg-elev: #171c27;
  --card: #1b212e;
  --card-hover: #222938;
  --border: rgba(148, 163, 184, 0.18);
  --text: #e2e8f0;
  --muted: #94a3b8;
  --primary: #52b788;
  --primary-soft: rgba(82, 183, 136, 0.14);
  --card-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-noto-bengali), system-ui, sans-serif;
  line-height: 1.65;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ফ্রস্টেড গ্লাস কার্ড */
.app-card {
  background: var(--card);
  border: 1px solid var(--border);
  box-shadow: var(--card-shadow);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 20px;
  transition: transform 0.18s ease, border-color 0.2s ease, background-color 0.2s ease;
}

[data-mode="eco"] .app-card {
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.app-card:hover {
  border-color: rgba(255, 255, 255, 0.22);
}

/* ০% CPU লোডের CSS তারার আকাশ */
.starfield-static {
  background-image:
    radial-gradient(1px 1px at 12% 18%, rgba(255, 255, 255, 0.85), transparent),
    radial-gradient(1.2px 1.2px at 26% 8%, rgba(255, 255, 255, 0.7), transparent),
    radial-gradient(1px 1px at 41% 24%, rgba(224, 242, 254, 0.8), transparent),
    radial-gradient(1.5px 1.5px at 58% 12%, rgba(255, 255, 255, 0.9), transparent),
    radial-gradient(1px 1px at 73% 28%, rgba(255, 255, 255, 0.65), transparent),
    radial-gradient(1.2px 1.2px at 88% 14%, rgba(254, 249, 195, 0.85), transparent),
    radial-gradient(1px 1px at 18% 42%, rgba(255, 255, 255, 0.5), transparent),
    radial-gradient(1px 1px at 65% 46%, rgba(255, 255, 255, 0.45), transparent),
    radial-gradient(1.2px 1.2px at 92% 36%, rgba(255, 255, 255, 0.6), transparent),
    radial-gradient(1px 1px at 5% 32%, rgba(255, 255, 255, 0.55), transparent);
  background-size: 420px 320px;
}

@keyframes twinkle {
  0%, 100% {
    opacity: 0.35;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.35);
  }
}

@keyframes floatSlow {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes tailWag {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(12deg);
  }
}

@keyframes blinkEye {
  0%, 92%, 100% {
    transform: scaleY(1);
  }
  95% {
    transform: scaleY(0.1);
  }
}

.animate-twinkle {
  animation: twinkle 3.6s ease-in-out infinite;
}

.animate-float-slow {
  animation: floatSlow 3.8s ease-in-out infinite;
}

.animate-tail {
  transform-origin: 76px 76px;
  animation: tailWag 2.8s ease-in-out infinite;
}

.animate-blink {
  transform-origin: center;
  animation: blinkEye 4.2s infinite;
}

/* ফোকাস মোডের ব্যাকগ্রাউন্ড */
.zen-ambient {
  background:
    radial-gradient(circle at 50% 40%, rgba(52, 211, 153, 0.16), transparent 55%),
    #060911;
}

/* কার্ড ইন্ট্রো অ্যানিমেশন */
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-card-in {
  animation: fadeSlideUp 0.35s ease-out both;
}

@keyframes flyAcross {
  0% {
    transform: translateX(-80px) translateY(0px);
    opacity: 0;
  }
  10% {
    opacity: 0.75;
  }
  50% {
    transform: translateX(52vw) translateY(-14px);
  }
  90% {
    opacity: 0.75;
  }
  100% {
    transform: translateX(108vw) translateY(-4px);
    opacity: 0;
  }
}

.animate-fly {
  animation: flyAcross 26s linear infinite;
}

.animate-fly-slow {
  animation: flyAcross 34s linear infinite;
  animation-delay: 6s;
}

@keyframes windowGlow {
  0%, 100% {
    opacity: 0.35;
  }
  50% {
    opacity: 0.95;
  }
}

.animate-window-glow {
  animation: windowGlow 4.5s ease-in-out infinite;
}

/* দিনের উজ্জ্বল আকাশে লেখা স্পষ্ট রাখার জন্য হালকা লোকাল গ্লাস ওভারলে */
.hero-text-scrim {
  background: rgba(7, 11, 20, 0.34);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
}

[data-mode="eco"] .hero-text-scrim {
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border-color: transparent;
}

/* সব পেজের মূল কন্টেন্ট যেন অটোমেটিক AtmosphericSky (z-0)-এর ওপরে থাকে */
main {
  position: relative;
  z-index: 10;
}

/* পেজের উপরের হেডার ও সাবটাইটেল যেন সকাল/দুপুরের আকাশেও ঝকঝকে থাকে */
main > header h1,
main > header h2 {
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(7, 11, 20, 0.55);
}

main > header p {
  color: rgba(248, 250, 252, 0.92) !important;
  text-shadow: 0 1px 6px rgba(7, 11, 20, 0.65);
}

/* সিলেবাস ও অন্যান্য পেজের আন-সিলেক্টেড ট্যাব/ফিল্টার বাটনগুলো স্পষ্ট করা */
main > header button,
main button[role="tab"],
main .tab-btn {
  background: rgba(15, 23, 42, 0.48);
  color: #f8fafc;
  border-color: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(8px);
}

main > header button:hover,
main button[role="tab"]:hover {
  background: rgba(15, 23, 42, 0.72);
}

/* ইকো মোডে ব্লার বন্ধ ও সলিড ব্যাকগ্রাউন্ড */
[data-mode="eco"] main > header h1,
[data-mode="eco"] main > header p {
  text-shadow: none;
}

[data-mode="eco"] main > header button,
[data-mode="eco"] main button[role="tab"] {
  background: var(--card);
  backdrop-filter: none;
}
```


// ===================================================
// FILE: src/app/layout.tsx
// ===================================================

```typescript
import type { Metadata } from 'next';
import { Noto_Sans_Bengali } from 'next/font/google';
import './globals.css';
import GlobalActivityTracker from '@/components/shared/GlobalActivityTracker';
import GlobalFocusProvider from '@/components/shared/GlobalFocusProvider';

const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-bengali',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Study Tracker — স্টাডি প্ল্যানার ও কোচিং সিস্টেম',
  description: 'অফলাইন-ফার্স্ট স্টাডি ট্র্যাকার, কানবান, ফোকাস মোড ও শিক্ষক মূল্যায়ন সিস্টেম',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" data-theme="calm" className={notoBengali.variable}>
      <body>
        <GlobalActivityTracker />
        <GlobalFocusProvider>{children}</GlobalFocusProvider>
      </body>
    </html>
  );
}
```


// ===================================================
// FILE: src/app/page.tsx
// ===================================================

```typescript
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

async function HomeRedirect() {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  if (session.role === 'admin') {
    redirect('/super-admin');
  }
  redirect(session.role === 'teacher' ? '/overview' : '/dashboard');
  return null;
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070b14]" />}>
      <HomeRedirect />
    </Suspense>
  );
}
```


// ===================================================
// FILE: src/components/shared/AtmosphericSky.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';

export type DayPhase = 'morning' | 'afternoon' | 'lateAfternoon' | 'evening' | 'night';

// সকালের মিষ্টি হলুদ-সোনালি রঙ ফিরিয়ে আনা হলো + বাকি ৪টি সময় ব্যালেন্সড
const PHASE_GRADIENT: Record<DayPhase, string> = {
  morning:
    'linear-gradient(180deg, #1d4ed8 0%, #3b82f6 28%, #f59e0b 58%, #fde047 85%, #fef08a 100%)',
  afternoon:
    'linear-gradient(180deg, #0369a1 0%, #0284c7 35%, #38bdf8 70%, #bae6fd 100%)',
  lateAfternoon:
    'linear-gradient(180deg, #1e3a8a 0%, #6d28d9 32%, #db2777 62%, #fb923c 100%)',
  evening:
    'linear-gradient(180deg, #1e1b4b 0%, #581c87 35%, #9d174d 68%, #ea580c 100%)',
  night:
    'linear-gradient(180deg, #070c1f 0%, #172554 38%, #1e1b4b 72%, #132a3a 100%)',
};

const TWINKLE_STARS = [
  { top: '12%', left: '16%', size: 3, delay: '0s' },
  { top: '24%', left: '34%', size: 2.5, delay: '0.8s' },
  { top: '10%', left: '54%', size: 3.5, delay: '1.4s' },
  { top: '30%', left: '72%', size: 2.5, delay: '0.4s' },
  { top: '18%', left: '86%', size: 3, delay: '1.9s' },
  { top: '42%', left: '22%', size: 2, delay: '1.1s' },
  { top: '38%', left: '61%', size: 2.5, delay: '2.2s' },
  { top: '50%', left: '46%', size: 2, delay: '0.6s' },
  { top: '26%', left: '9%', size: 2.5, delay: '1.7s' },
  { top: '46%', left: '80%', size: 2.5, delay: '0.2s' },
];

function getPhase(hour: number, minute: number): DayPhase {
  const hm = hour + minute / 60;
  if (hm >= 5 && hm < 11) return 'morning';
  if (hm >= 11 && hm < 15.5) return 'afternoon';
  if (hm >= 15.5 && hm < 17.5) return 'lateAfternoon';
  if (hm >= 17.5 && hm < 19) return 'evening';
  return 'night';
}

export default function AtmosphericSky() {
  const [phase, setPhase] = useState<DayPhase>('night');
  const [ecoMode, setEcoMode] = useState(false);

  useEffect(() => {
    const syncPhase = () => {
      const override = localStorage.getItem('dev_sky_phase') as DayPhase | null;
      if (override) {
        setPhase(override);
      } else {
        const now = new Date();
        setPhase(getPhase(now.getHours(), now.getMinutes()));
      }
    };
    const syncEco = () => setEcoMode(document.documentElement.getAttribute('data-mode') === 'eco');

    syncPhase();
    syncEco();

    const onPreviewChange = () => syncPhase();
    window.addEventListener('sky-phase-change', onPreviewChange);

    const phaseTimer = setInterval(syncPhase, 60_000);
    const observer = new MutationObserver(syncEco);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });

    return () => {
      clearInterval(phaseTimer);
      window.removeEventListener('sky-phase-change', onPreviewChange);
      observer.disconnect();
    };
  }, []);

  if (ecoMode) return null;

  const isStarry = phase === 'night' || phase === 'evening';
  const showBirds = phase === 'morning' || phase === 'lateAfternoon' || phase === 'evening';

  const backHillFill =
    phase === 'night'
      ? 'rgba(30, 41, 82, 0.78)'
      : phase === 'evening' || phase === 'lateAfternoon'
      ? 'rgba(49, 27, 69, 0.7)'
      : 'rgba(15, 42, 74, 0.52)';

  const frontVillageFill =
    phase === 'night'
      ? 'rgba(11, 17, 34, 0.95)'
      : phase === 'evening' || phase === 'lateAfternoon'
      ? 'rgba(20, 12, 34, 0.9)'
      : 'rgba(10, 22, 38, 0.82)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[340px] overflow-hidden sm:h-[380px]"
    >
      {/* Sky Gradient */}
      <div
        className="absolute inset-0 opacity-90 transition-all duration-700"
        style={{ background: PHASE_GRADIENT[phase] }}
      />

      {/* Static Starfield (0% CPU) */}
      {isStarry && (
        <div className="starfield-static absolute inset-0 opacity-85" />
      )}

      {/* Twinkling Stars */}
      {isStarry && (
        <div className="absolute inset-0">
          {TWINKLE_STARS.map((star, idx) => (
            <span
              key={idx}
              className="animate-twinkle absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Crescent Moon or Sun */}
      <div className="absolute top-6 right-8 sm:top-8 sm:right-14">
        {phase === 'night' ? (
          <svg
            viewBox="0 0 80 80"
            className="h-14 w-14 drop-shadow-[0_0_24px_rgba(224,242,254,0.75)] sm:h-16 sm:w-16"
          >
            <path d="M50 12a26 26 0 1 0 20 40 21 21 0 1 1-20-40z" fill="#f8fafc" />
          </svg>
        ) : phase === 'afternoon' ? (
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-yellow-100 via-amber-200 to-yellow-400 shadow-[0_0_50px_rgba(253,224,71,0.7)] sm:h-18 sm:w-18" />
        ) : (
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-400 shadow-[0_0_55px_rgba(251,146,60,0.65)] sm:h-18 sm:w-18" />
        )}
      </div>

      {/* Flying Birds */}
      {showBirds && (
        <>
          <svg
            viewBox="0 0 40 20"
            className="animate-fly absolute top-[95px] left-0 h-4 w-8 text-slate-900/70"
          >
            <path
              d="M2 12 Q10 4 18 12 Q26 4 34 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 40 20"
            className="animate-fly-slow absolute top-[125px] left-0 h-3.5 w-7 text-slate-900/60"
          >
            <path
              d="M2 12 Q10 4 18 12 Q26 4 34 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}

      {/* Distant Mountains, Village Hut & Trees (এখন তুলতুলের ঠিক পেছন/নিচ অবধি সীমাবদ্ধ) */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-36 w-full sm:h-44"
      >
        <path
          d="M0,120 Q190,30 390,100 T800,65 T1160,105 T1440,55 L1440,200 L0,200 Z"
          fill={backHillFill}
        />

        <path
          d="M0,145 Q280,95 580,145 T1120,120 T1440,135 L1440,200 L0,200 Z"
          fill={frontVillageFill}
        />

        {/* Village Huts */}
        <g transform="translate(260, 102)" fill={frontVillageFill}>
          <polygon points="0,24 26,0 52,24" />
          <rect x="7" y="24" width="38" height="24" />
          {(phase === 'night' || phase === 'evening') && (
            <rect
              x="20"
              y="31"
              width="12"
              height="10"
              rx="1.5"
              fill="#fbbf24"
              className="animate-window-glow"
            />
          )}
        </g>

        <g transform="translate(335, 114)" fill={frontVillageFill}>
          <polygon points="0,18 18,0 36,18" />
          <rect x="5" y="18" width="26" height="18" />
          {(phase === 'night' || phase === 'evening') && (
            <rect
              x="14"
              y="23"
              width="8"
              height="7"
              rx="1.5"
              fill="#fde047"
              className="animate-window-glow"
            />
          )}
        </g>

        {/* Simple Trees */}
        <g fill={frontVillageFill}>
          <polygon points="210,148 226,95 242,148" />
          <polygon points="395,146 409,102 423,146" />
          <polygon points="1160,142 1176,88 1192,142" />
          <polygon points="1190,148 1210,76 1230,148" />
        </g>
      </svg>

      {/* নিচের প্রান্তে মসৃণ ফেড, যাতে বডি ব্যাকগ্রাউন্ডের সাথে মিশে যায় */}
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{
          background: 'linear-gradient(180deg, rgba(7, 11, 20, 0) 0%, #070b14 100%)',
        }}
      />
    </div>
  );
}
```


// ===================================================
// FILE: src/components/shared/FocusTimerOverlay.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';
import { Minimize2, Pause, Play, X, SkipForward, Maximize2 } from 'lucide-react';
import { offlineDb } from '@/lib/offlineDb';
import { queueOrSync } from '@/lib/syncManager';
import { playVictorySound } from '@/lib/subjectColors';

interface FocusTimerOverlayProps {
  open: boolean;
  onClose: () => void;
  topicId?: string;
  topicTitle?: string;
  subjectId?: string;
  studentId?: string;
  defaultMinutes?: number;
  autoStart?: boolean;
}

export default function FocusTimerOverlay({
  open,
  onClose,
  topicId,
  topicTitle = 'ফোকাস সেশন',
  subjectId,
  studentId = 'STD-2026-01',
  defaultMinutes = 25,
  autoStart = false,
}: FocusTimerOverlayProps) {
  const [stage, setStage] = useState<'setup' | 'running' | 'minimized'>('setup');
  const [mode, setMode] = useState<'timer' | 'stopwatch'>('timer');
  const [studyMins, setStudyMins] = useState(defaultMinutes);
  const [studySecs, setStudySecs] = useState(0);
  const [breakMins, setBreakMins] = useState(5);
  const [isBreak, setIsBreak] = useState(false);
  const [seconds, setSeconds] = useState(defaultMinutes * 60);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [paused, setPaused] = useState(false);
  const [startedAt, setStartedAt] = useState<string>('');

  useEffect(() => {
    if (!open) {
      setStage('setup');
      setPaused(false);
      setIsBreak(false);
      setElapsedSec(0);
      return;
    }

    setStudyMins(defaultMinutes);
    setStudySecs(0);
    setSeconds(defaultMinutes * 60);
    setMode('timer');
    setPaused(false);
    setIsBreak(false);
    setElapsedSec(0);

    if (autoStart) {
      setStartedAt(new Date().toISOString());
      setStage('running');
    } else {
      setStage('setup');
    }
  }, [open, defaultMinutes, autoStart]);

  useEffect(() => {
    if (!open || stage === 'setup' || paused) return;
    const id = setInterval(() => {
      if (mode === 'timer') {
        setSeconds((prev) => {
          if (prev > 1) {
            if (!isBreak) setElapsedSec((e) => e + 1);
            return prev - 1;
          }
          playVictorySound();
          if (!isBreak) {
            setIsBreak(true);
            return Math.max(1, breakMins) * 60;
          }
          setIsBreak(false);
          return Math.max(1, studyMins * 60 + studySecs);
        });
      } else {
        setSeconds((prev) => prev + 1);
        setElapsedSec((e) => e + 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [open, stage, paused, mode, isBreak, studyMins, studySecs, breakMins]);

  if (!open) return null;

  function startSession() {
    const total = Math.max(1, studyMins * 60 + studySecs);
    setStartedAt(new Date().toISOString());
    setIsBreak(false);
    setElapsedSec(0);
    setPaused(false);
    setSeconds(mode === 'timer' ? total : 0);
    setStage('running');
  }

  function skipBreak() {
    setIsBreak(false);
    setSeconds(Math.max(1, studyMins * 60 + studySecs));
  }

  async function closeAndSave() {
    if (elapsedSec >= 10) {
      const endIso = new Date().toISOString();
      const session = {
        _id: `sess-${Date.now()}`,
        studentId,
        topicId,
        subjectId,
        startTime: startedAt || endIso,
        endTime: endIso,
        durationSeconds: elapsedSec,
        mode,
        date: endIso.split('T')[0],
      };
      await offlineDb.studySessions.put(session);
      await queueOrSync('/api/focus-sessions', 'POST', session);
      playVictorySound();
    }
    onClose();
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  if (stage === 'setup') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
        <div className="app-card animate-card-in w-full max-w-md p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-[var(--text)]">ফোকাস মোড সেটআপ</h3>
              <p className="text-xs text-[var(--muted)]">{topicTitle}</p>
            </div>
            <button onClick={onClose} className="text-[var(--muted)] hover:text-[var(--text)]">
              <X size={18} />
            </button>
          </div>

          <div className="mb-4 grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode('timer')}
              className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                mode === 'timer'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              কাস্টম টাইমার
            </button>
            <button
              onClick={() => setMode('stopwatch')}
              className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                mode === 'stopwatch'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              স্টপওয়াচ
            </button>
          </div>

          {mode === 'timer' && (
            <div className="mb-5 grid grid-cols-3 gap-2.5">
              <label className="text-xs text-[var(--muted)]">
                মিনিট
                <input
                  type="number"
                  min={0}
                  value={studyMins}
                  onChange={(e) => setStudyMins(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                />
              </label>
              <label className="text-xs text-[var(--muted)]">
                সেকেন্ড
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={studySecs}
                  onChange={(e) => setStudySecs(Math.min(59, Math.max(0, Number(e.target.value))))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                />
              </label>
              <label className="text-xs text-[var(--muted)]">
                ব্রেক (মিনিট)
                <input
                  type="number"
                  min={1}
                  value={breakMins}
                  onChange={(e) => setBreakMins(Math.max(1, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
                />
              </label>
            </div>
          )}

          <button
            onClick={startSession}
            className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#081014] transition hover:opacity-90"
          >
            ফোকাস শুরু করুন
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'minimized') {
    return (
      <div className="app-card fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-full px-4 py-2">
        <span className="font-mono text-sm font-bold text-[var(--primary)]">
          {mm}:{ss}
        </span>
        <button onClick={() => setPaused((p) => !p)} className="text-[var(--text)]" title="পজ/চালু">
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <button onClick={() => setStage('running')} className="text-[var(--primary)]" title="বড় করুন">
          <Maximize2 size={15} />
        </button>
        <button onClick={() => void closeAndSave()} className="text-[var(--muted)] hover:text-[var(--danger)]" title="বন্ধ ও সেভ">
          <X size={15} />
        </button>
      </div>
    );
  }

  return (
    <div className="zen-ambient fixed inset-0 z-50 flex flex-col items-center justify-center p-6 select-none">
      <div className="fixed top-6 right-6 flex items-center gap-2 opacity-65 transition hover:opacity-100">
        <button
          onClick={() => setStage('minimized')}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--text)]"
        >
          <Minimize2 size={14} /> মিনিমাইজ
        </button>
        <button
          onClick={() => void closeAndSave()}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--text)]"
        >
          <X size={14} /> শেষ ও সেভ
        </button>
      </div>

      <span className="mb-2 text-xs font-semibold tracking-widest uppercase text-[var(--primary)]">
        {isBreak ? 'ব্রেক টাইম' : mode === 'stopwatch' ? 'স্টপওয়াচ' : 'ফোকাস সেশন'}
      </span>
      <p className="mb-3 text-sm text-[var(--muted)]">{topicTitle}</p>

      <button
        onClick={() => setPaused((p) => !p)}
        className="font-mono text-[clamp(4.5rem,16vw,10.5rem)] leading-none font-bold tracking-tight text-[var(--text)] drop-shadow-[0_0_45px_rgba(82,183,136,0.22)] transition hover:opacity-95"
        title="ক্লিক করে পজ / চালু করুন"
      >
        {mm}:{ss}
      </button>

      <div className="mt-8 flex items-center gap-3 opacity-60 transition hover:opacity-100">
        <button
          onClick={() => setPaused((p) => !p)}
          className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-2 text-sm font-semibold text-[var(--text)]"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
          <span>{paused ? 'চালু করুন' : 'পজ করুন'}</span>
        </button>
        {isBreak && (
          <button
            onClick={skipBreak}
            className="flex items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--accent)]"
          >
            <SkipForward size={16} /> ব্রেক স্কিপ
          </button>
        )}
      </div>
    </div>
  );
}
```


// ===================================================
// FILE: src/components/shared/GlobalActivityTracker.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { logActivity, type ActivityActorRole } from '@/lib/activityLogger';

function detectRoleAndCode(pathname: string): {
  actorRole: ActivityActorRole;
  actorCode: string;
} {
  if (pathname.startsWith('/super-admin') || pathname.startsWith('/admin')) {
    return { actorRole: 'admin', actorCode: 'SUPER-ADMIN' };
  }
  if (pathname.startsWith('/teacher')) {
    return { actorRole: 'teacher', actorCode: 'TCH-01' };
  }
  return { actorRole: 'student', actorCode: 'STD-2026-01' };
}

export default function GlobalActivityTracker() {
  const pathname = usePathname();
  const lastPathRef = useRef<string>('');

  // ১. যেকোনো পেজে ভিজিট করলেই অটোমেটিক রেকর্ড হবে
  useEffect(() => {
    if (!pathname || pathname === lastPathRef.current) return;
    lastPathRef.current = pathname;

    const { actorRole, actorCode } = detectRoleAndCode(pathname);
    logActivity({
      actorRole,
      actorCode,
      action: 'পেজ ভিজিট করেছে',
      path: pathname,
    });
  }, [pathname]);

  // ২. অ্যাপের যেকোনো বাটন বা লিংকে ক্লিক করলেই অটোমেটিক রেকর্ড হবে
  useEffect(() => {
    function handleGlobalClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a') as HTMLElement | null;
      if (!interactive) return;

      const label =
        interactive.getAttribute('title') ||
        interactive.textContent?.trim().replace(/\s+/g, ' ').slice(0, 60) ||
        interactive.tagName;

      if (!label) return;

      const currentPath = window.location.pathname;
      const { actorRole, actorCode } = detectRoleAndCode(currentPath);

      logActivity({
        actorRole,
        actorCode,
        action: interactive.tagName === 'A' ? 'লিংকে ক্লিক করেছে' : 'বাটনে ক্লিক করেছে',
        detail: label,
        path: currentPath,
      });
    }

    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, []);

  return null;
}
```


// ===================================================
// FILE: src/components/shared/GlobalFocusProvider.tsx
// ===================================================

```typescript
'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Minimize2, Pause, Play, X, SkipForward, Maximize2 } from 'lucide-react';
import { offlineDb } from '@/lib/offlineDb';
import { queueOrSync } from '@/lib/syncManager';
import { playVictorySound } from '@/lib/subjectColors';

interface StartTimerOptions {
  topicId?: string;
  topicTitle?: string;
  subjectId?: string;
  defaultMinutes?: number;
  autoStart?: boolean;
}

interface FocusContextValue {
  openTimer: (opts?: StartTimerOptions) => void;
  isRunning: boolean;
}

const FocusContext = createContext<FocusContextValue>({
  openTimer: () => {},
  isRunning: false,
});

export function useGlobalFocus() {
  return useContext(FocusContext);
}

const TIMER_STATE_KEY = 'global_focus_timer_state_v1';

interface SavedTimerState {
  stage: 'setup' | 'running' | 'minimized';
  mode: 'timer' | 'stopwatch';
  topicId?: string;
  topicTitle: string;
  subjectId?: string;
  studyMins: number;
  studySecs: number;
  breakMins: number;
  isBreak: boolean;
  seconds: number;
  elapsedSec: number;
  paused: boolean;
  startedAt: string;
  lastTickAt: number;
}

export default function GlobalFocusProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<'setup' | 'running' | 'minimized'>('setup');
  const [mode, setMode] = useState<'timer' | 'stopwatch'>('timer');
  const [topicId, setTopicId] = useState<string | undefined>(undefined);
  const [topicTitle, setTopicTitle] = useState('ফোকাস সেশন');
  const [subjectId, setSubjectId] = useState<string | undefined>(undefined);

  const [studyMins, setStudyMins] = useState(25);
  const [studySecs, setStudySecs] = useState(0);
  const [breakMins, setBreakMins] = useState(5);
  const [isBreak, setIsBreak] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [paused, setPaused] = useState(false);
  const [startedAt, setStartedAt] = useState('');

  // পেজ রিফ্রেশ বা রুট বদলালে রানিং টাইমার রিস্টোর করা
  useEffect(() => {
    try {
      const raw = localStorage.getItem(TIMER_STATE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as SavedTimerState;
      if (saved && (saved.stage === 'running' || saved.stage === 'minimized')) {
        const diffSec = saved.paused
          ? 0
          : Math.max(0, Math.floor((Date.now() - saved.lastTickAt) / 1000));

        setTopicId(saved.topicId);
        setTopicTitle(saved.topicTitle || 'ফোকাস সেশন');
        setSubjectId(saved.subjectId);
        setMode(saved.mode);
        setStudyMins(saved.studyMins);
        setStudySecs(saved.studySecs);
        setBreakMins(saved.breakMins);
        setIsBreak(saved.isBreak);
        setPaused(saved.paused);
        setStartedAt(saved.startedAt);
        setStage(saved.stage);
        setElapsedSec(saved.elapsedSec + (saved.isBreak ? 0 : diffSec));
        setSeconds(
          saved.mode === 'timer'
            ? Math.max(0, saved.seconds - diffSec)
            : saved.seconds + diffSec
        );
        setOpen(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // প্রতিবার স্টেট বদলালে localStorage-এ সেভ রাখা
  useEffect(() => {
    if (!open || stage === 'setup') {
      try {
        localStorage.removeItem(TIMER_STATE_KEY);
      } catch {
        // ignore
      }
      return;
    }

    const payload: SavedTimerState = {
      stage,
      mode,
      topicId,
      topicTitle,
      subjectId,
      studyMins,
      studySecs,
      breakMins,
      isBreak,
      seconds,
      elapsedSec,
      paused,
      startedAt,
      lastTickAt: Date.now(),
    };
    try {
      localStorage.setItem(TIMER_STATE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [
    open,
    stage,
    mode,
    topicId,
    topicTitle,
    subjectId,
    studyMins,
    studySecs,
    breakMins,
    isBreak,
    seconds,
    elapsedSec,
    paused,
    startedAt,
  ]);

  // টাইমার টিক
  useEffect(() => {
    if (!open || stage === 'setup' || paused) return;
    const id = setInterval(() => {
      if (mode === 'timer') {
        setSeconds((prev) => {
          if (prev > 1) {
            if (!isBreak) setElapsedSec((e) => e + 1);
            return prev - 1;
          }
          playVictorySound();
          if (!isBreak) {
            setIsBreak(true);
            return Math.max(1, breakMins) * 60;
          }
          setIsBreak(false);
          return Math.max(1, studyMins * 60 + studySecs);
        });
      } else {
        setSeconds((prev) => prev + 1);
        setElapsedSec((e) => e + 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [open, stage, paused, mode, isBreak, studyMins, studySecs, breakMins]);

  function openTimer(opts: StartTimerOptions = {}) {
    // যদি আগে থেকেই টাইমার চালু থাকে, তবে নতুন করে রিসেট না করে শুধু বড়/দেখাবে
    if (open && (stage === 'running' || stage === 'minimized')) {
      setStage('running');
      return;
    }

    const mins = opts.defaultMinutes ?? 25;
    setTopicId(opts.topicId);
    setTopicTitle(opts.topicTitle || 'ফোকাস সেশন');
    setSubjectId(opts.subjectId);
    setStudyMins(mins);
    setStudySecs(0);
    setSeconds(mins * 60);
    setMode('timer');
    setPaused(false);
    setIsBreak(false);
    setElapsedSec(0);
    setOpen(true);

    if (opts.autoStart) {
      setStartedAt(new Date().toISOString());
      setStage('running');
    } else {
      setStage('setup');
    }
  }

  function startSession() {
    const total = Math.max(1, studyMins * 60 + studySecs);
    setStartedAt(new Date().toISOString());
    setIsBreak(false);
    setElapsedSec(0);
    setPaused(false);
    setSeconds(mode === 'timer' ? total : 0);
    setStage('running');
  }

  function skipBreak() {
    setIsBreak(false);
    setSeconds(Math.max(1, studyMins * 60 + studySecs));
  }

  async function closeAndSave() {
    if (elapsedSec >= 10) {
      const endIso = new Date().toISOString();
      const now = new Date();
      const localDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

      const session = {
        _id: `sess-${Date.now()}`,
        studentId: 'STD-2026-01',
        topicId,
        subjectId,
        startTime: startedAt || endIso,
        endTime: endIso,
        durationSeconds: elapsedSec,
        mode,
        date: localDate,
      };
      await offlineDb.studySessions.put(session);
      await queueOrSync('/api/focus-sessions', 'POST', session);
      playVictorySound();
      window.dispatchEvent(new Event('focus-session-saved'));
    }
    setOpen(false);
    setStage('setup');
    setPaused(false);
    setIsBreak(false);
    setElapsedSec(0);
    try {
      localStorage.removeItem(TIMER_STATE_KEY);
    } catch {
      // ignore
    }
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <FocusContext.Provider
      value={{
        openTimer,
        isRunning: open && (stage === 'running' || stage === 'minimized'),
      }}
    >
      {children}

      {open && stage === 'setup' && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="app-card animate-card-in w-full max-w-md p-6">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-[var(--text)]">ফোকাস মোড সেটআপ</h3>
                <p className="text-xs text-[var(--muted)]">{topicTitle}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-[var(--muted)] hover:text-[var(--text)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-2">
              <button
                onClick={() => setMode('timer')}
                className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                  mode === 'timer'
                    ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                    : 'border-[var(--border)] text-[var(--muted)]'
                }`}
              >
                কাস্টম টাইমার
              </button>
              <button
                onClick={() => setMode('stopwatch')}
                className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                  mode === 'stopwatch'
                    ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                    : 'border-[var(--border)] text-[var(--muted)]'
                }`}
              >
                স্টপওয়াচ
              </button>
            </div>

            {mode === 'timer' && (
              <div className="mb-5 grid grid-cols-3 gap-2.5">
                <label className="text-xs text-[var(--muted)]">
                  মিনিট
                  <input
                    type="number"
                    min={0}
                    value={studyMins}
                    onChange={(e) => setStudyMins(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                </label>
                <label className="text-xs text-[var(--muted)]">
                  সেকেন্ড
                  <input
                    type="number"
                    min={0}
                    max={59}
                    value={studySecs}
                    onChange={(e) =>
                      setStudySecs(Math.min(59, Math.max(0, Number(e.target.value))))
                    }
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                </label>
                <label className="text-xs text-[var(--muted)]">
                  ব্রেক (মি.)
                  <input
                    type="number"
                    min={1}
                    value={breakMins}
                    onChange={(e) => setBreakMins(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                </label>
              </div>
            )}

            <button
              onClick={startSession}
              className="w-full rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#081014] transition hover:opacity-90"
            >
              ফোকাস শুরু করো
            </button>
          </div>
        </div>
      )}

      {open && stage === 'minimized' && (
        <div className="app-card fixed right-5 bottom-5 z-[9999] flex items-center gap-3 rounded-full border border-emerald-400/40 px-4 py-2 shadow-2xl">
          <span className="max-w-[120px] truncate text-[11px] font-semibold text-white/80">
            {topicTitle}
          </span>
          <span className="font-mono text-sm font-bold text-[var(--primary)]">
            {mm}:{ss}
          </span>
          <button
            onClick={() => setPaused((p) => !p)}
            className="text-[var(--text)]"
            title="পজ/চালু"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button
            onClick={() => setStage('running')}
            className="text-[var(--primary)]"
            title="বড় করো"
          >
            <Maximize2 size={15} />
          </button>
          <button
            onClick={() => void closeAndSave()}
            className="text-[var(--muted)] hover:text-[var(--danger)]"
            title="শেষ ও সেভ"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {open && stage === 'running' && (
        <div className="zen-ambient fixed inset-0 z-[9999] flex flex-col items-center justify-center p-6 select-none">
          <div className="fixed top-6 right-6 flex items-center gap-2 opacity-75 transition hover:opacity-100">
            <button
              onClick={() => setStage('minimized')}
              className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--text)]"
            >
              <Minimize2 size={14} /> মিনিমাইজ
            </button>
            <button
              onClick={() => void closeAndSave()}
              className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--text)]"
            >
              <X size={14} /> শেষ ও সেভ
            </button>
          </div>

          <span className="mb-2 text-xs font-semibold tracking-widest uppercase text-[var(--primary)]">
            {isBreak ? 'ব্রেক টাইম' : mode === 'stopwatch' ? 'স্টপওয়াচ' : 'ফোকাস সেশন'}
          </span>
          <p className="mb-3 text-sm text-[var(--muted)]">{topicTitle}</p>

          <button
            onClick={() => setPaused((p) => !p)}
            className="font-mono text-[clamp(4.5rem,16vw,10.5rem)] leading-none font-bold tracking-tight text-[var(--text)] drop-shadow-[0_0_45px_rgba(82,183,136,0.22)]"
          >
            {mm}:{ss}
          </button>

          <div className="mt-8 flex items-center gap-3 opacity-75 transition hover:opacity-100">
            <button
              onClick={() => setPaused((p) => !p)}
              className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-2 text-sm font-semibold text-[var(--text)]"
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
              <span>{paused ? 'চালু করো' : 'পজ করো'}</span>
            </button>
            {isBreak && (
              <button
                onClick={skipBreak}
                className="flex items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--accent)]"
              >
                <SkipForward size={16} /> ব্রেক স্কিপ
              </button>
            )}
          </div>
        </div>
      )}
    </FocusContext.Provider>
  );
}
```


// ===================================================
// FILE: src/components/shared/Sidebar.tsx
// ===================================================

```typescript
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Target,
  KanbanSquare,
  FileText,
  AlertTriangle,
  Award,
  PenTool,
  History,
  Users,
  ClipboardCheck,
  Menu,
  X,
  HeartHandshake,
  Zap,
  ShieldAlert,
} from 'lucide-react';
import { initAutoSyncListener } from '@/lib/syncManager';
import AtmosphericSky from '@/components/shared/AtmosphericSky';

interface SidebarProps {
  role: 'student' | 'teacher' | 'admin';
  userCode?: string;
}

const studentLinks = [
  { href: '/dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
  { href: '/syllabus', label: 'সিলেবাস ও স্কিল', icon: BookOpen },
  { href: '/planner', label: 'প্ল্যানার ও টার্গেট', icon: Target },
  { href: '/kanban', label: 'কানবান বোর্ড', icon: KanbanSquare },
  { href: '/mind', label: 'মন ভালো নেই / টেনশন?', icon: HeartHandshake },
  { href: '/notes', label: 'নোটস', icon: FileText },
  { href: '/mistakes', label: 'ভুল প্রশ্নের বক্স', icon: AlertTriangle },
  { href: '/results', label: 'আমার রেজাল্ট', icon: Award },
  { href: '/history', label: 'স্টাডি হিস্ট্রি', icon: History },
  { href: '/creative', label: 'প্রকাশনা বিভাগ', icon: PenTool },
];

const teacherLinks = [
  { href: '/overview', label: 'শিক্ষক ওভারভিউ', icon: Users },
  { href: '/subjects', label: 'আমার বই ও সিলেবাস', icon: BookOpen },
  { href: '/assign', label: 'পড়া দিন (Assign)', icon: Target },
  { href: '/marking', label: 'খাতা ও মার্কিং', icon: ClipboardCheck },
  { href: '/creative-review', label: 'প্রকাশনা মূল্যায়ন', icon: PenTool },
];

const adminLinks = [
  { href: '/super-admin', label: 'সুপার অ্যাডমিন প্যানেল', icon: ShieldAlert },
  { href: '/overview', label: 'শিক্ষক ওভারভিউ', icon: Users },
  { href: '/subjects', label: 'বই ও সিলেবাস', icon: BookOpen },
];

export default function Sidebar({ role, userCode }: SidebarProps) {
  const pathname = usePathname();
  const [ecoMode, setEcoMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('study_eco_mode') === 'true';
    setEcoMode(saved);
    document.documentElement.setAttribute('data-mode', saved ? 'eco' : 'vibrant');

    setIsOnline(navigator.onLine);
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);

    const cleanupSync = initAutoSyncListener();
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      cleanupSync();
    };
  }, []);

  function toggleEcoMode() {
    const next = !ecoMode;
    setEcoMode(next);
    document.documentElement.setAttribute('data-mode', next ? 'eco' : 'vibrant');
    localStorage.setItem('study_eco_mode', String(next));
  }

  const links =
    role === 'admin'
      ? adminLinks
      : role === 'teacher'
      ? teacherLinks
      : studentLinks;

  const statusPill = (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 text-[11px] font-semibold">
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: isOnline ? '#10b981' : '#f59e0b' }}
      />
      <span style={{ color: isOnline ? '#34d399' : '#fbbf24' }}>
        {isOnline ? 'অনলাইন' : 'অফলাইন'}
      </span>
    </span>
  );

  const ecoToggle = (
    <button
      onClick={toggleEcoMode}
      className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--card-hover)]"
      title="অ্যানিমেশন ও ভারী ইফেক্ট বন্ধ করে ব্যাটারি ও চোখের আরাম বাড়ান"
    >
      <span className="flex items-center gap-1.5">
        <Zap size={14} className={ecoMode ? 'text-emerald-400' : 'text-amber-400'} />
        <span>ইকো মোড</span>
      </span>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          ecoMode ? 'bg-emerald-500' : 'bg-white/20'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
            ecoMode ? 'translate-x-4.5' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  );

  return (
    <>
      <AtmosphericSky />

      {/* Mobile Topbar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elev)]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--text)]"
            aria-label="মেনু খুলুন"
          >
            <Menu size={20} />
          </button>
          <span className="text-sm font-bold text-[var(--text)]">Pathshala Desk</span>
        </div>
        <div className="flex items-center gap-2">
          {ecoToggle}
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[var(--border)] bg-[var(--bg-elev)]/90 p-4 backdrop-blur-xl transition-transform duration-200 md:sticky md:top-0 md:h-screen md:w-64 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2 px-1">
          <div>
            <h2 className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-indigo-300 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              Pathshala Desk
            </h2>
            <p className="text-[11px] text-[var(--muted)]">
              {role === 'admin'
                ? 'সুপার অ্যাডমিন পোর্টাল'
                : role === 'teacher'
                ? 'শিক্ষক পোর্টাল'
                : 'শিক্ষার্থী ওয়ার্কস্পেস'}
              {userCode ? ` • ${userCode}` : ''}
            </p>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-[var(--muted)] hover:text-[var(--text)] md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-4 flex flex-col gap-2 px-1">
          {ecoToggle}
          <div>{statusPill}</div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-[var(--primary-soft)] to-transparent text-[var(--primary)] shadow-inner'
                    : 'text-[var(--muted)] hover:bg-[var(--card-hover)] hover:text-[var(--text)]'
                }`}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
```


// ===================================================
// FILE: src/components/shared/TimeBanner.tsx
// ===================================================

```typescript
'use client';

import { useEffect, useState } from 'react';

type DayPhase = 'morning' | 'afternoon' | 'evening' | 'night';

const PHASE_STYLE: Record<
  DayPhase,
  { bg: string; greeting: string; sub: string }
> = {
  morning: {
    bg: 'linear-gradient(125deg, #1d4ed8 0%, #f59e0b 55%, #fb7185 100%)',
    greeting: 'শুভ সকাল! নতুন শুরুটা হোক দারুণ',
    sub: 'সকালের শান্ত মনে একটু পড়লেই সারাদিন এগিয়ে থাকবে।',
  },
  afternoon: {
    bg: 'linear-gradient(125deg, #0284c7 0%, #06b6d4 52%, #10b981 100%)',
    greeting: 'দারুণ দুপুর! ছন্দটা ধরে রাখো',
    sub: 'ছোট ছোট ফোকাস সেশনই বড় সাফল্য আনে।',
  },
  evening: {
    bg: 'linear-gradient(125deg, #6d28d9 0%, #db2777 55%, #f97316 100%)',
    greeting: 'সন্ধ্যার আলোয় শেষ ধাপটা জিতে নাও',
    sub: 'আজকের বাকি পড়াগুলো গুছিয়ে নেওয়ার সেরা সময়।',
  },
  night: {
    bg: 'linear-gradient(125deg, #1e1b4b 0%, #4338ca 50%, #0f766e 100%)',
    greeting: 'নীরব রাতে গভীর ফোকাস',
    sub: 'শেষ করার আগে আমি বলব—কালকে আসবে তো? আমি অপেক্ষা করব!',
  },
};

function getPhase(hour: number): DayPhase {
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 19) return 'evening';
  return 'night';
}

export default function TimeBanner({ userName = 'চ্যাম্পিয়ন' }: { userName?: string }) {
  const [phase, setPhase] = useState<DayPhase>('night');

  useEffect(() => {
    const sync = () => setPhase(getPhase(new Date().getHours()));
    sync();
    const t = setInterval(sync, 60_000);
    return () => clearInterval(t);
  }, []);

  const st = PHASE_STYLE[phase];

  return (
    <div
      className="relative mb-6 min-h-[150px] overflow-hidden rounded-3xl border border-white/20 p-5 shadow-2xl sm:p-7"
      style={{ background: st.bg }}
    >
      {/* Safe-Positioned Sun / Moon (never clips on any screen) */}
      <div className="pointer-events-none absolute top-5 right-6 h-16 w-16 sm:top-6 sm:right-10 sm:h-20 sm:w-20">
        {phase === 'night' ? (
          <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_0_24px_rgba(255,255,255,0.55)]">
            <path
              d="M62 16a34 34 0 1 0 26 52 28 28 0 1 1-26-52z"
              fill="#f8fafc"
            />
          </svg>
        ) : (
          <div className="h-full w-full rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-400 shadow-[0_0_40px_rgba(253,224,71,0.75)]" />
        )}
      </div>

      {/* Subtle twinkling stars at night/evening */}
      {(phase === 'night' || phase === 'evening') && (
        <div className="pointer-events-none absolute inset-0">
          <span className="absolute top-6 left-[28%] h-1.5 w-1.5 animate-pulse rounded-full bg-white/90" />
          <span className="absolute top-12 left-[52%] h-1 w-1 rounded-full bg-white/75" />
          <span className="absolute top-8 left-[68%] h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-200" />
          <span className="absolute top-20 left-[42%] h-1 w-1 rounded-full bg-white/60" />
        </div>
      )}

      {/* Rolling Hills at Bottom */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-14 w-full sm:h-20"
      >
        <path
          d="M0,70 C240,10 420,115 700,45 C920,0 1080,85 1200,50 L1200,120 L0,120 Z"
          fill="rgba(15, 23, 42, 0.35)"
        />
        <path
          d="M0,90 C280,40 520,120 820,70 C1000,40 1120,95 1200,80 L1200,120 L0,120 Z"
          fill="rgba(9, 13, 26, 0.6)"
        />
      </svg>

      {/* Text Content */}
      <div className="relative z-10 max-w-[78%] sm:max-w-[70%]">
        <h2 className="text-xl font-bold tracking-tight text-white drop-shadow sm:text-3xl">
          {userName}, {st.greeting}
        </h2>
        <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-sm">{st.sub}</p>
      </div>
    </div>
  );
}
```


// ===================================================
// FILE: src/components/student/AddSyllabusForm.tsx
// ===================================================

```typescript
'use client';

import { useState, type FormEvent } from 'react';
import { Plus, BookPlus, FolderPlus, FilePlus2 } from 'lucide-react';
import type { LocalSubject, LocalChapter } from '@/lib/offlineDb';

interface AddSyllabusFormProps {
  subjects: LocalSubject[];
  chapters: LocalChapter[];
  onAdded: () => void;
}

export default function AddSyllabusForm({ subjects, chapters, onAdded }: AddSyllabusFormProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'subject' | 'chapter' | 'topic'>('subject');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'academic' | 'skill'>('academic');
  const [subjectId, setSubjectId] = useState(subjects[0]?._id ?? '');
  const [chapterId, setChapterId] = useState('');
  const [hours, setHours] = useState(2);
  const [msg, setMsg] = useState('');

  const filteredChapters = chapters.filter((c) => c.subjectId === (subjectId || subjects[0]?._id));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMsg('');
    const activeSubId = subjectId || subjects[0]?._id || '';
    const activeChapId = chapterId || filteredChapters[0]?._id || '';

    const res = await fetch('/api/subjects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: tab,
        title,
        type,
        subjectId: activeSubId,
        chapterId: activeChapId,
        estimatedHours: hours,
      }),
    });

    if (res.ok) {
      setTitle('');
      setMsg('সফলভাবে যুক্ত হয়েছে!');
      onAdded();
      setTimeout(() => setMsg(''), 2500);
    } else {
      setMsg('যুক্ত করা যায়নি — লগইন ও ইন্টারনেট চেক করুন।');
    }
  }

  return (
    <div className="mb-6">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[#081014] shadow-lg shadow-emerald-950/30 transition hover:opacity-90"
      >
        <Plus size={16} />
        <span>{open ? 'ফর্ম বন্ধ করুন' : 'নতুন বই / স্কিল / চ্যাপ্টার / টপিক যোগ করুন'}</span>
      </button>

      {open && (
        <form onSubmit={handleSubmit} className="app-card mt-4 space-y-4 p-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('subject')}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'subject'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              <BookPlus size={14} /> বই / স্কিল
            </button>
            <button
              type="button"
              onClick={() => setTab('chapter')}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'chapter'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              <FolderPlus size={14} /> চ্যাপ্টার
            </button>
            <button
              type="button"
              onClick={() => setTab('topic')}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'topic'
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              <FilePlus2 size={14} /> টপিক
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tab === 'subject' && (
              <label className="text-xs text-[var(--muted)]">
                ধরন
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as 'academic' | 'skill')}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                >
                  <option value="academic">একাডেমিক বই</option>
                  <option value="skill">স্কিল (হাতের লেখা, স্পোকেন ইত্যাদি)</option>
                </select>
              </label>
            )}

            {(tab === 'chapter' || tab === 'topic') && (
              <label className="text-xs text-[var(--muted)]">
                সাবজেক্ট / স্কিল
                <select
                  value={subjectId || subjects[0]?._id || ''}
                  onChange={(e) => {
                    setSubjectId(e.target.value);
                    setChapterId('');
                  }}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                >
                  {subjects.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {tab === 'topic' && (
              <>
                <label className="text-xs text-[var(--muted)]">
                  চ্যাপ্টার
                  <select
                    value={chapterId || filteredChapters[0]?._id || ''}
                    onChange={(e) => setChapterId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  >
                    {filteredChapters.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs text-[var(--muted)]">
                  আনুমানিক সময় (ঘণ্টা)
                  <input
                    type="number"
                    min={0.5}
                    step={0.5}
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none"
                  />
                </label>
              </>
            )}

            <label className="text-xs text-[var(--muted)] sm:col-span-2 lg:col-span-1">
              নাম / শিরোনাম
              <input
                type="text"
                required
                placeholder={
                  tab === 'subject'
                    ? 'যেমন: বাংলা ১ম পত্র বা স্পোকেন ইংলিশ'
                    : tab === 'chapter'
                    ? 'যেমন: ১ম অধ্যায়'
                    : 'যেমন: প্রশ্ন নং ১ বা Lesson 3'
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
              />
            </label>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[var(--primary)]">{msg}</span>
            <button
              type="submit"
              className="rounded-xl bg-[var(--primary)] px-5 py-2 text-sm font-bold text-[#081014]"
            >
              সংরক্ষণ করুন
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
```


// ===================================================
// FILE: src/components/student/CompanionWidget.tsx
// ===================================================

```typescript
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageCircleHeart, Sparkles } from 'lucide-react';

interface CompanionWidgetProps {
  todayMinutes: number;
  yesterdayMinutes: number;
  completedCount: number;
  totalTopics: number;
}

export default function CompanionWidget({
  todayMinutes,
  yesterdayMinutes,
  completedCount,
  totalTopics,
}: CompanionWidgetProps) {
  const [tipIndex, setTipIndex] = useState(0);

  const hour = typeof window !== 'undefined' ? new Date().getHours() : 20;
  const isLateNight = hour >= 22 || hour < 5;

  const messages = isLateNight
    ? [
        'রাত হয়ে গেছে! পড়া শেষ করে যাওয়ার আগে কথা দাও—কালকে আসবে তো? আমি অপেক্ষা করব!',
        `আজকে ${todayMinutes} মিনিট পড়েছো। যতটুকু করেছো, আলহামদুলিল্লাহ! একটু রেস্ট নিয়ে কাল আবার শুরু করো।`,
      ]
    : todayMinutes >= 30
    ? [
        `ওয়াও! আজ ইতিমধ্যেই ${todayMinutes} মিনিট ফোকাস করে ফেলেছো! তোমার গতি দারুণ!`,
        `গতকালের চেয়ে ভালো করছো—মোট ${completedCount}/${totalTopics} টপিক শেষ!`,
      ]
    : [
        'হেই বন্ধু! মন খারাপ বা টেনশন হচ্ছে? মাত্র ১০ মিনিট শুরু করো, আমি পাশে আছি।',
        `গতকাল ${yesterdayMinutes} মিনিট পড়েছিলে—আজও একটু ছুঁয়ে দাও, স্ট্রিকটা বাঁচিয়ে রাখো!`,
      ];

  const activeMsg = messages[tipIndex % messages.length];

  return (
    <div className="app-card mb-6 flex flex-col items-start gap-4 border border-indigo-400/25 bg-gradient-to-r from-indigo-950/60 via-slate-900/70 to-emerald-950/50 p-4 sm:flex-row sm:items-center sm:p-5">
      {/* Animated Mascot SVG */}
      <button
        onClick={() => setTipIndex((i) => i + 1)}
        className="group relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-indigo-500 p-0.5 shadow-lg shadow-indigo-950/60 transition hover:scale-105"
        title="কথা বলতে ক্লিক করো!"
      >
        <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#0f172a]">
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            {/* Cute Glowing Owl/Buddy */}
            <circle cx="32" cy="34" r="20" fill="#10b981" />
            <circle cx="32" cy="38" r="13" fill="#d1fae5" />
            <circle cx="24" cy="29" r="5.5" fill="#fff" />
            <circle cx="40" cy="29" r="5.5" fill="#fff" />
            <circle cx="25" cy="29" r="2.6" fill="#0f172a" className="animate-pulse" />
            <circle cx="41" cy="29" r="2.6" fill="#0f172a" className="animate-pulse" />
            <polygon points="32,33 28,39 36,39" fill="#f59e0b" />
          </svg>
        </div>
        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[#0f172a] shadow">
          <Sparkles size={11} />
        </span>
      </button>

      {/* Speech Bubble */}
      <div className="flex-1">
        <div className="text-[11px] font-bold tracking-wide text-emerald-400">
          তোমার স্টাডি বন্ধু
        </div>
        <p className="mt-0.5 text-sm leading-relaxed text-white sm:text-base">{activeMsg}</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            onClick={() => setTipIndex((i) => i + 1)}
            className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            আরেকটি কথা বলো
          </button>
          <Link
            href="/mind"
            className="flex items-center gap-1 rounded-lg bg-pink-500/20 px-3 py-1 text-xs font-bold text-pink-300 transition hover:bg-pink-500/30"
          >
            <MessageCircleHeart size={13} /> ভালো লাগছে না? / টেনশন?
          </Link>
        </div>
      </div>
    </div>
  );
}
```


// ===================================================
// FILE: src/components/student/DailyQuotes.tsx
// ===================================================

```typescript
'use client';
export default function DailyQuotes() {
  return <div>DailyQuotes</div>;
}

```


// ===================================================
// FILE: src/components/student/KanbanBoard.tsx
// ===================================================

```typescript
'use client';

import { useState } from 'react';
import { Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import type { LocalKanbanTask, LocalTopic } from '@/lib/offlineDb';
import FocusTimerOverlay from '@/components/shared/FocusTimerOverlay';

interface KanbanBoardProps {
  tasks: LocalKanbanTask[];
  topics: LocalTopic[];
  onMoveTask: (task: LocalKanbanTask, toStatus: 'planned' | 'reading' | 'done') => void;
}

const COLUMNS: { id: 'planned' | 'reading' | 'done'; label: string; color: string }[] = [
  { id: 'planned', label: 'প্লান্ড (Planned)', color: 'var(--accent)' },
  { id: 'reading', label: 'ডুইং / রিডিং', color: 'var(--primary)' },
  { id: 'done', label: 'রিড / ডান', color: '#52b788' },
];

export default function KanbanBoard({ tasks, topics, onMoveTask }: KanbanBoardProps) {
  const [focusTopic, setFocusTopic] = useState<LocalTopic | null>(null);

  const getTopic = (topicId: string) => topics.find((t) => t._id === topicId);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {COLUMNS.map((col, idx) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="app-card flex min-h-[340px] flex-col p-4">
              <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                <h3 className="text-sm font-bold text-[var(--text)]">{col.label}</h3>
                <span
                  className="rounded-full px-2 py-0.5 text-xs font-bold"
                  style={{ backgroundColor: 'var(--bg)', color: col.color }}
                >
                  {colTasks.length}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {colTasks.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[var(--muted)]">কোনো টাস্ক নেই</p>
                ) : (
                  colTasks.map((task) => {
                    const topic = getTopic(task.topicId);
                    if (!topic) return null;
                    return (
                      <div
                        key={task._id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3 transition hover:border-[var(--primary)]"
                      >
                        <div className="text-sm font-semibold text-[var(--text)]">{topic.title}</div>
                        <div className="mt-1 text-xs text-[var(--muted)]">
                          আনুমানিক সময়: {topic.estimatedHours} ঘণ্টা
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <button
                            onClick={() => setFocusTopic(topic)}
                            className="flex items-center gap-1 rounded-lg bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)]"
                            title="স্টপওয়াচ / ফোকাস মোড চালু করুন"
                          >
                            <Clock size={13} /> ফোকাস
                          </button>

                          <div className="flex items-center gap-1">
                            {idx > 0 && (
                              <button
                                onClick={() => onMoveTask(task, COLUMNS[idx - 1].id)}
                                className="rounded-lg border border-[var(--border)] p-1 text-[var(--muted)] hover:text-[var(--text)]"
                                title="আগের কলামে নিন"
                              >
                                <ArrowLeft size={14} />
                              </button>
                            )}
                            {idx < COLUMNS.length - 1 && (
                              <button
                                onClick={() => onMoveTask(task, COLUMNS[idx + 1].id)}
                                className="rounded-lg border border-[var(--border)] p-1 text-[var(--muted)] hover:text-[var(--text)]"
                                title="পরের কলামে নিন"
                              >
                                <ArrowRight size={14} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      <FocusTimerOverlay
        open={Boolean(focusTopic)}
        onClose={() => setFocusTopic(null)}
        topicId={focusTopic?._id}
        topicTitle={focusTopic?.title}
        subjectId={focusTopic?.subjectId}
      />
    </>
  );
}
```


// ===================================================
// FILE: src/components/student/SyllabusTree.tsx
// ===================================================

```typescript
'use client';

import { useState } from 'react';
import { CheckSquare, Square, Clock, ChevronDown, ChevronRight } from 'lucide-react';
import type { LocalSubject, LocalChapter, LocalTopic } from '@/lib/offlineDb';
import FocusTimerOverlay from '@/components/shared/FocusTimerOverlay';

interface SyllabusTreeProps {
  subjects: LocalSubject[];
  chapters: LocalChapter[];
  topics: LocalTopic[];
  completedMap: Record<string, boolean>;
  onToggleTopic: (topic: LocalTopic, next: boolean) => void;
  onToggleChapter: (chapter: LocalChapter, next: boolean) => void;
}

export default function SyllabusTree({
  subjects,
  chapters,
  topics,
  completedMap,
  onToggleTopic,
  onToggleChapter,
}: SyllabusTreeProps) {
  const [openSubjectId, setOpenSubjectId] = useState<string | null>(subjects[0]?._id ?? null);
  const [focusTopic, setFocusTopic] = useState<LocalTopic | null>(null);

  return (
    <div className="space-y-4">
      {subjects.map((sub) => {
        const subTopics = topics.filter((t) => t.subjectId === sub._id);
        const doneCount = subTopics.filter((t) => completedMap[t._id]).length;
        const pct = subTopics.length ? Math.round((doneCount / subTopics.length) * 100) : 0;
        const isOpen = openSubjectId === sub._id;
        const subChapters = chapters.filter((c) => c.subjectId === sub._id);

        return (
          <div key={sub._id} className="app-card overflow-hidden">
            <button
              onClick={() => setOpenSubjectId(isOpen ? null : sub._id)}
              className="flex w-full items-center justify-between gap-4 p-4 text-left transition hover:bg-[var(--card-hover)]"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {isOpen ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
                  <h3 className="text-base font-bold text-[var(--text)]">{sub.title}</h3>
                  <span
                    className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      background: sub.type === 'skill' ? 'var(--accent-soft)' : 'var(--primary-soft)',
                      color: sub.type === 'skill' ? 'var(--accent)' : 'var(--primary)',
                    }}
                  >
                    {sub.type === 'skill' ? 'স্কিল' : 'একাডেমিক'}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full max-w-sm overflow-hidden rounded-full bg-[var(--bg)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: sub.type === 'skill' ? 'var(--accent)' : 'var(--primary)',
                    }}
                  />
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-[var(--primary)]">{pct}%</div>
                <div className="text-xs text-[var(--muted)]">
                  {doneCount} / {subTopics.length} টপিক
                </div>
              </div>
            </button>

            {isOpen && (
              <div className="space-y-3 border-t border-[var(--border)] p-4">
                {subChapters.map((chap) => {
                  const chapTopics = topics.filter((t) => t.chapterId === chap._id);
                  const allDone = chapTopics.length > 0 && chapTopics.every((t) => completedMap[t._id]);

                  return (
                    <div
                      key={chap._id}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3"
                    >
                      <button
                        onClick={() => onToggleChapter(chap, !allDone)}
                        className="mb-2 flex w-full items-center justify-between text-left text-sm font-semibold text-[var(--text)]"
                      >
                        <span className="flex items-center gap-2">
                          {allDone ? (
                            <CheckSquare size={17} className="text-[var(--primary)]" />
                          ) : (
                            <Square size={17} className="text-[var(--muted)]" />
                          )}
                          <span>{chap.title}</span>
                        </span>
                        <span className="text-xs text-[var(--muted)]">
                          {chapTopics.filter((t) => completedMap[t._id]).length}/{chapTopics.length}
                        </span>
                      </button>

                      <div className="divide-y divide-[var(--border)]">
                        {chapTopics.map((topic) => {
                          const done = Boolean(completedMap[topic._id]);
                          return (
                            <div
                              key={topic._id}
                              className="flex items-center justify-between gap-2 py-2 text-sm"
                            >
                              <button
                                onClick={() => onToggleTopic(topic, !done)}
                                className="flex flex-1 items-center gap-2 text-left"
                              >
                                {done ? (
                                  <CheckSquare size={16} className="text-[var(--primary)]" />
                                ) : (
                                  <Square size={16} className="text-[var(--muted)]" />
                                )}
                                <span className={done ? 'text-[var(--muted)] line-through' : 'text-[var(--text)]'}>
                                  {topic.title}
                                </span>
                              </button>
                              <div className="flex items-center gap-2">
                                <span className="rounded-md bg-[var(--card)] px-2 py-0.5 text-xs text-[var(--muted)]">
                                  {topic.estimatedHours} ঘ.
                                </span>
                                <button
                                  onClick={() => setFocusTopic(topic)}
                                  className="flex items-center gap-1 rounded-lg bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)] transition hover:opacity-85"
                                  title="ফোকাস মোড চালু করুন"
                                >
                                  <Clock size={13} /> ফোকাস
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      <FocusTimerOverlay
        open={Boolean(focusTopic)}
        onClose={() => setFocusTopic(null)}
        topicId={focusTopic?._id}
        topicTitle={focusTopic?.title}
        subjectId={focusTopic?.subjectId}
      />
    </div>
  );
}
```


// ===================================================
// FILE: src/components/student/TultulMascot.tsx
// ===================================================

```typescript
'use client';

export type TultulMood = 'happy' | 'sleepy' | 'pouting' | 'proud' | 'thinking';
export type TultulSkin = 'white' | 'cream' | 'tabby';

interface TultulMascotProps {
  mood?: TultulMood;
  skin?: TultulSkin;
  size?: number;
  onClick?: () => void;
}

const SKIN_COLORS: Record<TultulSkin, { fur: string; belly: string; earInner: string; collar: string }> = {
  white: { fur: '#f8fafc', belly: '#fde68a', earInner: '#fda4af', collar: '#10b981' },
  cream: { fur: '#fef3c7', belly: '#fffbeb', earInner: '#fca5a5', collar: '#f59e0b' },
  tabby: { fur: '#cbd5e1', belly: '#f1f5f9', earInner: '#f9a8d4', collar: '#38bdf8' },
};

export default function TultulMascot({
  mood = 'happy',
  skin = 'white',
  size = 84,
  onClick,
}: TultulMascotProps) {
  const palette = SKIN_COLORS[skin];

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative shrink-0 cursor-pointer focus:outline-none"
      style={{ width: size, height: size }}
      title="তুলতুলের সাথে কথা বলতে ক্লিক করো!"
    >
      <svg
        viewBox="0 0 100 100"
        className="animate-float-slow h-full w-full drop-shadow-[0_12px_24px_rgba(52,211,153,0.22)] transition-transform duration-200 group-hover:scale-105"
      >
        {/* Tail */}
        <path
          d="M72 78 C88 76, 92 56, 80 50"
          fill="none"
          stroke={palette.fur}
          strokeWidth="6.5"
          strokeLinecap="round"
          className="animate-tail"
        />

        {/* Body */}
        <ellipse cx="50" cy="76" rx="26" ry="18" fill={palette.fur} />
        <ellipse cx="50" cy="78" rx="15" ry="10" fill={palette.belly} opacity="0.65" />

        {/* Collar */}
        <path
          d="M32 66 Q50 74 68 66"
          fill="none"
          stroke={palette.collar}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="50" cy="71" r="2.8" fill="#fde047" />

        {/* Ears */}
        <polygon points="24,42 30,14 48,32" fill={palette.fur} />
        <polygon points="28,38 32,20 43,32" fill={palette.earInner} />
        <polygon points="76,42 70,14 52,32" fill={palette.fur} />
        <polygon points="72,38 68,20 57,32" fill={palette.earInner} />

        {/* Head */}
        <ellipse cx="50" cy="48" rx="29" ry="25" fill={palette.fur} />

        {/* Soft Blush Cheeks */}
        <ellipse cx="30" cy="54" rx="5" ry="3" fill="#fda4af" opacity="0.7" />
        <ellipse cx="70" cy="54" rx="5" ry="3" fill="#fda4af" opacity="0.7" />

        {/* Eyes based on mood */}
        {mood === 'sleepy' ? (
          <g stroke="#1e293b" strokeWidth="2.8" fill="none" strokeLinecap="round">
            <path d="M33 48 Q38 52 43 48" />
            <path d="M57 48 Q62 52 67 48" />
          </g>
        ) : (
          <g className="animate-blink">
            <circle cx="38" cy="46" r="4.8" fill="#0f172a" />
            <circle cx="62" cy="46" r="4.8" fill="#0f172a" />
            <circle cx="39.6" cy="44.4" r="1.6" fill="#ffffff" />
            <circle cx="63.6" cy="44.4" r="1.6" fill="#ffffff" />
          </g>
        )}

        {/* Proud Glasses */}
        {mood === 'proud' && (
          <g fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="2.2">
            <circle cx="38" cy="46" r="8.5" />
            <circle cx="62" cy="46" r="8.5" />
            <line x1="46.5" y1="46" x2="53.5" y2="46" />
          </g>
        )}

        {/* Nose & Mouth */}
        <polygon points="50,51 47,54.5 53,54.5" fill="#fb7185" />
        {mood === 'pouting' ? (
          <path d="M44 60 Q50 56 56 60" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M44 58 Q47 62 50 58 Q53 62 56 58" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        )}

        {/* Little Whiskers */}
        <g stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round">
          <line x1="18" y1="48" x2="27" y2="49" />
          <line x1="18" y1="54" x2="27" y2="53" />
          <line x1="82" y1="48" x2="73" y2="49" />
          <line x1="82" y1="54" x2="73" y2="53" />
        </g>

        {/* Sleepy Zzz */}
        {mood === 'sleepy' && (
          <text x="72" y="24" fill="#e0f2fe" fontSize="11" fontWeight="bold" className="animate-pulse">
            Zzz
          </text>
        )}
      </svg>
    </button>
  );
}
```


// ===================================================
// FILE: src/components/teacher/AssignTaskForm.tsx
// ===================================================

```typescript
'use client';
export default function AssignTaskForm() {
  return <div>AssignTaskForm</div>;
}

```


// ===================================================
// FILE: src/components/teacher/MarkingForm.tsx
// ===================================================

```typescript
'use client';
export default function MarkingForm() {
  return <div>MarkingForm</div>;
}

```


// ===================================================
// FILE: src/lib/activityLogger.ts
// ===================================================

```typescript
export type ActivityActorRole = 'student' | 'teacher' | 'admin' | 'system';

export interface ActivityLogEntry {
  id: string;
  actorRole: ActivityActorRole;
  actorCode: string; // যেমন: 'STD-2026-01', 'TCH-01'
  action: string;    // সংক্ষিপ্ত শিরোনাম (যেমন: 'লগইন করেছে', 'কানবান আপডেট')
  detail?: string;   // বিস্তারিত তথ্য
  path?: string;     // কোন পেজে ঘটেছে (যেমন: '/mind', '/syllabus')
  timestamp: number;
}

export const ACTIVITY_LOGS_KEY = 'superadmin_activity_logs_v1';

/**
 * যেকোনো অ্যাক্টিভিটি সুপার অ্যাডমিন অডিট লগে সংরক্ষণ করে
 */
export function logActivity(
  entry: Omit<ActivityLogEntry, 'id' | 'timestamp'>
) {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(ACTIVITY_LOGS_KEY);
    const existing: ActivityLogEntry[] = raw ? JSON.parse(raw) : [];
    const newItem: ActivityLogEntry = {
      ...entry,
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: Date.now(),
    };
    // সর্বোচ্চ সর্বশেষ ৫০০টি লগ রাখা হবে যাতে ব্রাউজার স্লো না হয়
    const next = [newItem, ...existing].slice(0, 500);
    localStorage.setItem(ACTIVITY_LOGS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

export function getActivityLogs(): ActivityLogEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ACTIVITY_LOGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ActivityLogEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
```


// ===================================================
// FILE: src/lib/auth.ts
// ===================================================

```typescript
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'pathshala_session';

function getSecretKey() {
  const secret = process.env.NEXTAUTH_SECRET || 'local-dev-secret-change-in-production-2026';
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  userCode: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('365d') // ১ বছর মেয়াদ — একবার লগইন করলেই দীর্ঘসময় থাকবে
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return {
      userId: String(payload.userId),
      userCode: String(payload.userCode),
      name: String(payload.name),
      role: payload.role as SessionPayload['role'],
    };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}
```


// ===================================================
// FILE: src/lib/mongodb.ts
// ===================================================

```typescript
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable in .env.local');
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? { conn: null, promise: null };
global.mongooseCache = cached;

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
```


// ===================================================
// FILE: src/lib/offlineDb.ts
// ===================================================

```typescript
import Dexie, { type Table } from 'dexie';

export interface LocalSubject {
  _id: string;
  title: string;
  type: 'academic' | 'skill';
  isGlobal: boolean;
  assignedTeacherId?: string;
  orderIndex: number;
  updatedAt: string;
}

export interface LocalChapter {
  _id: string;
  subjectId: string;
  title: string;
  orderIndex: number;
  updatedAt: string;
}

export interface LocalTopic {
  _id: string;
  subjectId: string;
  chapterId: string;
  title: string;
  estimatedHours: number;
  defaultFullMarks: number;
  globalNote: string;
  lesson: { text: string; videoUrl: string; resourceUrl: string };
  orderIndex: number;
  updatedAt: string;
}

export interface LocalTopicProgress {
  _id: string;
  studentId: string;
  topicId: string;
  chapterId: string;
  subjectId: string;
  isCompleted: boolean;
  totalTimeSpentSec: number;
  personalNote: string;
  updatedAt: string;
}

export interface LocalKanbanTask {
  _id: string;
  studentId: string;
  topicId: string;
  targetId?: string;
  status: 'planned' | 'reading' | 'done';
  orderIndex: number;
  updatedAt: string;
}

export interface LocalStudySession {
  _id: string;
  studentId: string;
  topicId?: string;
  subjectId?: string;
  startTime: string;
  endTime: string;
  durationSeconds: number;
  mode: 'timer' | 'stopwatch';
  date: string; // YYYY-MM-DD
}

export interface SyncQueueItem {
  id?: number;
  endpoint: string;
  method: 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  payload: unknown;
  createdAt: string;
  retries: number;
}

class StudyTrackerOfflineDB extends Dexie {
  subjects!: Table<LocalSubject, string>;
  chapters!: Table<LocalChapter, string>;
  topics!: Table<LocalTopic, string>;
  progress!: Table<LocalTopicProgress, string>;
  kanban!: Table<LocalKanbanTask, string>;
  studySessions!: Table<LocalStudySession, string>;
  syncQueue!: Table<SyncQueueItem, number>;

  constructor() {
    super('StudyTrackerOfflineDB');
    this.version(1).stores({
      subjects: '_id, type, orderIndex',
      chapters: '_id, subjectId, orderIndex',
      topics: '_id, subjectId, chapterId, orderIndex',
      progress: '_id, studentId, topicId, chapterId, subjectId',
      kanban: '_id, studentId, topicId, status',
      studySessions: '_id, studentId, date, topicId',
      syncQueue: '++id, endpoint, createdAt',
    });
  }
}

export const offlineDb = new StudyTrackerOfflineDB();
```


// ===================================================
// FILE: src/lib/subjectColors.ts
// ===================================================

```typescript
export interface SubjectPalette {
  name: string;
  accent: string;
  bg: string;
  bgStrong: string;
  border: string;
  bar: string;
}

export const SUBJECT_PALETTES: SubjectPalette[] = [
  { name: 'Sky', accent: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)', bgStrong: 'rgba(56, 189, 248, 0.24)', border: 'rgba(56, 189, 248, 0.45)', bar: '#38bdf8' },
  { name: 'Emerald', accent: '#34d399', bg: 'rgba(52, 211, 153, 0.14)', bgStrong: 'rgba(52, 211, 153, 0.24)', border: 'rgba(52, 211, 153, 0.45)', bar: '#34d399' },
  { name: 'Pink', accent: '#f472b6', bg: 'rgba(244, 114, 182, 0.14)', bgStrong: 'rgba(244, 114, 182, 0.24)', border: 'rgba(244, 114, 182, 0.45)', bar: '#f472b6' },
  { name: 'Amber', accent: '#fbbf24', bg: 'rgba(251, 191, 36, 0.14)', bgStrong: 'rgba(251, 191, 36, 0.24)', border: 'rgba(251, 191, 36, 0.45)', bar: '#fbbf24' },
  { name: 'Violet', accent: '#a78bfa', bg: 'rgba(167, 139, 250, 0.14)', bgStrong: 'rgba(167, 139, 250, 0.24)', border: 'rgba(167, 139, 250, 0.45)', bar: '#a78bfa' },
  { name: 'Orange', accent: '#fb923c', bg: 'rgba(251, 146, 60, 0.14)', bgStrong: 'rgba(251, 146, 60, 0.24)', border: 'rgba(251, 146, 60, 0.45)', bar: '#fb923c' },
  { name: 'Teal', accent: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.14)', bgStrong: 'rgba(45, 212, 191, 0.24)', border: 'rgba(45, 212, 191, 0.45)', bar: '#2dd4bf' },
  { name: 'Red', accent: '#f87171', bg: 'rgba(248, 113, 113, 0.14)', bgStrong: 'rgba(248, 113, 113, 0.24)', border: 'rgba(248, 113, 113, 0.45)', bar: '#f87171' },
  { name: 'Indigo', accent: '#818cf8', bg: 'rgba(129, 140, 248, 0.14)', bgStrong: 'rgba(129, 140, 248, 0.24)', border: 'rgba(129, 140, 248, 0.45)', bar: '#818cf8' },
  { name: 'Lime', accent: '#a3e635', bg: 'rgba(163, 230, 53, 0.14)', bgStrong: 'rgba(163, 230, 53, 0.24)', border: 'rgba(163, 230, 53, 0.45)', bar: '#a3e635' },
  { name: 'Fuchsia', accent: '#e879f9', bg: 'rgba(232, 121, 249, 0.14)', bgStrong: 'rgba(232, 121, 249, 0.24)', border: 'rgba(232, 121, 249, 0.45)', bar: '#e879f9' },
  { name: 'Cyan', accent: '#22d3ee', bg: 'rgba(34, 211, 238, 0.14)', bgStrong: 'rgba(34, 211, 238, 0.24)', border: 'rgba(34, 211, 238, 0.45)', bar: '#22d3ee' },
  { name: 'Rose', accent: '#fb7185', bg: 'rgba(251, 113, 133, 0.14)', bgStrong: 'rgba(251, 113, 133, 0.24)', border: 'rgba(251, 113, 133, 0.45)', bar: '#fb7185' },
  { name: 'Yellow', accent: '#facc15', bg: 'rgba(250, 204, 21, 0.14)', bgStrong: 'rgba(250, 204, 21, 0.24)', border: 'rgba(250, 204, 21, 0.45)', bar: '#facc15' },
  { name: 'Green', accent: '#4ade80', bg: 'rgba(74, 222, 128, 0.14)', bgStrong: 'rgba(74, 222, 128, 0.24)', border: 'rgba(74, 222, 128, 0.45)', bar: '#4ade80' },
  { name: 'Blue', accent: '#60a5fa', bg: 'rgba(96, 165, 250, 0.14)', bgStrong: 'rgba(96, 165, 250, 0.24)', border: 'rgba(96, 165, 250, 0.45)', bar: '#60a5fa' },
  { name: 'Purple', accent: '#c084fc', bg: 'rgba(192, 132, 252, 0.14)', bgStrong: 'rgba(192, 132, 252, 0.24)', border: 'rgba(192, 132, 252, 0.45)', bar: '#c084fc' },
  { name: 'Coral', accent: '#fda4af', bg: 'rgba(253, 164, 175, 0.14)', bgStrong: 'rgba(253, 164, 175, 0.24)', border: 'rgba(253, 164, 175, 0.45)', bar: '#fda4af' },
  { name: 'Ice', accent: '#67e8f9', bg: 'rgba(103, 232, 249, 0.14)', bgStrong: 'rgba(103, 232, 249, 0.24)', border: 'rgba(103, 232, 249, 0.45)', bar: '#67e8f9' },
  { name: 'Peach', accent: '#fdba74', bg: 'rgba(253, 186, 116, 0.14)', bgStrong: 'rgba(253, 186, 116, 0.24)', border: 'rgba(253, 186, 116, 0.45)', bar: '#fdba74' },
];

export function getSubjectPaletteByIndex(index: number): SubjectPalette {
  return SUBJECT_PALETTES[Math.abs(index) % SUBJECT_PALETTES.length];
}

export function getSubjectPaletteById(subjectId: string): SubjectPalette {
  let hash = 0;
  for (let i = 0; i < subjectId.length; i++) {
    hash = (hash * 31 + subjectId.charCodeAt(i)) >>> 0;
  }
  return SUBJECT_PALETTES[hash % SUBJECT_PALETTES.length];
}
export function playVictorySound() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.09);

      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.26);
    });
  } catch {
    // অডিও ব্লক থাকলে সাইলেন্টলি ইগনোর করবে
  }
}
```


// ===================================================
// FILE: src/lib/syncManager.ts
// ===================================================

```typescript
import { offlineDb } from './offlineDb';

let isSyncing = false;

export async function queueOrSync(
  endpoint: string,
  method: 'POST' | 'PATCH' | 'PUT' | 'DELETE',
  payload: unknown
) {
  // Always queue first so nothing is lost if the device shuts down mid-request
  await offlineDb.syncQueue.add({
    endpoint,
    method,
    payload,
    createdAt: new Date().toISOString(),
    retries: 0,
  });

  if (typeof navigator !== 'undefined' && navigator.onLine) {
    await flushSyncQueue();
  }
}

export async function flushSyncQueue() {
  if (isSyncing || (typeof navigator !== 'undefined' && !navigator.onLine)) return;
  isSyncing = true;

  try {
    const items = await offlineDb.syncQueue.orderBy('createdAt').toArray();
    for (const item of items) {
      try {
        const res = await fetch(item.endpoint, {
          method: item.method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.payload),
        });

        if (res.ok && item.id !== undefined) {
          await offlineDb.syncQueue.delete(item.id);
        } else if (item.id !== undefined) {
          await offlineDb.syncQueue.update(item.id, { retries: item.retries + 1 });
        }
      } catch {
        // Network dropped mid-sync; keep remaining items safely in IndexedDB
        break;
      }
    }
  } finally {
    isSyncing = false;
  }
}

// Call this once inside a root Client Component useEffect
export function initAutoSyncListener() {
  if (typeof window === 'undefined') return () => {};
  const handleOnline = () => {
    void flushSyncQueue();
  };
  window.addEventListener('online', handleOnline);
  if (navigator.onLine) {
    void flushSyncQueue();
  }
  return () => window.removeEventListener('online', handleOnline);
}
```


// ===================================================
// FILE: src/lib/tultulDialogue.ts
// ===================================================

```typescript
import type { TultulMood } from '@/components/student/TultulMascot';

export interface DialogueContext {
  hour: number;
  hoursAway: number;
  todayMinutes: number;
  yesterdayMinutes: number;
  completedCount: number;
  totalTopics: number;
  daysToExam: number;
  isEndOfMonth: boolean;
  isStartOfMonth: boolean;
}

export interface DialogueResult {
  mood: TultulMood;
  text: string;
  tag: string;
  accent: string; // লেখার কালারফুল ট্যাগ/হাইলাইট কালার
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ==========================================
// কম্বিনেটরিয়াল স্লটসমূহ (হাজারো ইউনিক বাক্য তৈরি করবে)
// ==========================================

const OPENERS = [
  'শোনো না,',
  'এই যে,',
  'হেই বন্ধু,',
  'চ্যাম্পিয়ন,',
  'ওহে পড়ুয়া,',
  'মিয়াও!',
  'একটা কথা বলি?',
  'খুব মিস করছিলাম—',
  'আরে বাহ,',
  'মন দিয়ে শোনো,',
  'ওগো মেধাবী,',
  'এই যে হিরোইন,',
  'দাঁড়াও দাঁড়াও,',
  'একটু থামো তো,',
  'জানো একটা মজার কথা?',
  'তুলতুলের জরুরি ঘোষণা:',
  'এই দেখো কে এসেছে!',
  'অবশেষে দেখা হলো—',
  'সত্যি করে বলো তো,',
  'কান পেতে শোনো,',
];

const MICRO_ACTIONS = [
  'মাত্র ১০ মিনিট বসো, আমি পাশে আছি।',
  'ছোট একটা টপিক ছুঁয়ে দাও, ছন্দ ফিরে আসবে।',
  'বেশি নয়, আজকে শুধু শুরুটা জিতে নাও!',
  'একটা পাতা উল্টাও, বাকিটা সহজ হয়ে যাবে।',
  'তুলতুল কিন্তু তোমার সাথেই বসে পড়ছে!',
  'আজকের স্ট্রিকটা নষ্ট হতে দিও না যেন!',
  'চলো, একটু ঝালাই করে ফেলি?',
  'ফোনটা পাশে রেখে ৫ মিনিট টার্গেট নাও।',
  'এক গ্লাস পানি খেয়ে ফ্রেশ হয়ে শুরু করো।',
  'আজকে শুধু ১টা কঠিন প্রশ্ন জয় করো।',
  'বেশি চাপ নিও না, শুধু রিভিশনটা দাও।',
  'একটু নোটসটা খুলে চোখ বুলিয়ে নাও।',
  'কানবান বোর্ড থেকে ১টা কার্ড টেনে আনো!',
  'নিজেকে একটু বিশ্বাস করে শুরু করে দাও।',
];

const SIGN_OFFS = [
  'আমি কিন্তু চোখ রাখছি!',
  'তুমি পারবে, আমি জানি।',
  'চলো, আজকে ফাটিয়ে দিই!',
  'তুলতুল সবসময় তোমার টিমে।',
  'এরপর আমি একটা বড় থ্যাংকস দেব!',
  'শেষ করে আমাকে জানিও কিন্তু।',
  'হার মানা কিন্তু আমাদের ডিকশনারিতে নেই।',
  'আজকের জয়টা তোমারই হবে।',
];

// সকালের বার্তা
const MORNING_CORE = [
  'সকালের শান্ত মনে শুরু করা পড়া সারাদিনের সেরা পুঁজি।',
  'ভোরের আলোয় মস্তিষ্ক সবচেয়ে তাজা ও শার্প থাকে!',
  'আজকের প্রথম ধাপটা এখনই নিয়ে নিলে সারাদিন মন হালকা থাকবে।',
  'সকালে একটু পড়ে ফেললে সারাদিন নিজেকে চ্যাম্পিয়ন মনে হবে!',
  'রোদ উঠেছে, পাখিরা ডাকছে—এবার একটু বইয়ের পাতায় ডুব দাও।',
  'দিনের শুরুটা দারুণ হলে পুরো দিনটাই নিজের নিয়ন্ত্রণে থাকে।',
  'ঘুম জড়ানো চোখ ধুয়ে এসো, আজকে দারুণ কিছু শিখব আমরা।',
  'সকালের ৩০ মিনিট পড়া রাতের ২ ঘণ্টার সমান কাজ দেয়!',
];

const MORNING_BYE = [
  'দুপুরে আবার দেখা হবে তো?',
  'বিকালে ফিরে এসো, আমি অপেক্ষা করব!',
  'সন্ধ্যার আগে আবার একটু উঁকি দিও কিন্তু!',
  'আজকে দুপুরে একটু ব্রেক নিয়ে আবার এসো!',
];

// দুপুরের বার্তা
const AFTERNOON_CORE = [
  'দুপুরের অলসতাকে হারিয়ে দিয়েছো, সাবাশ!',
  'এখন একটু ফোকাস করলে বিকেলে নিশ্চিন্তে ঘুরতে পারবে।',
  'গরম বা ঘুম ঘুম ভাব? একটু পানি খেয়ে ১০ মিনিট বসো।',
  'দুপুরের এই সময়টা কাজে লাগাতে পারলে অনেক এগিয়ে যাবে!',
  'সবাই যখন দুপুরে অলসতা করছে, তুমি তখন নিজেকে গড়ছো।',
  'একটু হালকা মুডে পুরনো একটা অধ্যায় রিভিশন দিয়ে ফেলো।',
  'দুপুরের নিস্তব্ধতায় কঠিন টপিকও সহজ মনে হয়!',
];

// বিকালের বার্তা
const LATE_AFTERNOON_CORE = [
  'বিকালের সোনালি আলোয় একটু ফুরফুরে মেজাজে পড়তে বসো।',
  'বিকালের চা শেষ? এবার ছোট্ট একটা প্র্যাকটিস সেশন হোক।',
  'আকাশে পাখিরা বাড়ি ফিরছে, তুমিও একটু রিভিশনে ফিরে এসো।',
  'সন্ধ্যার আগেই আজকের সবচেয়ে মজার টপিকটা শেষ করে ফেলো।',
  'বিকেলটা শুধু আড্ডায় না কাটিয়ে একটু নিজেকে এগিয়ে নাও!',
];

// সন্ধ্যার বার্তা
const EVENING_CORE = [
  'সন্ধ্যার আলো নিভে আসছে, দিনের শেষ ধাপটা জিতে নাও!',
  'দিন শেষ হওয়ার আগে অন্তত একটা টপিক পকেটে পুরে ফেলো।',
  'সন্ধ্যাটা খুব সুন্দর—পড়ার জন্য একদম পারফেক্ট মুড!',
  'সন্ধ্যার পর মন শান্ত থাকে, এখন অংক বা লজিক ভালো বুঝবে।',
  'আজকে যা প্ল্যান করেছিলে, তার কতটুকু হলো একটু মিলিয়ে দেখো।',
  'বাতি জ্বলে উঠেছে—এবার তোমার ফোকাসের আলোটাও জ্বালাও!',
];

// রাতের বার্তা
const NIGHT_CORE = [
  'নীরব রাতে গভীর ফোকাস! তবে বেশি রাত জেগো না যেন।',
  'রাত হয়ে গেছে—আজকের পড়া গুছিয়ে নিয়ে শান্তিতে ঘুমাও।',
  'পড়া শেষ করে যাওয়ার আগে কথা দাও—কালকে আসবে তো?',
  'চাঁদের আলোয় আর আমার সাথে আর কতক্ষণ পড়বে?',
  'আজ যতটুকু করেছো, আলহামদুলিল্লাহ! বাকিটা কাল করব।',
  'তারা জ্বলছে আকাশে—তোমার পরিশ্রমও একদিন এভাবেই জ্বলবে।',
  'ঘুমের আগে শুধু ২টা গুরুত্বপূর্ণ পয়েন্ট চোখ বুলিয়ে নাও।',
  'বেশি ক্লান্ত লাগলে শুয়ে পড়ো, মস্তিষ্কেরও বিশ্রাম দরকার।',
];

// দীর্ঘক্ষণ পর ফিরে এলে
const AWAY_LONG_TEMPLATES = [
  (h: number) => `${h} ঘণ্টা পর তোমার সাথে দেখা হলো! এত সময় দেখা না করে থাকা যায়?`,
  (h: number) => `প্রায় ${h} ঘণ্টা আমি একাই বসেছিলাম! যাক, অবশেষে ফিরে এসেছো।`,
  (h: number) => `অভিমান করেছিলাম! ${h} ঘণ্টা কোনো খোঁজই ছিল না। এবার একটু পড়বে তো?`,
  (h: number) => `${h} ঘণ্টার বিরতি! চলো, পুরনো রাগ ভুলে নতুন করে শুরু করি।`,
  (h: number) => `হিসেব করে দেখলাম—${h} ঘণ্টা পর এলে! আমাকে কি একদম ভুলে গিয়েছিলে?`,
  (h: number) => `${h} ঘণ্টা! তুলতুলের অপেক্ষা করতে করতে ঘুমই ধরে গিয়েছিল!`,
];

// ভালো পড়লে গর্বিত বার্তা
const PROUD_TEMPLATES = [
  (m: number) => `ওয়াও! আজ ইতিমধ্যেই ${m} মিনিট পড়ে ফেলেছো—তুমি তো অপ্রতিরোধ্য!`,
  (m: number) => `সাবাশ! ${m} মিনিটের ফোকাস! একটু পানি খেয়ে চোখকে বিশ্রাম দাও।`,
  (m: number) => `দারুণ গতি! আজ ${m} মিনিট শেষ—পরীক্ষার হল তোমাকে ভয় পাবে!`,
  (m: number) => `তুলতুল গর্বিত! আজকের ${m} মিনিট তোমাকে সবার থেকে এগিয়ে রাখছে।`,
  (m: number) => `${m} মিনিট! তোমার এই পরিশ্রম দেখেই আমার মন ভালো হয়ে গেল!`,
  (m: number) => `লেজেন্ডারি! আজ ${m} মিনিট ফোকাস করে নিজেকেই ছাড়িয়ে যাচ্ছো!`,
];

// পরীক্ষার কাউন্টডাউন
const EXAM_COUNTDOWN_TEMPLATES = [
  (d: number) => `হাতে আর মাত্র ${d} দিন আছে—ভয় নয়, বুদ্ধি করে রিভিশন দাও!`,
  (d: number) => `পরীক্ষার ${d} দিন বাকি। প্রতিদিন একটু একটু করলেই সব কাভার হবে।`,
  (d: number) => `${d} দিন পর তোমার বড় পরীক্ষা—আজকের প্রতিটি মিনিট খুব দামী!`,
];

// বাস্তবতা / তাগিদ
const REALITY_CHECKS = [
  'সত্যি কথা বলি? এভাবে বিরতি নিলে পরীক্ষার দিন একটু আফসোস হতে পারে।',
  'হতাশ হয়ো না, তবে আর দেরিও কোরো না—একটা ছোট্ট শুরু এখনই দরকার।',
  'তোমার লক্ষ্যটা কিন্তু বড়! আজ ০ মিনিটে থেমে থেকো না, প্লিজ।',
  'আগামীকালের ওপর ফেলে রাখলে চাপটা আরও বাড়বে—একটু এখনই করো।',
];

const MONTH_START_LINES = [
  'নতুন মাস! এই মাসে আমরা নিজেদের আগের রেকর্ডটা ভাঙব, কী বলো?',
  'মাসের প্রথম দিন—সুন্দর একটা রুটিন দিয়ে শুরু করলে দারুণ হবে!',
  'নতুন মাস, নতুন এনার্জি! এই মাসে তুলতুল তোমাকে আরও বেশি হেল্প করবে।',
];

const MONTH_END_LINES = [
  'মাস তো প্রায় শেষ! ছোট্ট একটা রিভিশন দিয়ে মাসটাকে স্মরণীয় করে রাখো।',
  'শেষ কয়টা দিন—যা শিখেছো সব ঝালাই করে নেওয়ার সেরা সময়!',
  'মাস শেষে নিজের অগ্রগতিটা দেখে নাও, অনেক ভালো লাগবে!',
];

export function generateTultulDialogue(ctx: DialogueContext): DialogueResult {
  const opener = pick(OPENERS);
  const action = pick(MICRO_ACTIONS);
  const signOff = pick(SIGN_OFFS);

  // ১. অনেকক্ষণ (১০+ ঘণ্টা) পর ফিরে এলে
  if (ctx.hoursAway >= 10) {
    return {
      mood: 'pouting',
      tag: 'অনেকক্ষণ পর দেখা',
      accent: '#fb7185',
      text: `${opener} ${pick(AWAY_LONG_TEMPLATES)(Math.round(ctx.hoursAway))} ${action}`,
    };
  }

  // ২. আজকে খুব ভালো পড়লে (৪৫+ মিনিট)
  if (ctx.todayMinutes >= 45) {
    return {
      mood: 'proud',
      tag: 'দুর্দান্ত ফোকাস',
      accent: '#34d399',
      text: `${pick(PROUD_TEMPLATES)(ctx.todayMinutes)} ${signOff}`,
    };
  }

  // ৩. রাত ১১টা থেকে ভোর ৫টা
  if (ctx.hour >= 23 || ctx.hour < 5) {
    return {
      mood: 'sleepy',
      tag: 'রাতের কথা',
      accent: '#818cf8',
      text: `${opener} ${pick(NIGHT_CORE)} ${signOff}`,
    };
  }

  // ৪. মাসের শুরু বা শেষ
  if (ctx.isStartOfMonth && Math.random() < 0.35) {
    return {
      mood: 'happy',
      tag: 'নতুন মাস',
      accent: '#38bdf8',
      text: `${opener} ${pick(MONTH_START_LINES)} ${action}`,
    };
  }
  if (ctx.isEndOfMonth && Math.random() < 0.35) {
    return {
      mood: 'thinking',
      tag: 'মাসের শেষ',
      accent: '#fbbf24',
      text: `${opener} ${pick(MONTH_END_LINES)} ${signOff}`,
    };
  }

  // ৫. পরীক্ষার কাউন্টডাউন রিমাইন্ডার (মাঝে মাঝে)
  if (ctx.daysToExam > 0 && ctx.daysToExam <= 45 && Math.random() < 0.25) {
    return {
      mood: 'thinking',
      tag: 'পরীক্ষার রিমাইন্ডার',
      accent: '#f59e0b',
      text: `${opener} ${pick(EXAM_COUNTDOWN_TEMPLATES)(ctx.daysToExam)} ${action}`,
    };
  }

  // ৬. গতকালও পড়েনি, আজও পড়েনি (Reality check)
  if (ctx.todayMinutes === 0 && ctx.yesterdayMinutes === 0 && Math.random() < 0.45) {
    return {
      mood: 'pouting',
      tag: 'ছোট্ট তাগিদ',
      accent: '#f43f5e',
      text: `${opener} ${pick(REALITY_CHECKS)} ${action}`,
    };
  }

  // ৭. দিনের ৫টি সময় অনুযায়ী
  if (ctx.hour >= 5 && ctx.hour < 11) {
    return {
      mood: 'happy',
      tag: 'সকালের প্রেরণা',
      accent: '#facc15',
      text: `${opener} ${pick(MORNING_CORE)} ${pick(MORNING_BYE)}`,
    };
  }

  if (ctx.hour >= 11 && ctx.hour < 15.5) {
    return {
      mood: 'happy',
      tag: 'দুপুরের সেশন',
      accent: '#38bdf8',
      text: `${opener} ${pick(AFTERNOON_CORE)} ${action} ${signOff}`,
    };
  }

  if (ctx.hour >= 15.5 && ctx.hour < 17.5) {
    return {
      mood: 'happy',
      tag: 'বিকালের আলো',
      accent: '#fb923c',
      text: `${opener} ${pick(LATE_AFTERNOON_CORE)} ${action}`,
    };
  }

  return {
    mood: 'happy',
    tag: 'সন্ধ্যার আড্ডা',
    accent: '#c084fc',
    text: `${opener} ${pick(EVENING_CORE)} ${action} ${signOff}`,
  };
}
```


// ===================================================
// FILE: src/lib/utils.ts
// ===================================================

```typescript
export const toBengaliNumber = (n: number | string) => String(n);

```


// ===================================================
// FILE: src/lib/xpSystem.ts
// ===================================================

```typescript
export interface XpLevelInfo {
  level: number;
  name: string;
  minPoints: number;
  nextPoints: number;
  color: string;
  badgeEmoji: string;
  desc: string;
}

export const POINT_LEVELS: XpLevelInfo[] = [
  { level: 1, name: 'নবীন অভিযাত্রী', minPoints: 0, nextPoints: 200, color: '#10b981', badgeEmoji: '🌱', desc: 'দারুণ শুরু! ছোট ছোট ধাপে এগিয়ে যাও।' },
  { level: 2, name: 'সচেতন শিক্ষার্থী', minPoints: 200, nextPoints: 500, color: '#34d399', badgeEmoji: '📘', desc: 'তুমি নিয়মিত হওয়ার দারুণ চেষ্টা করছো।' },
  { level: 3, name: 'স্থিরচেতা', minPoints: 500, nextPoints: 900, color: '#f59e0b', badgeEmoji: '🔥', desc: 'পড়াশোনার ছন্দ এখন তোমার হাতে!' },
  { level: 4, name: 'সময়জয়ী', minPoints: 900, nextPoints: 1400, color: '#38bdf8', badgeEmoji: '⚡', desc: 'সময়কে দারুণভাবে কাজে লাগাচ্ছো।' },
  { level: 5, name: 'মনোযোগের কারিগর', minPoints: 1400, nextPoints: 2100, color: '#60a5fa', badgeEmoji: '🎯', desc: 'ফোকাস ধরে রাখা এখন তোমার অভ্যাস।' },
  { level: 6, name: 'জ্ঞানযোদ্ধা', minPoints: 2100, nextPoints: 3000, color: '#a855f7', badgeEmoji: '🛡️', desc: 'কঠিন অধ্যায়ও এখন তোমার কাছে সহজ।' },
  { level: 7, name: 'অদম্য প্রতিভা', minPoints: 3000, nextPoints: 4200, color: '#ec4899', badgeEmoji: '💎', desc: 'তোমার ধারাবাহিকতা সত্যিই প্রশংসনীয়!' },
  { level: 8, name: 'মাস্টার লার্নার', minPoints: 4200, nextPoints: 5800, color: '#fb923c', badgeEmoji: '🚀', desc: 'তুমি এখন সবার জন্য দারুণ অনুপ্রেরণা।' },
  { level: 9, name: 'সেরা পথপ্রদর্শক', minPoints: 5800, nextPoints: 8000, color: '#facc15', badgeEmoji: '👑', desc: 'সর্বোচ্চ শিখরের ঠিক এক ধাপ নিচে!' },
  { level: 10, name: 'লেজেন্ড স্কলার', minPoints: 8000, nextPoints: 12000, color: '#fbbf24', badgeEmoji: '🏆', desc: 'অসাধারণ! তুমি নিজের সেরাটা দিয়েছো!' },
];

export function getPointLevel(points: number): XpLevelInfo {
  for (let i = POINT_LEVELS.length - 1; i >= 0; i--) {
    if (points >= POINT_LEVELS[i].minPoints) return POINT_LEVELS[i];
  }
  return POINT_LEVELS[0];
}
```


// ===================================================
// FILE: src/middleware.ts
// ===================================================

```typescript
import { NextResponse, type NextRequest } from 'next/server';
import { verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

const STUDENT_PATHS = ['/dashboard', '/syllabus', '/planner', '/kanban', '/notes', '/mistakes', '/results', '/creative', '/history'];
const TEACHER_PATHS = ['/overview', '/subjects', '/assign', '/marking', '/creative-review'];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isStudentRoute = STUDENT_PATHS.some((p) => pathname.startsWith(p));
  const isTeacherRoute = TEACHER_PATHS.some((p) => pathname.startsWith(p));

  if (!isStudentRoute && !isTeacherRoute && pathname !== '/login') {
    return NextResponse.next();
  }

  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (pathname === '/login') {
    if (session) {
      const target = session.role === 'teacher' ? '/overview' : '/dashboard';
      return NextResponse.redirect(new URL(target, req.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (isTeacherRoute && session.role === 'student') {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  if (isStudentRoute && session.role === 'teacher') {
    return NextResponse.redirect(new URL('/overview', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/login',
    '/dashboard/:path*',
    '/syllabus/:path*',
    '/planner/:path*',
    '/kanban/:path*',
    '/notes/:path*',
    '/mistakes/:path*',
    '/results/:path*',
    '/creative/:path*',
    '/history/:path*',
    '/overview/:path*',
    '/subjects/:path*',
    '/assign/:path*',
    '/marking/:path*',
    '/creative-review/:path*',
  ],
};
```


// ===================================================
// FILE: src/models/Assignment.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IAssignment extends Document {
  teacherId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  topicId?: mongoose.Types.ObjectId;
  instruction: string;
  dueDate: Date;
  status: 'assigned' | 'submitted' | 'reviewed';
}

const AssignmentSchema = new Schema<IAssignment>(
  {
    teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    topicId: { type: Schema.Types.ObjectId, ref: 'Topic' },
    instruction: { type: String, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['assigned', 'submitted', 'reviewed'], default: 'assigned' },
  },
  { timestamps: true }
);

export default mongoose.models.Assignment ||
  mongoose.model<IAssignment>('Assignment', AssignmentSchema);
```


// ===================================================
// FILE: src/models/Chapter.ts
// ===================================================

```typescript
import mongoose, { Schema, type Document } from 'mongoose';

export interface IChapter extends Document {
  studentId: string;
  subjectId: mongoose.Types.ObjectId;
  title: string;
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

const ChapterSchema = new Schema<IChapter>(
  {
    studentId: { type: String, required: true, index: true, default: 'STD-2026-01' },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true, index: true },
    title: { type: String, required: true, trim: true },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Chapter || mongoose.model<IChapter>('Chapter', ChapterSchema);
```


// ===================================================
// FILE: src/models/CreativePost.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface ICreativePost extends Document {
  studentId: mongoose.Types.ObjectId;
  category: 'কবিতা' | 'গল্প' | 'প্রবন্ধ';
  title: string;
  body: string;
  teacherMarks?: number;
  teacherFeedback?: string;
}

const CreativePostSchema = new Schema<ICreativePost>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    category: { type: String, enum: ['কবিতা', 'গল্প', 'প্রবন্ধ'], default: 'কবিতা' },
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    teacherMarks: { type: Number },
    teacherFeedback: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.CreativePost ||
  mongoose.model<ICreativePost>('CreativePost', CreativePostSchema);
```


// ===================================================
// FILE: src/models/DailyQuote.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IDailyQuote extends Document {
  type: 'islamic' | 'story';
  title: string;
  body: string;
  sourceOrChallenge: string;
}

const DailyQuoteSchema = new Schema<IDailyQuote>(
  {
    type: { type: String, enum: ['islamic', 'story'], required: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    sourceOrChallenge: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.DailyQuote ||
  mongoose.model<IDailyQuote>('DailyQuote', DailyQuoteSchema);
```


// ===================================================
// FILE: src/models/DailySnapshot.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IDailySnapshot extends Document {
  studentId: string;
  date: string; // YYYY-MM-DD
  overallPercent: number;
  totalMinutes: number;
  kanbanHistory: {
    topicId: mongoose.Types.ObjectId;
    fromStatus: string;
    toStatus: string;
    changedAt: Date;
  }[];
  teacherReactions: {
    teacherId: mongoose.Types.ObjectId;
    reaction: string; // e.g., '🔥', '👏', '💪', '❤️'
    comment: string;
    createdAt: Date;
  }[];
}

const DailySnapshotSchema = new Schema<IDailySnapshot>(
  {
    studentId: { type: String, required: true, index: true },
    date: { type: String, required: true },
    overallPercent: { type: Number, default: 0 },
    totalMinutes: { type: Number, default: 0 },
    kanbanHistory: [
      {
        topicId: { type: Schema.Types.ObjectId, ref: 'Topic', required: true },
        fromStatus: { type: String, required: true },
        toStatus: { type: String, required: true },
        changedAt: { type: Date, default: Date.now },
      },
    ],
    teacherReactions: [
      {
        teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        reaction: { type: String, required: true },
        comment: { type: String, default: '' },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

DailySnapshotSchema.index({ studentId: 1, date: 1 }, { unique: true });

export default mongoose.models.DailySnapshot ||
  mongoose.model<IDailySnapshot>('DailySnapshot', DailySnapshotSchema);
```


// ===================================================
// FILE: src/models/ExamMark.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IExamMark extends Document {
  studentId: mongoose.Types.ObjectId;
  teacherId?: mongoose.Types.ObjectId;
  topicId: mongoose.Types.ObjectId;
  type: 'manual' | 'mcq' | 'short' | 'long' | 'assignment';
  fullMarks: number;
  obtainedMarks: number;
  feedback: string;
  examDate: Date;
}

const ExamMarkSchema = new Schema<IExamMark>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    teacherId: { type: Schema.Types.ObjectId, ref: 'User' },
    topicId: { type: Schema.Types.ObjectId, ref: 'Topic', required: true, index: true },
    type: {
      type: String,
      enum: ['manual', 'mcq', 'short', 'long', 'assignment'],
      default: 'manual',
    },
    fullMarks: { type: Number, default: 10 },
    obtainedMarks: { type: Number, required: true },
    feedback: { type: String, default: '' },
    examDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.ExamMark ||
  mongoose.model<IExamMark>('ExamMark', ExamMarkSchema);
```


// ===================================================
// FILE: src/models/KanbanTask.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IKanbanTask extends Document {
  studentId: string;
  topicId: mongoose.Types.ObjectId;
  targetId?: mongoose.Types.ObjectId;
  status: 'planned' | 'reading' | 'done';
  orderIndex: number;
}

const KanbanTaskSchema = new Schema<IKanbanTask>(
  {
    studentId: { type: String, required: true, index: true },
    topicId: { type: Schema.Types.ObjectId, ref: 'Topic', required: true },
    targetId: { type: Schema.Types.ObjectId, ref: 'Target' },
    status: { type: String, enum: ['planned', 'reading', 'done'], default: 'planned', index: true },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.KanbanTask ||
  mongoose.model<IKanbanTask>('KanbanTask', KanbanTaskSchema);
```


// ===================================================
// FILE: src/models/StudySession.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IStudySession extends Document {
  studentId: mongoose.Types.ObjectId;
  topicId?: mongoose.Types.ObjectId;
  subjectId?: mongoose.Types.ObjectId;
  teacherId?: mongoose.Types.ObjectId;
  startTime: Date;
  endTime: Date;
  durationSeconds: number;
  mode: 'timer' | 'stopwatch';
  date: string; // YYYY-MM-DD
}

const StudySessionSchema = new Schema<IStudySession>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    topicId: { type: Schema.Types.ObjectId, ref: 'Topic' },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
    teacherId: { type: Schema.Types.ObjectId, ref: 'User' },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    durationSeconds: { type: Number, required: true, min: 1 },
    mode: { type: String, enum: ['timer', 'stopwatch'], default: 'timer' },
    date: { type: String, required: true, index: true },
  },
  { timestamps: true }
);

export default mongoose.models.StudySession ||
  mongoose.model<IStudySession>('StudySession', StudySessionSchema);
```


// ===================================================
// FILE: src/models/Subject.ts
// ===================================================

```typescript
import mongoose, { Schema, type Document } from 'mongoose';

export interface ISubject extends Document {
  studentId: string;
  title: string;
  type: 'academic' | 'skill';
  isGlobal: boolean;
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema = new Schema<ISubject>(
  {
    studentId: { type: String, required: true, index: true, default: 'STD-2026-01' },
    title: { type: String, required: true, trim: true },
    type: { type: String, enum: ['academic', 'skill'], default: 'academic' },
    isGlobal: { type: Boolean, default: false },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Subject || mongoose.model<ISubject>('Subject', SubjectSchema);
```


// ===================================================
// FILE: src/models/Target.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface ITarget extends Document {
  studentId: mongoose.Types.ObjectId;
  title: string;
  durationType: 'weekly' | 'monthly' | 'custom';
  startDate: Date;
  endDate: Date;
  topicIds: mongoose.Types.ObjectId[];
}

const TargetSchema = new Schema<ITarget>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    durationType: { type: String, enum: ['weekly', 'monthly', 'custom'], default: 'weekly' },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    topicIds: [{ type: Schema.Types.ObjectId, ref: 'Topic' }],
  },
  { timestamps: true }
);

export default mongoose.models.Target || mongoose.model<ITarget>('Target', TargetSchema);
```


// ===================================================
// FILE: src/models/Topic.ts
// ===================================================

```typescript
import mongoose, { Schema, type Document } from 'mongoose';

export interface ITopic extends Document {
  studentId: string;
  subjectId: mongoose.Types.ObjectId;
  chapterId: mongoose.Types.ObjectId;
  title: string;
  estimatedHours: number;
  defaultFullMarks: number;
  globalNote: string;
  lesson: {
    text: string;
    videoUrl: string;
    resourceUrl: string;
  };
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

const TopicSchema = new Schema<ITopic>(
  {
    studentId: { type: String, required: true, index: true, default: 'STD-2026-01' },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true, index: true },
    chapterId: { type: Schema.Types.ObjectId, ref: 'Chapter', required: true, index: true },
    title: { type: String, required: true, trim: true },
    estimatedHours: { type: Number, default: 1 },
    defaultFullMarks: { type: Number, default: 10 },
    globalNote: { type: String, default: '' },
    lesson: {
      text: { type: String, default: '' },
      videoUrl: { type: String, default: '' },
      resourceUrl: { type: String, default: '' },
    },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Topic || mongoose.model<ITopic>('Topic', TopicSchema);
```


// ===================================================
// FILE: src/models/TopicProgress.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface ITopicProgress extends Document {
  studentId: mongoose.Types.ObjectId;
  topicId: mongoose.Types.ObjectId;
  chapterId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  isCompleted: boolean;
  totalTimeSpentSec: number;
  personalNote: string;
}

const TopicProgressSchema = new Schema<ITopicProgress>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    topicId: { type: Schema.Types.ObjectId, ref: 'Topic', required: true },
    chapterId: { type: Schema.Types.ObjectId, ref: 'Chapter', required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true, index: true },
    isCompleted: { type: Boolean, default: false },
    totalTimeSpentSec: { type: Number, default: 0 },
    personalNote: { type: String, default: '' },
  },
  { timestamps: true }
);

TopicProgressSchema.index({ studentId: 1, topicId: 1 }, { unique: true });

export default mongoose.models.TopicProgress ||
  mongoose.model<ITopicProgress>('TopicProgress', TopicProgressSchema);
```


// ===================================================
// FILE: src/models/User.ts
// ===================================================

```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  userCode: string; // e.g., STD-2026-01 or TCH-101
  name: string;
  email: string;
  passwordHash: string;
  role: 'student' | 'teacher' | 'admin';
  assignedTeacherIds: mongoose.Types.ObjectId[];
  examDate?: Date;
  dailyTargetMinutes: number; // default 448 min (7h 28m)
  streakCount: number;
  streakFreezeLeft: number;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    userCode: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
    assignedTeacherIds: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    examDate: { type: Date },
    dailyTargetMinutes: { type: Number, default: 448 },
    streakCount: { type: Number, default: 0 },
    streakFreezeLeft: { type: Number, default: 2 },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
```


// ===================================================
// FILE: src/types/index.ts
// ===================================================

```typescript
export type UserRole = 'student' | 'teacher' | 'admin';

```


// ===================================================
// FILE: tsconfig.json
// ===================================================

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```
