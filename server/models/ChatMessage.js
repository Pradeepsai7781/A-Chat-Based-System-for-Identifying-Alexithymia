import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  message: {
    type: String,
    required: true
  },
  sender: {
    type: String,
    enum: ['user', 'bot'],
    required: true
  },
  classification: {
    emotion: String,
    confidence: Number,
    isVague: Boolean
  },
  scores: {
    clarityPercent: Number,
    alexithymiaScore: Number,
    emotionWordRatio: Number,
    features: {
      pronounCount: Number,
      sentenceLength: Number,
      somaticWords: Number,
      punctuationScore: Number
    }
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
});

// Index for efficient querying
chatMessageSchema.index({ userId: 1, timestamp: -1 });

export default mongoose.model('ChatMessage', chatMessageSchema);

