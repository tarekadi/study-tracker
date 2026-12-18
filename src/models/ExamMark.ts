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