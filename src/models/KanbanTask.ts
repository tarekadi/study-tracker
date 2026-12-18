import mongoose, { Schema, Document } from 'mongoose';

export interface IKanbanTask extends Document {
  studentId: string;
  topicId: mongoose.Types.ObjectId;
  targetId?: mongoose.Types.ObjectId;
  status: 'planned' | 'reading' | 'done';
  orderIndex: number;
}

const KanbanTaskSchema = new Schema<IKanbanTask>(
  {
    studentId: { type: String, required: true, index: true },
    topicId: { type: Schema.Types.ObjectId, ref: 'Topic', required: true },
    targetId: { type: Schema.Types.ObjectId, ref: 'Target' },
    status: { type: String, enum: ['planned', 'reading', 'done'], default: 'planned', index: true },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.KanbanTask ||
  mongoose.model<IKanbanTask>('KanbanTask', KanbanTaskSchema);