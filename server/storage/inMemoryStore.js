// In-memory storage for when MongoDB is not available
class InMemoryStore {
  constructor() {
    this.users = new Map(); // userId -> { profile, messages }
  }

  // Initialize user
  initUser(userId) {
    if (!this.users.has(userId)) {
      this.users.set(userId, {
        profile: {
          userId,
          totalMessages: 0,
          averageClarity: 0,
          averageAlexithymia: 0,
          progressData: [],
          consentGiven: false,
          createdAt: new Date(),
          lastActive: new Date()
        },
        messages: []
      });
    }
  }

  // Save message
  saveMessage(userId, message, classification, scores) {
    this.initUser(userId);
    const user = this.users.get(userId);
    
    user.messages.push({
      userId,
      message,
      classification,
      scores,
      timestamp: new Date()
    });

    // Update profile statistics
    const profile = user.profile;
    profile.totalMessages++;
    
    // Calculate new averages
    profile.averageClarity = 
      ((profile.averageClarity * (profile.totalMessages - 1)) + scores.clarityPercent) / profile.totalMessages;
    profile.averageAlexithymia = 
      ((profile.averageAlexithymia * (profile.totalMessages - 1)) + scores.alexithymiaScore) / profile.totalMessages;
    
    // Update progress data (daily aggregate)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const existingProgress = profile.progressData.find(
      p => new Date(p.date).getTime() === today.getTime()
    );
    
    if (existingProgress) {
      existingProgress.alexithymiaScore = profile.averageAlexithymia;
      existingProgress.clarityScore = profile.averageClarity;
      existingProgress.messageCount++;
    } else {
      profile.progressData.push({
        date: today,
        alexithymiaScore: scores.alexithymiaScore,
        clarityScore: scores.clarityPercent,
        messageCount: 1
      });
    }
    
    profile.lastActive = new Date();
  }

  // Get user profile
  getUserProfile(userId) {
    this.initUser(userId);
    return this.users.get(userId).profile;
  }

  // Get user messages
  getUserMessages(userId) {
    this.initUser(userId);
    return this.users.get(userId).messages;
  }

  // Get user statistics
  getUserStats(userId) {
    this.initUser(userId);
    const user = this.users.get(userId);
    const profile = user.profile;
    
    // Calculate emotion breakdown
    const emotionCounts = {};
    user.messages.forEach(msg => {
      const emotion = msg.classification.emotion || 'unknown';
      emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
    });
    
    const emotionBreakdown = Object.entries(emotionCounts)
      .map(([emotion, count]) => ({
        emotion: emotion.replace('emotion.', ''),
        count
      }))
      .sort((a, b) => b.count - a.count);
    
    return {
      totalMessages: profile.totalMessages,
      averageClarity: Math.round(profile.averageClarity),
      averageAlexithymia: Math.round(profile.averageAlexithymia),
      progressData: profile.progressData.slice(-30),
      emotionBreakdown,
      lastActive: profile.lastActive
    };
  }

  // Update consent
  updateConsent(userId, consent) {
    this.initUser(userId);
    this.users.get(userId).profile.consentGiven = consent;
  }
}

// Singleton instance
const store = new InMemoryStore();

export default store;

