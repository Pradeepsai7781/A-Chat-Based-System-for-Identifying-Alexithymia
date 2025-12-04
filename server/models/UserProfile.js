import mongoose from 'mongoose';

const userProfileSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  consentGiven: {
    type: Boolean,
    default: false
  },
  totalMessages: {
    type: Number,
    default: 0
  },
  averageClarity: {
    type: Number,
    default: 0
  },
  averageAlexithymia: {
    type: Number,
    default: 0
  },
  progressData: [{
    date: Date,
    clarityScore: Number,
    alexithymiaScore: Number,
    messageCount: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastActive: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('UserProfile', userProfileSchema);

