# Changelog

All notable changes to the Alexithymia Chatbot project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-14

### Added

#### Backend
- Express.js server with RESTful API
- node-nlp emotion classification (6+ categories)
- Multi-factor clarity scoring algorithm
- Feature extraction module (7 linguistic features)
- Template-based response generator
- Crisis keyword detection system
- MongoDB integration with Mongoose
- User profile and chat message models
- Statistics and progress tracking endpoints
- Rate limiting and security middleware (Helmet, CORS)

#### Frontend
- React 18 application with modern UI
- Consent screen with privacy information
- Real-time chat interface
- Score display component (clarity & alexithymia)
- Progress dashboard with Chart.js visualization
- Emotion distribution analytics
- Mobile-responsive design
- Gradient-based modern styling

#### NLP Features
- Emotion word lexicon (100+ words)
- Vague language indicators
- Somatic word detection
- Pronoun usage analysis
- Punctuation scoring
- Crisis keywords library
- Weighted scoring algorithm

#### Deployment
- Dockerfile for containerization
- docker-compose.yml for multi-container setup
- Vercel configuration
- Render deployment config
- Netlify frontend deployment
- Environment variable templates

#### Documentation
- Comprehensive README with full project overview
- Step-by-step SETUP_GUIDE
- PROJECT_OVERVIEW with technical details
- CONTRIBUTING guidelines
- LICENSE (MIT)
- API documentation
- Code comments throughout

### Features

- **Real-time Analysis**: Instant emotion classification and scoring
- **Progress Tracking**: Daily aggregates and historical trends
- **Crisis Safety**: Automatic detection with resource provision
- **Privacy-First**: Anonymous IDs, optional database
- **Responsive Design**: Works on desktop, tablet, mobile
- **No-DB Mode**: Can run without database for testing
- **Extensible**: Easy to add emotions, features, responses

### Technical Specifications

- **Backend**: Node.js 18+, Express 4.x
- **Frontend**: React 18, Chart.js 4.x
- **Database**: MongoDB 7.x (optional)
- **NLP**: node-nlp 4.27
- **Security**: Helmet, CORS, Rate Limiting
- **Deployment**: Docker, Vercel, Render, Netlify

### Known Limitations

- English language only
- Limited training data (seed examples)
- No TAS-20 validation yet
- Single-user conversations (no multi-participant)
- In-memory session without DB

### Security

- Rate limiting (100 requests per 15 minutes)
- CORS protection
- Helmet security headers
- Input sanitization
- No SQL injection vulnerabilities (Mongoose)
- HTTPS recommended for production

## [Unreleased]

### Planned Features

- Multi-language support (Spanish, French, German)
- Voice input integration
- Transformer model option (BERT/DistilBERT)
- TAS-20 correlation study
- Export conversation history
- Therapist dashboard
- Mobile app (React Native)
- Real-time typing feedback

### Future Improvements

- Expand emotion categories (surprise, disgust, etc.)
- Larger training dataset (5k+ examples)
- User authentication (optional)
- Advanced analytics
- A/B testing framework

---

## Version History

- **1.0.0** (2025-11-14) - Initial release
- Full-stack application
- Core NLP pipeline
- Complete documentation
- Deployment configurations

---

For detailed changes, see the [commit history](https://github.com/yourusername/alexithymia-chatbot/commits).

