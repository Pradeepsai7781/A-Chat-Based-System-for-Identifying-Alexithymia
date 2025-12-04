import express from 'express';
import ChatMessage from '../models/ChatMessage.js';
import UserProfile from '../models/UserProfile.js';
import scoringModule from '../nlp/scoringModule.js';
import responseGenerator from '../nlp/responseGenerator.js';
import { v4 as uuidv4 } from 'uuid';
import inMemoryStore from '../storage/inMemoryStore.js';

const router = express.Router();

// Initialize or get user ID
router.post('/init', async (req, res) => {
  try {
    const userId = uuidv4();
    
    // Create user profile (if using DB)
    if (process.env.MONGODB_URI) {
      const profile = new UserProfile({
        userId,
        consentGiven: false
      });
      await profile.save();
    }
    
    res.json({
      userId,
      message: responseGenerator.getConsentMessage()
    });
  } catch (error) {
    console.error('Init error:', error);
    res.status(500).json({ error: 'Failed to initialize chat' });
  }
});

// Update consent
router.post('/consent', async (req, res) => {
  try {
    const { userId, consent } = req.body;
    
    if (process.env.MONGODB_URI && userId) {
      await UserProfile.findOneAndUpdate(
        { userId },
        { consentGiven: consent },
        { upsert: true }
      );
    } else {
      // Use in-memory store
      inMemoryStore.updateConsent(userId, consent);
    }
    
    res.json({
      success: true,
      message: consent ? responseGenerator.getWelcomeMessage() : null
    });
  } catch (error) {
    console.error('Consent error:', error);
    res.status(500).json({ error: 'Failed to update consent' });
  }
});

// Main chat endpoint
router.post('/', async (req, res) => {
  try {
    const { message, userId } = req.body;
    
    if (!message || !userId) {
      return res.status(400).json({ error: 'Message and userId are required' });
    }
    
    // Analyze the message
    const scores = await scoringModule.calculateScores(message);
    
    // Generate response
    const botResponse = responseGenerator.generateResponse(
      scores.classification,
      scores.features,
      scores.alexithymiaScore
    );
    
    // Get score interpretation
    const interpretation = scoringModule.interpretScore(scores.alexithymiaScore);
    
    // Save user message to DB (if available) or in-memory store
    if (process.env.MONGODB_URI) {
      try {
        const userMessage = new ChatMessage({
          userId,
          message,
          sender: 'user',
          classification: {
            emotion: scores.classification.emotion,
            confidence: scores.classification.confidence,
            isVague: scores.classification.isVague
          },
          scores: {
            clarityPercent: scores.clarityPercent,
            alexithymiaScore: scores.alexithymiaScore,
            emotionWordRatio: scores.features.emotionWordRatio,
            features: {
              pronounCount: scores.features.pronounCount,
              sentenceLength: scores.features.sentenceLength,
              somaticWords: scores.features.somaticWords,
              punctuationScore: scores.features.punctuationScore
            }
          }
        });
        await userMessage.save();
        
        // Save bot response
        const botMessage = new ChatMessage({
          userId,
          message: botResponse.message,
          sender: 'bot',
          classification: scores.classification,
          scores: {
            clarityPercent: scores.clarityPercent,
            alexithymiaScore: scores.alexithymiaScore
          }
        });
        await botMessage.save();
        
        // Update user profile
        await updateUserProfile(userId, scores.alexithymiaScore, scores.clarityPercent);
      } catch (dbError) {
        console.warn('Database save failed (continuing without persistence):', dbError.message);
      }
    } else {
      // Use in-memory store
      inMemoryStore.saveMessage(userId, message, {
        emotion: scores.classification.emotion,
        confidence: scores.classification.confidence,
        isVague: scores.classification.isVague
      }, {
        clarityPercent: scores.clarityPercent,
        alexithymiaScore: scores.alexithymiaScore
      });
    }
    
    // Return response
    res.json({
      response: botResponse,
      scores: {
        clarityPercent: scores.clarityPercent,
        alexithymiaScore: scores.alexithymiaScore,
        interpretation
      },
      classification: {
        emotion: scores.classification.emotion.replace('emotion.', ''),
        confidence: Math.round(scores.classification.confidence * 100)
      }
    });
    
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to process message',
      message: 'Sorry, I encountered an error. Please try again.'
    });
  }
});

// Get chat history
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const limit = parseInt(req.query.limit) || 50;
    
    if (!process.env.MONGODB_URI) {
      return res.json({ history: [] });
    }
    
    const history = await ChatMessage.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .select('-__v');
    
    res.json({ history: history.reverse() });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Helper function to update user profile statistics
async function updateUserProfile(userId, alexithymiaScore, clarityPercent) {
  try {
    const profile = await UserProfile.findOne({ userId });
    
    if (!profile) return;
    
    const totalMessages = profile.totalMessages + 1;
    const newAvgAlexithymia = ((profile.averageAlexithymia * profile.totalMessages) + alexithymiaScore) / totalMessages;
    const newAvgClarity = ((profile.averageClarity * profile.totalMessages) + clarityPercent) / totalMessages;
    
    // Add to progress data (daily aggregate)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const existingProgress = profile.progressData.find(
      p => p.date.getTime() === today.getTime()
    );
    
    if (existingProgress) {
      existingProgress.alexithymiaScore = newAvgAlexithymia;
      existingProgress.clarityScore = newAvgClarity;
      existingProgress.messageCount += 1;
    } else {
      profile.progressData.push({
        date: today,
        alexithymiaScore: alexithymiaScore,
        clarityScore: clarityPercent,
        messageCount: 1
      });
    }
    
    profile.totalMessages = totalMessages;
    profile.averageAlexithymia = newAvgAlexithymia;
    profile.averageClarity = newAvgClarity;
    profile.lastActive = new Date();
    
    await profile.save();
  } catch (error) {
    console.error('Profile update error:', error);
  }
}

export default router;

