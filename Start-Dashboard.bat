@echo off
title PetFeed Smart Dashboard - Rocky
color 0A

echo.
echo    ========================================
echo      PetFeed Smart Dashboard - Rocky
echo      Smart IoT Pet Feeding System
echo    ========================================
echo.
echo    Starting the dashboard server...
echo.

cd /d "%~dp0"

:: Check if node_modules exists
if not exist "node_modules" (
    echo    Installing dependencies first...
    echo.
    npm install
    echo.
)

:: Open browser after a short delay and start the dev server
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000/smart-pet-feeder/"
echo    Dashboard will open in your browser shortly...
echo    URL: http://localhost:3000/smart-pet-feeder/
echo.
echo    Press Ctrl+C to stop the server.
echo    ========================================
echo.

npm run dev
