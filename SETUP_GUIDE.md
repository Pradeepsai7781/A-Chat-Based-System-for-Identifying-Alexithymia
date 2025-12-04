# Setup Guide - Alexithymia Chatbot

Comprehensive step-by-step guide to get the Alexithymia Chatbot running on your machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required

- **Node.js 18+** - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

### Optional

- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud option)
- **Docker** - [Download](https://www.docker.com/get-started) (for containerized deployment)

## 🚀 Installation Methods

Choose the method that works best for you:

### Method 1: Standard Installation (Recommended for Development)

#### Step 1: Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/alexithymia-chatbot.git

# Navigate to project directory
cd alexithymia-chatbot
```

#### Step 2: Install Backend Dependencies

```bash
# In the project root
npm install
```

This will install:
- Express (web framework)
- node-nlp (NLP processing)
- Mongoose (MongoDB ODM)
- Other dependencies

#### Step 3: Install Frontend Dependencies

```bash
# Navigate to client folder
cd client

# Install React dependencies
npm install

# Return to root
cd ..
```

#### Step 4: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env

# Edit the .env file with your settings
```

Your `.env` should contain:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/alexithymia-chatbot
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Note:** You can run the application without MongoDB. It will work with in-memory storage only.

#### Step 5: Start MongoDB (Optional)

**Option A: Local MongoDB**

```bash
# If MongoDB is installed locally
mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

**Option B: MongoDB Atlas (Cloud)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alexithymia-chatbot?retryWrites=true&w=majority
```

#### Step 6: Run the Application

Open two terminal windows:

**Terminal 1 - Backend:**

```bash
# In project root
npm run dev
```

You should see:
```
🚀 Server running on port 5000
📊 Environment: development
✅ MongoDB connected successfully
🧠 Initializing NLP model...
✅ NLP model initialized and trained
```

**Terminal 2 - Frontend:**

```bash
# In project root
cd client
npm start
```

The React app will open automatically at `http://localhost:3000`

---

### Method 2: Docker Installation (Recommended for Production)

#### Step 1: Install Docker

Download and install [Docker Desktop](https://www.docker.com/products/docker-desktop)

#### Step 2: Clone Repository

```bash
git clone https://github.com/yourusername/alexithymia-chatbot.git
cd alexithymia-chatbot
```

#### Step 3: Configure Environment

Edit `docker-compose.yml` if needed, or create `.env` file with your settings.

#### Step 4: Build and Run

```bash
# Build and start all services
docker-compose up -d

# Check logs
docker-compose logs -f

# Stop services
docker-compose down
```

Access the application at `http://localhost:5000`

---

### Method 3: Without Database (Simplest)

If you don't want to set up MongoDB:

#### Step 1-3: Same as Method 1

#### Step 4: Skip MongoDB Setup

Leave `MONGODB_URI` empty or comment it out in `.env`:

```env
PORT=5000
# MONGODB_URI=
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

#### Step 5: Run Without Database

The application will run but won't persist data between sessions. Perfect for testing!

```bash
# Terminal 1
npm run dev

# Terminal 2
cd client
npm start
```

---

## 🧪 Testing Your Installation

### 1. Check Backend Health

Open browser or use curl:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "Alexithymia Chatbot API is running"
}
```

### 2. Test Frontend

Visit `http://localhost:3000` - you should see the consent screen.

### 3. Test Chat Flow

1. Accept consent
2. Type a message: "I feel sad today"
3. You should receive a response with scores

### 4. Check NLP Model

The NLP model trains automatically on startup. Look for this in backend logs:

```
🧠 Initializing NLP model...
✅ NLP model initialized and trained
```

---

## 🔧 Troubleshooting

### Problem: Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Change PORT in .env
PORT=5001

# Or kill the process using port 5000
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# On Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Problem: MongoDB Connection Failed

**Error:** `MongoDB connection error`

**Solution:**
1. Check if MongoDB is running: `mongod --version`
2. Verify connection string in `.env`
3. Try MongoDB Atlas (cloud) instead
4. Run without database (app will work in memory-only mode)

### Problem: Frontend Can't Connect to Backend

**Error:** `Failed to connect to server`

**Solution:**
1. Verify backend is running on port 5000
2. Check `REACT_APP_API_URL` in `client/.env`:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```
3. Check for CORS errors in browser console
4. Clear browser cache

### Problem: npm Install Fails

**Error:** `npm ERR!` during installation

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
rm -rf client/node_modules client/package-lock.json

# Reinstall
npm install
cd client && npm install
```

### Problem: NLP Model Won't Initialize

**Error:** `NLP model initialization failed`

**Solution:**
1. Ensure Node.js version is 18+: `node --version`
2. Reinstall node-nlp: `npm install node-nlp`
3. Check for file permission issues
4. Try clearing node_modules and reinstalling

### Problem: React Build Warnings

**Warning:** `npm audit found vulnerabilities`

**Solution:**
```bash
# Most warnings are from create-react-app dependencies
# They don't affect functionality

# To fix non-breaking issues:
npm audit fix

# For critical issues only:
npm audit fix --force
```

---

## 📱 Development Tips

### Hot Reload

Both frontend and backend support hot reload:

- **Backend**: Uses `nodemon` - auto-restarts on file changes
- **Frontend**: React hot reload - updates in browser instantly

### Debugging

**Backend:**
```javascript
// Add console.log statements in server files
console.log('Debug:', variableName);
```

**Frontend:**
```javascript
// Use browser DevTools (F12)
console.log('Debug:', variableName);
```

### Testing API with Postman

1. Install [Postman](https://www.postman.com/downloads/)
2. Import this request:

```
POST http://localhost:5000/api/chat
Content-Type: application/json

{
  "userId": "test-user-123",
  "message": "I feel anxious"
}
```

### Viewing MongoDB Data

**Option 1: MongoDB Compass** (GUI)
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Browse `alexithymia-chatbot` database

**Option 2: mongo shell**
```bash
mongosh
use alexithymia-chatbot
db.chatmessages.find()
db.userprofiles.find()
```

---

## 🌐 Deployment Setup

### Deploy Backend to Render

1. Create account on [Render](https://render.com)
2. Connect GitHub repository
3. Create Web Service
4. Use these settings:
   - **Build Command:** `npm install`
   - **Start Command:** `node server/index.js`
5. Add environment variables in Render dashboard
6. Deploy!

### Deploy Frontend to Netlify

1. Create account on [Netlify](https://www.netlify.com)
2. Connect GitHub repository
3. Build settings:
   - **Base directory:** `client`
   - **Build command:** `npm run build`
   - **Publish directory:** `client/build`
4. Add environment variable:
   - `REACT_APP_API_URL=https://your-backend.onrender.com/api`
5. Deploy!

### Deploy with Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy backend
vercel deploy

# Follow prompts
```

---

## 📊 Next Steps

Once installed:

1. ✅ Test the chat interface
2. ✅ Try different emotional expressions
3. ✅ View the progress dashboard
4. ✅ Check crisis detection (carefully!)
5. ✅ Explore the code structure
6. ✅ Customize responses in `responseGenerator.js`
7. ✅ Add more training examples in `classifier.js`
8. ✅ Style the UI in CSS files

---

## 🆘 Still Having Issues?

1. Check [GitHub Issues](https://github.com/yourusername/alexithymia-chatbot/issues)
2. Search [Stack Overflow](https://stackoverflow.com)
3. Join our [Discord/Slack community](#)
4. Email: support@example.com

---

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [node-nlp GitHub](https://github.com/axa-group/nlp.js)

---

**Happy Coding! 🚀**

If you successfully set up the project, consider starring the repository on GitHub!

