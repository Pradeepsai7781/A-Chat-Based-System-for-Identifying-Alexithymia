# Alexithymia Chatbot 🤖💬

A conversational AI chatbot that detects signs of Alexithymia (difficulty identifying and describing emotions) and provides supportive emotional guidance through natural language interaction.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.x-61dafb.svg)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Research & Evaluation](#research--evaluation)
- [Privacy & Ethics](#privacy--ethics)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

Alexithymia is a psychological condition where individuals struggle to identify and describe their emotions. This project provides:

- **Real-time emotion detection** from user text
- **Alexithymia scoring** (0-100 scale) based on emotional clarity
- **Supportive responses** and emotional awareness exercises
- **Progress tracking** over time
- **Crisis detection** with immediate resource referrals

### What This Tool Does

1. User types a message describing their feelings
2. NLP model analyzes the text for emotional clarity
3. System computes clarity score and alexithymia indicator
4. Bot provides supportive response and suggests exercises
5. Progress is tracked over sessions

### What This Tool Is NOT

- ❌ Not a diagnostic tool
- ❌ Not a replacement for professional therapy
- ❌ Not medical advice

## ✨ Features

### Core Functionality

- **Emotion Classification**: Detects 6+ emotion categories (happy, sad, angry, anxious, fear, vague, neutral)
- **Multi-factor Scoring**: 
  - Emotion word ratio
  - Vague language detection
  - Self-reference analysis (pronoun usage)
  - Sentence complexity
  - Somatic word detection
- **Intelligent Responses**: Template-based supportive replies
- **Crisis Detection**: Identifies crisis keywords and provides immediate resources
- **Progress Dashboard**: Visualize clarity improvement over time
- **Privacy-First**: Anonymous user IDs, no PII collection

### User Interface

- 💬 Modern chat interface
- 📊 Real-time score display
- 📈 Progress charts with Chart.js
- 🎨 Beautiful gradient design
- 📱 Fully responsive (mobile-friendly)

## 🛠 Tech Stack

### Backend

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **NLP**: node-nlp (Natural Language Processing)
- **Database**: MongoDB (with Mongoose ODM)
- **Security**: Helmet, CORS, Rate Limiting

### Frontend

- **Framework**: React 18
- **API Client**: Axios
- **Charts**: Chart.js + react-chartjs-2
- **Styling**: Custom CSS with gradients

### DevOps

- **Containerization**: Docker + Docker Compose
- **Deployment Options**: Vercel, Render, Heroku, Netlify
- **Version Control**: Git

## 🏗 System Architecture

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   React     │ ◄─────► │  Express API │ ◄─────► │  MongoDB    │
│  Frontend   │  HTTP   │   Backend    │         │  Database   │
└─────────────┘         └──────────────┘         └─────────────┘
                              │
                              ▼
                     ┌──────────────────┐
                     │   NLP Pipeline   │
                     ├──────────────────┤
                     │ • Classifier     │
                     │ • Feature Extract│
                     │ • Scoring Module │
                     │ • Response Gen   │
                     └──────────────────┘
```

### Data Flow

1. **User Input** → Frontend captures message
2. **API Request** → Sent to `/api/chat` endpoint
3. **Preprocessing** → Text cleaning and tokenization
4. **Classification** → node-nlp emotion detection
5. **Feature Extraction** → Compute linguistic features
6. **Scoring** → Calculate clarity and alexithymia scores
7. **Response Generation** → Select appropriate template
8. **Storage** → Save to MongoDB (if configured)
9. **Response** → Return to frontend with scores

## 📥 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB (optional, can run without DB)

### Quick Start

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/alexithymia-chatbot.git
cd alexithymia-chatbot
```

2. **Install dependencies**

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

3. **Configure environment variables**

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/alexithymia-chatbot
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

4. **Start MongoDB (optional)**

```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0

# Or use MongoDB Atlas (cloud)
```

5. **Run the application**

```bash
# Terminal 1 - Start backend
npm run dev

# Terminal 2 - Start frontend
cd client
npm start
```

6. **Access the application**

Open your browser to `http://localhost:3000`

### Using Docker

```bash
# Build and run with Docker Compose
docker-compose up -d

# Access at http://localhost:5000
```

## 🚀 Usage

### For End Users

1. **Consent Screen**: Review privacy policy and agree to terms
2. **Start Chatting**: Share how you're feeling in natural language
3. **View Scores**: See your emotional clarity and alexithymia scores
4. **Track Progress**: Click "View Progress" to see your journey
5. **Get Support**: Receive exercises and supportive guidance

### Example Interactions

**High Clarity:**
```
User: "I feel really happy and excited about my new job!"
Bot: [Clarity: 85%] "I'm glad you're feeling happy! What specifically brought you this joy?"
```

**Low Clarity (Alexithymic):**
```
User: "I don't know, I just feel weird and off today"
Bot: [Clarity: 35%] "It sounds hard to name that feeling right now. Do you notice any sensations in your body?"
```

**Crisis Detection:**
```
User: "I want to hurt myself"
Bot: [CRISIS] "I'm concerned about your safety. Please reach out immediately:
🇺🇸 National Suicide Prevention Lifeline: 988..."
```

## 📚 API Documentation

### Endpoints

#### `POST /api/chat/init`
Initialize a new chat session.

**Response:**
```json
{
  "userId": "uuid-v4",
  "message": { ... }
}
```

#### `POST /api/chat/consent`
Update user consent.

**Request:**
```json
{
  "userId": "uuid",
  "consent": true
}
```

#### `POST /api/chat`
Send a message and get response.

**Request:**
```json
{
  "userId": "uuid",
  "message": "I feel sad today"
}
```

**Response:**
```json
{
  "response": {
    "message": "It sounds like you're feeling sad...",
    "guidance": "💡 Exercise: ...",
    "encouragement": "..."
  },
  "scores": {
    "clarityPercent": 65,
    "alexithymiaScore": 35,
    "interpretation": { ... }
  },
  "classification": {
    "emotion": "sad",
    "confidence": 78
  }
}
```

#### `GET /api/chat/history/:userId`
Get chat history.

#### `GET /api/stats/:userId`
Get user statistics and progress.

**Response:**
```json
{
  "stats": {
    "totalMessages": 45,
    "averageClarity": 58,
    "averageAlexithymia": 42,
    "progressData": [ ... ],
    "emotionBreakdown": [ ... ]
  }
}
```

## 🌐 Deployment

### Option 1: Vercel (Recommended for Backend)

```bash
npm install -g vercel
vercel deploy
```

Set environment variables in Vercel dashboard.

### Option 2: Render

1. Push code to GitHub
2. Connect repository to Render
3. Use `render.yaml` configuration
4. Add MongoDB Atlas connection string

### Option 3: Heroku

```bash
heroku create alexithymia-chatbot
heroku addons:create mongolab
git push heroku main
```

### Option 4: Docker + VPS

```bash
# On your VPS
git clone [your-repo]
docker-compose up -d
```

### Frontend Deployment (Netlify)

```bash
cd client
npm run build
# Deploy build/ folder to Netlify
```

Or use `netlify.toml` for automatic deployment.

## 📁 Project Structure

```
alexithymia-chatbot/
├── server/                    # Backend
│   ├── index.js              # Express server entry point
│   ├── config/
│   │   └── database.js       # MongoDB connection
│   ├── models/               # Mongoose schemas
│   │   ├── ChatMessage.js
│   │   └── UserProfile.js
│   ├── nlp/                  # NLP pipeline
│   │   ├── classifier.js     # Emotion classification
│   │   ├── featureExtractor.js
│   │   ├── scoringModule.js
│   │   ├── responseGenerator.js
│   │   └── lexicons.js       # Word lists
│   └── routes/               # API routes
│       ├── chat.js
│       └── stats.js
├── client/                   # Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConsentScreen.js
│   │   │   ├── ChatInterface.js
│   │   │   ├── ScoreDisplay.js
│   │   │   └── Dashboard.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── App.css
│   ├── public/
│   └── package.json
├── package.json              # Backend dependencies
├── Dockerfile
├── docker-compose.yml
├── vercel.json
├── render.yaml
├── netlify.toml
└── README.md
```

## 🔬 Research & Evaluation

### Metrics

This project can be evaluated using:

1. **Classification Accuracy**: Emotion detection performance
2. **Correlation with TAS-20**: Toronto Alexithymia Scale (if ground truth available)
3. **User Study**: Pre/post emotional awareness improvement
4. **Ablation Studies**: Remove features to test contribution

### Data Collection

Currently uses synthetic seed data. For research:

- Collect labeled examples (5k-10k utterances recommended)
- Annotate with crowdsourcing (Amazon MTurk, Prolific)
- Correlate with TAS-20 questionnaire scores
- Follow IRB/ethical guidelines for human subjects

### Suggested Experiments

1. **Baseline Comparison**: Rule-based vs. ML classification
2. **Feature Importance**: Ablate lexicon, pronouns, etc.
3. **Longitudinal Study**: Track users over 4-8 weeks
4. **Cross-validation**: K-fold validation on labeled data

### Publication

If publishing research:
- Report inter-rater reliability (Kappa)
- Precision, recall, F1 for each emotion
- Correlation (Pearson/Spearman) with TAS-20
- User feedback and satisfaction scores

## 🔒 Privacy & Ethics

### Privacy Measures

✅ **Anonymous IDs**: No personal information collected  
✅ **Local Storage**: User ID stored only in browser  
✅ **Optional DB**: Can run without database persistence  
✅ **Data Control**: Users can clear data anytime  
✅ **Secure Communication**: HTTPS in production  

### Ethical Considerations

- **Informed Consent**: Clear consent screen before use
- **Disclaimers**: Not diagnostic, not therapy
- **Crisis Protocol**: Immediate resources for self-harm/suicide
- **Transparency**: Open about limitations
- **No Diagnosis**: Explicitly avoid clinical claims

### Compliance

For production deployment:
- Add Terms of Service
- Add Privacy Policy
- Consider GDPR/CCPA requirements
- Consult legal counsel
- Consider HIPAA if handling health data

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Add tests for new features
- Update documentation
- Test on multiple browsers
- Check for linter errors

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **node-nlp** for NLP processing
- **Chart.js** for data visualization
- Toronto Alexithymia Scale (TAS-20) for research foundation
- Mental health professionals for guidance

## 📞 Contact & Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/alexithymia-chatbot/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/alexithymia-chatbot/discussions)
- **Email**: your.email@example.com

## 🆘 Crisis Resources

If you or someone you know is in crisis:

**United States:**
- National Suicide Prevention Lifeline: 988 or 1-800-273-8255
- Crisis Text Line: Text HOME to 741741

**United Kingdom:**
- Samaritans: 116 123
- Crisis Text Line UK: Text SHOUT to 85258

**International:**
- [International Association for Suicide Prevention](https://www.iasp.info/resources/Crisis_Centres/)
- [Befrienders Worldwide](https://www.befrienders.org/)

---

**⚠️ Important Notice:** This tool is for educational and support purposes only. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified health providers with any questions regarding mental health conditions.

**Made with ❤️ for better emotional awareness**

