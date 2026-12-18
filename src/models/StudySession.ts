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