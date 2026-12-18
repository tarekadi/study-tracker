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