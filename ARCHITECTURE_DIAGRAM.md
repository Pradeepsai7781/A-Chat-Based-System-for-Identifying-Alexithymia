# System Architecture Diagram

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                     http://localhost:3000                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP Requests
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                     REACT FRONTEND                               │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  App.js (Main Application)                               │  │
│  │  ├─ ConsentScreen (Privacy & Consent)                    │  │
│  │  ├─ ChatInterface (Main Chat UI)                         │  │
│  │  │  ├─ ScoreDisplay (Real-time Metrics)                  │  │
│  │  │  └─ Message List                                      │  │
│  │  └─ Dashboard (Progress Analytics)                       │  │
│  │     └─ Chart.js (Line Charts)                            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             │                                    │
│                    ┌────────▼─────────┐                         │
│                    │   Axios API      │                         │
│                    │   /api/chat      │                         │
│                    │   /api/stats     │                         │
│                    └────────┬─────────┘                         │
└─────────────────────────────┼──────────────────────────────────┘
                              │
                              │ REST API Calls
                              │
┌─────────────────────────────▼──────────────────────────────────┐
│                    EXPRESS BACKEND                              │
│                  http://localhost:5000                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Routes                                                   │  │
│  │  ├─ POST /api/chat/init      (Initialize Session)        │  │
│  │  ├─ POST /api/chat/consent   (Update Consent)            │  │
│  │  ├─ POST /api/chat           (Send Message)              │  │
│  │  ├─ GET  /api/chat/history   (Get History)               │  │
│  │  └─ GET  /api/stats/:userId  (Get Statistics)            │  │
│  └──────────────────┬───────────────────────────────────────┘  │
│                     │                                           │
│  ┌──────────────────▼───────────────────────────────────────┐  │
│  │  NLP PIPELINE                                            │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │ 1. Classifier (node-nlp)                           │ │  │
│  │  │    - Emotion Detection (7 categories)              │ │  │
│  │  │    - Confidence Scoring                            │ │  │
│  │  └────────────────┬───────────────────────────────────┘ │  │
│  │                   │                                      │  │
│  │  ┌────────────────▼───────────────────────────────────┐ │  │
│  │  │ 2. Feature Extractor                               │ │  │
│  │  │    - Emotion Word Ratio                            │ │  │
│  │  │    - Vague Language Detection                      │ │  │
│  │  │    - Pronoun Usage                                 │ │  │
│  │  │    - Sentence Complexity                           │ │  │
│  │  │    - Somatic Words                                 │ │  │
│  │  │    - Punctuation Analysis                          │ │  │
│  │  │    - Crisis Detection                              │ │  │
│  │  └────────────────┬───────────────────────────────────┘ │  │
│  │                   │                                      │  │
│  │  ┌────────────────▼───────────────────────────────────┐ │  │
│  │  │ 3. Scoring Module                                  │ │  │
│  │  │    - Multi-factor Clarity Calculation             │ │  │
│  │  │    - Alexithymia Score (0-100)                    │ │  │
│  │  │    - Score Interpretation                         │ │  │
│  │  └────────────────┬───────────────────────────────────┘ │  │
│  │                   │                                      │  │
│  │  ┌────────────────▼───────────────────────────────────┐ │  │
│  │  │ 4. Response Generator                              │ │  │
│  │  │    - Template Selection (30+ templates)           │ │  │
│  │  │    - Exercise Suggestions                         │ │  │
│  │  │    - Crisis Protocol                              │ │  │
│  │  │    - Encouragement Messages                       │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  └──────────────────┬───────────────────────────────────────┘  │
│                     │                                           │
│  ┌──────────────────▼───────────────────────────────────────┐  │
│  │  Data Storage (Optional)                                 │  │
│  │  └─ Save to MongoDB                                      │  │
│  └──────────────────┬───────────────────────────────────────┘  │
└─────────────────────┼──────────────────────────────────────────┘
                      │
                      │ MongoDB Connection
                      │
┌─────────────────────▼──────────────────────────────────────────┐
│                     MONGODB DATABASE                            │
│                  mongodb://localhost:27017                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Collections                                              │  │
│  │  ├─ chatmessages                                          │  │
│  │  │  - userId, message, sender, classification, scores    │  │
│  │  │  - timestamp, features                                │  │
│  │  │                                                        │  │
│  │  └─ userprofiles                                          │  │
│  │     - userId, totalMessages, averageClarity              │  │
│  │     - averageAlexithymia, progressData[]                 │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Sequence

```
┌──────┐                                                        ┌──────┐
│ USER │                                                        │ USER │
└───┬──┘                                                        └──┬───┘
    │                                                              │
    │ 1. Type message: "I feel weird"                             │
    │                                                              │
    ▼                                                              │
┌─────────────┐                                                   │
│  Frontend   │                                                   │
│  Captures   │                                                   │
│  Input      │                                                   │
└─────┬───────┘                                                   │
      │                                                            │
      │ 2. POST /api/chat                                         │
      │    { userId, message }                                    │
      │                                                            │
      ▼                                                            │
┌─────────────────────────────────────┐                          │
│         Backend Receives             │                          │
│                                      │                          │
│  3. Text → Classifier                │                          │
│     "I feel weird"                   │                          │
│     ↓                                 │                          │
│     Emotion: "vague"                 │                          │
│     Confidence: 0.78                 │                          │
│                                      │                          │
│  4. Text → Feature Extractor         │                          │
│     ↓                                 │                          │
│     emotionWordRatio: 0.14           │                          │
│     vagueScore: 0.5                  │                          │
│     pronounCount: 1                  │                          │
│     sentenceLength: 3                │                          │
│                                      │                          │
│  5. Features → Scoring Module        │                          │
│     ↓                                 │                          │
│     clarityPercent: 32%              │                          │
│     alexithymiaScore: 68%            │                          │
│                                      │                          │
│  6. Scores → Response Generator      │                          │
│     ↓                                 │                          │
│     "It sounds hard to name..."      │                          │
│     + Exercise suggestion            │                          │
│     + Encouragement                  │                          │
│                                      │                          │
│  7. Save to MongoDB                  │                          │
│     ↓                                 │                          │
│     ChatMessage & UserProfile        │                          │
│     updated                          │                          │
└─────┬───────────────────────────────┘                          │
      │                                                            │
      │ 8. Return JSON Response                                   │
      │    { response, scores, classification }                   │
      │                                                            │
      ▼                                                            │
┌─────────────┐                                                   │
│  Frontend   │                                                   │
│  Displays   │                                                   │
│  Response   │                                                   │
│  + Scores   │                                                   │
└─────┬───────┘                                                   │
      │                                                            │
      │ 9. Show bot message                                       │
      │    "It sounds hard to name that feeling..."              │
      │    Clarity: 32%                                           │
      │    Alexithymia: 68%                                       │
      │                                                            │
      ▼                                                            ▼
    User sees response with scores                          User reads
```

## Component Interaction Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                          FRONTEND                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐ │
│  │              │      │              │      │              │ │
│  │  Consent     │─────▶│    Chat      │◀────▶│  Dashboard   │ │
│  │  Screen      │      │  Interface   │      │              │ │
│  │              │      │              │      │              │ │
│  └──────────────┘      └───────┬──────┘      └──────┬───────┘ │
│                                │                     │          │
│                                │                     │          │
│                        ┌───────▼─────────┐   ┌──────▼───────┐ │
│                        │                 │   │              │ │
│                        │  ScoreDisplay   │   │  Chart.js    │ │
│                        │                 │   │  Graphs      │ │
│                        └─────────────────┘   └──────────────┘ │
│                                │                               │
│                                │                               │
│                        ┌───────▼─────────┐                    │
│                        │                 │                    │
│                        │   API Service   │                    │
│                        │   (Axios)       │                    │
│                        └───────┬─────────┘                    │
└────────────────────────────────┼──────────────────────────────┘
                                 │
                         HTTP/JSON
                                 │
┌────────────────────────────────▼──────────────────────────────┐
│                          BACKEND                               │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐│
│  │              │      │              │      │              ││
│  │  Chat        │      │  Stats       │      │  Middleware  ││
│  │  Routes      │      │  Routes      │      │  (Security)  ││
│  │              │      │              │      │              ││
│  └───────┬──────┘      └──────┬───────┘      └──────────────┘│
│          │                    │                               │
│          └────────┬───────────┘                               │
│                   │                                            │
│          ┌────────▼─────────┐                                 │
│          │                  │                                 │
│          │   NLP Pipeline   │                                 │
│          │                  │                                 │
│          │  ┌────────────┐  │         ┌──────────────┐       │
│          │  │Classifier  │  │         │              │       │
│          │  └─────┬──────┘  │         │  Database    │       │
│          │        │         │         │  Models      │       │
│          │  ┌─────▼──────┐  │◀───────▶│              │       │
│          │  │Features    │  │         │  ChatMessage │       │
│          │  └─────┬──────┘  │         │  UserProfile │       │
│          │        │         │         │              │       │
│          │  ┌─────▼──────┐  │         └──────┬───────┘       │
│          │  │Scoring     │  │                │               │
│          │  └─────┬──────┘  │                │               │
│          │        │         │                │               │
│          │  ┌─────▼──────┐  │                │               │
│          │  │Response    │  │                │               │
│          │  │Generator   │  │                │               │
│          │  └────────────┘  │                │               │
│          │                  │                │               │
│          └──────────────────┘                │               │
│                                               │               │
└───────────────────────────────────────────────┼───────────────┘
                                                │
                                         MongoDB
                                                │
┌───────────────────────────────────────────────▼───────────────┐
│                        DATABASE                                │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────┐        ┌─────────────────────┐       │
│  │  chatmessages       │        │  userprofiles       │       │
│  │  ─────────────       │        │  ─────────────       │       │
│  │  _id                │        │  _id                │       │
│  │  userId             │◀───────│  userId             │       │
│  │  message            │        │  totalMessages      │       │
│  │  sender             │        │  averageClarity     │       │
│  │  classification     │        │  averageAlexithymia │       │
│  │  scores             │        │  progressData[]     │       │
│  │  timestamp          │        │  createdAt          │       │
│  └─────────────────────┘        └─────────────────────┘       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## NLP Pipeline Detail

```
┌──────────────────────────────────────────────────────────────┐
│                  INPUT: User Message                          │
│               "I don't know how I feel"                       │
└─────────────────────────┬────────────────────────────────────┘
                          │
    ┌─────────────────────┴─────────────────────┐
    │                                            │
    ▼                                            ▼
┌─────────────────────┐              ┌─────────────────────┐
│   CLASSIFIER        │              │ FEATURE EXTRACTOR   │
│   (node-nlp)        │              │                     │
│                     │              │ Analyze:            │
│ Training Examples:  │              │ • Emotion words     │
│ • "I feel happy"    │              │ • Vague language    │
│ • "I'm sad"         │              │ • Pronouns          │
│ • "I don't know"    │              │ • Sentence length   │
│                     │              │ • Somatic words     │
│ Process:            │              │ • Punctuation       │
│ 1. Tokenize         │              │ • Crisis keywords   │
│ 2. Match patterns   │              │                     │
│ 3. Compute score    │              └────────┬────────────┘
│                     │                       │
│ Output:             │                       │
│ emotion: "vague"    │                       │
│ confidence: 0.78    │                       │
└─────────┬───────────┘                       │
          │                                   │
          └────────────┬──────────────────────┘
                       │
                       ▼
           ┌─────────────────────┐
           │  SCORING MODULE     │
           │                     │
           │ Formula:            │
           │ Clarity = 0.40*C +  │
           │           0.30*E +  │
           │           0.15*V +  │
           │           0.10*P +  │
           │           0.05*U    │
           │                     │
           │ C = Classifier conf │
           │ E = Emotion ratio   │
           │ V = 1-Vague score   │
           │ P = Pronoun score   │
           │ U = Punctuation     │
           │                     │
           │ Alexithymia =       │
           │   100 - Clarity     │
           └──────────┬──────────┘
                      │
                      ▼
           ┌─────────────────────┐
           │ RESPONSE GENERATOR  │
           │                     │
           │ if (crisis):        │
           │   → Crisis response │
           │ else if (vague):    │
           │   → Vague template  │
           │ else:               │
           │   → Emotion template│
           │                     │
           │ + Exercise          │
           │ + Encouragement     │
           └──────────┬──────────┘
                      │
                      ▼
           ┌─────────────────────┐
           │  OUTPUT             │
           │                     │
           │ Response: "..."     │
           │ Clarity: 32%        │
           │ Alexithymia: 68%    │
           └─────────────────────┘
```

## Deployment Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    PRODUCTION DEPLOYMENT                      │
└──────────────────────────────────────────────────────────────┘

Option 1: Separated (Recommended)
═══════════════════════════════════

┌─────────────┐                  ┌─────────────┐
│  Netlify    │                  │   Render    │
│             │                  │             │
│  React App  │─────HTTP────────▶│  Node API   │
│  (Static)   │                  │  (Backend)  │
│             │                  │             │
└─────────────┘                  └──────┬──────┘
                                        │
                                        │
                                 ┌──────▼──────┐
                                 │  MongoDB    │
                                 │   Atlas     │
                                 │  (Cloud DB) │
                                 └─────────────┘

Option 2: Containerized
════════════════════════

┌───────────────────────────────────────────────┐
│              Docker Compose                    │
│                                               │
│  ┌──────────────┐  ┌──────────────┐         │
│  │  React       │  │  Express     │         │
│  │  Container   │  │  Container   │         │
│  └──────────────┘  └───────┬──────┘         │
│                            │                 │
│                     ┌──────▼──────┐         │
│                     │  MongoDB    │         │
│                     │  Container  │         │
│                     └─────────────┘         │
│                                               │
└───────────────────────────────────────────────┘
         ▲
         │
    Port 5000
         │
    ┌────┴─────┐
    │  Users   │
    └──────────┘

Option 3: Monolith (Simplest)
══════════════════════════════

┌───────────────────────────────┐
│        Heroku / Render         │
│                               │
│  ┌────────────────────────┐  │
│  │  Express Server        │  │
│  │                        │  │
│  │  • API Endpoints       │  │
│  │  • Serve React Build   │  │
│  │                        │  │
│  └────────┬───────────────┘  │
│           │                   │
│    ┌──────▼──────┐           │
│    │  MongoDB    │           │
│    │   Atlas     │           │
│    └─────────────┘           │
│                               │
└───────────────────────────────┘
```

## File Organization

```
alexithymia-chatbot/
│
├── server/                 Backend
│   ├── index.js           ─┐
│   ├── config/             │ Core Setup
│   │   └── database.js    ─┘
│   │
│   ├── models/             ─┐
│   │   ├── ChatMessage.js  │ Data Layer
│   │   └── UserProfile.js ─┘
│   │
│   ├── nlp/                ─┐
│   │   ├── classifier.js   │
│   │   ├── featureExtractor│ Intelligence
│   │   ├── scoringModule   │ Layer
│   │   ├── responseGen     │
│   │   └── lexicons.js    ─┘
│   │
│   └── routes/             ─┐
│       ├── chat.js          │ API Layer
│       └── stats.js        ─┘
│
├── client/                 Frontend
│   ├── src/
│   │   ├── App.js         ─┐
│   │   ├── components/     │ UI Layer
│   │   │   ├── Consent     │
│   │   │   ├── Chat        │
│   │   │   ├── Score       │
│   │   │   └── Dashboard  ─┘
│   │   │
│   │   └── services/       ─┐
│   │       └── api.js       │ API Client
│   │                       ─┘
│   └── build/              Build Output
│
├── Documentation           Docs
│   ├── README.md
│   ├── SETUP_GUIDE.md
│   ├── QUICK_START.md
│   └── ...
│
└── Deployment             Config
    ├── Dockerfile
    ├── docker-compose.yml
    ├── vercel.json
    └── ...
```

---

**This diagram shows the complete system architecture of the Alexithymia Chatbot.**

For more details, see:
- `PROJECT_OVERVIEW.md` - Technical details
- `README.md` - Complete documentation
- `PROJECT_FILES.md` - File structure

