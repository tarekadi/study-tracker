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