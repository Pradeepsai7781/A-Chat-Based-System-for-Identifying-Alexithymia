// Emotion word lexicon for feature extraction
export const emotionLexicon = {
  happy: [
    'happy', 'joy', 'joyful', 'excited', 'great', 'wonderful', 'fantastic',
    'delighted', 'pleased', 'cheerful', 'content', 'satisfied', 'glad',
    'elated', 'thrilled', 'euphoric', 'blissful', 'ecstatic'
  ],
  sad: [
    'sad', 'depressed', 'down', 'miserable', 'unhappy', 'sorrowful',
    'gloomy', 'melancholy', 'dejected', 'disappointed', 'heartbroken',
    'grief', 'mourning', 'despair', 'hopeless', 'lonely'
  ],
  angry: [
    'angry', 'mad', 'furious', 'irritated', 'frustrated', 'annoyed',
    'enraged', 'livid', 'outraged', 'bitter', 'resentful', 'hostile',
    'aggravated', 'infuriated'
  ],
  anxious: [
    'anxious', 'nervous', 'worried', 'stressed', 'tense', 'uneasy',
    'panicked', 'overwhelmed', 'fearful', 'afraid', 'scared', 'terrified',
    'apprehensive', 'troubled', 'distressed'
  ],
  fear: [
    'scared', 'afraid', 'terrified', 'frightened', 'fearful', 'threatened',
    'alarmed', 'panicked', 'horrified', 'petrified'
  ],
  neutral: [
    'okay', 'fine', 'alright', 'normal', 'average', 'so-so'
  ]
};

// Vague/alexithymic indicators
export const vagueIndicators = [
  'don\'t know', 'dunno', 'not sure', 'hard to explain', 'can\'t describe',
  'weird', 'strange', 'odd', 'off', 'uncomfortable', 'bad', 'something',
  'kind of', 'sort of', 'i guess', 'maybe', 'whatever'
];

// Somatic (body-related) words
export const somaticWords = [
  'chest', 'stomach', 'head', 'heart', 'throat', 'body', 'gut',
  'tension', 'pain', 'ache', 'tight', 'heavy', 'numb', 'dizzy',
  'shaky', 'trembling', 'sweating', 'breathing'
];

// First-person pronouns (for self-reference analysis)
export const firstPersonPronouns = [
  'i', 'me', 'my', 'mine', 'myself', 'i\'m', 'i\'ve', 'i\'d', 'i\'ll'
];

// Crisis keywords for safety detection
export const crisisKeywords = [
  'suicide', 'suicidal', 'kill myself', 'end my life', 'want to die',
  'better off dead', 'no reason to live', 'self harm', 'self-harm',
  'cut myself', 'hurt myself', 'overdose'
];

