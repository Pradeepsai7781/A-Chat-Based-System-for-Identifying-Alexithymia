import { NlpManager } from 'node-nlp';
import { emotionLexicon } from './lexicons.js';

class EmotionClassifier {
  constructor() {
    this.manager = null;
    this.isInitialized = false;
  }

  async initialize() {
    if (this.isInitialized) return;

    console.log('🧠 Initializing NLP model...');
    
    this.manager = new NlpManager({ 
      languages: ['en'],
      forceNER: true,
      nlu: { log: false }
    });

    // Train with seed examples
    await this.trainModel();
    await this.manager.train();
    
    this.isInitialized = true;
    console.log('✅ NLP model initialized and trained');
  }

  async trainModel() {
    // HAPPY emotion examples
    this.manager.addDocument('en', 'I feel really happy today', 'emotion.happy');
    this.manager.addDocument('en', 'I am so joyful and excited', 'emotion.happy');
    this.manager.addDocument('en', 'This makes me really happy', 'emotion.happy');
    this.manager.addDocument('en', 'I feel great and cheerful', 'emotion.happy');
    this.manager.addDocument('en', 'I am delighted about this', 'emotion.happy');

    // SAD emotion examples
    this.manager.addDocument('en', 'I feel sad and down', 'emotion.sad');
    this.manager.addDocument('en', 'I am feeling really depressed', 'emotion.sad');
    this.manager.addDocument('en', 'This makes me feel sad', 'emotion.sad');
    this.manager.addDocument('en', 'I feel miserable and lonely', 'emotion.sad');
    this.manager.addDocument('en', 'I am heartbroken', 'emotion.sad');

    // ANGRY emotion examples
    this.manager.addDocument('en', 'I am so angry right now', 'emotion.angry');
    this.manager.addDocument('en', 'This makes me furious', 'emotion.angry');
    this.manager.addDocument('en', 'I feel really mad and frustrated', 'emotion.angry');
    this.manager.addDocument('en', 'I am irritated and upset', 'emotion.angry');
    this.manager.addDocument('en', 'I am enraged about this', 'emotion.angry');

    // ANXIETY emotion examples
    this.manager.addDocument('en', 'I feel anxious and nervous', 'emotion.anxiety');
    this.manager.addDocument('en', 'I am worried and stressed', 'emotion.anxiety');
    this.manager.addDocument('en', 'This makes me feel panicked', 'emotion.anxiety');
    this.manager.addDocument('en', 'I feel uneasy and tense', 'emotion.anxiety');
    this.manager.addDocument('en', 'I am feeling overwhelmed', 'emotion.anxiety');

    // FEAR emotion examples
    this.manager.addDocument('en', 'I feel scared and afraid', 'emotion.fear');
    this.manager.addDocument('en', 'I am terrified', 'emotion.fear');
    this.manager.addDocument('en', 'This frightens me', 'emotion.fear');
    this.manager.addDocument('en', 'I feel threatened', 'emotion.fear');

    // VAGUE/Alexithymic examples
    this.manager.addDocument('en', 'I don\'t know how I feel', 'emotion.vague');
    this.manager.addDocument('en', 'It\'s weird I guess', 'emotion.vague');
    this.manager.addDocument('en', 'I feel off somehow', 'emotion.vague');
    this.manager.addDocument('en', 'Something is wrong but I can\'t explain', 'emotion.vague');
    this.manager.addDocument('en', 'I just feel bad', 'emotion.vague');
    this.manager.addDocument('en', 'It\'s hard to describe', 'emotion.vague');
    this.manager.addDocument('en', 'I feel something but I don\'t know what', 'emotion.vague');
    this.manager.addDocument('en', 'My body feels strange', 'emotion.vague');
    this.manager.addDocument('en', 'I feel uncomfortable', 'emotion.vague');
    this.manager.addDocument('en', 'I don\'t really feel anything', 'emotion.vague');

    // NEUTRAL examples
    this.manager.addDocument('en', 'I went to the store today', 'emotion.neutral');
    this.manager.addDocument('en', 'The weather is nice', 'emotion.neutral');
    this.manager.addDocument('en', 'I had lunch at noon', 'emotion.neutral');
    this.manager.addDocument('en', 'I am working on a project', 'emotion.neutral');

    // Add responses for each emotion
    this.manager.addAnswer('en', 'emotion.happy', 'I\'m glad you\'re feeling happy! What specifically brought you this joy?');
    this.manager.addAnswer('en', 'emotion.sad', 'It sounds like you\'re feeling sad. Can you tell me more about what\'s weighing on you?');
    this.manager.addAnswer('en', 'emotion.angry', 'I hear that you\'re feeling angry. What triggered these feelings?');
    this.manager.addAnswer('en', 'emotion.anxiety', 'It seems like you\'re feeling anxious. What thoughts are making you worried?');
    this.manager.addAnswer('en', 'emotion.fear', 'It sounds like you\'re experiencing fear. What feels threatening right now?');
    this.manager.addAnswer('en', 'emotion.vague', 'It sounds hard to name that feeling right now. Do you notice any sensations in your body?');
    this.manager.addAnswer('en', 'emotion.neutral', 'Thanks for sharing. How are you feeling about that?');
  }

  async classify(text) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const response = await this.manager.process('en', text);
    
    return {
      emotion: response.intent || 'emotion.neutral',
      confidence: response.score || 0,
      isVague: response.intent === 'emotion.vague',
      answer: response.answer
    };
  }
}

// Singleton instance
const classifier = new EmotionClassifier();

export default classifier;

