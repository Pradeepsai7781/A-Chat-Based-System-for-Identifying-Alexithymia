import { 
  emotionLexicon, 
  vagueIndicators, 
  somaticWords, 
  firstPersonPronouns,
  crisisKeywords 
} from './lexicons.js';

class FeatureExtractor {
  extractFeatures(text) {
    const lowerText = text.toLowerCase();
    const words = lowerText.split(/\s+/);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    return {
      // 1. Emotion word ratio
      emotionWordRatio: this.calculateEmotionWordRatio(words),
      
      // 2. Vague language indicators
      vagueScore: this.calculateVagueScore(lowerText),
      
      // 3. Pronoun usage (self-reference)
      pronounCount: this.countPronouns(words),
      
      // 4. Sentence complexity
      sentenceLength: this.calculateAverageSentenceLength(words, sentences),
      
      // 5. Somatic word usage
      somaticWords: this.countSomaticWords(words),
      
      // 6. Punctuation and emphasis
      punctuationScore: this.calculatePunctuationScore(text),
      
      // 7. Crisis detection
      hasCrisisIndicators: this.detectCrisis(lowerText)
    };
  }

  calculateEmotionWordRatio(words) {
    let emotionWordCount = 0;
    const totalWords = words.length;
    
    if (totalWords === 0) return 0;
    
    // Check each word against all emotion categories
    for (const word of words) {
      for (const category in emotionLexicon) {
        if (emotionLexicon[category].includes(word)) {
          emotionWordCount++;
          break; // Count each word only once
        }
      }
    }
    
    return emotionWordCount / totalWords;
  }

  calculateVagueScore(text) {
    let vagueCount = 0;
    
    for (const indicator of vagueIndicators) {
      if (text.includes(indicator)) {
        vagueCount++;
      }
    }
    
    // Normalize by number of indicators checked
    return Math.min(vagueCount / 3, 1); // Cap at 1
  }

  countPronouns(words) {
    let count = 0;
    for (const word of words) {
      if (firstPersonPronouns.includes(word)) {
        count++;
      }
    }
    return count;
  }

  calculateAverageSentenceLength(words, sentences) {
    if (sentences.length === 0) return 0;
    return words.length / sentences.length;
  }

  countSomaticWords(words) {
    let count = 0;
    for (const word of words) {
      if (somaticWords.includes(word)) {
        count++;
      }
    }
    return count;
  }

  calculatePunctuationScore(text) {
    // Count exclamation marks and question marks (emotional intensity)
    const exclamations = (text.match(/!/g) || []).length;
    const questions = (text.match(/\?/g) || []).length;
    const capitals = (text.match(/[A-Z]/g) || []).length;
    
    // Normalize to 0-1 scale
    const score = Math.min((exclamations + questions * 0.5 + capitals * 0.1) / 10, 1);
    return score;
  }

  detectCrisis(text) {
    for (const keyword of crisisKeywords) {
      if (text.includes(keyword)) {
        return true;
      }
    }
    return false;
  }
}

export default new FeatureExtractor();

