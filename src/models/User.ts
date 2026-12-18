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