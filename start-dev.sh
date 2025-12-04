#!/bin/bash

echo "===================================="
echo "Alexithymia Chatbot - Development"
echo "===================================="
echo ""
echo "Starting backend and frontend..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

if [ ! -d "client/node_modules" ]; then
    echo "Installing frontend dependencies..."
    cd client
    npm install
    cd ..
fi

echo ""
echo "Starting services..."
echo "Backend will run on http://localhost:5000"
echo "Frontend will run on http://localhost:3000"
echo ""

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/alexithymia-chatbot
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
EOF
fi

# Start backend in background
npm run dev &
BACKEND_PID=$!

# Wait 3 seconds
sleep 3

# Start frontend
cd client
npm start &
FRONTEND_PID=$!

echo ""
echo "Services started!"
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait

