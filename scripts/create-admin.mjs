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