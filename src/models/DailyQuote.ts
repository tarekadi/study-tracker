import mongoose, { Schema, Document } from 'mongoose';

export interface IDailyQuote extends Document {
  type: 'islamic' | 'story';
  title: string;
  body: string;
  sourceOrChallenge: string;
}

const DailyQuoteSchema = new Schema<IDailyQuote>(
  {
    type: { type: String, enum: ['islamic', 'story'], required: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    sourceOrChallenge: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.DailyQuote ||
  mongoose.model<IDailyQuote>('DailyQuote', DailyQuoteSchema);