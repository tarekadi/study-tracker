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