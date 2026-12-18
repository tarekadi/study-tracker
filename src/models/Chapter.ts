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