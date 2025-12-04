import featureExtractor from './featureExtractor.js';
import classifier from './classifier.js';

class ScoringModule {
  async calculateScores(text) {
    // Extract linguistic features
    const features = featureExtractor.extractFeatures(text);
    
    // Get emotion classification
    const classification = await classifier.classify(text);
    
    // Calculate clarity score (0-100)
    const clarityPercent = this.calculateClarity(classification, features);
    
    // Calculate alexithymia score (inverse of clarity)
    const alexithymiaScore = 100 - clarityPercent;
    
    return {
      clarityPercent: Math.round(clarityPercent),
      alexithymiaScore: Math.round(alexithymiaScore),
      classification,
      features
    };
  }

  calculateClarity(classification, features) {
    // Multi-factor clarity calculation
    
    // 1. Classifier confidence (40% weight)
    // Higher confidence in specific emotions = higher clarity
    // But if it's "vague", penalize
    let classifierScore;
    if (classification.isVague) {
      classifierScore = (1 - classification.confidence) * 0.3; // Low score for vague
    } else if (classification.emotion === 'emotion.neutral') {
      classifierScore = 0.5; // Neutral baseline
    } else {
      classifierScore = classification.confidence; // High confidence = high clarity
    }
    
    // 2. Emotion word ratio (30% weight)
    const emotionWordScore = features.emotionWordRatio * 100;
    
    // 3. Vague language penalty (15% weight)
    const vaguenessPenalty = (1 - features.vagueScore) * 100;
    
    // 4. Self-reference bonus (10% weight)
    // More "I" statements suggest emotional awareness
    const pronounScore = Math.min(features.pronounCount * 10, 100);
    
    // 5. Punctuation/emphasis (5% weight)
    const punctuationScore = features.punctuationScore * 100;
    
    // Weighted average
    const clarity = (
      classifierScore * 100 * 0.40 +
      emotionWordScore * 0.30 +
      vaguenessPenalty * 0.15 +
      pronounScore * 0.10 +
      punctuationScore * 0.05
    );
    
    // Clamp between 0 and 100
    return Math.max(0, Math.min(100, clarity));
  }

  interpretScore(alexithymiaScore) {
    if (alexithymiaScore < 30) {
      return {
        level: 'low',
        description: 'High emotional clarity',
        color: 'green'
      };
    } else if (alexithymiaScore < 50) {
      return {
        level: 'mild',
        description: 'Moderate emotional awareness',
        color: 'yellow'
      };
    } else if (alexithymiaScore < 70) {
      return {
        level: 'moderate',
        description: 'Difficulty identifying emotions',
        color: 'orange'
      };
    } else {
      return {
        level: 'high',
        description: 'Significant difficulty with emotions',
        color: 'red'
      };
    }
  }
}

export default new ScoringModule();

