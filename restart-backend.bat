@echo off
echo Restarting backend with MongoDB...
cd /d "%~dp0"
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
npm run dev

