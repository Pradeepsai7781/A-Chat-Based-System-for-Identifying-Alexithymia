# Quick Start Guide

Get the Alexithymia Chatbot running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm installed
- Git installed

## Installation

### Windows

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/alexithymia-chatbot.git
cd alexithymia-chatbot

# 2. Run the start script
start-dev.bat
```

The script will:
- Install all dependencies automatically
- Start the backend on port 5000
- Start the frontend on port 3000
- Open your browser automatically

### Mac/Linux

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/alexithymia-chatbot.git
cd alexithymia-chatbot

# 2. Make script executable and run
chmod +x start-dev.sh
./start-dev.sh
```

## Manual Start

If the scripts don't work:

```bash
# Terminal 1 - Backend
npm install
npm run dev

# Terminal 2 - Frontend
cd client
npm install
npm start
```

## First Use

1. **Consent Screen**: Click "I Understand & Agree"
2. **Start Chatting**: Type how you're feeling
3. **View Scores**: See your emotional clarity in real-time
4. **Check Progress**: Click "View Progress" button

## Example Messages to Try

✅ **High Clarity**: "I feel really happy and excited about my new project!"

❌ **Low Clarity**: "I don't know, I just feel weird and off"

🆘 **Crisis Detection**: "I feel hopeless" (triggers safety resources)

## Troubleshooting

### Port Already in Use

Edit `.env` file:
```env
PORT=5001
```

### Can't Connect to Backend

Make sure both servers are running:
- Backend: http://localhost:5000/api/health
- Frontend: http://localhost:3000

### Still Having Issues?

See `SETUP_GUIDE.md` for detailed troubleshooting.

## Next Steps

- Read the full `README.md`
- Check out `PROJECT_OVERVIEW.md`
- Explore the code structure
- Customize responses and styling

## Support

- Issues: [GitHub Issues](https://github.com/yourusername/alexithymia-chatbot/issues)
- Email: your.email@example.com

---

**Enjoy exploring emotional awareness! 🎉**

