import express from 'express';
import UserProfile from '../models/UserProfile.js';
import ChatMessage from '../models/ChatMessage.js';
import inMemoryStore from '../storage/inMemoryStore.js';

const router = express.Router();

// Get user statistics and progress
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!process.env.MONGODB_URI) {
      // Use in-memory store
      const stats = inMemoryStore.getUserStats(userId);
      return res.json({ stats });
    }
    
    const profile = await UserProfile.findOne({ userId });
    
    if (!profile) {
      return res.status(404).json({ error: 'User profile not found' });
    }
    
    // Get emotion breakdown
    const emotionBreakdown = await ChatMessage.aggregate([
      { $match: { userId, sender: 'user' } },
      { $group: {
        _id: '$classification.emotion',
        count: { $sum: 1 }
      }},
      { $sort: { count: -1 } }
    ]);
    
    res.json({
      stats: {
        totalMessages: profile.totalMessages,
        averageClarity: Math.round(profile.averageClarity),
        averageAlexithymia: Math.round(profile.averageAlexithymia),
        progressData: profile.progressData.slice(-30), // Last 30 days
        emotionBreakdown: emotionBreakdown.map(e => ({
          emotion: e._id ? e._id.replace('emotion.', '') : 'unknown',
          count: e.count
        })),
        lastActive: profile.lastActive
      }
    });
    
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get overall system statistics (for research/admin)
router.get('/system/overview', async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) {
      return res.json({ stats: {} });
    }
    
    const totalUsers = await UserProfile.countDocuments();
    const totalMessages = await ChatMessage.countDocuments();
    const avgAlexithymia = await UserProfile.aggregate([
      { $group: { _id: null, avg: { $avg: '$averageAlexithymia' } } }
    ]);
    
    res.json({
      stats: {
        totalUsers,
        totalMessages,
        averageAlexithymiaScore: avgAlexithymia[0]?.avg || 0
      }
    });
    
  } catch (error) {
    console.error('System stats error:', error);
    res.status(500).json({ error: 'Failed to fetch system statistics' });
  }
});

export default router;

