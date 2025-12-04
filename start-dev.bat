@echo off
echo ====================================
echo Alexithymia Chatbot - Development
echo ====================================
echo.
echo Starting backend and frontend...
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing backend dependencies...
    call npm install
)

if not exist "client\node_modules\" (
    echo Installing frontend dependencies...
    cd client
    call npm install
    cd ..
)

echo.
echo Starting services...
echo Backend will run on http://localhost:5000
echo Frontend will run on http://localhost:3000
echo.

REM Start backend in new window
start cmd /k "cd /d %cd% && npm run dev"

REM Wait 3 seconds
timeout /t 3 /nobreak > nul

REM Start frontend in new window
start cmd /k "cd /d %cd%\client && npm start"

echo.
echo Services started!
echo.
echo Press any key to exit this window...
pause > nul

