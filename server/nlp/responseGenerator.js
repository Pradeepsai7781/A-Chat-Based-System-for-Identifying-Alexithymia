class ResponseGenerator {
  constructor() {
    this.responses = {
      'emotion.happy': [
        "I'm glad you're feeling happy! What specifically brought you this joy?",
        "It's wonderful to hear you're feeling good. Can you tell me more about what's making you happy?",
        "That's great! Happiness is important. What aspects of this feeling stand out to you?"
      ],
      'emotion.sad': [
        "It sounds like you're feeling sad. Can you tell me more about what's weighing on you?",
        "I hear that sadness. Would you like to share what's behind these feelings?",
        "That sounds difficult. Sometimes naming the sadness helps - what does this sadness feel like for you?"
      ],
      'emotion.angry': [
        "I hear that you're feeling angry. What triggered these feelings?",
        "Anger can be powerful. Can you help me understand what's making you feel this way?",
        "It sounds like something upset you. What happened that made you feel angry?"
      ],
      'emotion.anxiety': [
        "It seems like you're feeling anxious. What thoughts are making you worried?",
        "Anxiety can be overwhelming. Can you identify what specifically is making you nervous?",
        "I understand you're feeling anxious. Sometimes it helps to name the specific worry - what are you most concerned about?"
      ],
      'emotion.fear': [
        "It sounds like you're experiencing fear. What feels threatening right now?",
        "Fear is a strong emotion. Can you describe what's making you feel scared?",
        "I hear that you're afraid. What specifically is causing this fear?"
      ],
      'emotion.vague': [
        "It sounds hard to name that feeling right now. Do you notice any sensations in your body? Sometimes our body tells us what we feel before we can put it into words.",
        "I understand it's difficult to describe. Let's try something: where in your body do you notice this feeling? Your chest, stomach, head?",
        "That's okay - emotions can be tricky to identify. Try this: if this feeling had a color, what would it be? Sometimes that helps us understand it better.",
        "It's challenging when feelings are unclear. Can you describe what's happening physically? Are you tense, restless, heavy?",
        "Many people find emotions hard to name at first. Let's explore: what situation or event happened before you started feeling this way?"
      ],
      'emotion.neutral': [
        "Thanks for sharing. How are you feeling about that?",
        "I appreciate you telling me. Are there any emotions connected to this?",
        "Got it. What feelings, if any, come up for you when you think about this?"
      ],
      crisis: [
        "I'm concerned about your safety. Please reach out to a crisis helpline immediately:",
        "🆘 Your safety is important. Please contact emergency services or a crisis hotline:",
        "I hear you're in distress. Please get immediate help:"
      ]
    };

    this.exercises = {
      bodyScanning: "Try this: Close your eyes and scan your body from head to toe. Notice where you feel tension, warmth, or any sensation. This can help connect physical feelings to emotions.",
      
      emotionWheel: "Imagine an emotion wheel: at the center are basic emotions (happy, sad, angry, scared). Which one feels closest? Then we can narrow it down to more specific feelings.",
      
      situationReflection: "Let's look at the situation: What happened just before you noticed this feeling? Sometimes the context helps us identify the emotion.",
      
      nameIt: "Try naming emotions: 'I feel ___ because ___.' Even if you're not sure, guessing can help. There's no wrong answer in exploring your feelings.",
      
      colorMetaphor: "If this feeling were a color, temperature, or texture, what would it be? Metaphors can help us understand emotions better."
    };

    this.crisisResources = {
      us: [
        "🇺🇸 National Suicide Prevention Lifeline: 988 or 1-800-273-8255",
        "🇺🇸 Crisis Text Line: Text HOME to 741741"
      ],
      uk: [
        "🇬🇧 Samaritans: 116 123",
        "🇬🇧 Crisis Text Line UK: Text SHOUT to 85258"
      ],
      international: [
        "🌍 International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/",
        "🌍 Befrienders Worldwide: https://www.befrienders.org/"
      ]
    };
  }

  generateResponse(classification, features, alexithymiaScore) {
    // Crisis detection takes priority
    if (features.hasCrisisIndicators) {
      return this.generateCrisisResponse();
    }

    const emotion = classification.emotion;
    const isVague = classification.isVague;
    
    // Select appropriate response
    let mainResponse = this.selectResponse(emotion);
    
    // Add supportive guidance based on alexithymia score
    let guidance = '';
    if (alexithymiaScore > 60 || isVague) {
      guidance = this.suggestExercise(features);
    }
    
    // Add encouragement
    const encouragement = this.getEncouragement(alexithymiaScore);
    
    return {
      message: mainResponse,
      guidance: guidance,
      encouragement: encouragement,
      type: 'supportive'
    };
  }

  selectResponse(emotion) {
    const emotionResponses = this.responses[emotion] || this.responses['emotion.neutral'];
    const randomIndex = Math.floor(Math.random() * emotionResponses.length);
    return emotionResponses[randomIndex];
  }

  suggestExercise(features) {
    // Choose exercise based on features
    if (features.somaticWords > 0) {
      return `💡 Exercise: ${this.exercises.bodyScanning}`;
    } else if (features.vagueScore > 0.5) {
      return `💡 Exercise: ${this.exercises.emotionWheel}`;
    } else {
      return `💡 Exercise: ${this.exercises.nameIt}`;
    }
  }

  getEncouragement(alexithymiaScore) {
    if (alexithymiaScore < 30) {
      return "You're doing great at identifying your emotions! Keep practicing this awareness.";
    } else if (alexithymiaScore < 50) {
      return "You're making progress in understanding your feelings. Each conversation helps build emotional awareness.";
    } else if (alexithymiaScore < 70) {
      return "Identifying emotions takes practice. You're on the right path by exploring these feelings.";
    } else {
      return "It's okay if emotions feel unclear right now. With practice and patience, emotional awareness can improve.";
    }
  }

  generateCrisisResponse() {
    const crisisMessage = this.responses.crisis[0];
    const resources = [
      ...this.crisisResources.us,
      ...this.crisisResources.uk,
      ...this.crisisResources.international
    ].join('\n');

    return {
      message: crisisMessage,
      guidance: resources,
      encouragement: "Please reach out for immediate help. You don't have to go through this alone. Professional support is available 24/7.",
      type: 'crisis',
      isCrisis: true
    };
  }

  getWelcomeMessage() {
    return {
      message: "Hello! I'm here to help you explore and understand your emotions. This is a safe space to share how you're feeling.",
      guidance: "💡 There's no right or wrong way to express yourself. Even if you're not sure what you're feeling, that's okay - we can explore it together.",
      encouragement: "Remember: This is a support tool, not a replacement for professional therapy. If you're in crisis, please contact emergency services.",
      type: 'welcome'
    };
  }

  getConsentMessage() {
    return {
      message: "Before we begin, I want to let you know that our conversations will be stored anonymously to help improve emotional awareness support.",
      guidance: "Your privacy is important:\n• Messages are stored with a random ID, not personal information\n• Data is used only to track your progress and improve the service\n• This is NOT a diagnostic tool\n• This is NOT a replacement for professional mental health care",
      encouragement: "By continuing, you consent to this data collection. You can delete your data at any time.",
      type: 'consent'
    };
  }
}

export default new ResponseGenerator();

