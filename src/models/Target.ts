import mongoose, { Schema, Document } from 'mongoose';

export interface ITarget extends Document {
  studentId: mongoose.Types.ObjectId;
  title: string;
  durationType: 'weekly' | 'monthly' | 'custom';
  startDate: Date;
  endDate: Date;
  topicIds: mongoose.Types.ObjectId[];
}

const TargetSchema = new Schema<ITarget>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    durationType: { type: String, enum: ['weekly', 'monthly', 'custom'], default: 'weekly' },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    topicIds: [{ type: Schema.Types.ObjectId, ref: 'Topic' }],
  },
  { timestamps: true }
);

export default mongoose.models.Target || mongoose.model<ITarget>('Target', TargetSchema);