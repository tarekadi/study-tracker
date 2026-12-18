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