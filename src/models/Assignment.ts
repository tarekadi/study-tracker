import mongoose, { Schema, Document } from 'mongoose';

export interface IAssignment extends Document {
  teacherId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  topicId?: mongoose.Types.ObjectId;
  instruction: string;
  dueDate: Date;
  status: 'assigned' | 'submitted' | 'reviewed';
}

const AssignmentSchema = new Schema<IAssignment>(
  {
    teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    topicId: { type: Schema.Types.ObjectId, ref: 'Topic' },
    instruction: { type: String, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['assigned', 'submitted', 'reviewed'], default: 'assigned' },
  },
  { timestamps: true }
);

export default mongoose.models.Assignment ||
  mongoose.model<IAssignment>('Assignment', AssignmentSchema);