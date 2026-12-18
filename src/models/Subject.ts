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